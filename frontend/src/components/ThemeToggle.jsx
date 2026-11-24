import React, { useState, useEffect, useCallback } from 'react';
import { Sun, Moon } from 'lucide-react';

const STORAGE_KEY = 'gigflow-theme';
const THEME_CHANGE_EVENT = 'gigflow-theme-change';

/**
 * Safely retrieve theme from localStorage with graceful fallback
 * when localStorage is restricted, disabled, or sandboxed.
 */
const getStoredTheme = () => {
  try {
    if (typeof window !== 'undefined') {
      if (window.location && window.location.search.includes('theme=dark')) {
        return 'dark';
      }
      if (window.location && window.location.search.includes('theme=light')) {
        return 'light';
      }
      if (window.localStorage) {
        return localStorage.getItem(STORAGE_KEY);
      }
    }
  } catch {
    // Graceful fallback if localStorage throws SecurityError
  }
  return null;
};

/**
 * Safely persist theme to localStorage.
 */
const setStoredTheme = (value) => {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      localStorage.setItem(STORAGE_KEY, value);
    }
  } catch {
    // Gracefully ignore storage quota or permission errors
  }
};

/**
 * Determines whether the current environment prefers dark mode.
 */
const getSystemPrefersDark = () => {
  if (typeof window !== 'undefined' && window.matchMedia) {
    try {
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    } catch {
      return false;
    }
  }
  return false;
};

/**
 * ThemeToggle Component
 * Enables switching between Light and Dark themes with immediate DOM synchronization,
 * FOUC prevention alignment, cross-instance same-window synchronization via custom events,
 * cross-tab synchronization via storage events, and robust error handling.
 * Conforms to WCAG 2.1 AA (44x44px target) and Modern Web Guidance.
 */
const ThemeToggle = ({ className = '' }) => {
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      const stored = getStoredTheme();
      if (stored) return stored;
      return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
    }
    return 'light';
  });

  const isDark =
    theme === 'dark' ||
    (theme === 'system' && getSystemPrefersDark());

  const applyThemeToDOM = useCallback((t) => {
    if (typeof document === 'undefined') return;

    const darkActive =
      t === 'dark' ||
      (t === 'system' && getSystemPrefersDark());

    if (darkActive) {
      document.documentElement.classList.add('dark');
      document.querySelector('meta[name="color-scheme"]')?.setAttribute('content', 'dark');
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', '#090D16');
    } else {
      document.documentElement.classList.remove('dark');
      document.querySelector('meta[name="color-scheme"]')?.setAttribute('content', 'light');
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', '#f8fafc');
    }
  }, []);

  // Synchronize DOM and localStorage on theme state change
  useEffect(() => {
    applyThemeToDOM(theme);
    setStoredTheme(theme);
  }, [theme, applyThemeToDOM]);

  // Synchronize with external changes (same-window multi-instance events, cross-tab storage, system theme)
  useEffect(() => {
    // 1. Same-window custom event to keep multiple toggles (desktop + mobile) in sync
    const handleCustomThemeChange = (e) => {
      if (e.detail && e.detail !== theme) {
        setTheme(e.detail);
        applyThemeToDOM(e.detail);
      }
    };

    // 2. Cross-tab storage event
    const handleStorage = (e) => {
      if (e.key === STORAGE_KEY && e.newValue && e.newValue !== theme) {
        setTheme(e.newValue);
        applyThemeToDOM(e.newValue);
      }
    };

    // 3. System color scheme change listener
    let mediaQuery = null;
    const handleMediaChange = () => {
      if (theme === 'system') {
        applyThemeToDOM('system');
      }
    };

    if (typeof window !== 'undefined') {
      window.addEventListener(THEME_CHANGE_EVENT, handleCustomThemeChange);
      window.addEventListener('storage', handleStorage);

      if (window.matchMedia) {
        try {
          mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
          if (mediaQuery.addEventListener) {
            mediaQuery.addEventListener('change', handleMediaChange);
          } else if (mediaQuery.addListener) {
            mediaQuery.addListener(handleMediaChange);
          }
        } catch {}
      }
    }

    return () => {
      if (typeof window !== 'undefined') {
        window.removeEventListener(THEME_CHANGE_EVENT, handleCustomThemeChange);
        window.removeEventListener('storage', handleStorage);
        if (mediaQuery) {
          if (mediaQuery.removeEventListener) {
            mediaQuery.removeEventListener('change', handleMediaChange);
          } else if (mediaQuery.removeListener) {
            mediaQuery.removeListener(handleMediaChange);
          }
        }
      }
    };
  }, [theme, applyThemeToDOM]);

  const toggleTheme = () => {
    const nextTheme = isDark ? 'light' : 'dark';
    setTheme(nextTheme);
    applyThemeToDOM(nextTheme);
    setStoredTheme(nextTheme);

    // Notify other toggle instances on the same page
    if (typeof window !== 'undefined') {
      try {
        window.dispatchEvent(new CustomEvent(THEME_CHANGE_EVENT, { detail: nextTheme }));
      } catch {}
    }
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={`p-2.5 rounded-xl text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 border border-slate-200/90 dark:bg-dark-800/80 dark:text-slate-300 dark:hover:text-white dark:hover:bg-dark-750 dark:border-slate-700/60 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-slate-900 min-w-[44px] min-h-[44px] flex items-center justify-center shadow-sm dark:shadow-none ${className}`}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} theme (currently ${isDark ? 'dark' : 'light'})`}
      title={`Switch to ${isDark ? 'light' : 'dark'} theme`}
    >
      {isDark ? (
        <Sun className="w-4 h-4 text-amber-400 transform transition-transform hover:rotate-45" aria-hidden="true" />
      ) : (
        <Moon className="w-4 h-4 text-indigo-600 transform transition-transform hover:-rotate-12" aria-hidden="true" />
      )}
    </button>
  );
};

export default ThemeToggle;

import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import ThemeToggle from '../ThemeToggle';

describe('ThemeToggle Component', () => {
    beforeEach(() => {
        localStorage.clear();
        document.documentElement.className = '';
        
        // Ensure meta tags exist in the mock DOM
        let colorSchemeMeta = document.querySelector('meta[name="color-scheme"]');
        if (!colorSchemeMeta) {
            colorSchemeMeta = document.createElement('meta');
            colorSchemeMeta.setAttribute('name', 'color-scheme');
            document.head.appendChild(colorSchemeMeta);
        }
        let themeColorMeta = document.querySelector('meta[name="theme-color"]');
        if (!themeColorMeta) {
            themeColorMeta = document.createElement('meta');
            themeColorMeta.setAttribute('name', 'theme-color');
            document.head.appendChild(themeColorMeta);
        }
    });

    afterEach(() => {
        localStorage.clear();
        document.documentElement.className = '';
    });

    it('renders with initial light theme by default', () => {
        render(<ThemeToggle />);
        
        const button = screen.getByRole('button');
        expect(button).toBeInTheDocument();
        expect(button).toHaveAttribute('aria-label', expect.stringContaining('Switch to dark theme'));
        expect(document.documentElement.classList.contains('dark')).toBe(false);
        expect(localStorage.getItem('gigflow-theme')).toBe('light');
    });

    it('toggles to dark theme on click and updates DOM and localStorage', () => {
        render(<ThemeToggle />);
        
        const button = screen.getByRole('button');
        fireEvent.click(button);

        expect(document.documentElement.classList.contains('dark')).toBe(true);
        expect(localStorage.getItem('gigflow-theme')).toBe('dark');
        expect(document.querySelector('meta[name="color-scheme"]')?.getAttribute('content')).toBe('dark');
        expect(document.querySelector('meta[name="theme-color"]')?.getAttribute('content')).toBe('#090D16');
        expect(button).toHaveAttribute('aria-label', expect.stringContaining('Switch to light theme'));
    });

    it('toggles back to light theme on second click', () => {
        render(<ThemeToggle />);
        
        const button = screen.getByRole('button');
        fireEvent.click(button); // Switch to dark
        expect(document.documentElement.classList.contains('dark')).toBe(true);

        fireEvent.click(button); // Switch back to light
        expect(document.documentElement.classList.contains('dark')).toBe(false);
        expect(localStorage.getItem('gigflow-theme')).toBe('light');
        expect(document.querySelector('meta[name="color-scheme"]')?.getAttribute('content')).toBe('light');
        expect(document.querySelector('meta[name="theme-color"]')?.getAttribute('content')).toBe('#f8fafc');
    });

    it('initializes from pre-existing localStorage preference', () => {
        localStorage.setItem('gigflow-theme', 'dark');
        render(<ThemeToggle />);
        
        expect(document.documentElement.classList.contains('dark')).toBe(true);
        const button = screen.getByRole('button');
        expect(button).toHaveAttribute('aria-label', expect.stringContaining('Switch to light theme'));
    });

    it('synchronizes multiple ThemeToggle instances on the same page via custom events', () => {
        const { unmount } = render(
            <div>
                <ThemeToggle className="desktop-toggle" />
                <ThemeToggle className="mobile-toggle" />
            </div>
        );

        const buttons = screen.getAllByRole('button');
        expect(buttons).toHaveLength(2);
        const [desktopBtn, mobileBtn] = buttons;

        // Both start in light mode
        expect(desktopBtn).toHaveAttribute('aria-label', expect.stringContaining('Switch to dark theme'));
        expect(mobileBtn).toHaveAttribute('aria-label', expect.stringContaining('Switch to dark theme'));

        // Click desktop toggle to dark
        fireEvent.click(desktopBtn);

        // Both must be synchronized to dark
        expect(document.documentElement.classList.contains('dark')).toBe(true);
        expect(desktopBtn).toHaveAttribute('aria-label', expect.stringContaining('Switch to light theme'));
        expect(mobileBtn).toHaveAttribute('aria-label', expect.stringContaining('Switch to light theme'));

        // Click mobile toggle back to light
        fireEvent.click(mobileBtn);

        // Both must be synchronized back to light
        expect(document.documentElement.classList.contains('dark')).toBe(false);
        expect(desktopBtn).toHaveAttribute('aria-label', expect.stringContaining('Switch to dark theme'));
        expect(mobileBtn).toHaveAttribute('aria-label', expect.stringContaining('Switch to dark theme'));

        unmount();
    });

    it('gracefully tolerates localStorage errors without throwing', () => {
        const originalGetItem = localStorage.getItem;
        const originalSetItem = localStorage.setItem;

        // Mock localStorage throwing SecurityError (e.g., sandbox or private browsing)
        localStorage.getItem = vi.fn(() => {
            throw new Error('Access to localStorage denied');
        });
        localStorage.setItem = vi.fn(() => {
            throw new Error('Access to localStorage denied');
        });

        expect(() => {
            render(<ThemeToggle />);
        }).not.toThrow();

        const button = screen.getByRole('button');
        expect(button).toBeInTheDocument();

        // Toggling still functions and updates DOM classes
        expect(() => {
            fireEvent.click(button);
        }).not.toThrow();
        expect(document.documentElement.classList.contains('dark')).toBe(true);

        // Restore
        localStorage.getItem = originalGetItem;
        localStorage.setItem = originalSetItem;
    });

    it('synchronizes when receiving cross-tab storage event', () => {
        render(<ThemeToggle />);
        const button = screen.getByRole('button');
        expect(button).toHaveAttribute('aria-label', expect.stringContaining('Switch to dark theme'));

        // Simulate another tab switching theme to dark
        fireEvent(window, new StorageEvent('storage', {
            key: 'gigflow-theme',
            newValue: 'dark',
        }));

        expect(document.documentElement.classList.contains('dark')).toBe(true);
        expect(button).toHaveAttribute('aria-label', expect.stringContaining('Switch to light theme'));
    });
});

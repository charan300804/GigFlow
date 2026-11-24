import { BrowserRouter, Routes, Route, Navigate, Link, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { logout, loginSuccess } from './store/slices/authSlice';
import api from './api/axios';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import CreateGig from './pages/CreateGig';
import GigDetail from './pages/GigDetail';
import Dashboard from './pages/Dashboard';
import PrivateRoute from './components/PrivateRoute';
import socket from './socket';
import SmoothScroll from './components/SmoothScroll';
import InteractiveCanvasBackground from './components/InteractiveCanvasBackground';
import ShinyButton from './components/ShinyButton';
import ThemeToggle from './components/ThemeToggle';
import { 
  Bell, 
  X, 
  Menu, 
  Sparkles, 
  Compass, 
  LayoutDashboard, 
  LogOut, 
  PlusCircle, 
  ShieldCheck,
  CheckCircle,
  ExternalLink,
  Search,
  Calculator,
  Code2,
  Layers
} from 'lucide-react';

function NavigationBar({ isAuthenticated, user, handleLogout }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <>
      {/* Sleek Minimal Announcement Bar */}
      <div className="bg-[#FAF7F2] dark:bg-[#111218] border-b border-[#EAE2D5] dark:border-[#1E202C] py-1.5 px-4 text-center text-xs text-slate-600 dark:text-slate-400 font-normal flex items-center justify-center space-x-2">
        <span className="w-1.5 h-1.5 rounded-full bg-[#FF5A1F]" />
        <span>Zero platform commission on all verified contracts.</span>
        <a href="#fee-calculator" className="text-[#FF5A1F] dark:text-[#FF8958] font-medium hover:underline inline-flex items-center space-x-0.5 ml-1">
          <span>Compare fees</span>
          <span>→</span>
        </a>
      </div>

      <header className="sticky top-0 z-40 w-full px-4 sm:px-6 lg:px-8 pt-3 pb-2">
        <div className="max-w-7xl mx-auto rounded-2xl glass-panel px-5 py-2.5 shadow-[0_2px_12px_-2px_rgba(20,20,22,0.04)] dark:shadow-none flex items-center justify-between transition-all duration-200 border border-[#EAE2D5] dark:border-[#232634]">
          {/* Brand Logo */}
          <Link to="/" className="flex items-center space-x-2.5 group focus:outline-none flex-shrink-0">
            <div className="w-9 h-9 rounded-xl bg-[#FF5A1F] text-white flex items-center justify-center font-display font-extrabold text-base shadow-[0_2px_8px_rgba(255,90,31,0.25)] group-hover:scale-105 transition-transform">
              GF.
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-lg tracking-tight text-[#141416] dark:text-white leading-tight">
                GigFlow
              </span>
              <span className="text-[10px] uppercase font-mono tracking-widest text-slate-500 font-medium">
                Marketplace
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links (Minimal, Icon-Free, Professional) */}
          <nav className="hidden md:flex items-center space-x-6 text-xs sm:text-sm font-medium" aria-label="Main Navigation">
            <Link
              to="/"
              className={`transition-colors py-1 ${
                isActive('/')
                  ? 'text-[#FF5A1F] dark:text-[#FF8958] font-semibold'
                  : 'text-slate-600 dark:text-slate-400 hover:text-[#141416] dark:hover:text-white'
              }`}
            >
              Explore Gigs
            </Link>

            <a
              href="#how-it-works"
              className="text-slate-600 dark:text-slate-400 hover:text-[#141416] dark:hover:text-white transition-colors py-1"
            >
              How It Works
            </a>

            <a
              href="#fee-calculator"
              className="text-slate-600 dark:text-slate-400 hover:text-[#141416] dark:hover:text-white transition-colors py-1"
            >
              Fee Calculator
            </a>

            <a
              href="#scope-estimator"
              className="text-slate-600 dark:text-slate-400 hover:text-[#141416] dark:hover:text-white transition-colors py-1"
            >
              Scope Estimator
            </a>

            <a
              href="#comparison-matrix"
              className="text-slate-600 dark:text-slate-400 hover:text-[#141416] dark:hover:text-white transition-colors py-1"
            >
              Why GigFlow
            </a>

            {isAuthenticated && (
              <>
                <Link
                  to="/dashboard"
                  className={`transition-colors py-1 ${
                    isActive('/dashboard')
                      ? 'text-[#FF5A1F] dark:text-[#FF8958] font-semibold'
                      : 'text-slate-600 dark:text-slate-400 hover:text-[#141416] dark:hover:text-white'
                  }`}
                >
                  Dashboard
                </Link>

                {user?.role === 'client' && (
                  <Link
                    to="/gigs/create"
                    className="text-emerald-700 dark:text-emerald-400 hover:underline transition-colors py-1 font-semibold"
                  >
                    + Post Brief
                  </Link>
                )}
              </>
            )}
          </nav>

          {/* Right Action Cluster (Clean, Spacious, Uncluttered) */}
          <div className="hidden md:flex items-center space-x-3 flex-shrink-0">
            {/* Minimal Search Icon Trigger */}
            <a
              href="#explore-marketplace"
              className="p-2 rounded-xl text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white hover:bg-[#FAF7F2] dark:hover:bg-[#1C1E28] transition-colors"
              title="Search contracts (⌘K)"
              aria-label="Search contracts"
            >
              <Search className="w-4 h-4" />
            </a>

            {/* Theme Switcher */}
            <ThemeToggle />

            <div className="h-4 w-px bg-slate-200 dark:bg-slate-700 mx-1" />

            {isAuthenticated ? (
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-2 px-2.5 py-1 rounded-xl bg-[#FAF7F2] dark:bg-[#1C1E28] border border-[#EAE2D5] dark:border-[#2D3042]">
                  <div className="w-6 h-6 rounded-lg bg-[#FFEFE5] dark:bg-[#2A2C37] text-[#FF5A1F] dark:text-[#FF8958] flex items-center justify-center font-bold text-xs uppercase">
                    {user?.name?.charAt(0) || 'U'}
                  </div>
                  <span className="text-xs font-semibold text-[#141416] dark:text-white">
                    {user?.name}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleLogout}
                  aria-label="Log out"
                  className="p-2 rounded-xl text-slate-500 hover:text-rose-600 dark:text-slate-400 dark:hover:text-rose-400 transition-colors"
                  title="Logout"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <Link
                  to="/login"
                  className="text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-300 hover:text-[#141416] dark:hover:text-white transition-colors"
                >
                  Sign In
                </Link>
                <Link to="/register">
                  <ShinyButton variant="primary" className="!py-2 !px-4 !text-xs font-display">
                    Get Started
                  </ShinyButton>
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu & Theme Toggle */}
          <div className="md:hidden flex items-center space-x-2">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2.5 rounded-xl text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 focus:outline-none min-w-[44px] min-h-[44px] flex items-center justify-center"
              aria-label="Toggle navigation menu"
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {isMenuOpen && (
          <div className="md:hidden mt-2 p-4 rounded-2xl glass-panel shadow-sm dark:shadow-glass border border-[#EAE2D5] dark:border-slate-800 space-y-2 animate-in fade-in slide-in-from-top-4 duration-200">
            <Link
              to="/"
              onClick={() => setIsMenuOpen(false)}
              className="block px-4 py-2.5 rounded-xl text-xs font-display font-semibold text-slate-800 dark:text-slate-200 hover:bg-[#F5EFE6] dark:hover:bg-slate-800"
            >
              Explore Gigs
            </Link>
            <a
              href="#how-it-works"
              onClick={() => setIsMenuOpen(false)}
              className="block px-4 py-2.5 rounded-xl text-xs font-display font-semibold text-slate-800 dark:text-slate-200 hover:bg-[#F5EFE6] dark:hover:bg-slate-800"
            >
              How It Works
            </a>
            <a
              href="#fee-calculator"
              onClick={() => setIsMenuOpen(false)}
              className="block px-4 py-2.5 rounded-xl text-xs font-display font-semibold text-slate-800 dark:text-slate-200 hover:bg-[#F5EFE6] dark:hover:bg-slate-800"
            >
              Fee Calculator
            </a>
            <a
              href="#scope-estimator"
              onClick={() => setIsMenuOpen(false)}
              className="block px-4 py-2.5 rounded-xl text-xs font-display font-semibold text-slate-800 dark:text-slate-200 hover:bg-[#F5EFE6] dark:hover:bg-slate-800"
            >
              Scope Estimator
            </a>
            <a
              href="#comparison-matrix"
              onClick={() => setIsMenuOpen(false)}
              className="block px-4 py-2.5 rounded-xl text-xs font-display font-semibold text-slate-800 dark:text-slate-200 hover:bg-[#F5EFE6] dark:hover:bg-slate-800"
            >
              Why GigFlow
            </a>
            {isAuthenticated ? (
              <>
                <Link
                  to="/dashboard"
                  onClick={() => setIsMenuOpen(false)}
                  className="block px-4 py-2.5 rounded-xl text-xs font-display font-semibold text-slate-800 dark:text-slate-200 hover:bg-[#F5EFE6] dark:hover:bg-slate-800"
                >
                  Dashboard
                </Link>
                {user?.role === 'client' && (
                  <Link
                    to="/gigs/create"
                    onClick={() => setIsMenuOpen(false)}
                    className="block px-4 py-2.5 rounded-xl text-xs font-display font-semibold text-emerald-600 dark:text-emerald-400 hover:bg-[#F5EFE6] dark:hover:bg-slate-800"
                  >
                    + Post a Project Brief
                  </Link>
                )}
                <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between px-4 py-2">
                  <span className="text-xs text-slate-500 dark:text-slate-400">Signed in as {user?.name}</span>
                  <button
                    type="button"
                    onClick={() => {
                      setIsMenuOpen(false);
                      handleLogout();
                    }}
                    className="text-xs text-rose-600 dark:text-rose-400 font-semibold min-h-[44px] flex items-center px-2"
                  >
                    Logout
                  </button>
                </div>
              </>
            ) : (
              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-200 dark:border-slate-800">
                <Link
                  to="/login"
                  onClick={() => setIsMenuOpen(false)}
                  className="text-center py-2.5 rounded-xl text-xs font-display font-semibold text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-dark-800 border border-slate-200 dark:border-slate-700 min-h-[44px] flex items-center justify-center"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  onClick={() => setIsMenuOpen(false)}
                  className="text-center py-2.5 rounded-xl text-xs font-display font-bold text-white bg-[#FF5A1F] hover:bg-[#E04B14] min-h-[44px] flex items-center justify-center rounded-xl"
                >
                  Get Started
                </Link>
              </div>
            )}
          </div>
        )}
      </header>
    </>
  );
}

function App() {
  const dispatch = useDispatch();
  const { user, isAuthenticated } = useSelector((state) => state.auth);
  const [notification, setNotification] = useState(null);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);

  const handleLogout = async () => {
    try {
      await api.get('/auth/logout');
      dispatch(logout());
      window.location.href = '/login';
    } catch (err) {
      console.error('Logout failed:', err);
      dispatch(logout());
      window.location.href = '/login';
    }
  };

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await api.get('/auth/me');
        if (response.data.success) {
          dispatch(loginSuccess(response.data.data));
        }
      } catch (err) {
        console.log('No active session:', err.message);
      } finally {
        setIsCheckingAuth(false);
      }
    };
    checkAuth();
  }, [dispatch]);

  useEffect(() => {
    if (isAuthenticated && user) {
      socket.connect();
      socket.emit('join_user', user._id);

      socket.on('notification', (data) => {
        setNotification(data.message);
        setTimeout(() => setNotification(null), 5000);
      });
    }

    return () => {
      socket.off('notification');
      socket.disconnect();
    };
  }, [isAuthenticated, user]);

  if (isCheckingAuth) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 dark:bg-[#090d16] text-slate-900 dark:text-white">
        <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-600/20 border border-indigo-200 dark:border-indigo-500/40 flex items-center justify-center shadow-md dark:shadow-glow animate-pulse">
          <Sparkles className="w-6 h-6 text-indigo-600 dark:text-indigo-400 animate-spin" />
        </div>
        <p className="mt-4 font-mono text-xs tracking-wider text-slate-500 dark:text-slate-400 uppercase">
          Initializing GigFlow...
        </p>
      </div>
    );
  }

  return (
    <BrowserRouter>
      <SmoothScroll>
        <div className="min-h-screen text-slate-900 dark:text-slate-100 font-sans relative flex flex-col selection:bg-indigo-500 selection:text-white transition-colors duration-200">
          {/* Ambient 3D Interactive Canvas Background */}
          <InteractiveCanvasBackground />

          {/* Accessible Notification Toast Region (per modern-web-guidance) */}
          <div
            role="region"
            aria-label="Notifications"
            className="fixed top-24 right-4 z-50 pointer-events-none max-w-sm w-full px-4"
          >
            {notification && (
              <div
                role="status"
                aria-live="polite"
                className="pointer-events-auto bg-white/95 dark:bg-dark-900/95 border-l-4 border-indigo-500 text-slate-900 dark:text-slate-100 p-4 rounded-2xl shadow-xl dark:shadow-glow-lg animate-slide-in-right flex items-start justify-between border border-slate-200/90 dark:border-slate-700/80 backdrop-blur-xl"
              >
                <div className="flex items-start">
                  <div className="w-9 h-9 rounded-xl bg-indigo-50 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mr-3 flex-shrink-0 mt-0.5 border border-indigo-200 dark:border-indigo-500/30 shadow-sm dark:shadow-glow-sm">
                    <Bell className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-slate-900 dark:text-slate-100 text-sm">
                      Marketplace Notification
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5 leading-relaxed">
                      {notification}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setNotification(null)}
                  className="ml-3 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 rounded-lg p-1"
                  aria-label="Close notification"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          {/* Glassmorphic Navbar */}
          <NavigationBar
            isAuthenticated={isAuthenticated}
            user={user}
            handleLogout={handleLogout}
          />

          {/* Main Application Content */}
          <main className="flex-grow relative z-10">
            <Routes>
              {/* Public routes */}
              <Route path="/" element={<Home />} />
              <Route path="/gigs/:id" element={<GigDetail />} />
              <Route
                path="/login"
                element={isAuthenticated ? <Navigate to="/" replace /> : <Login />}
              />
              <Route
                path="/register"
                element={isAuthenticated ? <Navigate to="/" replace /> : <Register />}
              />

              {/* Protected routes */}
              <Route element={<PrivateRoute />}>
                <Route path="/gigs/create" element={<CreateGig />} />
                <Route path="/dashboard" element={<Dashboard />} />
              </Route>

              {/* Redirect unknown routes to home */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>

          {/* Modern Warm Editorial Footer */}
          <footer className="relative z-10 border-t border-[#EAE2D5] dark:border-[#232634] bg-[#FAF7F2]/95 dark:bg-[#0F1015]/95 backdrop-blur-md mt-24">
            <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
              {/* 4-Column Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-[#EAE2D5] dark:border-[#232634]">
                {/* Brand Column */}
                <div className="lg:col-span-2 space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-9 h-9 rounded-xl bg-[#FF5A1F] text-white flex items-center justify-center font-display font-bold text-base shadow-sm">
                      GF.
                    </div>
                    <span className="font-display font-extrabold text-xl tracking-tight text-[#141416] dark:text-white">
                      GigFlow
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-sm font-normal">
                    The modern marketplace connecting fast-moving product teams with exceptional software builders. Zero commission cuts, protected milestone escrow, and real-time communication.
                  </p>

                  <div className="pt-2">
                    <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/25 text-xs text-emerald-700 dark:text-emerald-300 font-medium">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      <span>All Platform Systems Operational</span>
                    </div>
                  </div>
                </div>

                {/* Marketplace Column */}
                <div className="space-y-3">
                  <h4 className="font-display font-bold text-xs uppercase tracking-wider text-[#141416] dark:text-white">
                    Marketplace
                  </h4>
                  <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400">
                    <li>
                      <Link to="/" className="hover:text-[#FF5A1F] dark:hover:text-[#FF8958] transition-colors">
                        Browse Open Gigs
                      </Link>
                    </li>
                    <li>
                      <Link to="/gigs/create" className="hover:text-[#FF5A1F] dark:hover:text-[#FF8958] transition-colors">
                        Post a Job Brief
                      </Link>
                    </li>
                    <li>
                      <Link to="/dashboard" className="hover:text-[#FF5A1F] dark:hover:text-[#FF8958] transition-colors">
                        Manage Bids & Contracts
                      </Link>
                    </li>
                    <li>
                      <Link to="/register" className="hover:text-[#FF5A1F] dark:hover:text-[#FF8958] transition-colors">
                        Join as Freelance Developer
                      </Link>
                    </li>
                  </ul>
                </div>

                {/* Trust & Safety Column */}
                <div className="space-y-3">
                  <h4 className="font-display font-bold text-xs uppercase tracking-wider text-[#141416] dark:text-white">
                    Trust & Guarantees
                  </h4>
                  <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400">
                    <li className="flex items-center space-x-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                      <span>100% Milestone Protection</span>
                    </li>
                    <li className="flex items-center space-x-1.5">
                      <CheckCircle className="w-3.5 h-3.5 text-[#FF5A1F] dark:text-[#FF8958]" />
                      <span>0% Platform Commission Fee</span>
                    </li>
                    <li>
                      <span>Verified Client Accounts</span>
                    </li>
                    <li>
                      <span>Real-Time Socket Updates</span>
                    </li>
                  </ul>
                </div>

                {/* Company & Support Column */}
                <div className="space-y-3">
                  <h4 className="font-display font-bold text-xs uppercase tracking-wider text-[#141416] dark:text-white">
                    Company
                  </h4>
                  <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400">
                    <li>
                      <span className="text-slate-500">About GigFlow</span>
                    </li>
                    <li>
                      <span className="text-slate-500">How It Works</span>
                    </li>
                    <li>
                      <span className="text-slate-500">Terms of Service</span>
                    </li>
                    <li>
                      <span className="text-slate-500">Privacy Policy</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Bottom Copyright Bar */}
              <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
                <p>
                  &copy; {new Date().getFullYear()} GigFlow. The direct freelance marketplace for elite software builders.
                </p>
                <div className="flex items-center space-x-4">
                  <span>WCAG 2.1 AA Compliant</span>
                  <span>•</span>
                  <span>Protected Escrow</span>
                  <span>•</span>
                  <span>Direct Contracts</span>
                </div>
              </div>
            </div>
          </footer>
        </div>
      </SmoothScroll>
    </BrowserRouter>
  );
}

export default App;

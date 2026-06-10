import { BrowserRouter, Routes, Route, Navigate, Link } from 'react-router-dom';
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

function App() {
  const dispatch = useDispatch();
  const { user, isAuthenticated } = useSelector((state) => state.auth);
  const [notification, setNotification] = useState(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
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
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <BrowserRouter>
      <div className="bg-gray-50 text-gray-900 min-h-screen font-sans relative flex flex-col">
        {/* Notification Toast */}
        {notification && (
          <div className="fixed top-20 right-4 bg-white border-l-4 border-primary-500 text-gray-800 px-6 py-4 rounded-r shadow-xl z-50 animate-slide-in-right flex items-center">
            <span className="text-2xl mr-3">🎉</span>
            <div>
              <h4 className="font-bold text-primary-600">Great News!</h4>
              <p className="text-sm">{notification}</p>
            </div>
          </div>
        )}

        {/* Glassmorphism Navbar */}
        <nav className="sticky top-0 z-40 w-full backdrop-blur-lg bg-white/70 border-b border-white/20 shadow-sm transition-all duration-300">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex-shrink-0 flex items-center">
                <Link to="/" className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary-600 to-secondary-500 hover:opacity-80 transition-opacity">
                  GigFlow
                </Link>
              </div>

              {/* Desktop Menu */}
              <div className="hidden md:flex space-x-8 items-center">
                <Link to="/" className="text-gray-600 hover:text-primary-600 font-medium transition-colors">Find Work</Link>
                {isAuthenticated ? (
                  <>
                    <Link to="/dashboard" className="text-gray-600 hover:text-primary-600 font-medium transition-colors">Dashboard</Link>
                    <div className="flex items-center space-x-4 ml-4">
                      <span className="text-sm text-gray-500">Hi, {user?.name}</span>
                      <button
                        onClick={handleLogout}
                        className="bg-white text-primary-600 border border-primary-200 hover:bg-primary-50 px-4 py-2 rounded-full text-sm font-medium transition-all shadow-sm hover:shadow"
                      >
                        Logout
                      </button>
                    </div>
                  </>
                ) : (
                  <div className="flex items-center space-x-4">
                    <Link to="/login" className="text-gray-600 hover:text-primary-600 font-medium transition-colors">Login</Link>
                    <Link to="/register" className="bg-primary-600 text-white hover:bg-primary-700 px-5 py-2.5 rounded-full text-sm font-medium transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5">
                      Join Now
                    </Link>
                  </div>
                )}
              </div>

              {/* Mobile menu button */}
              <div className="md:hidden flex items-center">
                <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-gray-600 hover:text-primary-600 focus:outline-none">
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    {isMenuOpen ? (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    ) : (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                    )}
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden bg-white/95 backdrop-blur-xl border-b border-gray-100 absolute w-full">
              <div className="px-4 pt-2 pb-4 space-y-2 shadow-lg">
                <Link to="/" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-primary-600 hover:bg-gray-50">Find Work</Link>
                {isAuthenticated ? (
                  <>
                    <Link to="/dashboard" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-primary-600 hover:bg-gray-50">Dashboard</Link>
                    <button onClick={handleLogout} className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-red-600 hover:bg-red-50">Logout</button>
                  </>
                ) : (
                  <>
                    <Link to="/login" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-primary-600 hover:bg-gray-50">Login</Link>
                    <Link to="/register" className="block px-3 py-2 rounded-md text-base font-medium text-primary-600 hover:bg-primary-50">Join Now</Link>
                  </>
                )}
              </div>
            </div>
          )}
        </nav>

        <main className="flex-grow">
          <Routes>
            {/* Public routes - only login and register */}
            <Route path="/login" element={isAuthenticated ? <Navigate to="/" replace /> : <Login />} />
            <Route path="/register" element={isAuthenticated ? <Navigate to="/" replace /> : <Register />} />

            {/* All other routes require authentication */}
            <Route element={<PrivateRoute />}>
              <Route path="/" element={<Home />} />
              <Route path="/gigs/:id" element={<GigDetail />} />
              <Route path="/gigs/create" element={<CreateGig />} />
              <Route path="/dashboard" element={<Dashboard />} />
            </Route>

            {/* Redirect unknown routes to home */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        <footer className="bg-white border-t border-gray-200 mt-auto">
          <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
            <p className="text-center text-gray-400 text-sm">
              &copy; {new Date().getFullYear()} GigFlow. All rights reserved.
            </p>
          </div>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;

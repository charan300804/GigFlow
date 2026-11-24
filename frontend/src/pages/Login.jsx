import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { loginStart, loginSuccess, loginFailure } from '../store/slices/authSlice';
import api from '../api/axios';
import SpotlightCard from '../components/SpotlightCard';
import ShinyButton from '../components/ShinyButton';
import { Mail, Lock, Eye, EyeOff, Sparkles, LogIn, ArrowRight } from 'lucide-react';

const Login = () => {
    const [formData, setFormData] = useState({
        email: '',
        password: '',
    });
    const [showPassword, setShowPassword] = useState(false);

    const { loading, error, isAuthenticated } = useSelector((state) => state.auth);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    useEffect(() => {
        if (isAuthenticated) {
            navigate('/');
        }
    }, [isAuthenticated, navigate]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        dispatch(loginStart());
        try {
            const response = await api.post('/auth/login', formData);
            dispatch(loginSuccess(response.data.user));
            navigate('/');
        } catch (err) {
            const errorMessage = err.response?.data?.error || err.response?.data?.message || 'Login failed';
            dispatch(loginFailure(errorMessage));
        }
    };

    return (
        <div className="min-h-[calc(100vh-5rem)] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 relative z-10">
            <SpotlightCard className="max-w-md w-full p-8 sm:p-10 border border-slate-200/90 dark:border-slate-800 shadow-xl dark:shadow-glass">
                {/* Header */}
                <div className="text-center mb-8">
                    <div className="inline-flex w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-600 to-violet-500 p-[1px] mb-4 shadow-sm dark:shadow-glow">
                        <div className="w-full h-full bg-white dark:bg-dark-900 rounded-[15px] flex items-center justify-center">
                            <Sparkles className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
                        </div>
                    </div>
                    <h2 className="font-display text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                        Welcome Back
                    </h2>
                    <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                        Sign in to authenticate and access your contract console
                    </p>
                </div>

                {error && (
                    <div id="login-error" role="alert" className="bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/80 p-4 rounded-xl mb-6">
                        <p className="text-xs sm:text-sm font-medium text-rose-700 dark:text-rose-300">{error}</p>
                    </div>
                )}

                <form className="space-y-5" onSubmit={handleSubmit} noValidate={false}>
                    <div>
                        <label htmlFor="login-email" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                            Email address
                        </label>
                        <div className="relative rounded-xl shadow-sm">
                            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 dark:text-slate-500">
                                <Mail className="w-4 h-4" />
                            </div>
                            <input
                                id="login-email"
                                name="email"
                                type="email"
                                required
                                autoComplete="username"
                                spellCheck="false"
                                autoCapitalize="none"
                                aria-invalid={error ? 'true' : 'false'}
                                aria-describedby={error ? 'login-error' : undefined}
                                className="bg-white dark:bg-dark-900 border border-slate-300 dark:border-slate-700/80 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 rounded-xl block w-full pl-10 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                                placeholder="developer@gigflow.io"
                                value={formData.email}
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    <div>
                        <label htmlFor="login-password" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                            Password
                        </label>
                        <div className="relative rounded-xl shadow-sm">
                            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 dark:text-slate-500">
                                <Lock className="w-4 h-4" />
                            </div>
                            <input
                                id="login-password"
                                name="password"
                                type={showPassword ? 'text' : 'password'}
                                required
                                autoComplete="current-password"
                                aria-invalid={error ? 'true' : 'false'}
                                aria-describedby={error ? 'login-error' : undefined}
                                className="bg-white dark:bg-dark-900 border border-slate-300 dark:border-slate-700/80 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 rounded-xl block w-full pl-10 pr-10 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                                placeholder="••••••••"
                                value={formData.password}
                                onChange={handleChange}
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 focus:outline-none"
                                aria-label={showPassword ? 'Hide password' : 'Show password'}
                            >
                                {showPassword ? (
                                    <EyeOff className="w-4 h-4" />
                                ) : (
                                    <Eye className="w-4 h-4" />
                                )}
                            </button>
                        </div>
                    </div>

                    <div className="flex items-center justify-between text-xs pt-1">
                        <label className="flex items-center text-slate-600 dark:text-slate-400 cursor-pointer">
                            <input
                                id="remember-me"
                                name="remember-me"
                                type="checkbox"
                                className="w-4 h-4 rounded bg-white dark:bg-dark-900 border-slate-300 dark:border-slate-700 text-indigo-600 focus:ring-indigo-500"
                            />
                            <span className="ml-2">Remember authentication</span>
                        </label>
                        <a href="#" className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors">
                            Forgot password?
                        </a>
                    </div>

                    <div className="pt-2">
                        <ShinyButton
                            type="submit"
                            variant="primary"
                            disabled={loading}
                            className="w-full py-3.5 text-sm"
                            icon={LogIn}
                        >
                            {loading ? 'Authenticating Credentials...' : 'Authenticate & Enter'}
                        </ShinyButton>
                    </div>
                </form>

                <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-800 text-center">
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                        Don't have an account yet?{' '}
                        <Link to="/register" className="font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors inline-flex items-center">
                            Register now <ArrowRight className="w-3 h-3 ml-1" />
                        </Link>
                    </p>
                </div>
            </SpotlightCard>
        </div>
    );
};

export default Login;

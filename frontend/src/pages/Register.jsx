import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { registerStart, registerSuccess, registerFailure } from '../store/slices/authSlice';
import api from '../api/axios';
import SpotlightCard from '../components/SpotlightCard';
import ShinyButton from '../components/ShinyButton';
import { 
  User, 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  Briefcase, 
  Building2, 
  Sparkles, 
  UserPlus, 
  ArrowRight,
  ShieldCheck 
} from 'lucide-react';

const Register = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        role: 'freelancer'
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
        dispatch(registerStart());
        try {
            const response = await api.post('/auth/register', formData);
            dispatch(registerSuccess(response.data.user));
            navigate('/');
        } catch (err) {
            const errorMessage = err.response?.data?.error || err.response?.data?.message || 'Registration failed';
            dispatch(registerFailure(errorMessage));
        }
    };

    return (
        <div className="min-h-[calc(100vh-5rem)] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 relative z-10">
            <SpotlightCard className="max-w-lg w-full p-8 sm:p-10 border border-slate-200/90 dark:border-slate-800 shadow-xl dark:shadow-glass">
                {/* Header */}
                <div className="text-center mb-8">
                    <div className="inline-flex w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-cyan-400 p-[1px] mb-4 shadow-sm dark:shadow-glow">
                        <div className="w-full h-full bg-white dark:bg-dark-900 rounded-[15px] flex items-center justify-center">
                            <Sparkles className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
                        </div>
                    </div>
                    <h2 className="font-display text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                        Create Account
                    </h2>
                    <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                        Join the next-generation marketplace for developers and teams
                    </p>
                </div>

                {error && (
                    <div id="register-error" role="alert" className="bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/80 p-4 rounded-xl mb-6">
                        <p className="text-xs sm:text-sm font-medium text-rose-700 dark:text-rose-300">{error}</p>
                    </div>
                )}

                <form className="space-y-5" onSubmit={handleSubmit} noValidate={false}>
                    {/* Role Selection */}
                    <div>
                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
                            Select Account Purpose
                        </label>
                        <div className="grid grid-cols-2 gap-3" role="group" aria-label="Select role">
                            <button
                                type="button"
                                aria-pressed={formData.role === 'freelancer'}
                                onClick={() => setFormData({ ...formData, role: 'freelancer' })}
                                className={`p-4 rounded-xl text-center transition-all flex flex-col items-center justify-center focus:outline-none focus:ring-2 focus:ring-indigo-500 border ${
                                    formData.role === 'freelancer'
                                        ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-500/15 text-indigo-700 dark:text-white shadow-sm dark:shadow-glow-sm'
                                        : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-dark-900/60 hover:border-slate-300 dark:hover:border-slate-700 text-slate-600 dark:text-slate-400'
                                }`}
                            >
                                <Briefcase className={`w-5 h-5 mb-2 ${formData.role === 'freelancer' ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-400 dark:text-slate-500'}`} />
                                <div className="font-display font-bold text-sm">Find Work</div>
                                <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">As a Developer</div>
                            </button>
                            <button
                                type="button"
                                aria-pressed={formData.role === 'client'}
                                onClick={() => setFormData({ ...formData, role: 'client' })}
                                className={`p-4 rounded-xl text-center transition-all flex flex-col items-center justify-center focus:outline-none focus:ring-2 focus:ring-indigo-500 border ${
                                    formData.role === 'client'
                                        ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-500/15 text-indigo-700 dark:text-white shadow-sm dark:shadow-glow-sm'
                                        : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-dark-900/60 hover:border-slate-300 dark:hover:border-slate-700 text-slate-600 dark:text-slate-400'
                                }`}
                            >
                                <Building2 className={`w-5 h-5 mb-2 ${formData.role === 'client' ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-400 dark:text-slate-500'}`} />
                                <div className="font-display font-bold text-sm">Hire Talent</div>
                                <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">As an Employer</div>
                            </button>
                        </div>
                    </div>

                    {/* Name */}
                    <div>
                        <label htmlFor="register-name" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                            Full Name
                        </label>
                        <div className="relative rounded-xl shadow-sm">
                            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 dark:text-slate-500">
                                <User className="w-4 h-4" />
                            </div>
                            <input
                                id="register-name"
                                name="name"
                                type="text"
                                required
                                autoComplete="name"
                                aria-invalid={error ? 'true' : 'false'}
                                aria-describedby={error ? 'register-error' : undefined}
                                className="bg-white dark:bg-dark-900 border border-slate-300 dark:border-slate-700/80 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 rounded-xl block w-full pl-10 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                                placeholder="Alexander Vance"
                                value={formData.name}
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    {/* Email */}
                    <div>
                        <label htmlFor="register-email" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                            Email address
                        </label>
                        <div className="relative rounded-xl shadow-sm">
                            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 dark:text-slate-500">
                                <Mail className="w-4 h-4" />
                            </div>
                            <input
                                id="register-email"
                                name="email"
                                type="email"
                                required
                                autoComplete="email"
                                spellCheck="false"
                                autoCapitalize="none"
                                aria-invalid={error ? 'true' : 'false'}
                                aria-describedby={error ? 'register-error' : undefined}
                                className="bg-white dark:bg-dark-900 border border-slate-300 dark:border-slate-700/80 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 rounded-xl block w-full pl-10 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                                placeholder="alex@techcorp.io"
                                value={formData.email}
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    {/* Password */}
                    <div>
                        <label htmlFor="register-password" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                            Password
                        </label>
                        <div className="relative rounded-xl shadow-sm">
                            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 dark:text-slate-500">
                                <Lock className="w-4 h-4" />
                            </div>
                            <input
                                id="register-password"
                                name="password"
                                type={showPassword ? 'text' : 'password'}
                                required
                                minLength="6"
                                autoComplete="new-password"
                                aria-invalid={error ? 'true' : 'false'}
                                aria-describedby="password-hint"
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
                        <p id="password-hint" className="mt-1 text-[11px] text-slate-500">Minimum 6 characters with mixed security</p>
                    </div>

                    <div className="pt-2">
                        <ShinyButton
                            type="submit"
                            variant="primary"
                            disabled={loading}
                            className="w-full py-3.5 text-sm"
                            icon={UserPlus}
                        >
                            {loading ? 'Creating Account & Encrypting...' : 'Create Account'}
                        </ShinyButton>
                    </div>
                </form>

                <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-800 text-center">
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                        Already have an account?{' '}
                        <Link to="/login" className="font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors inline-flex items-center">
                            Sign In here <ArrowRight className="w-3 h-3 ml-1" />
                        </Link>
                    </p>
                </div>
            </SpotlightCard>
        </div>
    );
};

export default Register;

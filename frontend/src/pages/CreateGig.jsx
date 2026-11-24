import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { createGigStart, createGigSuccess, createGigFailure } from '../store/slices/gigSlice';
import api from '../api/axios';
import SpotlightCard from '../components/SpotlightCard';
import ShinyButton from '../components/ShinyButton';
import GigCard from '../components/GigCard';
import { 
  PlusCircle, 
  Sparkles, 
  CheckCircle2, 
  Lightbulb, 
  Eye, 
  ShieldCheck 
} from 'lucide-react';

const CreateGig = () => {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        budget: '',
    });

    const { loading, error } = useSelector((state) => state.gigs);
    const { user } = useSelector((state) => state.auth);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        dispatch(createGigStart());
        try {
            const response = await api.post('/gigs', formData);
            dispatch(createGigSuccess(response.data.data));
            navigate('/');
        } catch (err) {
            const errorMessage = err.response?.data?.error || err.response?.data?.message || 'Failed to create gig';
            dispatch(createGigFailure(errorMessage));
        }
    };

    // Live preview object based solely on user input
    const previewGig = {
        _id: 'preview',
        title: formData.title.trim() || 'Your Project Title Will Appear Here',
        description: formData.description.trim() || 'Enter your detailed project requirements, deliverables, and technical criteria above to preview how your gig card looks.',
        budget: formData.budget || 0,
        ownerId: {
            name: user?.name || 'Client',
        },
        createdAt: new Date().toISOString(),
        status: 'open',
    };

    return (
        <div className="min-h-screen py-10 px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto space-y-8">
                {/* Header */}
                <div className="pb-6 border-b border-[#EAE2D5] dark:border-[#232634]">
                    <div className="flex items-center space-x-2 px-3.5 py-1 rounded-full bg-[#FFF9F5] dark:bg-[#1C1E28] border border-[#FED7C3] dark:border-[#2D3042] text-xs text-[#FF5A1F] dark:text-[#FF8958] font-display font-semibold w-fit mb-3">
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>PUBLISH A JOB BRIEF</span>
                    </div>
                    <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#141416] dark:text-white tracking-tight">
                        Post a New Project Brief
                    </h1>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 font-normal">
                        Detail your technical specifications and receive transparent proposals from verified talent.
                    </p>
                </div>

                {error && (
                    <div role="alert" className="bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/80 p-4 rounded-xl text-rose-700 dark:text-rose-300 text-sm">
                        {error}
                    </div>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    {/* Left Column: Form */}
                    <div className="lg:col-span-7">
                        <SpotlightCard className="p-8 border border-slate-200/90 dark:border-slate-800 shadow-xl dark:shadow-glass">
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div>
                                    <div className="flex justify-between items-center mb-1.5">
                                        <label htmlFor="gig-title" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                                            Gig Title
                                        </label>
                                        <span className="text-[11px] text-slate-400 dark:text-slate-500 font-mono">{formData.title.length}/100</span>
                                    </div>
                                    <input
                                        id="gig-title"
                                        type="text"
                                        name="title"
                                        maxLength={100}
                                        placeholder="e.g. Senior React & Three.js Developer for 3D Product Configurator"
                                        value={formData.title}
                                        onChange={handleChange}
                                        className="bg-white dark:bg-dark-900 border border-slate-300 dark:border-slate-700/80 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 rounded-xl block w-full px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                                        required
                                    />
                                </div>

                                <div>
                                    <div className="flex justify-between items-center mb-1.5">
                                        <label htmlFor="gig-description" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                                            Project Description & Milestones
                                        </label>
                                        <span className="text-[11px] text-slate-400 dark:text-slate-500 font-mono">{formData.description.length}/1000</span>
                                    </div>
                                    <textarea
                                        id="gig-description"
                                        name="description"
                                        rows={6}
                                        maxLength={1000}
                                        placeholder="Detail the deliverables, architecture expectations, tech stack requirements, milestone timelines, and screening criteria..."
                                        value={formData.description}
                                        onChange={handleChange}
                                        className="bg-white dark:bg-dark-900 border border-slate-300 dark:border-slate-700/80 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 rounded-xl block w-full p-4 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all resize-y leading-relaxed"
                                        required
                                    />
                                </div>

                                <div>
                                    <label htmlFor="gig-budget" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                                        Total Escrow Budget ($ USD)
                                    </label>
                                    <div className="relative rounded-xl shadow-sm">
                                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 font-semibold sm:text-sm">
                                            $
                                        </div>
                                        <input
                                            id="gig-budget"
                                            type="number"
                                            name="budget"
                                            min="1"
                                            step="1"
                                            inputMode="numeric"
                                            placeholder="750"
                                            value={formData.budget}
                                            onChange={handleChange}
                                            className="bg-white dark:bg-dark-900 border border-slate-300 dark:border-slate-700/80 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 rounded-xl block w-full pl-8 pr-12 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                                            required
                                        />
                                        <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none text-xs text-slate-400 dark:text-slate-500 font-mono">
                                            USD
                                        </div>
                                    </div>
                                    <p className="mt-1.5 text-[11px] text-slate-500 flex items-center">
                                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 mr-1" />
                                        Funds remain safely in escrow until you approve final deliverables.
                                    </p>
                                </div>

                                <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
                                    <ShinyButton
                                        type="submit"
                                        variant="primary"
                                        disabled={loading}
                                        className="w-full py-4 text-base"
                                        icon={PlusCircle}
                                    >
                                        {loading ? 'Publishing to Marketplace Block...' : 'Publish Gig to Marketplace'}
                                    </ShinyButton>
                                </div>
                            </form>
                        </SpotlightCard>
                    </div>

                    {/* Right Column: Live Card Preview & Best Practices */}
                    <div className="lg:col-span-5 space-y-6">
                        <div>
                            <div className="flex items-center space-x-2 text-xs font-mono text-indigo-600 dark:text-indigo-400 font-semibold mb-3">
                                <Eye className="w-4 h-4" />
                                <span>LIVE MARKETPLACE PREVIEW</span>
                            </div>
                            <div className="max-w-md mx-auto lg:max-w-none">
                                <GigCard gig={previewGig} />
                            </div>
                        </div>

                        {/* Best Practices Advice Card */}
                        <SpotlightCard className="p-6 border border-slate-200/90 dark:border-slate-800">
                            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center mb-3">
                                <Lightbulb className="w-4 h-4 text-amber-500 dark:text-amber-400 mr-2" />
                                Tips for Attracting Elite Talent
                            </h3>
                            <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                                <li className="flex items-start">
                                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 mr-2 mt-0.5 flex-shrink-0" />
                                    <span>Explicitly list required libraries, frameworks, and Node/React versions.</span>
                                </li>
                                <li className="flex items-start">
                                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 mr-2 mt-0.5 flex-shrink-0" />
                                    <span>Define concrete milestones (e.g. Prototype, Testing, Handover).</span>
                                </li>
                                <li className="flex items-start">
                                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 mr-2 mt-0.5 flex-shrink-0" />
                                    <span>Competitive budgets receive 3.8x more bids within the first 2 hours.</span>
                                </li>
                            </ul>
                        </SpotlightCard>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CreateGig;

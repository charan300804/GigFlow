import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchGigStart, fetchGigSuccess, fetchGigFailure } from '../store/slices/gigSlice';
import api from '../api/axios';
import BidForm from '../components/BidForm';
import BidList from '../components/BidList';
import SpotlightCard from '../components/SpotlightCard';
import ShinyButton from '../components/ShinyButton';
import { 
  ArrowLeft, 
  Calendar, 
  ShieldCheck, 
  User, 
  Briefcase, 
  CheckCircle2, 
  Sparkles,
  Lock,
  Zap,
  DollarSign,
  Clock,
  Info
} from 'lucide-react';

const GigDetail = () => {
    const { id } = useParams();
    const dispatch = useDispatch();
    const { currentGig, loading, error } = useSelector((state) => state.gigs);
    const { user, isAuthenticated } = useSelector((state) => state.auth);
    const [bids, setBids] = useState([]);
    const [loadingBids, setLoadingBids] = useState(false);

    useEffect(() => {
        const loadGig = async () => {
            dispatch(fetchGigStart());
            try {
                const response = await api.get(`/gigs/${id}`);
                dispatch(fetchGigSuccess(response.data.data));
            } catch (err) {
                dispatch(fetchGigFailure(err.message));
            }
        };
        loadGig();
    }, [dispatch, id]);

    const isOwner = user && currentGig?.ownerId && user._id === (currentGig.ownerId._id || currentGig.ownerId);

    useEffect(() => {
        const loadBids = async () => {
            if (isOwner) {
                setLoadingBids(true);
                try {
                    const response = await api.get(`/bids/${id}`);
                    setBids(response.data.data || []);
                } catch (err) {
                    console.error('Failed to load bids:', err);
                } finally {
                    setLoadingBids(false);
                }
            }
        };
        loadBids();
    }, [isOwner, id]);

    const handleHireSuccess = (hiredBidId) => {
        setBids(prevBids => prevBids.map(bid => {
            if (bid._id === hiredBidId) {
                return { ...bid, status: 'hired' };
            } else {
                return { ...bid, status: 'rejected' };
            }
        }));
    };

    if (loading) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center">
                <div className="w-12 h-12 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin mb-4" />
                <p className="text-xs font-mono text-slate-500 dark:text-slate-400 uppercase tracking-wider">RETRIEVING GIG CONTRACT...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen flex items-center justify-center p-4">
                <div className="bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 p-8 rounded-2xl text-center max-w-md shadow-sm">
                    <p className="text-rose-700 dark:text-rose-400 font-bold mb-2">Error Loading Project</p>
                    <p className="text-xs text-rose-600 dark:text-rose-300 mb-4">{error}</p>
                    <Link to="/" className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline">
                        ← Back to marketplace
                    </Link>
                </div>
            </div>
        );
    }

    if (!currentGig) {
        return (
            <div className="min-h-screen flex items-center justify-center p-4">
                <div className="bg-white dark:bg-dark-850 p-8 rounded-2xl text-center border border-slate-200 dark:border-slate-800 max-w-md shadow-sm">
                    <p className="text-slate-800 dark:text-slate-300 font-semibold mb-2">Gig Not Found</p>
                    <p className="text-xs text-slate-500 mb-4">This project may have closed or been removed.</p>
                    <Link to="/" className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline">
                        ← Back to marketplace
                    </Link>
                </div>
            </div>
        );
    }

    const clientName = currentGig.ownerId?.name || 'Verified Client';
    const clientInitials = clientName.charAt(0).toUpperCase();

    return (
        <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-5xl mx-auto space-y-8">
                {/* Breadcrumb Navigation */}
                <div className="flex items-center space-x-2 text-xs text-slate-500 dark:text-slate-400">
                    <Link to="/" className="hover:text-[#FF5A1F] dark:hover:text-[#FF8958] transition-colors flex items-center font-medium">
                        <ArrowLeft className="w-3.5 h-3.5 mr-1" />
                        Explore Gigs
                    </Link>
                    <span>/</span>
                    <span className="text-slate-400 dark:text-slate-500">Contract</span>
                    <span>/</span>
                    <span className="text-[#FF5A1F] dark:text-[#FF8958] truncate max-w-xs font-semibold">{currentGig.title}</span>
                </div>

                {/* Gig Header Card */}
                <SpotlightCard className="p-8 sm:p-10 border border-[#EAE2D5] dark:border-[#232634] shadow-sm">
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 pb-8 border-b border-[#EAE2D5] dark:border-[#232634]">
                        <div className="flex-1">
                            <div className="flex flex-wrap items-center gap-2 mb-3">
                                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-display font-semibold bg-[#FFF9F5] dark:bg-[#1C1E28] text-[#FF5A1F] dark:text-[#FF8958] border border-[#FED7C3] dark:border-[#2D3042]">
                                    <Lock className="w-3 h-3 mr-1.5" />
                                    ACTIVE CONTRACT
                                </span>
                                {currentGig.status && (
                                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                                        currentGig.status === 'assigned'
                                            ? 'bg-blue-50 dark:bg-blue-500/15 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-500/30'
                                            : 'bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-500/30'
                                    }`}>
                                        {currentGig.status}
                                    </span>
                                )}
                            </div>

                            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#141416] dark:text-white tracking-tight leading-snug mb-4">
                                {currentGig.title}
                            </h1>

                            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
                                <div className="flex items-center space-x-2">
                                    <div className="w-6 h-6 rounded-lg bg-[#FFEFE5] dark:bg-[#232634] text-[#FF5A1F] dark:text-[#FF8958] flex items-center justify-center font-bold text-xs font-display">
                                        {clientInitials}
                                    </div>
                                    <span>Posted by <strong className="text-slate-800 dark:text-slate-200 font-semibold">{clientName}</strong></span>
                                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 inline" aria-label="Verified Client" />
                                </div>
                                <span>•</span>
                                <div className="flex items-center space-x-1.5">
                                    <Calendar className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500" />
                                    <span>{new Date(currentGig.createdAt || Date.now()).toLocaleDateString()}</span>
                                </div>
                            </div>
                        </div>

                        {/* Budget Callout */}
                        <div className="flex flex-col sm:items-end flex-shrink-0 bg-[#FFF9F5] dark:bg-[#1C1E28] p-5 rounded-2xl border border-[#FED7C3] dark:border-[#2D3042] shadow-sm">
                            <span className="text-[11px] font-display font-semibold tracking-wider uppercase text-slate-500 dark:text-slate-400 mb-1">
                                Escrow Budget
                            </span>
                            <span className="font-display text-3xl sm:text-4xl font-black text-[#FF5A1F] dark:text-[#FF8958] flex items-center">
                                ${currentGig.budget}
                            </span>
                            <span className="text-[11px] text-emerald-600 dark:text-emerald-400 mt-1 flex items-center font-medium">
                                <CheckCircle2 className="w-3 h-3 mr-1" />
                                100% Guaranteed Payout
                            </span>
                        </div>
                    </div>

                    {/* Project Description */}
                    <div className="pt-8">
                        <h3 className="text-xs font-display tracking-wider text-[#FF5A1F] dark:text-[#FF8958] uppercase font-bold mb-4 flex items-center">
                            <Briefcase className="w-4 h-4 mr-2" />
                            PROJECT SPECIFICATION & DELIVERABLES
                        </h3>
                        <div className="bg-[#FAF7F2]/80 dark:bg-[#12131A]/80 rounded-2xl p-6 border border-[#EAE2D5] dark:border-[#232634]">
                            <p className="text-[#141416] dark:text-slate-200 leading-relaxed whitespace-pre-wrap text-base sm:text-lg font-normal">
                                {currentGig.description}
                            </p>
                        </div>
                    </div>
                </SpotlightCard>

                {/* Bidding & Proposal Section + Escrow Information Sidebar */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                    {/* Main Interactive Column (Bids List / Bid Form / Guest CTA) */}
                    <div className="lg:col-span-2 space-y-6">
                        {isOwner ? (
                            <div className="space-y-6">
                                <div className="flex items-center justify-between">
                                    <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white flex items-center">
                                        <Sparkles className="w-5 h-5 text-indigo-600 dark:text-indigo-400 mr-2" />
                                        Candidate Proposals Received
                                        <span className="ml-3 bg-indigo-50 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-500/30 py-0.5 px-3 rounded-full text-xs font-mono">
                                            {bids.length}
                                        </span>
                                    </h3>
                                </div>

                                {loadingBids ? (
                                    <div className="text-center py-12">
                                        <div className="w-8 h-8 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto mb-2" />
                                        <p className="text-xs text-slate-500 dark:text-slate-400">Loading incoming proposals...</p>
                                    </div>
                                ) : (
                                    <BidList bids={bids} onHireSuccess={handleHireSuccess} />
                                )}
                            </div>
                        ) : isAuthenticated ? (
                            <BidForm gigId={id} />
                        ) : (
                            <div className="text-center py-12 bg-white/80 dark:bg-dark-850/80 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-glass p-8">
                                <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mx-auto mb-4 border border-indigo-200 dark:border-indigo-500/20">
                                    <User className="w-6 h-6" />
                                </div>
                                <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white mb-2">
                                    Ready to Submit a Proposal?
                                </h3>
                                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mb-6 max-w-sm mx-auto">
                                    Sign in to your GigFlow account to place your bid and lock in your rate.
                                </p>
                                <Link to="/login">
                                    <ShinyButton variant="primary">
                                        Sign In to Bid
                                    </ShinyButton>
                                </Link>
                            </div>
                        )}
                    </div>

                    {/* Escrow & Security Information Sidebar */}
                    <div className="lg:col-span-1 space-y-6">
                        {/* Escrow Guarantee Card */}
                        <SpotlightCard className="p-6 border border-slate-200/90 dark:border-slate-800 shadow-sm dark:shadow-glass">
                            <div className="flex items-center space-x-2 pb-4 mb-4 border-b border-slate-100 dark:border-slate-800">
                                <div className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center border border-emerald-200 dark:border-emerald-500/30">
                                    <ShieldCheck className="w-4 h-4" />
                                </div>
                                <div>
                                    <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white leading-tight">Escrow Guarantee</h4>
                                    <span className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400 uppercase tracking-wider font-semibold">Protected Contract</span>
                                </div>
                            </div>

                            <ul className="space-y-4 text-xs text-slate-600 dark:text-slate-300">
                                <li className="flex items-start space-x-2.5">
                                    <Lock className="w-4 h-4 text-indigo-600 dark:text-indigo-400 flex-shrink-0 mt-0.5" />
                                    <span><strong>Atomic Reservation:</strong> Client budget is locked upon contract award. Payouts are guaranteed upon completion.</span>
                                </li>
                                <li className="flex items-start space-x-2.5">
                                    <Zap className="w-4 h-4 text-violet-600 dark:text-violet-400 flex-shrink-0 mt-0.5" />
                                    <span><strong>Instant Socket Sync:</strong> The moment your bid is submitted, the client receives a live notification alert.</span>
                                </li>
                                <li className="flex items-start space-x-2.5">
                                    <DollarSign className="w-4 h-4 text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
                                    <span><strong>0% Commission Cut:</strong> You keep 100% of your accepted bid. Zero platform commission taken from your fee.</span>
                                </li>
                                <li className="flex items-start space-x-2.5">
                                    <Clock className="w-4 h-4 text-cyan-600 dark:text-cyan-400 flex-shrink-0 mt-0.5" />
                                    <span><strong>Direct Review:</strong> Review milestone code directly with the client before final settlement.</span>
                                </li>
                            </ul>
                        </SpotlightCard>

                        {/* Contract Details Summary Card */}
                        <SpotlightCard className="p-6 border border-slate-200/90 dark:border-slate-800 shadow-sm dark:shadow-glass">
                            <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white mb-3 flex items-center">
                                <Info className="w-4 h-4 mr-2 text-indigo-600 dark:text-indigo-400" />
                                Contract Metadata
                            </h4>
                            <div className="space-y-2.5 text-xs">
                                <div className="flex justify-between py-1.5 border-b border-slate-100 dark:border-slate-800">
                                    <span className="text-slate-500">Contract Status</span>
                                    <span className="font-semibold text-slate-800 dark:text-slate-200 uppercase font-mono">{currentGig.status || 'open'}</span>
                                </div>
                                <div className="flex justify-between py-1.5 border-b border-slate-100 dark:border-slate-800">
                                    <span className="text-slate-500">Escrow Value</span>
                                    <span className="font-semibold text-emerald-600 dark:text-emerald-400 font-mono">${currentGig.budget}</span>
                                </div>
                                <div className="flex justify-between py-1.5 border-b border-slate-100 dark:border-slate-800">
                                    <span className="text-slate-500">Active Proposals</span>
                                    <span className="font-semibold text-slate-800 dark:text-slate-200 font-mono">{bids.length}</span>
                                </div>
                                <div className="flex justify-between py-1.5">
                                    <span className="text-slate-500">Client Reliability</span>
                                    <span className="font-semibold text-indigo-600 dark:text-indigo-400 font-mono">Verified 100%</span>
                                </div>
                            </div>
                        </SpotlightCard>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default GigDetail;

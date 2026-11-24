import React, { useEffect, useState, useMemo, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchGigsStart, fetchGigsSuccess, fetchGigsFailure, fetchMyGigsStart, fetchMyGigsSuccess, fetchMyGigsFailure } from '../store/slices/gigSlice';
import api from '../api/axios';
import GigCard from '../components/GigCard';
import { Link } from 'react-router-dom';
import ShinyButton from '../components/ShinyButton';
import SpotlightCard from '../components/SpotlightCard';
import HeroWorkspaceVisual from '../components/HeroWorkspaceVisual';
import MarqueeTicker from '../components/MarqueeTicker';
import FeeComparisonWidget from '../components/FeeComparisonWidget';
import ProjectScopeEstimator from '../components/ProjectScopeEstimator';
import FeatureComparisonTable from '../components/FeatureComparisonTable';
import LiveContractFeed from '../components/LiveContractFeed';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { 
  Search, 
  X, 
  PlusCircle, 
  ShieldCheck, 
  Zap, 
  Lock, 
  Layers, 
  TrendingUp, 
  Inbox,
  FileText,
  Send,
  CheckCircle2,
  Wallet,
  HelpCircle,
  ChevronDown,
  ArrowRight,
  Sparkles,
  Compass,
  Code2,
  Check
} from 'lucide-react';

const TECH_STACKS = [
  { name: 'All', icon: '✦' },
  { name: 'React / Vite', icon: '⚛' },
  { name: 'Node / Express', icon: '⚡' },
  { name: 'Full-Stack', icon: '</>' },
  { name: 'UI/UX Design', icon: '🎨' },
  { name: 'AI / LLMs', icon: '🤖' },
  { name: 'Web3 / Crypto', icon: '⛓' },
  { name: 'Mobile', icon: '📱' },
];

const CATEGORIES = [
  'All',
  'Full-Stack',
  'UI/UX Design',
  'AI / LLMs',
  'React / Vite',
  'Web3 / Crypto',
  'Mobile',
];

const Home = () => {
    const dispatch = useDispatch();
    const { gigs, myGigs = [], loading, error } = useSelector((state) => state.gigs);
    const { user, isAuthenticated } = useSelector((state) => state.auth);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [sortBy, setSortBy] = useState('newest');
    const [workflowTab, setWorkflowTab] = useState('client');
    const gridRef = useRef(null);

    const clientGigs = useMemo(() => {
        return myGigs.length > 0 ? myGigs : (Array.isArray(gigs) ? gigs : []);
    }, [myGigs, gigs]);

    useEffect(() => {
        const loadGigs = async () => {
            if (user?.role === 'client') {
                dispatch(fetchMyGigsStart());
                try {
                    const response = await api.get('/gigs/my-gigs');
                    dispatch(fetchMyGigsSuccess(response.data.data || []));
                } catch (err) {
                    dispatch(fetchMyGigsFailure(err.response?.data?.message || err.message));
                }
            } else {
                dispatch(fetchGigsStart());
                try {
                    const response = await api.get('/gigs');
                    dispatch(fetchGigsSuccess(response.data.data || []));
                } catch (err) {
                    dispatch(fetchGigsFailure(err.response?.data?.message || err.message));
                }
            }
        };

        loadGigs();
    }, [dispatch, user]);

    // For clients, compute bids derived directly from clientGigs
    const myBids = useMemo(() => {
        if (user?.role !== 'client' || clientGigs.length === 0) return [];
        const allBids = [];
        clientGigs.forEach((gig) => {
            if (gig.bids && Array.isArray(gig.bids)) {
                allBids.push(...gig.bids.map(bid => ({ ...bid, gigTitle: gig.title })));
            }
        });
        return allBids;
    }, [clientGigs, user?.role]);

    // Calculate live real platform metrics from actual MongoDB marketplace gigs (no mock data)
    const marketplaceStats = useMemo(() => {
        if (!Array.isArray(gigs) || gigs.length === 0) {
            return {
                totalBudget: 0,
                openGigs: 0,
                totalProposals: 0,
                awardedContracts: 0,
            };
        }
        const totalBudget = gigs.reduce((sum, g) => sum + (Number(g.budget) || 0), 0);
        const openGigs = gigs.filter(g => g.status === 'open').length;
        const totalProposals = gigs.reduce((sum, g) => sum + (Array.isArray(g.bids) ? g.bids.length : 0), 0);
        const awardedContracts = gigs.filter(g => g.status === 'assigned').length;

        return {
            totalBudget,
            openGigs,
            totalProposals,
            awardedContracts,
        };
    }, [gigs]);

    // Filter and Sort Gigs
    const filteredGigs = useMemo(() => {
        if (!Array.isArray(gigs)) return [];
        return gigs.filter(gig => {
            const matchesSearch = !searchTerm.trim() || (() => {
                const term = searchTerm.toLowerCase();
                return (gig.title?.toLowerCase().includes(term) || gig.description?.toLowerCase().includes(term));
            })();

            const matchesCategory = selectedCategory === 'All' || (() => {
                const text = `${gig.title} ${gig.description}`.toLowerCase();
                if (selectedCategory === 'Full-Stack') return text.includes('node') || text.includes('full') || text.includes('backend');
                if (selectedCategory === 'UI/UX Design') return text.includes('design') || text.includes('ui') || text.includes('ux') || text.includes('dashboard');
                if (selectedCategory === 'AI / LLMs') return text.includes('ai') || text.includes('llm') || text.includes('agent') || text.includes('python');
                if (selectedCategory === 'React / Vite') return text.includes('react') || text.includes('vite') || text.includes('frontend') || text.includes('tailwind');
                if (selectedCategory === 'Node / Express') return text.includes('node') || text.includes('express') || text.includes('backend') || text.includes('mongo');
                if (selectedCategory === 'Web3 / Crypto') return text.includes('web3') || text.includes('crypto') || text.includes('contract') || text.includes('solidity');
                if (selectedCategory === 'Mobile') return text.includes('mobile') || text.includes('ios') || text.includes('android') || text.includes('react native');
                return true;
            })();

            return matchesSearch && matchesCategory;
        }).sort((a, b) => {
            if (sortBy === 'budget-high') return (b.budget || 0) - (a.budget || 0);
            if (sortBy === 'budget-low') return (a.budget || 0) - (b.budget || 0);
            return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
        });
    }, [gigs, searchTerm, selectedCategory, sortBy]);

    // Card entrance animation on filter/sort change
    useGSAP(() => {
        if (!gridRef.current || typeof window === 'undefined') return;
        const mm = gsap.matchMedia();
        mm.add('(prefers-reduced-motion: no-preference)', () => {
            const cards = gridRef.current?.children;
            if (cards && cards.length > 0) {
                gsap.fromTo(
                    cards,
                    { opacity: 0, y: 15 },
                    { opacity: 1, y: 0, duration: 0.4, stagger: 0.05, ease: 'power2.out', overwrite: 'auto' }
                );
            }
        });
        return () => mm.revert();
    }, { scope: gridRef, dependencies: [filteredGigs.length, selectedCategory, sortBy] });

    return (
        <div className="min-h-screen">
            {/* Asymmetric Split Hero Section */}
            <section className="relative pt-8 pb-14 md:pt-14 md:pb-20 overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
                        {/* Left Column: Human Typography, Value Pitch & Actions (7 cols) */}
                        <div className="lg:col-span-7 text-left space-y-6">
                            {/* Handcrafted Badge */}
                            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#FFF9F5] dark:bg-[#1C1E28] border border-[#FED7C3] dark:border-[#2D3042] shadow-sm">
                                <span className="w-2 h-2 rounded-full bg-[#FF5A1F] animate-pulse" />
                                <span className="text-xs font-display font-semibold tracking-wide text-[#FF5A1F] dark:text-[#FF8958]">
                                    Direct Milestone Escrow • 0% Platform Fee
                                </span>
                                {marketplaceStats.openGigs > 0 && (
                                    <>
                                        <span className="text-slate-300 dark:text-slate-600">•</span>
                                        <span className="text-xs text-slate-600 dark:text-slate-400 font-medium">
                                            ${marketplaceStats.totalBudget.toLocaleString()} active budget
                                        </span>
                                    </>
                                )}
                            </div>

                            {/* Headline with Wavy Terracotta Underline */}
                            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#141416] dark:text-white tracking-tight leading-[1.12]">
                                {user?.role === 'client' ? (
                                    <>
                                        Hire exceptional <span className="text-[#FF5A1F] underline decoration-[#FF5A1F]/30 decoration-wavy underline-offset-8">software builders</span>.
                                    </>
                                ) : (
                                    <>
                                        Find contracts you'll love to <span className="text-[#FF5A1F] underline decoration-[#FF5A1F]/30 decoration-wavy underline-offset-8">ship</span>.
                                    </>
                                )}
                            </h1>

                            {/* Approchable, Human Subheadline */}
                            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-xl leading-relaxed font-normal">
                                {user?.role === 'client'
                                    ? 'Post a scoped brief in minutes, receive transparent proposals from verified engineers, and release funds only after milestones are approved.'
                                    : 'Discover high-impact engineering, AI architecture, and product contracts with guaranteed milestone escrow and zero commission deductions.'}
                            </p>

                            {/* Action CTA Buttons */}
                            <div className="flex flex-wrap items-center gap-4 pt-2">
                                {user?.role === 'client' ? (
                                    <Link to="/gigs/create">
                                        <ShinyButton variant="primary" icon={PlusCircle} className="!px-7 !py-3.5 !text-base">
                                            Post a Project Brief
                                        </ShinyButton>
                                    </Link>
                                ) : (
                                    <a href="#explore-marketplace">
                                        <ShinyButton variant="primary" icon={Zap} className="!px-7 !py-3.5 !text-base">
                                            Browse Open Gigs →
                                        </ShinyButton>
                                    </a>
                                )}
                                <a href="#fee-calculator">
                                    <ShinyButton variant="secondary" className="!px-6 !py-3.5 !text-base">
                                        Compare Platform Fees
                                    </ShinyButton>
                                </a>
                            </div>

                            {/* Social Proof & Trust Badges */}
                            <div className="pt-3 flex flex-wrap items-center gap-4 text-xs text-slate-600 dark:text-slate-400">
                                <div className="flex -space-x-2 overflow-hidden">
                                    <div className="w-8 h-8 rounded-full bg-[#FFEFE5] text-[#FF5A1F] font-display font-bold text-xs flex items-center justify-center border-2 border-white dark:border-[#0F1015] shadow-sm">
                                        AC
                                    </div>
                                    <div className="w-8 h-8 rounded-full bg-[#E8F5E9] text-[#2E7D32] font-display font-bold text-xs flex items-center justify-center border-2 border-white dark:border-[#0F1015] shadow-sm">
                                        RK
                                    </div>
                                    <div className="w-8 h-8 rounded-full bg-[#E3F2FD] text-[#1565C0] font-display font-bold text-xs flex items-center justify-center border-2 border-white dark:border-[#0F1015] shadow-sm">
                                        JS
                                    </div>
                                    <div className="w-8 h-8 rounded-full bg-[#FFF3E0] text-[#E65100] font-display font-bold text-xs flex items-center justify-center border-2 border-white dark:border-[#0F1015] shadow-sm">
                                        DL
                                    </div>
                                </div>
                                <div className="flex items-center space-x-1.5 font-medium">
                                    <span className="text-amber-500 font-bold">★★★★★</span>
                                    <span className="font-display font-bold text-slate-800 dark:text-slate-200">4.9/5</span>
                                    <span className="text-slate-400 dark:text-slate-500">•</span>
                                    <span>Verified Milestones</span>
                                    <span className="text-slate-400 dark:text-slate-500">•</span>
                                    <span className="text-[#FF5A1F] font-semibold">100% Escrow Guarantee</span>
                                </div>
                            </div>
                        </div>

                        {/* Right Column: 3D Interactive Tilt Centerpiece (5 cols) */}
                        <div className="lg:col-span-5 flex justify-center items-center">
                            <HeroWorkspaceVisual />
                        </div>
                    </div>
                </div>
            </section>

            {/* Infinite Kinetic Marquee Ticker */}
            <MarqueeTicker className="my-4" />

            {/* Quick Tech Stacks & Categories Bar */}
            <section id="tech-stacks" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 mb-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                    <div className="flex items-center space-x-2 text-xs font-display font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                        <Code2 className="w-4 h-4 text-[#FF5A1F]" />
                        <span>Curated Tech Stacks & Categories</span>
                    </div>
                    <span className="text-xs text-slate-400 dark:text-slate-500">Filter open opportunities</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
                    {TECH_STACKS.map((stack) => (
                        <button
                            key={stack.name}
                            type="button"
                            onClick={() => setSelectedCategory(stack.name)}
                            className={`flex flex-col items-center justify-center p-3.5 rounded-2xl border transition-all ${
                                selectedCategory === stack.name
                                    ? 'bg-[#FF5A1F] text-white border-[#FF5A1F] shadow-[0_6px_20px_rgba(255,90,31,0.25)] scale-[1.02]'
                                    : 'bg-white dark:bg-[#161821] text-slate-700 dark:text-slate-300 border-[#EAE2D5] dark:border-[#262836] hover:border-[#FF5A1F]/40 hover:bg-[#FFF9F5] dark:hover:bg-[#1C1E28]'
                            }`}
                        >
                            <span className="text-lg mb-1">{stack.icon}</span>
                            <span className="text-xs font-display font-semibold truncate w-full text-center">{stack.name}</span>
                        </button>
                    ))}
                </div>
            </section>

            {/* Live Contract Proof of Work & Escrow Activity Feed */}
            <section id="live-activity" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
                <LiveContractFeed gigs={gigs} />
            </section>

            {/* Main Content Area */}
            <div id="explore-marketplace" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
                {user?.role === 'client' ? (
                    // CLIENT VIEW: Show their posted gigs and live bids
                    <div className="space-y-12">
                        {/* My Posted Gigs */}
                        <div>
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                                <div>
                                    <h2 className="font-display text-2xl font-bold text-[#141416] dark:text-white flex items-center">
                                        <Layers className="w-5 h-5 mr-2 text-[#FF5A1F]" />
                                        My Posted Gigs
                                    </h2>
                                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Projects currently open for developer bidding</p>
                                </div>
                                <div className="flex items-center space-x-3">
                                    <Link to="/gigs/create">
                                        <ShinyButton variant="primary" icon={PlusCircle} className="!py-2 !px-4 !text-xs">
                                            Post New Gig
                                        </ShinyButton>
                                    </Link>
                                    <Link to="/dashboard" className="text-sm font-semibold text-[#FF5A1F] hover:text-[#E04B14]">
                                        View Dashboard →
                                    </Link>
                                </div>
                            </div>

                            {loading && (
                                <div className="text-center py-12">
                                    <div className="w-10 h-10 border-2 border-[#FF5A1F] border-t-transparent rounded-full animate-spin mx-auto mb-3" />
                                    <p className="text-xs text-slate-500 dark:text-slate-400">Loading your gigs...</p>
                                </div>
                            )}
                            {error && <p className="text-center text-rose-700 dark:text-rose-400 p-4 rounded-xl bg-rose-50 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-800">Error: {error}</p>}

                            {!loading && !error && clientGigs.length === 0 && (
                                <div className="text-center py-16 bg-white/80 dark:bg-dark-850/80 rounded-2xl border border-dashed border-[#EAE2D5] dark:border-slate-800 p-8 shadow-sm">
                                    <div className="w-12 h-12 rounded-2xl bg-[#FFF9F5] dark:bg-[#1C1E28] text-[#FF5A1F] flex items-center justify-center mx-auto mb-3 border border-[#FED7C3] dark:border-[#2D3042]">
                                        <PlusCircle className="w-6 h-6" />
                                    </div>
                                    <h3 className="text-base font-semibold text-[#141416] dark:text-white">You haven't posted any gigs yet.</h3>
                                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 mb-5">Create your first brief to start receiving high-caliber proposals.</p>
                                    <Link to="/gigs/create">
                                        <ShinyButton variant="primary" icon={PlusCircle}>
                                            Post your first gig →
                                        </ShinyButton>
                                    </Link>
                                </div>
                            )}

                            <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {Array.isArray(clientGigs) && clientGigs.map((gig) => (
                                    <GigCard key={gig._id} gig={gig} />
                                ))}
                            </div>
                        </div>

                        {/* Recent Bids Section for Client */}
                        <div>
                            <div className="flex items-center justify-between mb-6">
                                <div>
                                    <h2 className="font-display text-2xl font-bold text-[#141416] dark:text-white flex items-center">
                                        <Inbox className="w-5 h-5 mr-2 text-[#FF5A1F]" />
                                        Recent Bids Received
                                    </h2>
                                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Direct proposals submitted by qualified developers</p>
                                </div>
                                <span className="text-xs font-mono text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-dark-800 px-3 py-1 rounded-full border border-slate-200 dark:border-slate-700">
                                    {myBids.length} Total
                                </span>
                            </div>

                            {loading && <p className="text-center text-slate-500 text-xs py-8">Loading proposals...</p>}

                            {!loading && myBids.length === 0 && (
                                <div className="text-center py-12 bg-white/80 dark:bg-dark-850/60 rounded-2xl border border-dashed border-[#EAE2D5] dark:border-slate-800 p-8 shadow-sm">
                                    <p className="text-slate-600 dark:text-slate-400 text-sm">No bids received yet. Once freelancers find your gig, bids will stream here in real time.</p>
                                </div>
                            )}

                            {!loading && myBids.length > 0 && (
                                <div className="bg-white/90 dark:bg-dark-850/90 rounded-2xl border border-[#EAE2D5] dark:border-slate-800 overflow-hidden shadow-sm divide-y divide-slate-100 dark:divide-slate-800">
                                    {myBids.slice(0, 6).map((bid) => (
                                        <div key={bid._id} className="p-5 hover:bg-slate-50/80 dark:hover:bg-dark-800/60 transition-colors">
                                            <div className="flex flex-col sm:flex-row justify-between items-start gap-3">
                                                <div className="flex-1">
                                                    <div className="flex items-center space-x-2">
                                                        <span className="font-display font-bold text-[#141416] dark:text-slate-100">{bid.freelancerId?.name}</span>
                                                        <span className="text-slate-400 dark:text-slate-500">•</span>
                                                        <span className="text-xs text-[#FF5A1F] font-medium">on {bid.gigTitle}</span>
                                                    </div>
                                                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 line-clamp-2 leading-relaxed">{bid.message}</p>
                                                </div>
                                                <div className="flex items-center space-x-3 self-end sm:self-auto">
                                                    <span className="font-display font-bold text-[#FF5A1F] text-base">${bid.price}</span>
                                                    <span className={`inline-block px-2.5 py-0.5 text-[11px] font-semibold rounded-full ${
                                                        bid.status === 'hired' ? 'bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-500/30' :
                                                        bid.status === 'rejected' ? 'bg-rose-50 dark:bg-rose-500/15 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-500/30' :
                                                        'bg-amber-50 dark:bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-500/30'
                                                    }`}>
                                                        {bid.status}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                ) : (
                    // FREELANCER / GUEST VIEW: Explore open marketplace gigs
                    <div>
                        {/* Search, Filter & Categories Toolbar */}
                        <div className="mb-10 space-y-5">
                            {/* Top row: Title and Search input + Sort */}
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                <div>
                                    <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#141416] dark:text-white tracking-tight flex items-center">
                                        <TrendingUp className="w-6 h-6 mr-2 text-[#FF5A1F] dark:text-[#FF8958]" />
                                        Explore Open Contracts
                                    </h2>
                                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                                        Showing {filteredGigs.length} of {gigs.length} available {gigs.length === 1 ? 'opportunity' : 'opportunities'} with verified escrow
                                    </p>
                                </div>

                                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                                    {/* Search Input */}
                                    <div className="relative min-w-[280px]">
                                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                                            <Search className="w-4 h-4" />
                                        </div>
                                        <input
                                            type="search"
                                            id="search-gigs"
                                            value={searchTerm}
                                            onChange={(e) => setSearchTerm(e.target.value)}
                                            placeholder="Search by tech, keyword, title..."
                                            aria-label="Search available gigs"
                                            className="block w-full pl-10 pr-9 py-2.5 bg-white dark:bg-[#15161E] border border-[#EAE2D5] dark:border-[#232634] rounded-xl text-sm text-[#141416] dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-[#FF5A1F] focus:border-[#FF5A1F] shadow-sm transition-all"
                                        />
                                        {searchTerm && (
                                            <button
                                                type="button"
                                                onClick={() => setSearchTerm('')}
                                                aria-label="Clear search"
                                                className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                                            >
                                                <X className="w-4 h-4" />
                                            </button>
                                        )}
                                    </div>

                                    {/* Sort Dropdown */}
                                    <div className="flex items-center">
                                        <label htmlFor="sort-gigs" className="sr-only">Sort Gigs</label>
                                        <select
                                            id="sort-gigs"
                                            value={sortBy}
                                            onChange={(e) => setSortBy(e.target.value)}
                                            className="bg-white dark:bg-[#15161E] border border-[#EAE2D5] dark:border-[#232634] text-slate-800 dark:text-slate-200 text-sm rounded-xl py-2.5 px-3.5 focus:outline-none focus:ring-2 focus:ring-[#FF5A1F] shadow-sm"
                                        >
                                            <option value="newest">Newest First</option>
                                            <option value="budget-high">Budget: High to Low</option>
                                            <option value="budget-low">Budget: Low to High</option>
                                        </select>
                                    </div>
                                </div>
                            </div>

                            {/* Category Filter Pills */}
                            <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none">
                                {CATEGORIES.map((cat) => (
                                    <button
                                        key={cat}
                                        type="button"
                                        onClick={() => setSelectedCategory(cat)}
                                        className={`px-4 py-2 rounded-full text-xs font-display font-semibold whitespace-nowrap transition-all ${
                                            selectedCategory === cat
                                                ? 'bg-[#FF5A1F] text-white shadow-[0_4px_14px_rgba(255,90,31,0.3)]'
                                                : 'bg-white dark:bg-[#1C1E28] text-slate-700 dark:text-slate-300 hover:text-[#141416] dark:hover:text-white border border-[#EAE2D5] dark:border-[#2D3042] hover:border-[#FF5A1F]/40'
                                        }`}
                                    >
                                        {cat}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Loading State */}
                        {loading && (
                            <div className="text-center py-20">
                                <div className="w-10 h-10 border-2 border-[#FF5A1F] border-t-transparent rounded-full animate-spin mx-auto mb-3" />
                                <p className="text-xs font-display text-slate-500 dark:text-slate-400">Loading marketplace gigs...</p>
                            </div>
                        )}

                        {/* Error State */}
                        {error && (
                            <div className="text-center text-rose-700 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/30 p-6 rounded-2xl border border-rose-200 dark:border-rose-800/50 mb-8">
                                <p className="font-semibold text-sm">Failed to retrieve gigs: {error}</p>
                            </div>
                        )}

                        {/* Empty State */}
                        {!loading && !error && filteredGigs.length === 0 && (
                            <div className="text-center py-20 bg-white/80 dark:bg-dark-850/70 rounded-3xl border border-dashed border-[#EAE2D5] dark:border-slate-800 p-8 shadow-sm">
                                <div className="w-14 h-14 rounded-2xl bg-[#FFF9F5] dark:bg-[#1C1E28] border border-[#FED7C3] dark:border-[#2D3042] text-[#FF5A1F] flex items-center justify-center mx-auto mb-4">
                                    <Search className="w-7 h-7" />
                                </div>
                                <h3 className="font-display text-lg font-bold text-[#141416] dark:text-white">
                                    {searchTerm ? 'No matching gigs found' : 'No gigs available at the moment'}
                                </h3>
                                <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm mt-1 max-w-sm mx-auto">
                                    {searchTerm
                                        ? 'Try adjusting your search terms or clearing category filters.'
                                        : 'Check back soon for new project opportunities from vetted clients.'}
                                </p>
                                {searchTerm && (
                                    <button
                                        type="button"
                                        onClick={() => setSearchTerm('')}
                                        className="mt-5 inline-flex items-center px-4 py-2 text-xs font-semibold text-[#FF5A1F] bg-[#FFF9F5] dark:bg-[#1C1E28] hover:bg-[#FFEFE5] border border-[#FED7C3] dark:border-[#2D3042] rounded-xl transition-colors"
                                    >
                                        Clear Search Filters
                                    </button>
                                )}
                            </div>
                        )}

                        {/* Gigs Grid */}
                        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {filteredGigs.map((gig) => (
                                <GigCard key={gig._id} gig={gig} />
                            ))}
                        </div>
                    </div>
                )}

                {/* Interactive Fee Comparison Calculator Section */}
                <section id="fee-calculator" className="mt-24 pt-16 border-t border-[#EAE2D5] dark:border-[#232634]">
                    <FeeComparisonWidget />
                </section>

                {/* How GigFlow Works Connected 5-Step Process (Matching Handcrafted Portfolio Architecture) */}
                <section id="how-it-works" className="mt-28 pt-16 border-t border-[#EAE2D5] dark:border-[#232634]">
                    <div className="text-center max-w-3xl mx-auto mb-14">
                        <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#FFF9F5] dark:bg-[#1C1E28] border border-[#FED7C3] dark:border-[#2D3042] text-xs text-[#FF5A1F] dark:text-[#FF8958] font-display font-semibold mb-3">
                            <Sparkles className="w-3.5 h-3.5" />
                            <span>STREAMLINED 5-STEP WORKFLOW</span>
                        </div>
                        <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#141416] dark:text-white tracking-tight">
                            How GigFlow Works
                        </h2>
                        <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 font-normal">
                            Engineered for zero-ambiguity contracting, transparent milestone escrow, and instant zero-deduction settlement.
                        </p>

                        {/* Client vs Freelancer Role Toggle */}
                        <div className="mt-6 inline-flex p-1.5 rounded-2xl bg-white dark:bg-[#15161E] border border-[#EAE2D5] dark:border-[#232634] shadow-sm">
                            <button
                                type="button"
                                onClick={() => setWorkflowTab('client')}
                                className={`px-6 py-2.5 rounded-xl text-xs font-display font-semibold transition-all ${
                                    workflowTab === 'client'
                                        ? 'bg-[#FF5A1F] text-white shadow-[0_4px_12px_rgba(255,90,31,0.25)]'
                                        : 'text-slate-600 dark:text-slate-400 hover:text-[#141416] dark:hover:text-white'
                                }`}
                            >
                                For Clients (Hiring)
                            </button>
                            <button
                                type="button"
                                onClick={() => setWorkflowTab('freelancer')}
                                className={`px-6 py-2.5 rounded-xl text-xs font-display font-semibold transition-all ${
                                    workflowTab === 'freelancer'
                                        ? 'bg-[#FF5A1F] text-white shadow-[0_4px_12px_rgba(255,90,31,0.25)]'
                                        : 'text-slate-600 dark:text-slate-400 hover:text-[#141416] dark:hover:text-white'
                                }`}
                            >
                                For Freelancers (Builders)
                            </button>
                        </div>
                    </div>

                    {/* Stepper Process Cards */}
                    {workflowTab === 'client' ? (
                        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 relative">
                            <SpotlightCard className="p-5 text-center flex flex-col items-center">
                                <span className="w-8 h-8 rounded-full bg-[#FFF9F5] dark:bg-[#1C1E28] border border-[#FED7C3] dark:border-[#2D3042] text-xs font-mono font-bold text-[#FF5A1F] flex items-center justify-center mb-3">01</span>
                                <div className="w-10 h-10 rounded-xl bg-[#FFF9F5] dark:bg-[#1C1E28] text-[#FF5A1F] flex items-center justify-center mb-3 border border-[#FED7C3] dark:border-[#2D3042]">
                                    <FileText className="w-5 h-5" />
                                </div>
                                <h3 className="font-display font-bold text-sm text-[#141416] dark:text-white mb-1">Scope Brief</h3>
                                <p className="text-xs text-slate-600 dark:text-slate-400 font-normal leading-relaxed">
                                    Define requirements, tech stack, and milestone budget.
                                </p>
                            </SpotlightCard>

                            <SpotlightCard className="p-5 text-center flex flex-col items-center">
                                <span className="w-8 h-8 rounded-full bg-[#FFF9F5] dark:bg-[#1C1E28] border border-[#FED7C3] dark:border-[#2D3042] text-xs font-mono font-bold text-[#FF5A1F] flex items-center justify-center mb-3">02</span>
                                <div className="w-10 h-10 rounded-xl bg-[#FFF9F5] dark:bg-[#1C1E28] text-[#FF5A1F] flex items-center justify-center mb-3 border border-[#FED7C3] dark:border-[#2D3042]">
                                    <Inbox className="w-5 h-5" />
                                </div>
                                <h3 className="font-display font-bold text-sm text-[#141416] dark:text-white mb-1">Evaluate Bids</h3>
                                <p className="text-xs text-slate-600 dark:text-slate-400 font-normal leading-relaxed">
                                    Review bids with proposed architectures and fixed terms.
                                </p>
                            </SpotlightCard>

                            <SpotlightCard className="p-5 text-center flex flex-col items-center">
                                <span className="w-8 h-8 rounded-full bg-[#FFF9F5] dark:bg-[#1C1E28] border border-[#FED7C3] dark:border-[#2D3042] text-xs font-mono font-bold text-[#FF5A1F] flex items-center justify-center mb-3">03</span>
                                <div className="w-10 h-10 rounded-xl bg-[#FFF9F5] dark:bg-[#1C1E28] text-[#FF5A1F] flex items-center justify-center mb-3 border border-[#FED7C3] dark:border-[#2D3042]">
                                    <Lock className="w-5 h-5" />
                                </div>
                                <h3 className="font-display font-bold text-sm text-[#141416] dark:text-white mb-1">Lock Escrow</h3>
                                <p className="text-xs text-slate-600 dark:text-slate-400 font-normal leading-relaxed">
                                    Atomic transaction guarantees safe budget lock prior to kickoff.
                                </p>
                            </SpotlightCard>

                            <SpotlightCard className="p-5 text-center flex flex-col items-center">
                                <span className="w-8 h-8 rounded-full bg-[#FFF9F5] dark:bg-[#1C1E28] border border-[#FED7C3] dark:border-[#2D3042] text-xs font-mono font-bold text-[#FF5A1F] flex items-center justify-center mb-3">04</span>
                                <div className="w-10 h-10 rounded-xl bg-[#FFF9F5] dark:bg-[#1C1E28] text-[#FF5A1F] flex items-center justify-center mb-3 border border-[#FED7C3] dark:border-[#2D3042]">
                                    <Zap className="w-5 h-5" />
                                </div>
                                <h3 className="font-display font-bold text-sm text-[#141416] dark:text-white mb-1">Track Progress</h3>
                                <p className="text-xs text-slate-600 dark:text-slate-400 font-normal leading-relaxed">
                                    Live WebSocket alerts notify you on milestone reviews.
                                </p>
                            </SpotlightCard>

                            <SpotlightCard className="p-5 text-center flex flex-col items-center">
                                <span className="w-8 h-8 rounded-full bg-[#FFF9F5] dark:bg-[#1C1E28] border border-[#FED7C3] dark:border-[#2D3042] text-xs font-mono font-bold text-[#FF5A1F] flex items-center justify-center mb-3">05</span>
                                <div className="w-10 h-10 rounded-xl bg-[#FFF9F5] dark:bg-[#1C1E28] text-[#FF5A1F] flex items-center justify-center mb-3 border border-[#FED7C3] dark:border-[#2D3042]">
                                    <Wallet className="w-5 h-5" />
                                </div>
                                <h3 className="font-display font-bold text-sm text-[#141416] dark:text-white mb-1">Approve & Settle</h3>
                                <p className="text-xs text-slate-600 dark:text-slate-400 font-normal leading-relaxed">
                                    Review submitted code and release 100% payout directly.
                                </p>
                            </SpotlightCard>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 relative">
                            <SpotlightCard className="p-5 text-center flex flex-col items-center">
                                <span className="w-8 h-8 rounded-full bg-[#FFF9F5] dark:bg-[#1C1E28] border border-[#FED7C3] dark:border-[#2D3042] text-xs font-mono font-bold text-[#FF5A1F] flex items-center justify-center mb-3">01</span>
                                <div className="w-10 h-10 rounded-xl bg-[#FFF9F5] dark:bg-[#1C1E28] text-[#FF5A1F] flex items-center justify-center mb-3 border border-[#FED7C3] dark:border-[#2D3042]">
                                    <Compass className="w-5 h-5" />
                                </div>
                                <h3 className="font-display font-bold text-sm text-[#141416] dark:text-white mb-1">Discover</h3>
                                <p className="text-xs text-slate-600 dark:text-slate-400 font-normal leading-relaxed">
                                    Filter contracts across Full-Stack, AI, UI/UX, and Mobile.
                                </p>
                            </SpotlightCard>

                            <SpotlightCard className="p-5 text-center flex flex-col items-center">
                                <span className="w-8 h-8 rounded-full bg-[#FFF9F5] dark:bg-[#1C1E28] border border-[#FED7C3] dark:border-[#2D3042] text-xs font-mono font-bold text-[#FF5A1F] flex items-center justify-center mb-3">02</span>
                                <div className="w-10 h-10 rounded-xl bg-[#FFF9F5] dark:bg-[#1C1E28] text-[#FF5A1F] flex items-center justify-center mb-3 border border-[#FED7C3] dark:border-[#2D3042]">
                                    <Send className="w-5 h-5" />
                                </div>
                                <h3 className="font-display font-bold text-sm text-[#141416] dark:text-white mb-1">Pitch Terms</h3>
                                <p className="text-xs text-slate-600 dark:text-slate-400 font-normal leading-relaxed">
                                    Submit your price and implementation plan directly to the client.
                                </p>
                            </SpotlightCard>

                            <SpotlightCard className="p-5 text-center flex flex-col items-center">
                                <span className="w-8 h-8 rounded-full bg-[#FFF9F5] dark:bg-[#1C1E28] border border-[#FED7C3] dark:border-[#2D3042] text-xs font-mono font-bold text-[#FF5A1F] flex items-center justify-center mb-3">03</span>
                                <div className="w-10 h-10 rounded-xl bg-[#FFF9F5] dark:bg-[#1C1E28] text-[#FF5A1F] flex items-center justify-center mb-3 border border-[#FED7C3] dark:border-[#2D3042]">
                                    <ShieldCheck className="w-5 h-5" />
                                </div>
                                <h3 className="font-display font-bold text-sm text-[#141416] dark:text-white mb-1">Secure Escrow</h3>
                                <p className="text-xs text-slate-600 dark:text-slate-400 font-normal leading-relaxed">
                                    Client budget is locked upfront before you write a line of code.
                                </p>
                            </SpotlightCard>

                            <SpotlightCard className="p-5 text-center flex flex-col items-center">
                                <span className="w-8 h-8 rounded-full bg-[#FFF9F5] dark:bg-[#1C1E28] border border-[#FED7C3] dark:border-[#2D3042] text-xs font-mono font-bold text-[#FF5A1F] flex items-center justify-center mb-3">04</span>
                                <div className="w-10 h-10 rounded-xl bg-[#FFF9F5] dark:bg-[#1C1E28] text-[#FF5A1F] flex items-center justify-center mb-3 border border-[#FED7C3] dark:border-[#2D3042]">
                                    <Code2 className="w-5 h-5" />
                                </div>
                                <h3 className="font-display font-bold text-sm text-[#141416] dark:text-white mb-1">Ship Code</h3>
                                <p className="text-xs text-slate-600 dark:text-slate-400 font-normal leading-relaxed">
                                    Deliver scoped milestones with real-time socket updates.
                                </p>
                            </SpotlightCard>

                            <SpotlightCard className="p-5 text-center flex flex-col items-center">
                                <span className="w-8 h-8 rounded-full bg-[#FFF9F5] dark:bg-[#1C1E28] border border-[#FED7C3] dark:border-[#2D3042] text-xs font-mono font-bold text-[#FF5A1F] flex items-center justify-center mb-3">05</span>
                                <div className="w-10 h-10 rounded-xl bg-[#FFF9F5] dark:bg-[#1C1E28] text-[#FF5A1F] flex items-center justify-center mb-3 border border-[#FED7C3] dark:border-[#2D3042]">
                                    <Zap className="w-5 h-5" />
                                </div>
                                <h3 className="font-display font-bold text-sm text-[#141416] dark:text-white mb-1">Keep 100%</h3>
                                <p className="text-xs text-slate-600 dark:text-slate-400 font-normal leading-relaxed">
                                    Instant payout disbursement with 0% platform deductions.
                                </p>
                            </SpotlightCard>
                        </div>
                    )}
                </section>

                {/* Interactive Project Scope & Budget Estimator */}
                <section id="scope-estimator" className="mt-28 pt-16 border-t border-[#EAE2D5] dark:border-[#232634]">
                    <ProjectScopeEstimator />
                </section>

                {/* Objective Comparison Table: Why GigFlow */}
                <section id="comparison-matrix" className="mt-28 pt-16 border-t border-[#EAE2D5] dark:border-[#232634]">
                    <FeatureComparisonTable />
                </section>

                {/* Platform Guarantees Section */}
                <section id="trust-guarantees" className="mt-28 pt-16 border-t border-[#EAE2D5] dark:border-[#232634]">
                    <div className="text-center max-w-3xl mx-auto mb-12">
                        <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#FFF9F5] dark:bg-[#1C1E28] border border-[#FED7C3] dark:border-[#2D3042] text-xs text-[#FF5A1F] dark:text-[#FF8958] font-display font-semibold mb-3">
                            <ShieldCheck className="w-3.5 h-3.5" />
                            <span>BUILT ON TRUST</span>
                        </div>
                        <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#141416] dark:text-white tracking-tight">
                            Engineered for Zero-Risk Collaboration
                        </h2>
                        <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 font-normal">
                            Traditional freelance platforms take heavy fees and hold payments. GigFlow uses atomic milestones.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <SpotlightCard className="p-8">
                            <div className="w-12 h-12 rounded-xl bg-[#FFF9F5] dark:bg-[#1C1E28] text-[#FF5A1F] dark:text-[#FF8958] flex items-center justify-center mb-5 border border-[#FED7C3] dark:border-[#2D3042] shadow-sm">
                                <Lock className="w-6 h-6" />
                            </div>
                            <h3 className="font-display font-bold text-lg text-[#141416] dark:text-white mb-2">Atomic Escrow Lock</h3>
                            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-normal">
                                Client funds are reserved upon hiring. Payouts release instantly upon milestone completion.
                            </p>
                        </SpotlightCard>

                        <SpotlightCard className="p-8">
                            <div className="w-12 h-12 rounded-xl bg-amber-50 dark:bg-amber-500/15 text-amber-600 dark:text-amber-400 flex items-center justify-center mb-5 border border-amber-200 dark:border-amber-500/30 shadow-sm">
                                <Zap className="w-6 h-6" />
                            </div>
                            <h3 className="font-display font-bold text-lg text-[#141416] dark:text-white mb-2">Real-Time Socket Sync</h3>
                            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-normal">
                                Instant notifications when proposals arrive, milestones are marked, and contracts are awarded.
                            </p>
                        </SpotlightCard>

                        <SpotlightCard className="p-8">
                            <div className="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-5 border border-emerald-200 dark:border-emerald-500/30 shadow-sm">
                                <ShieldCheck className="w-6 h-6" />
                            </div>
                            <h3 className="font-display font-bold text-lg text-[#141416] dark:text-white mb-2">Verified Profiles</h3>
                            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-normal">
                                Transparent client histories and talent portfolios with verifiable credentials and reviews.
                            </p>
                        </SpotlightCard>
                    </div>
                </section>

                {/* Frequently Asked Questions (Native Accordion) */}
                <section id="faq" className="mt-28 pt-16 border-t border-[#EAE2D5] dark:border-[#232634]">
                    <div className="text-center max-w-3xl mx-auto mb-12">
                        <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#FFF9F5] dark:bg-[#1C1E28] border border-[#FED7C3] dark:border-[#2D3042] text-xs text-[#FF5A1F] dark:text-[#FF8958] font-display font-semibold mb-3">
                            <HelpCircle className="w-3.5 h-3.5" />
                            <span>FREQUENTLY ASKED QUESTIONS</span>
                        </div>
                        <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#141416] dark:text-white tracking-tight">
                            Got Questions? We've Got Answers
                        </h2>
                        <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 font-normal">
                            Everything you need to know about milestone escrow, zero platform fees, and bidding workflows.
                        </p>
                    </div>

                    <div className="max-w-3xl mx-auto space-y-4">
                        <details className="group rounded-2xl border border-[#EAE2D5] dark:border-[#232634] bg-white dark:bg-[#15161E] p-6 transition-all duration-200 open:border-[#FF5A1F]/40 shadow-sm">
                            <summary className="flex items-center justify-between cursor-pointer list-none font-display font-bold text-base sm:text-lg text-[#141416] dark:text-white">
                                <span>How does the Atomic Hiring Lock protect both parties?</span>
                                <ChevronDown className="w-5 h-5 text-slate-400 group-open:rotate-180 transition-transform duration-200 flex-shrink-0 ml-4" />
                            </summary>
                            <p className="mt-3 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
                                GigFlow wraps the hiring action in an atomic database transaction. When a client confirms a proposal, the chosen freelancer is awarded the contract, competing bids are systematically resolved, and the project budget enters an escrow lock state simultaneously. If any step fails, the entire transaction rolls back cleanly with zero data inconsistency.
                            </p>
                        </details>

                        <details className="group rounded-2xl border border-[#EAE2D5] dark:border-[#232634] bg-white dark:bg-[#15161E] p-6 transition-all duration-200 open:border-[#FF5A1F]/40 shadow-sm">
                            <summary className="flex items-center justify-between cursor-pointer list-none font-display font-bold text-base sm:text-lg text-[#141416] dark:text-white">
                                <span>What platform fees are charged on milestone payouts?</span>
                                <ChevronDown className="w-5 h-5 text-slate-400 group-open:rotate-180 transition-transform duration-200 flex-shrink-0 ml-4" />
                            </summary>
                            <p className="mt-3 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
                                GigFlow operates on a 0% platform fee tier. Unlike legacy freelance platforms that take 10%–20% cuts from freelancer earnings, builders keep 100% of their quoted price upon milestone release.
                            </p>
                        </details>

                        <details className="group rounded-2xl border border-[#EAE2D5] dark:border-[#232634] bg-white dark:bg-[#15161E] p-6 transition-all duration-200 open:border-[#FF5A1F]/40 shadow-sm">
                            <summary className="flex items-center justify-between cursor-pointer list-none font-display font-bold text-base sm:text-lg text-[#141416] dark:text-white">
                                <span>How does real-time notification sync work?</span>
                                <ChevronDown className="w-5 h-5 text-slate-400 group-open:rotate-180 transition-transform duration-200 flex-shrink-0 ml-4" />
                            </summary>
                            <p className="mt-3 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
                                The application maintains an authenticated WebSocket handshake with the backend cluster. When a freelancer submits a proposal or a client confirms a hire, a real-time event triggers an instant notification toast without requiring manual page refreshes.
                            </p>
                        </details>

                        <details className="group rounded-2xl border border-[#EAE2D5] dark:border-[#232634] bg-white dark:bg-[#15161E] p-6 transition-all duration-200 open:border-[#FF5A1F]/40 shadow-sm">
                            <summary className="flex items-center justify-between cursor-pointer list-none font-display font-bold text-base sm:text-lg text-[#141416] dark:text-white">
                                <span>Can guests view marketplace gigs without logging in?</span>
                                <ChevronDown className="w-5 h-5 text-slate-400 group-open:rotate-180 transition-transform duration-200 flex-shrink-0 ml-4" />
                            </summary>
                            <p className="mt-3 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
                                Yes. Anyone can search, filter by category, and review project details without logging in. Authentication is only required when submitting a proposal as a freelancer or publishing a brief as a client.
                            </p>
                        </details>
                    </div>
                </section>

                {/* Final Handcrafted Editorial CTA Banner */}
                <section className="mt-24 mb-6">
                    <SpotlightCard className="p-10 sm:p-14 text-center relative overflow-hidden border border-[#FED7C3] dark:border-[#2D3042] bg-gradient-to-b from-[#FFF9F5] to-white dark:from-[#171822] dark:to-[#0F1015]">
                        <div className="max-w-2xl mx-auto relative z-10">
                            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#FFF0E6] dark:bg-[#232634] border border-[#FED7C3] dark:border-[#2D3042] text-xs text-[#FF5A1F] dark:text-[#FF8958] font-display font-semibold mb-4">
                                <Sparkles className="w-3.5 h-3.5" />
                                <span>LET'S WORK TOGETHER</span>
                            </div>
                            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#141416] dark:text-white tracking-tight leading-tight mb-4">
                                Let's build something <span className="text-[#FF5A1F] underline decoration-[#FF5A1F]/30 decoration-wavy underline-offset-8">meaningful together</span>.
                            </h2>
                            <p className="text-sm text-slate-600 dark:text-slate-300 mb-8 leading-relaxed font-normal">
                                Connect with vetted product teams, publish milestone briefs, and experience frictionless contracting with zero platform deductions.
                            </p>
                            <div className="flex flex-wrap items-center justify-center gap-4">
                                {user?.role === 'client' ? (
                                    <Link to="/gigs/create">
                                        <ShinyButton variant="primary" icon={PlusCircle} className="!px-7 !py-3.5 !text-base">
                                            Post a Project Brief
                                        </ShinyButton>
                                    </Link>
                                ) : (
                                    <a href="#explore-marketplace">
                                        <ShinyButton variant="primary" icon={Zap} className="!px-7 !py-3.5 !text-base">
                                            Browse Available Gigs
                                        </ShinyButton>
                                    </a>
                                )}
                                <Link to={isAuthenticated ? "/dashboard" : "/register"}>
                                    <ShinyButton variant="secondary" className="!px-6 !py-3.5 !text-base">
                                        {isAuthenticated ? "Open Dashboard" : "Create Free Account"}
                                    </ShinyButton>
                                </Link>
                            </div>
                        </div>
                    </SpotlightCard>
                </section>
            </div>
        </div>
    );
};

export default Home;
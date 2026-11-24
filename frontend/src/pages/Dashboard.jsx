import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchMyGigsStart, fetchMyGigsSuccess, fetchMyGigsFailure } from '../store/slices/gigSlice';
import api from '../api/axios';
import GigCard from '../components/GigCard';
import { Link } from 'react-router-dom';
import SpotlightCard from '../components/SpotlightCard';
import CountUp from '../components/CountUp';
import ShinyButton from '../components/ShinyButton';
import { 
  PlusCircle, 
  Briefcase, 
  CheckCircle2, 
  Clock, 
  ArrowUpRight, 
  UserCheck, 
  FileText
} from 'lucide-react';

const Dashboard = () => {
    const dispatch = useDispatch();
    const { gigs, myGigs = [], loading, error } = useSelector((state) => state.gigs);
    const { user } = useSelector((state) => state.auth);
    const [freelancerBids, setFreelancerBids] = useState([]);
    const [loadingFreelancerBids, setLoadingFreelancerBids] = useState(false);
    const clientGigs = myGigs.length > 0 ? myGigs : (Array.isArray(gigs) ? gigs : []);

    useEffect(() => {
        if (user?.role === 'client') {
            const loadMyGigs = async () => {
                dispatch(fetchMyGigsStart());
                try {
                    const response = await api.get('/gigs/my-gigs');
                    dispatch(fetchMyGigsSuccess(response.data.data));
                } catch (err) {
                    dispatch(fetchMyGigsFailure(err.message));
                }
            };
            loadMyGigs();
        } else if (user?.role === 'freelancer') {
            const loadMyBids = async () => {
                setLoadingFreelancerBids(true);
                try {
                    const response = await api.get('/bids/my-bids');
                    setFreelancerBids(response.data.data || []);
                } catch (err) {
                    console.error('Failed to load freelancer bids:', err);
                } finally {
                    setLoadingFreelancerBids(false);
                }
            };
            loadMyBids();
        }
    }, [dispatch, user]);

    const isClient = user?.role === 'client';

    // Client aggregations
    const totalBidsReceived = clientGigs.reduce((acc, gig) => acc + (gig.bids ? gig.bids.length : 0), 0);
    const activeHires = clientGigs.reduce((acc, gig) => acc + (gig.bids ? gig.bids.filter(b => b.status === 'hired').length : 0), 0);

    // Freelancer aggregations
    const hiredProposalsCount = freelancerBids.filter(b => b.status === 'hired').length;
    const pendingProposalsCount = freelancerBids.filter(b => b.status === 'pending').length;

    return (
        <div className="min-h-screen py-10 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto space-y-10">
                {/* Header Profile Banner */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 pb-6 border-b border-[#EAE2D5] dark:border-[#232634]">
                    <div>
                        <div className="flex items-center space-x-3 mb-2">
                            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#141416] dark:text-white tracking-tight">
                                Operations Dashboard
                            </h1>
                            <span className="px-3 py-1 rounded-full text-xs font-display font-semibold uppercase tracking-wider bg-[#FFF9F5] dark:bg-[#1C1E28] text-[#FF5A1F] dark:text-[#FF8958] border border-[#FED7C3] dark:border-[#2D3042]">
                                {isClient ? 'Client Console' : 'Talent Console'}
                            </span>
                        </div>
                        <p className="text-sm text-slate-600 dark:text-slate-400 font-normal">
                            Welcome back, <strong className="text-[#141416] dark:text-slate-200">{user?.name}</strong>. Overview of your active contracts and milestone proposals.
                        </p>
                    </div>

                    {isClient && (
                        <div className="flex items-center space-x-3">
                            <Link to="/gigs/create">
                                <ShinyButton variant="primary" icon={PlusCircle}>
                                    Post New Gig Brief
                                </ShinyButton>
                            </Link>
                        </div>
                    )}
                </div>

                {/* Operations Stats Grid */}
                {isClient ? (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                        <SpotlightCard className="p-6">
                            <div className="flex items-center justify-between mb-3">
                                <span className="text-xs font-display font-semibold tracking-wider text-slate-500 dark:text-slate-400 uppercase">
                                    Total Gigs Posted
                                </span>
                                <div className="p-2 rounded-xl bg-[#FFF9F5] dark:bg-[#1C1E28] text-[#FF5A1F] dark:text-[#FF8958] border border-[#FED7C3] dark:border-[#2D3042]">
                                    <Briefcase className="w-4 h-4" />
                                </div>
                            </div>
                            <div className="font-display text-3xl font-extrabold text-[#141416] dark:text-white">
                                <CountUp to={clientGigs.length} />
                            </div>
                            <p className="text-xs text-slate-500 mt-2 font-normal">Active opportunities in marketplace</p>
                        </SpotlightCard>

                        <SpotlightCard className="p-6">
                            <div className="flex items-center justify-between mb-3">
                                <span className="text-xs font-display font-semibold tracking-wider text-slate-500 dark:text-slate-400 uppercase">
                                    Total Bids Received
                                </span>
                                <div className="p-2 rounded-xl bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-200 dark:border-amber-500/30">
                                    <FileText className="w-4 h-4" />
                                </div>
                            </div>
                            <div className="font-display text-3xl font-extrabold text-amber-600 dark:text-amber-400">
                                <CountUp to={totalBidsReceived} />
                            </div>
                            <p className="text-xs text-slate-500 mt-2 font-normal">Proposals submitted by candidates</p>
                        </SpotlightCard>

                        <SpotlightCard className="p-6">
                            <div className="flex items-center justify-between mb-3">
                                <span className="text-xs font-display font-semibold tracking-wider text-slate-500 dark:text-slate-400 uppercase">
                                    Active Hires
                                </span>
                                <div className="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/30">
                                    <UserCheck className="w-4 h-4" />
                                </div>
                            </div>
                            <div className="font-display text-3xl font-extrabold text-emerald-600 dark:text-emerald-400">
                                <CountUp to={activeHires} />
                            </div>
                            <p className="text-xs text-slate-500 mt-2">Contracts actively executing</p>
                        </SpotlightCard>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                        <SpotlightCard className="p-6">
                            <div className="flex items-center justify-between mb-3">
                                <span className="text-xs font-mono tracking-wider text-slate-500 dark:text-slate-400 uppercase">
                                    Proposals Submitted
                                </span>
                                <div className="p-2 rounded-xl bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                                    <FileText className="w-4 h-4" />
                                </div>
                            </div>
                            <div className="font-display text-3xl font-extrabold text-slate-900 dark:text-white">
                                <CountUp to={freelancerBids.length} />
                            </div>
                            <p className="text-xs text-slate-500 mt-2">Active project bids submitted</p>
                        </SpotlightCard>

                        <SpotlightCard className="p-6">
                            <div className="flex items-center justify-between mb-3">
                                <span className="text-xs font-mono tracking-wider text-slate-500 dark:text-slate-400 uppercase">
                                    Hired Proposals
                                </span>
                                <div className="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                                    <CheckCircle2 className="w-4 h-4" />
                                </div>
                            </div>
                            <div className="font-display text-3xl font-extrabold text-emerald-600 dark:text-emerald-400">
                                <CountUp to={hiredProposalsCount} />
                            </div>
                            <p className="text-xs text-slate-500 mt-2">Contracts awarded & locked</p>
                        </SpotlightCard>

                        <SpotlightCard className="p-6">
                            <div className="flex items-center justify-between mb-3">
                                <span className="text-xs font-mono tracking-wider text-slate-500 dark:text-slate-400 uppercase">
                                    Pending Review
                                </span>
                                <div className="p-2 rounded-xl bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400">
                                    <Clock className="w-4 h-4" />
                                </div>
                            </div>
                            <div className="font-display text-3xl font-extrabold text-amber-600 dark:text-amber-400">
                                <CountUp to={pendingProposalsCount} />
                            </div>
                            <p className="text-xs text-slate-500 mt-2">Awaiting client decision</p>
                        </SpotlightCard>
                    </div>
                )}

                {/* Section Content */}
                <div>
                    {isClient ? (
                        <div>
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                                    Your Posted Gigs
                                </h2>
                                <span className="text-xs font-mono text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-dark-850 px-3 py-1 rounded-full border border-slate-200 dark:border-slate-800">
                                    {clientGigs.length} Total
                                </span>
                            </div>

                            {loading && (
                                <div className="text-center py-16">
                                    <div className="w-10 h-10 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
                                    <p className="text-xs text-slate-500 dark:text-slate-400 font-mono">LOADING GIG ROSTER...</p>
                                </div>
                            )}

                            {error && (
                                <p className="text-center text-rose-700 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/30 p-4 rounded-xl border border-rose-200 dark:border-rose-800">
                                    Error: {error}
                                </p>
                            )}

                            {!loading && !error && clientGigs.length === 0 && (
                                <div className="text-center py-16 bg-white/80 dark:bg-dark-850/80 rounded-2xl border border-dashed border-slate-200 dark:border-slate-800 p-8 shadow-sm">
                                    <h3 className="font-display text-lg font-bold text-slate-800 dark:text-slate-200">No gigs posted</h3>
                                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1 mb-6">
                                        Get started by publishing your project requirements.
                                    </p>
                                    <Link to="/gigs/create">
                                        <ShinyButton variant="primary" icon={PlusCircle}>
                                            Publish First Gig
                                        </ShinyButton>
                                    </Link>
                                </div>
                            )}

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {clientGigs.map((gig) => (
                                    <GigCard key={gig._id} gig={gig} />
                                ))}
                            </div>
                        </div>
                    ) : (
                        <div>
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                                    Your Submitted Proposals
                                </h2>
                                <span className="text-xs font-mono text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-dark-850 px-3 py-1 rounded-full border border-slate-200 dark:border-slate-800">
                                    {freelancerBids.length} Total
                                </span>
                            </div>

                            {loadingFreelancerBids && (
                                <div className="text-center py-16">
                                    <div className="w-10 h-10 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
                                    <p className="text-xs text-slate-500 dark:text-slate-400 font-mono">RETRIEVING SUBMISSIONS...</p>
                                </div>
                            )}

                            {!loadingFreelancerBids && freelancerBids.length === 0 && (
                                <div className="text-center py-16 bg-white/80 dark:bg-dark-850/80 rounded-2xl border border-dashed border-slate-200 dark:border-slate-800 p-8 shadow-sm">
                                    <h3 className="font-display text-lg font-bold text-slate-800 dark:text-slate-200">No proposals submitted yet</h3>
                                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1 mb-6">
                                        Explore open projects in the marketplace to start placing bids.
                                    </p>
                                    <Link to="/">
                                        <ShinyButton variant="primary">
                                            Find Work Now →
                                        </ShinyButton>
                                    </Link>
                                </div>
                            )}

                            <div className="space-y-4">
                                {freelancerBids.map((bid) => (
                                    <SpotlightCard
                                        key={bid._id}
                                        className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white/90 dark:bg-dark-850/80 border border-slate-200/90 dark:border-slate-800/80 shadow-sm dark:shadow-none"
                                    >
                                        <div className="flex-1">
                                            <div className="flex items-center space-x-2.5 mb-2">
                                                <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider ${
                                                    bid.status === 'hired'
                                                        ? 'bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-500/30'
                                                        : bid.status === 'rejected'
                                                        ? 'bg-rose-50 dark:bg-rose-500/15 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-500/30'
                                                        : 'bg-amber-50 dark:bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-500/30'
                                                }`}>
                                                    {bid.status.toUpperCase()}
                                                </span>
                                                <span className="text-xs text-slate-500 font-mono">
                                                    Submitted {new Date(bid.createdAt || Date.now()).toLocaleDateString()}
                                                </span>
                                            </div>
                                            <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white mb-1">
                                                {bid.gigId?.title || 'Contract Project'}
                                            </h3>
                                            <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                                                {bid.message}
                                            </p>
                                        </div>

                                        <div className="flex items-center justify-between md:flex-col md:items-end gap-2 flex-shrink-0">
                                            <span className="font-display text-2xl font-extrabold text-indigo-600 dark:text-indigo-400">
                                                ${bid.price}
                                            </span>
                                            {bid.gigId?._id && (
                                                <Link
                                                    to={`/gigs/${bid.gigId._id}`}
                                                    className="inline-flex items-center text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 hover:underline"
                                                >
                                                    View Contract Brief
                                                    <ArrowUpRight className="w-3.5 h-3.5 ml-1" />
                                                </Link>
                                            )}
                                        </div>
                                    </SpotlightCard>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;

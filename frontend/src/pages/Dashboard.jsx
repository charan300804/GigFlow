import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchMyGigsStart, fetchMyGigsSuccess, fetchMyGigsFailure } from '../store/slices/gigSlice';
import api from '../api/axios';
import GigCard from '../components/GigCard';
import { Link } from 'react-router-dom';

const Dashboard = () => {
    const dispatch = useDispatch();
    const { gigs, loading, error } = useSelector((state) => state.gigs);
    const { user } = useSelector((state) => state.auth);
    const [freelancerBids, setFreelancerBids] = useState([]);
    const [loadingFreelancerBids, setLoadingFreelancerBids] = useState(false);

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

    return (
        <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
                        <p className="mt-1 text-gray-500">Welcome back, {user?.name}! ({user?.role === 'client' ? 'Client' : 'Freelancer'})</p>
                    </div>
                    {user?.role === 'client' && (
                        <div className="mt-4 md:mt-0">
                            <Link to="/gigs/create" className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-all">
                                <svg className="-ml-1 mr-2 h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
                                </svg>
                                Post New Gig
                            </Link>
                        </div>
                    )}
                </div>

                {user?.role === 'client' ? (
                    <>
                        {/* Client Stats */}
                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 mb-8">
                            <div className="bg-white overflow-hidden shadow rounded-lg p-5">
                                <dt className="text-sm font-medium text-gray-500 truncate">Total Gigs Posted</dt>
                                <dd className="mt-1 text-3xl font-semibold text-gray-900">{gigs.length}</dd>
                            </div>
                            <div className="bg-white overflow-hidden shadow rounded-lg p-5">
                                <dt className="text-sm font-medium text-gray-500 truncate">Total Bids Received</dt>
                                <dd className="mt-1 text-3xl font-semibold text-gray-900">
                                    {gigs.reduce((acc, gig) => acc + (gig.bids ? gig.bids.length : 0), 0)}
                                </dd>
                            </div>
                            <div className="bg-white overflow-hidden shadow rounded-lg p-5">
                                <dt className="text-sm font-medium text-gray-500 truncate">Active Hires</dt>
                                <dd className="mt-1 text-3xl font-semibold text-gray-900">
                                    {gigs.reduce((acc, gig) => acc + (gig.bids ? gig.bids.filter(b => b.status === 'hired').length : 0), 0)}
                                </dd>
                            </div>
                        </div>

                        <h2 className="text-xl font-bold text-gray-900 mb-6">Your Posted Gigs</h2>

                        {loading && <div className="text-center py-10"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div></div>}
                        {error && <p className="text-center text-red-500 bg-red-50 p-4 rounded">Error: {error}</p>}

                        {!loading && !error && gigs.length === 0 && (
                            <div className="text-center py-12 bg-white rounded-xl shadow-sm border border-dashed border-gray-300">
                                <h3 className="text-sm font-medium text-gray-900">No gigs posted</h3>
                                <p className="mt-1 text-sm text-gray-500">Get started by creating your first gig.</p>
                            </div>
                        )}

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {gigs.map((gig) => (
                                <GigCard key={gig._id} gig={gig} />
                            ))}
                        </div>
                    </>
                ) : (
                    <>
                        {/* Freelancer Stats */}
                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 mb-8">
                            <div className="bg-white overflow-hidden shadow rounded-lg p-5">
                                <dt className="text-sm font-medium text-gray-500 truncate">Proposals Submitted</dt>
                                <dd className="mt-1 text-3xl font-semibold text-gray-900">{freelancerBids.length}</dd>
                            </div>
                            <div className="bg-white overflow-hidden shadow rounded-lg p-5">
                                <dt className="text-sm font-medium text-gray-500 truncate">Hired Proposals 🎉</dt>
                                <dd className="mt-1 text-3xl font-semibold text-green-600">
                                    {freelancerBids.filter(b => b.status === 'hired').length}
                                </dd>
                            </div>
                            <div className="bg-white overflow-hidden shadow rounded-lg p-5">
                                <dt className="text-sm font-medium text-gray-500 truncate">Pending Proposals</dt>
                                <dd className="mt-1 text-3xl font-semibold text-amber-600">
                                    {freelancerBids.filter(b => b.status === 'pending').length}
                                </dd>
                            </div>
                        </div>

                        <h2 className="text-xl font-bold text-gray-900 mb-6">Your Submitted Proposals</h2>

                        {loadingFreelancerBids && <div className="text-center py-10"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div></div>}

                        {!loadingFreelancerBids && freelancerBids.length === 0 && (
                            <div className="text-center py-12 bg-white rounded-xl shadow-sm border border-dashed border-gray-300">
                                <h3 className="text-sm font-medium text-gray-900">No proposals submitted yet</h3>
                                <p className="mt-1 text-sm text-gray-500 mb-4">Browse open gigs to start bidding.</p>
                                <Link to="/" className="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-primary-600 rounded-full shadow hover:bg-primary-700">
                                    Find Work →
                                </Link>
                            </div>
                        )}

                        <div className="space-y-4">
                            {freelancerBids.map((bid) => (
                                <div key={bid._id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
                                    <div className="flex-1">
                                        <div className="flex items-center space-x-3 mb-2">
                                            <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                                                bid.status === 'hired' ? 'bg-green-100 text-green-800' :
                                                bid.status === 'rejected' ? 'bg-red-100 text-red-800' :
                                                'bg-yellow-100 text-yellow-800'
                                            }`}>
                                                {bid.status.toUpperCase()}
                                            </span>
                                            <span className="text-xs text-gray-400">
                                                Submitted {new Date(bid.createdAt || Date.now()).toLocaleDateString()}
                                            </span>
                                        </div>
                                        <h3 className="text-lg font-bold text-gray-900 mb-1">
                                            {bid.gigId?.title || 'Project'}
                                        </h3>
                                        <p className="text-sm text-gray-600 line-clamp-2">{bid.message}</p>
                                    </div>
                                    <div className="flex items-center justify-between md:flex-col md:items-end gap-2">
                                        <span className="text-lg font-bold text-primary-600">${bid.price}</span>
                                        {bid.gigId?._id && (
                                            <Link to={`/gigs/${bid.gigId._id}`} className="text-sm font-semibold text-primary-600 hover:text-primary-700">
                                                View Gig →
                                            </Link>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default Dashboard;

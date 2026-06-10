import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchMyGigsStart, fetchMyGigsSuccess, fetchMyGigsFailure } from '../store/slices/gigSlice';
import api from '../api/axios';
import GigCard from '../components/GigCard';
import { Link } from 'react-router-dom';

const Dashboard = () => {
    const dispatch = useDispatch();
    const { gigs, loading, error } = useSelector((state) => state.gigs);
    const { user } = useSelector((state) => state.auth);

    useEffect(() => {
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
    }, [dispatch]);

    return (
        <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
                        <p className="mt-1 text-gray-500">Welcome back, {user?.name}!</p>
                    </div>
                    <div className="mt-4 md:mt-0">
                        <Link to="/gigs/create" className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-all">
                            <svg className="-ml-1 mr-2 h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
                            </svg>
                            Post New Gig
                        </Link>
                    </div>
                </div>

                {/* Stats Overview (Placeholder for now) */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 mb-8">
                    <div className="bg-white overflow-hidden shadow rounded-lg">
                        <div className="px-4 py-5 sm:p-6">
                            <dt className="text-sm font-medium text-gray-500 truncate">Total Gigs Posted</dt>
                            <dd className="mt-1 text-3xl font-semibold text-gray-900">{gigs.length}</dd>
                        </div>
                    </div>
                    <div className="bg-white overflow-hidden shadow rounded-lg">
                        <div className="px-4 py-5 sm:p-6">
                            <dt className="text-sm font-medium text-gray-500 truncate">Total Bids Received</dt>
                            <dd className="mt-1 text-3xl font-semibold text-gray-900">
                                {gigs.reduce((acc, gig) => acc + (gig.bids ? gig.bids.length : 0), 0)}
                            </dd>
                        </div>
                    </div>
                    <div className="bg-white overflow-hidden shadow rounded-lg">
                        <div className="px-4 py-5 sm:p-6">
                            <dt className="text-sm font-medium text-gray-500 truncate">Active Hires</dt>
                            <dd className="mt-1 text-3xl font-semibold text-gray-900">
                                {gigs.reduce((acc, gig) => acc + (gig.bids ? gig.bids.filter(b => b.status === 'hired').length : 0), 0)}
                            </dd>
                        </div>
                    </div>
                </div>

                <h2 className="text-xl font-bold text-gray-900 mb-6">Your Posted Gigs</h2>

                {loading && <div className="text-center py-10"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div></div>}
                {error && <p className="text-center text-red-500 bg-red-50 p-4 rounded">Error: {error}</p>}

                {!loading && !error && gigs.length === 0 && (
                    <div className="text-center py-12 bg-white rounded-xl shadow-sm border border-dashed border-gray-300">
                        <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                        </svg>
                        <h3 className="mt-2 text-sm font-medium text-gray-900">No gigs posted</h3>
                        <p className="mt-1 text-sm text-gray-500">Get started by creating your first gig.</p>
                    </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {gigs.map((gig) => (
                        <GigCard key={gig._id} gig={gig} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;

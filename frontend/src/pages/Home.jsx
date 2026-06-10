import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchGigsStart, fetchGigsSuccess, fetchGigsFailure } from '../store/slices/gigSlice';
import api from '../api/axios';
import GigCard from '../components/GigCard';
import { Link } from 'react-router-dom';

const Home = () => {
    const dispatch = useDispatch();
    const { gigs, loading, error } = useSelector((state) => state.gigs);
    const { user, isAuthenticated } = useSelector((state) => state.auth);
    const [myBids, setMyBids] = useState([]);
    const [loadingBids, setLoadingBids] = useState(false);

    useEffect(() => {
        const loadGigs = async () => {
            dispatch(fetchGigsStart());
            try {
                const response = await api.get('/gigs');
                const allGigs = response.data.data || [];

                // If client, show only their gigs. If freelancer, show all gigs
                if (user?.role === 'client') {
                    const myGigs = allGigs.filter(gig => {
                        const ownerIdStr = gig.ownerId?._id || gig.ownerId;
                        return ownerIdStr === user._id;
                    });
                    dispatch(fetchGigsSuccess(myGigs));
                } else {
                    // Freelancers see all gigs
                    dispatch(fetchGigsSuccess(allGigs));
                }
            } catch (err) {
                dispatch(fetchGigsFailure(err.message));
            }
        };

        if (user) {
            loadGigs();
        }
    }, [dispatch, user]);

    // For clients, fetch bids for their gigs
    useEffect(() => {
        const loadMyBids = async () => {
            if (user?.role === 'client' && gigs.length > 0) {
                setLoadingBids(true);
                try {
                    const allBids = [];
                    for (const gig of gigs) {
                        const response = await api.get(`/bids/${gig._id}`);
                        if (response.data.data) {
                            allBids.push(...response.data.data.map(bid => ({ ...bid, gigTitle: gig.title })));
                        }
                    }
                    setMyBids(allBids);
                } catch (err) {
                    console.error('Failed to load bids:', err);
                }
                setLoadingBids(false);
            }
        };
        loadMyBids();
    }, [gigs, user]);

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Hero Section */}
            <div className="bg-gradient-to-r from-primary-600 to-secondary-600 text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">
                        {user?.role === 'client' ? 'Manage Your Projects' : 'Find Your Next Gig'}
                    </h1>
                    <p className="text-xl text-white/90 mb-8">
                        {user?.role === 'client'
                            ? 'Post gigs, review bids, and hire the best talent'
                            : 'Browse opportunities and submit winning proposals'}
                    </p>
                    {user?.role === 'client' && (
                        <Link
                            to="/gigs/create"
                            className="inline-block bg-white text-primary-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-all shadow-lg"
                        >
                            Post a New Gig
                        </Link>
                    )}
                </div>
            </div>

            {/* Main Content */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {user?.role === 'client' ? (
                    // CLIENT VIEW: Show their gigs and bids
                    <div className="space-y-12">
                        {/* My Gigs Section */}
                        <div>
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="text-2xl font-bold text-gray-900">My Posted Gigs</h2>
                                <Link to="/dashboard" className="text-primary-600 hover:text-primary-700 font-medium">
                                    View Dashboard →
                                </Link>
                            </div>

                            {loading && <p className="text-center text-gray-500">Loading your gigs...</p>}
                            {error && <p className="text-center text-red-500">Error: {error}</p>}

                            {!loading && !error && gigs.length === 0 && (
                                <div className="text-center py-12 bg-white rounded-lg shadow">
                                    <p className="text-gray-500 mb-4">You haven't posted any gigs yet.</p>
                                    <Link to="/gigs/create" className="text-primary-600 hover:text-primary-700 font-medium">
                                        Post your first gig →
                                    </Link>
                                </div>
                            )}

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {Array.isArray(gigs) && gigs.map((gig) => (
                                    <GigCard key={gig._id} gig={gig} />
                                ))}
                            </div>
                        </div>

                        {/* Recent Bids Section */}
                        <div>
                            <h2 className="text-2xl font-bold text-gray-900 mb-6">Recent Bids</h2>

                            {loadingBids && <p className="text-center text-gray-500">Loading bids...</p>}

                            {!loadingBids && myBids.length === 0 && (
                                <div className="text-center py-12 bg-white rounded-lg shadow">
                                    <p className="text-gray-500">No bids received yet.</p>
                                </div>
                            )}

                            {!loadingBids && myBids.length > 0 && (
                                <div className="bg-white rounded-lg shadow overflow-hidden">
                                    <div className="divide-y divide-gray-200">
                                        {myBids.slice(0, 5).map((bid) => (
                                            <div key={bid._id} className="p-4 hover:bg-gray-50">
                                                <div className="flex justify-between items-start">
                                                    <div className="flex-1">
                                                        <p className="font-medium text-gray-900">{bid.freelancerId?.name}</p>
                                                        <p className="text-sm text-gray-500">Bid on: {bid.gigTitle}</p>
                                                        <p className="text-sm text-gray-600 mt-1">{bid.message}</p>
                                                    </div>
                                                    <div className="text-right ml-4">
                                                        <p className="font-bold text-green-600">${bid.price}</p>
                                                        <span className={`inline-block px-2 py-1 text-xs rounded-full ${bid.status === 'hired' ? 'bg-green-100 text-green-800' :
                                                                bid.status === 'rejected' ? 'bg-red-100 text-red-800' :
                                                                    'bg-yellow-100 text-yellow-800'
                                                            }`}>
                                                            {bid.status}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                ) : (
                    // FREELANCER VIEW: Show all available gigs
                    <div>
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-2xl font-bold text-gray-900">Available Gigs</h2>
                            <div className="text-sm text-gray-500">
                                {gigs.length} {gigs.length === 1 ? 'gig' : 'gigs'} available
                            </div>
                        </div>

                        {loading && <p className="text-center text-gray-500">Loading gigs...</p>}
                        {error && <p className="text-center text-red-500">Error: {error}</p>}

                        {!loading && !error && gigs.length === 0 && (
                            <div className="text-center py-12 bg-white rounded-lg shadow">
                                <p className="text-gray-500">No gigs available at the moment. Check back soon!</p>
                            </div>
                        )}

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {Array.isArray(gigs) && gigs.map((gig) => (
                                <GigCard key={gig._id} gig={gig} />
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Home;

import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchGigStart, fetchGigSuccess, fetchGigFailure } from '../store/slices/gigSlice';
import api from '../api/axios';
import BidForm from '../components/BidForm';
import BidList from '../components/BidList';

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

    if (loading) return <div className="min-h-screen flex items-center justify-center"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div></div>;
    if (error) return <div className="min-h-screen flex items-center justify-center text-red-500">Error: {error}</div>;
    if (!currentGig) return <div className="min-h-screen flex items-center justify-center text-gray-500">Gig not found.</div>;

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
                {/* Gig Header Card */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-8">
                    <div className="p-8">
                        <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-6">
                            <div>
                                <h1 className="text-3xl font-bold text-gray-900 mb-2">{currentGig.title}</h1>
                                <div className="flex items-center space-x-2 text-sm text-gray-500">
                                    <span>Posted by <span className="font-medium text-gray-900">{currentGig.ownerId?.name || 'Client'}</span></span>
                                    <span>•</span>
                                    <span>{new Date(currentGig.createdAt || Date.now()).toLocaleDateString()}</span>
                                </div>
                            </div>
                            <div className="flex-shrink-0">
                                <span className="inline-flex items-center px-4 py-2 rounded-full text-lg font-bold bg-green-50 text-green-700 border border-green-100">
                                    ${currentGig.budget}
                                </span>
                            </div>
                        </div>

                        <div className="prose prose-blue max-w-none">
                            <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">Project Description</h3>
                            <p className="text-gray-700 leading-relaxed whitespace-pre-wrap text-lg">
                                {currentGig.description}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Bidding Section */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="p-8">
                        <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                            {isOwner ? (
                                <>
                                    Proposals Received
                                    <span className="ml-3 bg-gray-100 text-gray-600 py-0.5 px-2.5 rounded-full text-xs font-medium">
                                        {bids.length}
                                    </span>
                                </>
                            ) : 'Submit a Proposal'}
                        </h3>

                        <div className="border-t border-gray-100 pt-6">
                            {isOwner ? (
                                loadingBids ? (
                                    <p className="text-center text-gray-500">Loading proposals...</p>
                                ) : (
                                    <BidList bids={bids} gigId={id} onHireSuccess={handleHireSuccess} />
                                )
                            ) : isAuthenticated ? (
                                <BidForm gigId={id} />
                            ) : (
                                <div className="text-center py-8 bg-gray-50 rounded-xl border border-dashed border-gray-200">
                                    <p className="text-gray-600 mb-4">You must be logged in to bid on this gig.</p>
                                    <a href="/login" className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-full text-white bg-primary-600 hover:bg-primary-700 transition-all shadow-sm hover:shadow">
                                        Login to Bid
                                    </a>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default GigDetail;

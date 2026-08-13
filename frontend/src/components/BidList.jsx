import React from 'react';
import { useDispatch } from 'react-redux';
import { hireFreelancerStart, hireFreelancerSuccess, hireFreelancerFailure } from '../store/slices/gigSlice';
import api from '../api/axios';

const BidList = ({ bids, gigId, onHireSuccess }) => {
    const dispatch = useDispatch();

    const handleHire = async (bidId) => {
        if (!window.confirm('Are you sure you want to hire this freelancer?')) return;

        dispatch(hireFreelancerStart());
        try {
            const response = await api.patch(`/bids/${bidId}/hire`);
            dispatch(hireFreelancerSuccess(response.data.data.gig));
            if (onHireSuccess) {
                onHireSuccess(bidId);
            }
        } catch (err) {
            const errMsg = err.response?.data?.error || err.response?.data?.message || 'Failed to hire freelancer';
            dispatch(hireFreelancerFailure(errMsg));
            alert(errMsg);
        }
    };

    if (!bids || bids.length === 0) {
        return (
            <div className="text-center py-10 bg-gray-50 rounded-xl border border-dashed border-gray-200">
                <p className="text-gray-500 italic">No proposals received yet.</p>
            </div>
        );
    }

    return (
        <div className="space-y-4">
            {bids.map((bid) => (
                <div key={bid._id} className={`border rounded-xl p-6 transition-all duration-200 ${bid.status === 'hired' ? 'bg-green-50 border-green-200 ring-1 ring-green-200' : 'bg-white border-gray-200 hover:shadow-md'}`}>
                    <div className="flex justify-between items-start mb-4">
                        <div className="flex items-center">
                            <div className="h-10 w-10 rounded-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center text-gray-600 font-bold mr-3">
                                {bid.freelancerId?.name?.charAt(0).toUpperCase() || 'F'}
                            </div>
                            <div>
                                <h4 className="font-bold text-gray-900">
                                    {bid.freelancerId?.name || 'Freelancer'}
                                </h4>
                                <span className="text-xs text-gray-500">
                                    {new Date(bid.createdAt || Date.now()).toLocaleDateString()}
                                </span>
                            </div>
                        </div>
                        <div className="flex flex-col items-end">
                            <span className="text-lg font-bold text-primary-600">${bid.price}</span>
                            {bid.status === 'hired' && (
                                <span className="mt-1 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                    Hired
                                </span>
                            )}
                        </div>
                    </div>

                    <div className="bg-gray-50 rounded-lg p-4 mb-4">
                        <p className="text-gray-700 text-sm leading-relaxed">{bid.message}</p>
                    </div>

                    <div className="flex justify-end">
                        {bid.status === 'pending' && (
                            <button
                                onClick={() => handleHire(bid._id)}
                                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-colors shadow-sm"
                            >
                                Hire Freelancer
                            </button>
                        )}
                    </div>
                </div>
            ))}
        </div>
    );
};

export default BidList;

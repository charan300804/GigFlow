import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addBidStart, addBidSuccess, addBidFailure } from '../store/slices/gigSlice';
import api from '../api/axios';

const BidForm = ({ gigId }) => {
    const [formData, setFormData] = useState({
        price: '',
        message: '',
    });

    const dispatch = useDispatch();
    const { loading } = useSelector((state) => state.gigs);

    const handleSubmit = async (e) => {
        e.preventDefault();
        dispatch(addBidStart());
        try {
            const response = await api.post('/bids', { gigId, ...formData });
            dispatch(addBidSuccess(response.data.data));
            setFormData({ price: '', message: '' });
        } catch (err) {
            dispatch(addBidFailure(err.response?.data?.error || err.response?.data?.message || 'Failed to place bid'));
        }
    };

    return (
        <div className="bg-gray-50 rounded-xl p-6 border border-gray-100">
            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Bid Amount ($)</label>
                    <div className="relative rounded-md shadow-sm">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <span className="text-gray-500 sm:text-sm">$</span>
                        </div>
                        <input
                            type="number"
                            value={formData.price}
                            onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                            className="focus:ring-primary-500 focus:border-primary-500 block w-full pl-7 pr-12 sm:text-sm border-gray-300 rounded-lg py-3"
                            placeholder="0.00"
                            required
                            min="1"
                        />
                    </div>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Cover Letter</label>
                    <textarea
                        rows="4"
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="shadow-sm focus:ring-primary-500 focus:border-primary-500 block w-full sm:text-sm border-gray-300 rounded-lg py-3 px-4"
                        placeholder="Explain why you are the best fit for this gig..."
                        required
                    />
                </div>
                <button
                    type="submit"
                    disabled={loading}
                    className={`w-full flex justify-center py-3 px-4 border border-transparent rounded-full shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-all ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                    {loading ? 'Submitting Proposal...' : 'Place Bid'}
                </button>
            </form>
        </div>
    );
};

export default BidForm;

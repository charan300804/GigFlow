import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addBidStart, addBidSuccess, addBidFailure } from '../store/slices/gigSlice';
import api from '../api/axios';
import { Send, CheckCircle2, ShieldCheck, Zap } from 'lucide-react';
import ShinyButton from './ShinyButton';

const BidForm = ({ gigId }) => {
    const [formData, setFormData] = useState({
        price: '',
        message: '',
    });
    const [successMsg, setSuccessMsg] = useState(null);

    const dispatch = useDispatch();
    const { loading } = useSelector((state) => state.gigs);

    const handleSubmit = async (e) => {
        e.preventDefault();
        dispatch(addBidStart());
        try {
            const response = await api.post('/bids', { gigId, ...formData });
            dispatch(addBidSuccess(response.data.data));
            setFormData({ price: '', message: '' });
            setSuccessMsg('Proposal submitted successfully! You will be notified if hired.');
            setTimeout(() => setSuccessMsg(null), 5000);
        } catch (err) {
            dispatch(addBidFailure(err.response?.data?.error || err.response?.data?.message || 'Failed to place bid'));
        }
    };

    const maxChars = 500;
    const charCount = formData.message.length;
    const charPercentage = Math.min((charCount / maxChars) * 100, 100);

    return (
        <div className="bg-white dark:bg-[#15161E] rounded-2xl p-6 sm:p-8 border border-[#EAE2D5] dark:border-[#232634] shadow-sm">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#EAE2D5] dark:border-[#232634]">
                <div>
                    <h4 className="font-display font-bold text-lg text-[#141416] dark:text-white flex items-center">
                        <Zap className="w-4 h-4 text-[#FF5A1F] mr-2" aria-hidden="true" />
                        Submit Your Proposal
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5 font-normal">Specify your terms, quote, and delivery approach.</p>
                </div>
                <div className="flex items-center space-x-1.5 text-xs text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 px-2.5 py-1 rounded-full font-medium">
                    <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Escrow Protected</span>
                </div>
            </div>

            {successMsg && (
                <div role="status" className="bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-500/40 p-4 rounded-xl mb-6 flex items-center text-emerald-800 dark:text-emerald-200">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 mr-3 flex-shrink-0" aria-hidden="true" />
                    <p className="text-sm font-medium">{successMsg}</p>
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label htmlFor="bid-price" className="block text-sm font-display font-bold text-slate-800 dark:text-slate-200 mb-1.5">
                        Bid Amount ($ USD)
                    </label>
                    <div className="relative rounded-xl shadow-sm">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 font-semibold sm:text-sm">
                            $
                        </div>
                        <input
                            id="bid-price"
                            type="number"
                            inputMode="numeric"
                            min="1"
                            step="1"
                            value={formData.price}
                            onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                            className="bg-white dark:bg-[#1C1E28] border border-[#EAE2D5] dark:border-[#2D3042] text-[#141416] dark:text-white placeholder-slate-400 dark:placeholder-slate-500 rounded-xl block w-full pl-8 pr-12 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF5A1F] focus:border-[#FF5A1F] transition-all"
                            placeholder="0.00"
                            required
                        />
                        <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none text-xs text-slate-400 dark:text-slate-500 font-mono">
                            USD
                        </div>
                    </div>
                </div>

                <div>
                    <div className="flex justify-between items-center mb-1.5">
                        <label htmlFor="bid-message" className="block text-sm font-display font-bold text-slate-800 dark:text-slate-200">
                            Cover Letter & Proposal
                        </label>
                        <div className="flex items-center space-x-2">
                            <span className="text-xs text-slate-500 dark:text-slate-400">{charCount}/{maxChars}</span>
                            <div className="w-12 h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                                <div
                                    className={`h-full transition-all duration-200 ${
                                        charPercentage > 90 ? 'bg-amber-500' : 'bg-[#FF5A1F]'
                                    }`}
                                    style={{ width: `${charPercentage}%` }}
                                />
                            </div>
                        </div>
                    </div>
                    <textarea
                        id="bid-message"
                        rows={4}
                        maxLength={maxChars}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="bg-white dark:bg-[#1C1E28] border border-[#EAE2D5] dark:border-[#2D3042] text-[#141416] dark:text-white placeholder-slate-400 dark:placeholder-slate-500 rounded-xl block w-full py-3 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF5A1F] focus:border-[#FF5A1F] transition-all resize-y font-normal"
                        placeholder="Detail why you are the best fit, your relevant past work, expected delivery milestones, and communication schedule..."
                        required
                    />
                </div>

                <div className="pt-2">
                    <ShinyButton
                        type="submit"
                        variant="primary"
                        disabled={loading}
                        className="w-full py-3.5 text-base"
                        icon={Send}
                    >
                        {loading ? 'Submitting Proposal...' : 'Place Bid & Commit'}
                    </ShinyButton>
                </div>
            </form>
        </div>
    );
};

export default BidForm;

import React, { useState, useRef } from 'react';
import { useDispatch } from 'react-redux';
import { hireFreelancerStart, hireFreelancerSuccess, hireFreelancerFailure } from '../store/slices/gigSlice';
import api from '../api/axios';
import confetti from 'canvas-confetti';
import { CheckCircle2, UserCheck, Sparkles, Clock } from 'lucide-react';
import ShinyButton from './ShinyButton';

const BidList = ({ bids, onHireSuccess }) => {
    const dispatch = useDispatch();
    const [selectedBid, setSelectedBid] = useState(null);
    const [isHiring, setIsHiring] = useState(false);
    const dialogRef = useRef(null);

    const openConfirmModal = (bid) => {
        setSelectedBid(bid);
        if (dialogRef.current) {
            dialogRef.current.showModal();
            try {
                window.__lenis?.stop();
            } catch {}
        }
    };

    const closeConfirmModal = () => {
        if (dialogRef.current) {
            dialogRef.current.close();
        }
        try {
            window.__lenis?.start();
        } catch {}
        setSelectedBid(null);
    };

    // Light dismiss on backdrop click
    const handleBackdropClick = (e) => {
        if (e.target === dialogRef.current) {
            closeConfirmModal();
        }
    };

    const fireConfetti = () => {
        try {
            confetti({
                particleCount: 80,
                spread: 70,
                origin: { y: 0.6 },
                colors: ['#6366f1', '#8b5cf6', '#10b981', '#06b6d4', '#f59e0b'],
            });
        } catch {
            // gracefully fallback if canvas context unavailable
        }
    };

    const handleConfirmHire = async () => {
        if (!selectedBid) return;

        setIsHiring(true);
        dispatch(hireFreelancerStart());
        try {
            const response = await api.patch(`/bids/${selectedBid._id}/hire`);
            dispatch(hireFreelancerSuccess(response.data.data.gig));
            fireConfetti();
            if (onHireSuccess) {
                onHireSuccess(selectedBid._id);
            }
            closeConfirmModal();
        } catch (err) {
            const errMsg = err.response?.data?.error || err.response?.data?.message || 'Failed to hire freelancer';
            dispatch(hireFreelancerFailure(errMsg));
            alert(errMsg);
        } finally {
            setIsHiring(false);
        }
    };

    if (!bids || bids.length === 0) {
        return (
            <div className="text-center py-12 bg-slate-50 dark:bg-dark-900/60 rounded-2xl border border-dashed border-slate-300 dark:border-slate-800 p-8 shadow-sm">
                <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-dark-800 text-slate-400 dark:text-slate-500 flex items-center justify-center mx-auto mb-3">
                    <Clock className="w-6 h-6" aria-hidden="true" />
                </div>
                <h4 className="text-base font-semibold text-slate-800 dark:text-slate-300">No proposals received yet</h4>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-sm mx-auto">
                    When qualified freelancers submit bids for this project, they will appear here for your review.
                </p>
            </div>
        );
    }

    return (
        <div className="space-y-4">
            {bids.map((bid) => {
                const isHired = bid.status === 'hired';
                const freelancerName = bid.freelancerId?.name || 'Freelancer';
                const initials = freelancerName.charAt(0).toUpperCase();

                return (
                    <div
                        key={bid._id}
                        className={`rounded-2xl p-6 transition-all duration-300 border ${
                            isHired
                                ? 'bg-emerald-50/70 dark:bg-emerald-950/20 border-emerald-300 dark:border-emerald-500/40 shadow-sm'
                                : 'bg-white dark:bg-[#15161E] border-[#EAE2D5] dark:border-[#232634] hover:border-[#FF5A1F]/40 shadow-sm'
                        }`}
                    >
                        <div className="flex flex-col sm:flex-row justify-between items-start gap-4 mb-4">
                            <div className="flex items-center space-x-3">
                                <div className="h-11 w-11 rounded-xl bg-[#FFEFE5] dark:bg-[#232634] border border-[#FED7C3] dark:border-[#2D3042] flex items-center justify-center text-sm font-bold font-display text-[#FF5A1F] dark:text-[#FF8958] flex-shrink-0 shadow-sm">
                                    {initials}
                                </div>
                                <div>
                                    <h4 className="font-display font-bold text-base text-[#141416] dark:text-white flex items-center">
                                        {freelancerName}
                                        <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded text-[10px] font-display font-semibold bg-[#FFF9F5] dark:bg-[#1C1E28] text-[#FF5A1F] dark:text-[#FF8958] border border-[#FED7C3] dark:border-[#2D3042]">
                                            Verified Talent
                                        </span>
                                    </h4>
                                    <div className="flex items-center text-xs text-slate-500 dark:text-slate-400 space-x-2 mt-0.5">
                                        <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                                        <span>Submitted {new Date(bid.createdAt || Date.now()).toLocaleDateString()}</span>
                                        <span>•</span>
                                        <span className="text-emerald-600 dark:text-emerald-400 font-medium">Escrow Ready</span>
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center space-x-3 self-end sm:self-auto">
                                <span className="text-xl font-display font-extrabold text-[#FF5A1F] dark:text-[#FF8958]">
                                    ${bid.price}
                                </span>
                                {isHired ? (
                                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-500/30">
                                        <CheckCircle2 className="w-3.5 h-3.5 mr-1" aria-hidden="true" />
                                        Hired
                                    </span>
                                ) : (
                                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#FAF7F2] dark:bg-[#1C1E28] text-slate-600 dark:text-slate-400 border border-[#EAE2D5] dark:border-[#2D3042]">
                                        {bid.status}
                                    </span>
                                )}
                            </div>
                        </div>

                        <div className="bg-[#FAF7F2]/80 dark:bg-[#12131A]/80 rounded-xl p-4 border border-[#EAE2D5] dark:border-[#232634] mb-4">
                            <p className="text-[#141416] dark:text-slate-300 text-sm leading-relaxed whitespace-pre-line font-normal">
                                {bid.message}
                            </p>
                        </div>

                        <div className="flex justify-end items-center">
                            {bid.status === 'pending' && (
                                <ShinyButton
                                    onClick={() => openConfirmModal(bid)}
                                    variant="emerald"
                                    icon={UserCheck}
                                >
                                    Hire Freelancer
                                </ShinyButton>
                            )}
                        </div>
                    </div>
                );
            })}

            {/* Native Accessible Modal Dialog (per modern-web-guidance and Lenis standard) */}
            <dialog
                ref={dialogRef}
                onClick={handleBackdropClick}
                data-lenis-prevent="true"
                aria-labelledby="confirm-hire-title"
                aria-describedby="confirm-hire-desc"
                className="rounded-2xl p-0 shadow-2xl max-w-md w-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-dark-900 text-slate-900 dark:text-slate-100 backdrop:bg-slate-900/40 dark:backdrop:bg-black/70 backdrop:backdrop-blur-md"
            >
                <div className="p-6 sm:p-7">
                    <div className="flex items-center space-x-3.5 mb-5">
                        <div className="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-200 dark:border-emerald-500/30 text-emerald-600 dark:text-emerald-400 flex items-center justify-center flex-shrink-0 shadow-sm dark:shadow-glow-emerald/30">
                            <Sparkles className="w-6 h-6" aria-hidden="true" />
                        </div>
                        <div>
                            <h3 id="confirm-hire-title" className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                                Confirm Talent Selection
                            </h3>
                            <p className="text-xs text-slate-600 dark:text-slate-400">
                                This will atomics-lock the gig and notify the candidate.
                            </p>
                        </div>
                    </div>

                    {selectedBid && (
                        <div id="confirm-hire-desc" className="bg-slate-50 dark:bg-dark-850 p-4 rounded-xl border border-slate-200 dark:border-slate-800 mb-6">
                            <p className="text-sm text-slate-700 dark:text-slate-300">
                                You are about to hire <strong className="text-slate-900 dark:text-white font-semibold">{selectedBid.freelancerId?.name}</strong> at the agreed milestone budget of <strong className="text-emerald-600 dark:text-emerald-400 font-semibold">${selectedBid.price}</strong>.
                            </p>
                        </div>
                    )}

                    <div className="flex justify-end space-x-3">
                        <button
                            type="button"
                            autoFocus
                            onClick={closeConfirmModal}
                            disabled={isHiring}
                            className="px-4 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-dark-800 border border-slate-200 dark:border-slate-700 rounded-xl hover:bg-slate-200 dark:hover:bg-dark-750 focus:outline-none focus:ring-2 focus:ring-slate-400 dark:focus:ring-slate-500"
                        >
                            Cancel
                        </button>
                        <ShinyButton
                            type="button"
                            onClick={handleConfirmHire}
                            disabled={isHiring}
                            variant="emerald"
                        >
                            {isHiring ? 'Processing Escrow...' : 'Confirm & Hire'}
                        </ShinyButton>
                    </div>
                </div>
            </dialog>
        </div>
    );
};

export default BidList;

import React from 'react';
import { Check, X, ShieldCheck, Sparkles } from 'lucide-react';

const FEATURES = [
  {
    feature: 'Platform Take-Rate / Fee',
    gigflow: '0% (Keep 100% of Payout)',
    upwork: '10% – 20% Deducted',
    fiverr: '20% Deducted',
    highlight: true,
  },
  {
    feature: 'Milestone Escrow Guarantee',
    gigflow: 'Atomic DB Transaction (Instant Rollback Protection)',
    upwork: 'Manual Support Arbitration',
    fiverr: 'Automated Buyer-Biased Cancellation',
    highlight: true,
  },
  {
    feature: 'Disbursement Waiting Period',
    gigflow: 'Instant on Milestone Approval',
    upwork: '5 – 10 Business Days',
    fiverr: '14 Days Hold Period',
    highlight: true,
  },
  {
    feature: 'Contract Bidding Model',
    gigflow: 'Transparent Fixed Scope Proposals',
    upwork: 'Paid "Connects" Token Economy',
    fiverr: 'Fiverr Gigs Algorithm Ranking',
    highlight: false,
  },
  {
    feature: 'Real-Time Sync Protocol',
    gigflow: 'Live Socket.io Event Streaming',
    upwork: 'Email / Polled Notifications',
    fiverr: 'Delayed Polled Inboxes',
    highlight: false,
  },
  {
    feature: 'Developer Portfolio Verification',
    gigflow: 'Verifiable Github & Live Project Links',
    upwork: 'Standard Static Text Profile',
    fiverr: 'Generic Freelancer Badges',
    highlight: false,
  },
];

const FeatureComparisonTable = () => {
  return (
    <div className="w-full max-w-5xl mx-auto rounded-3xl bg-white dark:bg-[#161821] border border-[#EAE2D5] dark:border-[#262836] shadow-[0_20px_50px_-10px_rgba(20,20,22,0.06)] p-6 sm:p-10">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#FFF0E6] dark:bg-[#232634] text-xs font-display font-semibold text-[#FF5A1F] dark:text-[#FF8958] border border-[#FED7C3] dark:border-[#2D3042] mb-3">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>OBJECTIVE COMPARISON</span>
        </div>
        <h3 className="font-display text-2xl sm:text-4xl font-extrabold text-[#141416] dark:text-white tracking-tight">
          Why Builders & Founders Migrate to GigFlow
        </h3>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-2 font-normal">
          Legacy freelance platforms tax your earnings with arbitrary percentage cuts and lengthy escrow holdbacks. See how GigFlow transforms the economics.
        </p>
      </div>

      {/* Responsive Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs sm:text-sm border-collapse">
          <thead>
            <tr className="border-b border-[#EAE2D5] dark:border-[#262836]">
              <th className="py-4 px-4 font-display font-bold text-slate-500 uppercase tracking-wider text-[11px] w-1/3">
                Feature / Guarantee
              </th>
              <th className="py-4 px-4 font-display font-extrabold text-[#FF5A1F] dark:text-[#FF8958] bg-[#FFF9F5] dark:bg-[#1C181E] rounded-t-2xl w-1/4">
                <div className="flex items-center space-x-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#FF5A1F]" />
                  <span>GigFlow</span>
                </div>
              </th>
              <th className="py-4 px-4 font-display font-bold text-slate-500 dark:text-slate-400 w-1/5">
                Upwork
              </th>
              <th className="py-4 px-4 font-display font-bold text-slate-500 dark:text-slate-400 w-1/5">
                Fiverr
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F0EAE1] dark:divide-[#222430]">
            {FEATURES.map((item, idx) => (
              <tr key={idx} className="hover:bg-slate-50/50 dark:hover:bg-[#1A1C26]/50 transition-colors">
                <td className="py-4 px-4 font-display font-bold text-[#141416] dark:text-white">
                  {item.feature}
                </td>
                <td className="py-4 px-4 font-display font-semibold text-[#141416] dark:text-white bg-[#FFF9F5]/80 dark:bg-[#1C181E]/80">
                  <div className="flex items-center space-x-2 text-[#FF5A1F] dark:text-[#FF8958]">
                    <Check className="w-4 h-4 flex-shrink-0" />
                    <span>{item.gigflow}</span>
                  </div>
                </td>
                <td className="py-4 px-4 text-slate-600 dark:text-slate-400">
                  <div className="flex items-center space-x-2">
                    <X className="w-3.5 h-3.5 text-rose-500 flex-shrink-0" />
                    <span>{item.upwork}</span>
                  </div>
                </td>
                <td className="py-4 px-4 text-slate-600 dark:text-slate-400">
                  <div className="flex items-center space-x-2">
                    <X className="w-3.5 h-3.5 text-rose-500 flex-shrink-0" />
                    <span>{item.fiverr}</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default FeatureComparisonTable;
import React, { useState } from 'react';
import { DollarSign, Check, X, Sparkles, TrendingUp } from 'lucide-react';
import ShinyButton from './ShinyButton';
import { Link } from 'react-router-dom';

const PRESETS = [500, 1200, 2500, 5000];

const FeeComparisonWidget = () => {
  const [contractValue, setContractValue] = useState(1500);

  // Traditional platform calculations (15% platform cut + $30 withdrawal/processing)
  const legacyPlatformCut = Math.round(contractValue * 0.15);
  const legacyPayout = contractValue - legacyPlatformCut;

  // GigFlow calculations (0% fee)
  const gigflowCut = 0;
  const gigflowPayout = contractValue;
  const savings = legacyPlatformCut;

  return (
    <div className="w-full max-w-4xl mx-auto rounded-3xl bg-white dark:bg-[#161821] border border-[#EAE2D5] dark:border-[#262836] shadow-[0_20px_50px_-10px_rgba(20,20,22,0.06)] p-6 sm:p-10">
      <div className="text-center max-w-xl mx-auto mb-8">
        <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-[#FFF0E6] dark:bg-[#232634] text-xs font-display font-semibold text-[#FF5A1F] dark:text-[#FF8958] border border-[#FED7C3] dark:border-[#2D3042] mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          <span>TRANSPARENT ECONOMICS</span>
        </div>
        <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#141416] dark:text-white tracking-tight">
          How Much Do You Save With GigFlow?
        </h3>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-2 font-normal">
          Traditional freelance platforms deduct 10%–20% of your hard-earned contract payouts. GigFlow charges zero.
        </p>
      </div>

      {/* Contract Value Interactive Slider & Presets */}
      <div className="mb-8 p-6 rounded-2xl bg-[#FAF7F2] dark:bg-[#111218] border border-[#EAE2D5] dark:border-[#222430]">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-4">
          <label htmlFor="contract-slider" className="text-xs sm:text-sm font-display font-bold text-[#141416] dark:text-white">
            Simulate Contract Value:
          </label>
          <div className="flex items-center space-x-2">
            {PRESETS.map((amount) => (
              <button
                key={amount}
                type="button"
                onClick={() => setContractValue(amount)}
                className={`px-3 py-1 rounded-lg text-xs font-display font-semibold transition-all ${
                  contractValue === amount
                    ? 'bg-[#FF5A1F] text-white shadow-sm'
                    : 'bg-white dark:bg-[#1C1E28] text-slate-700 dark:text-slate-300 border border-[#EAE2D5] dark:border-[#2D3042]'
                }`}
              >
                ${amount.toLocaleString()}
              </button>
            ))}
          </div>
        </div>

        <input
          id="contract-slider"
          type="range"
          min="200"
          max="10000"
          step="100"
          value={contractValue}
          onChange={(e) => setContractValue(Number(e.target.value))}
          className="w-full h-2 bg-slate-200 dark:bg-[#232634] rounded-lg appearance-none cursor-pointer accent-[#FF5A1F]"
        />

        <div className="flex justify-between text-[11px] font-mono text-slate-400 mt-2">
          <span>$200</span>
          <span className="font-display font-bold text-base text-[#FF5A1F]">
            Selected: ${contractValue.toLocaleString()}
          </span>
          <span>$10,000</span>
        </div>
      </div>

      {/* Side-by-Side Comparison Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
        {/* Legacy Platform Column */}
        <div className="p-6 rounded-2xl border border-rose-200 dark:border-rose-950/40 bg-rose-50/30 dark:bg-rose-950/10 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-rose-200/60 dark:border-rose-900/40 mb-4">
              <span className="font-display font-bold text-sm text-slate-700 dark:text-slate-300">
                Traditional Platforms (Upwork / Fiverr)
              </span>
              <span className="text-xs font-mono text-rose-600 font-bold">15%–20% Cut</span>
            </div>

            <ul className="space-y-3 text-xs text-slate-600 dark:text-slate-400 mb-6">
              <li className="flex justify-between">
                <span>Gross Contract:</span>
                <span className="font-semibold text-slate-800 dark:text-slate-200">${contractValue.toLocaleString()}</span>
              </li>
              <li className="flex justify-between text-rose-600">
                <span className="flex items-center">
                  <X className="w-3.5 h-3.5 mr-1" />
                  Platform Commission (15%):
                </span>
                <span className="font-mono font-bold">-${legacyPlatformCut.toLocaleString()}</span>
              </li>
              <li className="flex justify-between text-slate-500">
                <span>Disbursement Waiting Period:</span>
                <span>5–14 Business Days</span>
              </li>
            </ul>
          </div>

          <div className="pt-4 border-t border-rose-200/60 dark:border-rose-900/40">
            <span className="text-[11px] text-slate-500 block">Freelancer Takes Home:</span>
            <span className="font-display font-black text-2xl sm:text-3xl text-slate-700 dark:text-slate-300">
              ${legacyPayout.toLocaleString()}
            </span>
          </div>
        </div>

        {/* GigFlow Column */}
        <div className="p-6 rounded-2xl border-2 border-[#FF5A1F] bg-gradient-to-b from-[#FFF9F5] to-white dark:from-[#1E1916] dark:to-[#161821] shadow-[0_10px_30px_rgba(255,90,31,0.08)] flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full bg-[#FF5A1F] text-white text-[10px] font-display font-bold tracking-wider uppercase">
            BEST VALUE
          </div>

          <div>
            <div className="flex items-center justify-between pb-3 border-b border-[#FED7C3] dark:border-[#3D251D] mb-4">
              <span className="font-display font-extrabold text-sm text-[#FF5A1F] dark:text-[#FF8958]">
                GigFlow Protocol
              </span>
              <span className="text-xs font-mono text-emerald-600 font-bold mr-16">0% Fee Tier</span>
            </div>

            <ul className="space-y-3 text-xs text-slate-700 dark:text-slate-300 mb-6">
              <li className="flex justify-between">
                <span>Gross Contract:</span>
                <span className="font-semibold text-[#141416] dark:text-white">${contractValue.toLocaleString()}</span>
              </li>
              <li className="flex justify-between text-emerald-600 font-medium">
                <span className="flex items-center">
                  <Check className="w-3.5 h-3.5 mr-1" />
                  Platform Deduction:
                </span>
                <span className="font-mono font-bold">$0.00</span>
              </li>
              <li className="flex justify-between text-slate-600 dark:text-slate-400">
                <span>Disbursement Speed:</span>
                <span className="text-[#FF5A1F] font-semibold">Instant on Approval</span>
              </li>
            </ul>
          </div>

          <div className="pt-4 border-t border-[#FED7C3] dark:border-[#3D251D] flex items-end justify-between">
            <div>
              <span className="text-[11px] text-[#FF5A1F] font-bold block">Freelancer Takes Home (100%):</span>
              <span className="font-display font-black text-2xl sm:text-3xl text-[#141416] dark:text-white">
                ${gigflowPayout.toLocaleString()}
              </span>
            </div>

            <div className="text-right">
              <span className="text-[10px] uppercase font-mono font-bold text-emerald-600 block">Extra Earned:</span>
              <span className="font-display font-extrabold text-lg sm:text-xl text-emerald-600">
                +${savings.toLocaleString()}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 text-center">
        <Link to="/register">
          <ShinyButton variant="primary" className="!px-8 !py-3 font-display">
            Start Earning 100% on GigFlow →
          </ShinyButton>
        </Link>
      </div>
    </div>
  );
};

export default FeeComparisonWidget;

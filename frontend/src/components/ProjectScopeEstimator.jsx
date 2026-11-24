import React, { useState, useMemo } from 'react';
import { Calculator, ArrowRight, Sparkles, CheckCircle2, Clock, DollarSign, Layers } from 'lucide-react';
import ShinyButton from './ShinyButton';
import { Link } from 'react-router-dom';

const PROJECT_TYPES = [
  { id: 'fullstack', label: 'Full-Stack Web App', basePrice: 1500, time: '2–3 Weeks', stack: 'React, Node.js, MongoDB, Tailwind' },
  { id: 'ai', label: 'AI Agent / LLM Integration', basePrice: 2000, time: '2–4 Weeks', stack: 'Python, LangChain, OpenAI, FastAPI' },
  { id: 'design', label: 'UI/UX & Design System', basePrice: 1200, time: '1–2 Weeks', stack: 'Figma, Tailwind Tokens, Radix UI' },
  { id: 'mobile', label: 'Cross-Platform Mobile App', basePrice: 2200, time: '3–5 Weeks', stack: 'React Native, Expo, Supabase' },
  { id: 'web3', label: 'Smart Contract & DApp', basePrice: 2500, time: '3–4 Weeks', stack: 'Solidity, Ethers.js, Wagmi, Hardhat' },
];

const TIERS = [
  { id: 'mvp', label: 'MVP Prototype', multiplier: 1, desc: 'Core feature set ready for initial user validation.' },
  { id: 'production', label: 'Production Ready', multiplier: 1.6, desc: 'Hardened security, automated tests, full responsive layout.' },
  { id: 'scale', label: 'Scale & High-Volume', multiplier: 2.4, desc: 'Real-time sockets, caching, atomic transactions, CI/CD pipeline.' },
];

const ProjectScopeEstimator = () => {
  const [selectedType, setSelectedType] = useState('fullstack');
  const [selectedTier, setSelectedTier] = useState('mvp');

  const currentType = useMemo(() => PROJECT_TYPES.find(p => p.id === selectedType) || PROJECT_TYPES[0], [selectedType]);
  const currentTier = useMemo(() => TIERS.find(t => t.id === selectedTier) || TIERS[0], [selectedTier]);

  const estimatedBudget = useMemo(() => {
    return Math.round(currentType.basePrice * currentTier.multiplier);
  }, [currentType, currentTier]);

  // Milestone breakdown
  const milestones = useMemo(() => {
    const m1 = Math.round(estimatedBudget * 0.35);
    const m2 = Math.round(estimatedBudget * 0.40);
    const m3 = estimatedBudget - m1 - m2;
    return [
      { name: 'Milestone 1: Architecture & Core API', amount: m1, percent: '35%' },
      { name: 'Milestone 2: Feature Implementation & UI', amount: m2, percent: '40%' },
      { name: 'Milestone 3: Testing, Hardening & Launch', amount: m3, percent: '25%' },
    ];
  }, [estimatedBudget]);

  return (
    <div className="w-full max-w-5xl mx-auto rounded-3xl bg-white dark:bg-[#161821] border border-[#EAE2D5] dark:border-[#262836] shadow-[0_20px_50px_-10px_rgba(20,20,22,0.06)] p-6 sm:p-10">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-10">
        <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#FFF0E6] dark:bg-[#232634] text-xs font-display font-semibold text-[#FF5A1F] dark:text-[#FF8958] border border-[#FED7C3] dark:border-[#2D3042] mb-3">
          <Calculator className="w-3.5 h-3.5" />
          <span>INTERACTIVE CONTRACT ESTIMATOR</span>
        </div>
        <h3 className="font-display text-2xl sm:text-4xl font-extrabold text-[#141416] dark:text-white tracking-tight">
          Calculate Your Project Scope & Escrow
        </h3>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-2 font-normal">
          Select your project domain and target complexity to see recommended milestone allocations and suggested delivery timelines.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Controls: Project Type & Complexity (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Step 1: Project Type */}
          <div>
            <label className="text-xs font-display font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3 block">
              1. Select Project Domain
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {PROJECT_TYPES.map((type) => (
                <button
                  key={type.id}
                  type="button"
                  onClick={() => setSelectedType(type.id)}
                  className={`p-3.5 rounded-2xl border text-left transition-all ${
                    selectedType === type.id
                      ? 'bg-[#FFF9F5] dark:bg-[#1C1E28] border-[#FF5A1F] text-[#141416] dark:text-white shadow-[0_4px_16px_rgba(255,90,31,0.12)] ring-1 ring-[#FF5A1F]'
                      : 'bg-[#FAF7F2] dark:bg-[#12131A] border-[#EAE2D5] dark:border-[#242634] text-slate-700 dark:text-slate-300 hover:border-[#FF5A1F]/40'
                  }`}
                >
                  <div className="font-display font-bold text-xs sm:text-sm">{type.label}</div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 truncate">{type.stack}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Step 2: Complexity Tier */}
          <div>
            <label className="text-xs font-display font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3 block">
              2. Select Engineering Complexity
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {TIERS.map((tier) => (
                <button
                  key={tier.id}
                  type="button"
                  onClick={() => setSelectedTier(tier.id)}
                  className={`p-3.5 rounded-2xl border text-left transition-all ${
                    selectedTier === tier.id
                      ? 'bg-[#FFF9F5] dark:bg-[#1C1E28] border-[#FF5A1F] text-[#141416] dark:text-white shadow-[0_4px_16px_rgba(255,90,31,0.12)] ring-1 ring-[#FF5A1F]'
                      : 'bg-[#FAF7F2] dark:bg-[#12131A] border-[#EAE2D5] dark:border-[#242634] text-slate-700 dark:text-slate-300 hover:border-[#FF5A1F]/40'
                  }`}
                >
                  <div className="font-display font-bold text-xs sm:text-sm">{tier.label}</div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                    {tier.desc}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Output: Budget, Timeline & Milestones (5 cols) */}
        <div className="lg:col-span-5 rounded-2xl bg-gradient-to-b from-[#FFF9F5] to-[#FAF7F2] dark:from-[#1A1820] dark:to-[#12131A] border border-[#FED7C3] dark:border-[#2D3042] p-6 space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-[#F0EAE1] dark:border-[#242634]">
            <div>
              <span className="text-[10px] font-mono font-bold uppercase text-slate-500 block">Recommended Escrow Budget</span>
              <div className="font-display font-black text-3xl sm:text-4xl text-[#FF5A1F] dark:text-[#FF8958] mt-0.5">
                ${estimatedBudget.toLocaleString()}
              </div>
            </div>
            <div className="text-right">
              <span className="text-[10px] font-mono font-bold uppercase text-slate-500 block">Est. Timeline</span>
              <span className="text-xs font-display font-bold text-slate-800 dark:text-slate-200 flex items-center justify-end mt-1">
                <Clock className="w-3.5 h-3.5 mr-1 text-[#FF5A1F]" />
                {currentType.time}
              </span>
            </div>
          </div>

          {/* Recommended Milestones */}
          <div className="space-y-3">
            <span className="text-xs font-display font-bold text-[#141416] dark:text-white block">
              Suggested 3-Part Milestone Escrow
            </span>
            <div className="space-y-2">
              {milestones.map((m, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-2.5 rounded-xl bg-white dark:bg-[#161821] border border-[#EAE2D5] dark:border-[#232634] text-xs"
                >
                  <div className="flex items-center space-x-2">
                    <span className="w-5 h-5 rounded-md bg-[#FFEFE5] dark:bg-[#2A2C37] text-[#FF5A1F] font-mono font-bold text-[10px] flex items-center justify-center">
                      {idx + 1}
                    </span>
                    <span className="font-medium text-slate-800 dark:text-slate-200">{m.name}</span>
                  </div>
                  <span className="font-display font-bold text-[#FF5A1F]">${m.amount.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Value Callout */}
          <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/25 flex items-center space-x-2.5 text-xs text-emerald-800 dark:text-emerald-300">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
            <span>0% platform fee: Freelancer keeps all ${estimatedBudget.toLocaleString()}.</span>
          </div>

          {/* Direct CTA */}
          <Link to="/gigs/create" className="block w-full">
            <ShinyButton variant="primary" icon={ArrowRight} className="!w-full !py-3.5 !text-sm">
              Publish This Scoped Brief →
            </ShinyButton>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProjectScopeEstimator;
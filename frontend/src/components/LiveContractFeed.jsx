import React from 'react';
import { ShieldCheck, CheckCircle2, Clock, Zap, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const LiveContractFeed = ({ gigs = [] }) => {
  // Use actual dynamic gigs from the store
  const displayGigs = Array.isArray(gigs) && gigs.length > 0 ? gigs.slice(0, 4) : [];

  return (
    <div className="w-full max-w-5xl mx-auto rounded-3xl bg-white dark:bg-[#161821] border border-[#EAE2D5] dark:border-[#262836] shadow-[0_20px_50px_-10px_rgba(20,20,22,0.06)] p-6 sm:p-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#FFF0E6] dark:bg-[#232634] text-xs font-display font-semibold text-[#FF5A1F] dark:text-[#FF8958] border border-[#FED7C3] dark:border-[#2D3042] mb-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>REAL-TIME MARKET ACTIVITY</span>
          </div>
          <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#141416] dark:text-white tracking-tight">
            Live Contract Activity & Proof of Escrow
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1 font-normal">
            Real milestone opportunities funded by verified founders and claimed by engineering teams.
          </p>
        </div>

        <a
          href="#explore-marketplace"
          className="inline-flex items-center space-x-1.5 text-xs font-display font-bold text-[#FF5A1F] dark:text-[#FF8958] hover:underline"
        >
          <span>View All Gigs</span>
          <ArrowUpRight className="w-4 h-4" />
        </a>
      </div>

      {displayGigs.length === 0 ? (
        <div className="text-center py-12 rounded-2xl bg-[#FAF7F2] dark:bg-[#111218] border border-dashed border-[#EAE2D5] dark:border-[#222430]">
          <p className="text-xs text-slate-500">Live marketplace activity will stream here as new briefs are scoped.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {displayGigs.map((gig) => {
            const clientName = gig.clientId?.name || 'Verified Client';
            const initials = clientName.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase() || 'VC';
            const budget = Number(gig.budget) || 0;
            const bidsCount = Array.isArray(gig.bids) ? gig.bids.length : 0;

            return (
              <div
                key={gig._id}
                className="p-5 rounded-2xl bg-[#FAF7F2] dark:bg-[#12131A] border border-[#EAE2D5] dark:border-[#222430] hover:border-[#FF5A1F]/40 transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      <div className="w-8 h-8 rounded-xl bg-[#FFEFE5] dark:bg-[#2A2C37] text-[#FF5A1F] font-display font-extrabold text-xs flex items-center justify-center border border-[#FED7C3] dark:border-[#2D3042]">
                        {initials}
                      </div>
                      <div>
                        <div className="text-xs font-display font-bold text-[#141416] dark:text-white flex items-center">
                          <span>{clientName}</span>
                          <ShieldCheck className="w-3.5 h-3.5 ml-1 text-emerald-600 inline" />
                        </div>
                        <span className="text-[10px] text-slate-500 font-mono">
                          {gig.status === 'open' ? 'Open for Bidding' : 'Assigned in Escrow'}
                        </span>
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="font-display font-black text-base text-[#FF5A1F] dark:text-[#FF8958]">
                        ${budget.toLocaleString()}
                      </span>
                      <span className="text-[10px] text-emerald-600 dark:text-emerald-400 block font-semibold">
                        100% Escrow
                      </span>
                    </div>
                  </div>

                  <h4 className="font-display font-bold text-sm text-[#141416] dark:text-white line-clamp-1 group-hover:text-[#FF5A1F] transition-colors">
                    {gig.title}
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 line-clamp-2 leading-relaxed font-normal">
                    {gig.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#EAE2D5]/70 dark:border-[#242634] flex items-center justify-between text-[11px] text-slate-500">
                  <span className="flex items-center">
                    <Clock className="w-3.5 h-3.5 mr-1 text-[#FF5A1F]" />
                    {bidsCount} {bidsCount === 1 ? 'proposal' : 'proposals'} submitted
                  </span>
                  <Link
                    to={`/gigs/${gig._id}`}
                    className="font-display font-semibold text-[#FF5A1F] hover:underline flex items-center space-x-1"
                  >
                    <span>Inspect Brief</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default LiveContractFeed;
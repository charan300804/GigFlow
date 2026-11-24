import React from 'react';

const ITEMS = [
  { label: '0% Platform Commission', tag: 'GUARANTEE', icon: '✦' },
  { label: 'Full-Stack React & Next.js', tag: 'TOP SKILL', icon: '⚡' },
  { label: '100% Protected Milestone Escrow', tag: 'SECURITY', icon: '🛡' },
  { label: 'AI Agents & LLM Engineering', tag: 'TRENDING', icon: '✦' },
  { label: 'Direct Client-Developer Chat', tag: 'REAL-TIME', icon: '⚡' },
  { label: 'Instant WebSocket Dispatch', tag: 'SOCKET.IO', icon: '✦' },
  { label: 'Verified Global Builders', tag: 'VETTED', icon: '★' },
  { label: 'Zero Middleman Markups', tag: 'DIRECT', icon: '✦' },
];

const MarqueeTicker = ({ className = '' }) => {
  return (
    <div className={`relative w-full overflow-hidden py-4 border-y border-[#EAE2D5] dark:border-[#232634] bg-white/60 dark:bg-[#12131A]/60 backdrop-blur-md select-none group ${className}`}>
      {/* Side gradient fade masks */}
      <div className="pointer-events-none absolute left-0 inset-y-0 w-24 bg-gradient-to-r from-[#FAF7F2] dark:from-[#0F1015] to-transparent z-10" />
      <div className="pointer-events-none absolute right-0 inset-y-0 w-24 bg-gradient-to-l from-[#FAF7F2] dark:from-[#0F1015] to-transparent z-10" />

      {/* Marquee Track (doubled for seamless infinite loop) */}
      <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused] space-x-8 items-center">
        {[...ITEMS, ...ITEMS].map((item, idx) => (
          <div
            key={idx}
            className="flex items-center space-x-3 text-xs sm:text-sm font-display font-medium text-slate-800 dark:text-slate-200 whitespace-nowrap"
          >
            <span className="text-[#FF5A1F] font-bold">{item.icon}</span>
            <span className="tracking-tight">{item.label}</span>
            <span className="text-[10px] uppercase font-mono font-bold tracking-wider px-2 py-0.5 rounded-full bg-[#FFF0E6] dark:bg-[#232634] text-[#FF5A1F] dark:text-[#FF8958] border border-[#FED7C3] dark:border-[#2D3042]">
              {item.tag}
            </span>
            <span className="text-slate-300 dark:text-slate-700 ml-4">•</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MarqueeTicker;

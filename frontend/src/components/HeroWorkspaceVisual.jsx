import React, { useRef, useState } from 'react';
import { ShieldCheck, CheckCircle2, Lock, ArrowUpRight, Zap, Sparkles } from 'lucide-react';

/**
 * HeroWorkspaceVisual
 * An interactive 3D perspective tilt card that acts as the hero centerpiece.
 * Simulates a live contract in active execution with milestone tracking,
 * verified escrow guarantees, and zero-fee settlement.
 */
const HeroWorkspaceVisual = () => {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    // Calculate tilt angle (-8 to +8 degrees)
    const rotateY = ((x - centerX) / centerX) * 8;
    const rotateX = -((y - centerY) / centerY) * 8;
    setTilt({ x: rotateX, y: rotateY });
  };

  const handleMouseEnter = () => setIsHovered(true);
  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ x: 0, y: 0 });
  };

  return (
    <div
      className="relative w-full max-w-lg mx-auto py-6"
      style={{ perspective: '1000px' }}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Background ambient warm glow */}
      <div className="absolute -inset-4 bg-gradient-to-tr from-[#FF5A1F]/20 via-[#F59E0B]/15 to-transparent rounded-3xl blur-2xl pointer-events-none opacity-70" />

      {/* Floating Badge 1 - Top Left */}
      <div className="absolute -top-3 -left-4 z-20 hidden sm:flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-white dark:bg-[#1C1E28] border border-[#EAE2D5] dark:border-[#2D3042] shadow-[0_8px_20px_rgba(20,20,22,0.06)] animate-float">
        <div className="w-5 h-5 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center text-xs">
          ✓
        </div>
        <span className="text-xs font-display font-bold text-[#141416] dark:text-white">
          $1,250 Escrow Secured
        </span>
      </div>

      {/* Floating Badge 2 - Bottom Right */}
      <div className="absolute -bottom-2 -right-4 z-20 hidden sm:flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-white dark:bg-[#1C1E28] border border-[#FED7C3] dark:border-[#2D3042] shadow-[0_8px_20px_rgba(255,90,31,0.12)] animate-float [animation-delay:2s]">
        <Zap className="w-4 h-4 text-[#FF5A1F]" />
        <span className="text-xs font-display font-bold text-[#FF5A1F] dark:text-[#FF8958]">
          0% Platform Fee Kept
        </span>
      </div>

      {/* Main 3D Card */}
      <div
        ref={cardRef}
        style={{
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          transition: isHovered ? 'transform 0.1s ease-out' : 'transform 0.5s ease-out',
        }}
        className="relative z-10 rounded-3xl bg-white dark:bg-[#161821] border border-[#EAE2D5] dark:border-[#262836] shadow-[0_20px_50px_-10px_rgba(20,20,22,0.08)] p-6 sm:p-7 space-y-6"
      >
        {/* Card Header */}
        <div className="flex items-center justify-between pb-4 border-b border-[#F0EAE1] dark:border-[#242634]">
          <div className="flex items-center space-x-2.5">
            <div className="w-10 h-10 rounded-2xl bg-[#FFEFE5] dark:bg-[#2A2C37] text-[#FF5A1F] dark:text-[#FF8958] flex items-center justify-center font-display font-extrabold text-sm border border-[#FED7C3] dark:border-[#2D3042]">
              FS
            </div>
            <div>
              <div className="flex items-center space-x-1">
                <span className="text-xs font-display font-bold text-[#141416] dark:text-white">FinTech Studio</span>
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 inline" />
              </div>
              <span className="text-[11px] text-slate-500 font-normal">Active Contract • Scoped Brief</span>
            </div>
          </div>

          <div className="text-right">
            <span className="text-[10px] uppercase font-mono font-bold text-slate-500 block">Milestone Escrow</span>
            <span className="font-display font-extrabold text-xl text-[#FF5A1F] dark:text-[#FF8958]">$1,250</span>
          </div>
        </div>

        {/* Contract Title & Live Status */}
        <div>
          <div className="inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 text-[10px] font-mono font-semibold mb-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>CONTRACT IN FLIGHT</span>
          </div>
          <h3 className="font-display font-bold text-base sm:text-lg text-[#141416] dark:text-white leading-snug">
            Real-Time Analytics & WebSocket Charting Architecture
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 font-normal line-clamp-2">
            Build reactive charts with interactive zoom, high-frequency socket feeds, and secure JWT token handshakes.
          </p>
        </div>

        {/* Active Milestones Progress Bar */}
        <div className="space-y-3 p-4 rounded-2xl bg-[#FAF7F2] dark:bg-[#111218] border border-[#EAE2D5] dark:border-[#222430]">
          <div className="flex justify-between items-center text-xs">
            <span className="font-display font-bold text-[#141416] dark:text-white">Milestone Progress</span>
            <span className="font-mono text-[11px] font-semibold text-[#FF5A1F]">2 of 3 Completed (67%)</span>
          </div>

          <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-[#232634] overflow-hidden">
            <div className="h-full bg-[#FF5A1F] rounded-full transition-all duration-500" style={{ width: '67%' }} />
          </div>

          {/* Stepper Checklist */}
          <div className="space-y-2 pt-1 text-xs">
            <div className="flex items-center justify-between text-slate-700 dark:text-slate-300">
              <span className="flex items-center font-medium">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 mr-2 flex-shrink-0" />
                Backend Node & Socket Architecture
              </span>
              <span className="font-mono text-[11px] text-emerald-600 font-semibold">$500 Released</span>
            </div>

            <div className="flex items-center justify-between text-[#141416] dark:text-white font-semibold">
              <span className="flex items-center">
                <div className="w-3.5 h-3.5 rounded-full border-2 border-[#FF5A1F] border-t-transparent animate-spin mr-2 flex-shrink-0" />
                Frontend React & Canvas Motion
              </span>
              <span className="font-mono text-[11px] text-[#FF5A1F] font-bold">In Review ($450)</span>
            </div>

            <div className="flex items-center justify-between text-slate-500 font-normal">
              <span className="flex items-center">
                <Lock className="w-3.5 h-3.5 text-slate-400 mr-2 flex-shrink-0" />
                Final QA & Deployment Sign-off
              </span>
              <span className="font-mono text-[11px] text-slate-500">$300 Escrow Lock</span>
            </div>
          </div>
        </div>

        {/* Card Footer Guarantee */}
        <div className="flex items-center justify-between pt-2 text-xs">
          <div className="flex items-center space-x-2 text-slate-500">
            <Sparkles className="w-4 h-4 text-[#FF5A1F]" />
            <span className="text-[11px] font-medium">Auto-Released on Milestone Approval</span>
          </div>

          <div className="flex items-center space-x-1 text-[#FF5A1F] font-display font-bold text-xs">
            <span>Live Sync</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroWorkspaceVisual;

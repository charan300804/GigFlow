import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Clock, ShieldCheck } from 'lucide-react';
import SpotlightCard from './SpotlightCard';

const GigCard = ({ gig }) => {
    // Determine dynamic tags based on gig content
    const getTags = () => {
        const text = `${gig.title} ${gig.description}`.toLowerCase();
        const tags = [];
        if (text.includes('react')) tags.push('React');
        if (text.includes('tailwind')) tags.push('TailwindCSS');
        if (text.includes('dashboard') || text.includes('ui')) tags.push('UI/UX');
        if (text.includes('node') || text.includes('backend') || text.includes('api')) tags.push('Full-Stack');
        if (text.includes('ai') || text.includes('llm') || text.includes('prompt')) tags.push('AI Engineering');
        if (text.includes('web3') || text.includes('contract')) tags.push('Web3');
        if (tags.length === 0) tags.push('Development', 'Remote');
        return tags.slice(0, 3);
    };

    const tags = getTags();
    const ownerName = gig.ownerId?.name || 'Unknown Client';
    const initials = ownerName.charAt(0).toUpperCase();

    return (
        <SpotlightCard
            className="group flex flex-col h-full bg-white dark:bg-[#15161E] border border-[#EAE2D5] dark:border-[#232634] hover:border-[#FF5A1F]/50 dark:hover:border-[#FF5A1F]/40 shadow-[0_4px_16px_rgba(20,20,22,0.03)] hover:shadow-[0_12px_24px_-6px_rgba(255,90,31,0.08)] transition-all duration-300 hover:-translate-y-1 rounded-2xl"
            spotlightColor="rgba(255, 90, 31, 0.08)"
            borderColor="rgba(255, 90, 31, 0.25)"
        >
            <div className="p-6 flex-grow flex flex-col justify-between">
                <div>
                    {/* Top Row: Client & Budget Badge */}
                    <div className="flex justify-between items-start mb-4 gap-2">
                        <div className="flex items-center space-x-2.5">
                            <div className="h-9 w-9 rounded-xl bg-[#FFEFE5] dark:bg-[#232634] border border-[#FED7C3] dark:border-[#2D3042] flex items-center justify-center text-xs font-bold font-display text-[#FF5A1F] dark:text-[#FF8958] flex-shrink-0 shadow-sm">
                                {initials}
                            </div>
                            <div className="flex flex-col min-w-0">
                                <div className="flex items-center space-x-1">
                                    <span className="text-xs font-semibold text-[#141416] dark:text-slate-200 truncate max-w-[130px]">
                                        {ownerName}
                                    </span>
                                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 flex-shrink-0" aria-label="Verified client" />
                                </div>
                                <span className="text-[11px] text-slate-500 dark:text-slate-400">Verified Client</span>
                            </div>
                        </div>

                        {/* Budget Pill - Must contain '$750' for tests */}
                        <div className="flex items-center space-x-2 flex-shrink-0">
                            <div className="bg-[#FFF9F5] dark:bg-[#1C1E28] border border-[#FED7C3] dark:border-[#2D3042] text-[#FF5A1F] dark:text-[#FF8958] px-3 py-1 rounded-full text-xs font-display font-extrabold tracking-tight shadow-sm flex items-center">
                                ${gig.budget}
                            </div>
                            {gig.status && (
                                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                                    gig.status === 'assigned'
                                        ? 'bg-blue-50 dark:bg-blue-500/15 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-500/30'
                                        : 'bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-500/30'
                                }`}>
                                    {gig.status}
                                </span>
                            )}
                        </div>
                    </div>

                    {/* Title */}
                    <Link to={`/gigs/${gig._id}`} className="block group/title focus:outline-none focus:underline">
                        <h3 className="font-display text-lg font-bold text-[#141416] dark:text-white group-hover/title:text-[#FF5A1F] dark:group-hover/title:text-[#FF7A45] transition-colors line-clamp-1 mb-2 tracking-tight">
                            {gig.title}
                        </h3>
                    </Link>

                    {/* Description */}
                    <p className="text-slate-600 dark:text-slate-300 text-sm line-clamp-3 leading-relaxed mb-4 font-normal">
                        {gig.description}
                    </p>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mt-2">
                    {tags.map((tag) => (
                        <span
                            key={tag}
                            className="text-[11px] font-medium px-2.5 py-0.5 rounded-md bg-[#FAF7F2] dark:bg-[#1C1E28] text-slate-700 dark:text-slate-300 border border-[#EAE2D5] dark:border-[#2D3042]"
                        >
                            {tag}
                        </span>
                    ))}
                </div>
            </div>

            {/* Footer row */}
            <div className="px-6 py-3.5 bg-[#FAF7F2]/70 dark:bg-[#12131A]/60 border-t border-[#EAE2D5] dark:border-[#232634] flex justify-between items-center mt-auto">
                <div className="flex items-center text-xs text-slate-500 dark:text-slate-400 font-medium">
                    <Clock className="w-3.5 h-3.5 mr-1.5 text-slate-400 dark:text-slate-500" aria-hidden="true" />
                    <span>{gig.createdAt ? new Date(gig.createdAt).toLocaleDateString() : 'Posted recently'}</span>
                </div>
                <Link
                    to={`/gigs/${gig._id}`}
                    aria-label={`View details for ${gig.title}`}
                    className="text-xs font-display font-semibold text-[#FF5A1F] dark:text-[#FF8958] hover:text-[#EA4B13] dark:hover:text-[#FFA07A] flex items-center group/link focus:outline-none focus:underline"
                >
                    <span>View Details</span>
                    <ArrowUpRight className="w-3.5 h-3.5 ml-1 transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" aria-hidden="true" />
                </Link>
            </div>
        </SpotlightCard>
    );
};

export default GigCard;

import React from 'react';
import { Link } from 'react-router-dom';

const GigCard = ({ gig }) => {
    return (
        <div className="bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden group flex flex-col h-full">
            <div className="p-6 flex-grow">
                <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center space-x-2">
                        <div className="h-8 w-8 rounded-full bg-gradient-to-br from-primary-100 to-secondary-100 flex items-center justify-center text-primary-600 font-bold text-xs">
                            {gig.ownerId?.name?.charAt(0).toUpperCase() || 'U'}
                        </div>
                        <span className="text-xs text-gray-500 font-medium">
                            {gig.ownerId?.name || 'Unknown Client'}
                        </span>
                    </div>
                    <div className="flex items-center space-x-2">
                        <span className="bg-green-50 text-green-700 px-3 py-1 rounded-full text-xs font-bold tracking-wide">
                            ${gig.budget}
                        </span>
                        {gig.status && (
                            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                                gig.status === 'assigned' ? 'bg-blue-100 text-blue-800' : 'bg-emerald-100 text-emerald-800'
                            }`}>
                                {gig.status}
                            </span>
                        )}
                    </div>
                </div>

                <Link to={`/gigs/${gig._id}`} className="block group-hover:text-primary-600 transition-colors">
                    <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-1">{gig.title}</h3>
                </Link>
                <p className="text-gray-600 text-sm line-clamp-3 leading-relaxed mb-4">
                    {gig.description}
                </p>
            </div>

            <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-between items-center">
                <span className="text-xs text-gray-400 font-medium">Posted recently</span>
                <Link to={`/gigs/${gig._id}`} className="text-sm font-semibold text-primary-600 hover:text-primary-700 flex items-center group/link">
                    View Details
                    <svg className="w-4 h-4 ml-1 transform group-hover/link:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                </Link>
            </div>
        </div>
    );
};

export default GigCard;

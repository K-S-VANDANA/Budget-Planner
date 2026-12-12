import React from 'react';

export default function RecommendationReason({ reason }) {
  return (
    <div className="bg-white border border-stone-200 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-3">
        <h4 className="font-bold text-stone-800 text-lg">{reason.locationName}</h4>
        <div className="bg-green-100 text-green-800 text-xs font-bold px-2 py-1 rounded-md border border-green-200">
          {reason.matchScore}% Match
        </div>
      </div>
      
      <div className="flex flex-wrap gap-1.5 mb-3">
        {reason.matchedInterests.map(int => (
          <span key={int} className="bg-stone-100 text-stone-600 text-xs px-2 py-0.5 rounded font-medium">
            {int}
          </span>
        ))}
      </div>
      
      <p className="text-stone-600 text-sm leading-relaxed">
        {reason.reasonText}
      </p>
    </div>
  );
}

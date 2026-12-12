import React from 'react';

export default function HeritageTrail({ locations, from, to }) {
  if (!locations || locations.length === 0) return null;

  return (
    <div className="relative pl-6 py-4">
      {/* Starting point */}
      <div className="relative mb-8">
        <div className="absolute -left-[30px] top-1 w-4 h-4 rounded-full bg-emerald-500 border-4 border-white shadow-sm z-10"></div>
        <div className="absolute -left-6 top-5 bottom-[-2rem] w-0.5 bg-stone-200"></div>
        <h4 className="font-bold text-stone-800 text-lg">Depart from {from}</h4>
        <p className="text-xs text-stone-500 mt-1">Beginning of your journey</p>
      </div>

      {/* Locations */}
      {locations.map((loc, idx) => (
        <div key={loc.id} className="relative mb-8 last:mb-8">
          <div className="absolute -left-[33px] top-1 w-6 h-6 rounded-full bg-primary-600 text-white flex items-center justify-center text-xs font-bold border-2 border-white shadow-sm z-10">
            {idx + 1}
          </div>
          <div className="absolute -left-6 top-7 bottom-[-2.5rem] w-0.5 bg-stone-200"></div>
          
          <div className="bg-stone-50 p-4 rounded-xl border border-stone-100 hover:border-primary-200 transition-colors">
            <h4 className="font-bold text-primary-900">{loc.name}</h4>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-xs font-medium text-stone-500 bg-white px-2 py-0.5 rounded border border-stone-200">{loc.type}</span>
            </div>
          </div>
        </div>
      ))}

      {/* End point */}
      <div className="relative">
        <div className="absolute -left-[32px] top-1 w-5 h-5 rounded-full bg-primary-800 border-4 border-white shadow-sm z-10"></div>
        <h4 className="font-bold text-stone-800 text-lg">Destination: {to}</h4>
        <p className="text-xs text-stone-500 mt-1">End of curated trail</p>
      </div>
    </div>
  );
}

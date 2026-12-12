import React from 'react';

export default function TripOverview({ data }) {
  if (!data) return null;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-stone-100 overflow-hidden">
      <div className="bg-primary-900 p-6 sm:p-8 text-white relative">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary-400 via-primary-900 to-black"></div>
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <span className="text-2xl font-serif">{data.from}</span>
            <div className="flex flex-col items-center px-4">
              <span className="text-xs text-primary-200 uppercase tracking-widest mb-1">{data.travelStyle} Pace</span>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-16 text-primary-400" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
            </div>
            <span className="text-2xl font-serif text-primary-300 font-bold">{data.to}</span>
          </div>
          
          <div className="flex gap-4 items-center text-sm font-medium">
            <div className="bg-white/10 px-4 py-2 rounded-lg backdrop-blur-sm border border-white/10 flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-primary-300" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" /></svg>
              {data.days} Days
            </div>
            <div className="bg-white/10 px-4 py-2 rounded-lg backdrop-blur-sm border border-white/10 flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-primary-300" viewBox="0 0 20 20" fill="currentColor"><path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" /></svg>
              {data.travellers} Travellers
            </div>
          </div>
        </div>
      </div>
      
      <div className="p-6 sm:p-8 space-y-6">
        <div>
          <h3 className="text-sm font-bold text-stone-400 uppercase tracking-widest mb-3">AI Journey Summary</h3>
          <p className="text-stone-700 leading-relaxed text-lg font-serif italic">"{data.summary}"</p>
        </div>
        
        <div>
          <h3 className="text-sm font-bold text-stone-400 uppercase tracking-widest mb-3">Your Interests</h3>
          <div className="flex flex-wrap gap-2">
            {data.interests.map((interest, idx) => (
              <span key={idx} className="bg-primary-50 text-primary-800 border border-primary-200 px-3 py-1 rounded-full text-sm font-medium">
                {interest}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

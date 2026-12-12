import React from 'react';

export default function LocationCard({ location, onViewOnMap }) {
  return (
    <div className="bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow group">
      <div className="h-48 bg-stone-200 relative overflow-hidden">
        {/* Placeholder for actual image - using gradient for now */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-700/80 to-stone-900/90 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+CgkJPHBhdGggZD0iTTAgMGg0MHY0MEgweiIgZmlsbD0ibm9uZSIvPgoJCTxwYXRoIGQ9Ik0wIDIwaDQwTTIwIDB2NDAiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjEpIiBzdHJva2Utd2lkdGg9IjEiLz4KPC9zdmc+')] opacity-30"></div>
        
        <div className="absolute bottom-4 left-4 right-4">
          <div className="flex gap-2 mb-2 flex-wrap">
            <span className="bg-white/20 backdrop-blur-md text-white text-xs px-2.5 py-1 rounded-full font-medium border border-white/20">
              {location.heritageType}
            </span>
            {location.interests?.slice(0,2).map(int => (
              <span key={int} className="bg-primary-500/80 backdrop-blur-md text-white text-xs px-2.5 py-1 rounded-full font-medium border border-primary-400/50">
                {int}
              </span>
            ))}
          </div>
          <h4 className="text-2xl font-serif font-bold text-white leading-tight">{location.name}</h4>
          <p className="text-primary-100 text-sm flex items-center gap-1 mt-1">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" /></svg>
            {location.destination}
          </p>
        </div>
      </div>
      
      <div className="p-5">
        <p className="text-stone-600 text-sm leading-relaxed mb-4">{location.description}</p>
        
        <div className="bg-primary-50 rounded-xl p-4 mb-4 border border-primary-100">
          <div className="flex items-start gap-3">
            <span className="text-lg mt-0.5">✨</span>
            <div>
              <p className="text-xs font-bold text-primary-800 uppercase tracking-wider mb-1">Why this place?</p>
              <p className="text-sm text-primary-900/80 font-medium">{location.reason}</p>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between mt-4 pt-4 border-t border-stone-100">
          <div className="flex items-center gap-2 text-stone-500 text-sm font-medium">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            Duration: {location.duration}
          </div>
          <button 
            onClick={onViewOnMap}
            className="text-primary-600 hover:text-primary-800 font-semibold text-sm flex items-center gap-1 transition-colors"
          >
            View on Map
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
          </button>
        </div>
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import LocationCard from './LocationCard';

export default function DayItinerary({ itinerary, onViewOnMap }) {
  const [expandedDays, setExpandedDays] = useState(
    itinerary.reduce((acc, day, idx) => {
      acc[idx] = true;
      return acc;
    }, {})
  );

  const toggleDay = (idx) => {
    setExpandedDays(prev => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <div className="space-y-6">
      {itinerary.map((dayPlan, idx) => (
        <div key={idx} className="bg-white rounded-2xl shadow-sm border border-stone-100 overflow-hidden">
          <button 
            onClick={() => toggleDay(idx)}
            className="w-full flex items-center justify-between p-6 bg-stone-50/50 hover:bg-stone-50 transition-colors focus:outline-none"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-primary-100 text-primary-800 rounded-xl flex flex-col items-center justify-center">
                <span className="text-[10px] font-bold uppercase tracking-wider">Day</span>
                <span className="text-lg font-bold leading-none">{dayPlan.day}</span>
              </div>
              <h3 className="text-xl font-serif font-bold text-stone-800 text-left">{dayPlan.title}</h3>
            </div>
            <div className={`transform transition-transform ${expandedDays[idx] ? 'rotate-180' : ''}`}>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-stone-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </button>
          
          {expandedDays[idx] && (
            <div className="p-6 pt-2 space-y-8 border-t border-stone-100">
              {dayPlan.slots.map((slot) => (
                <div key={slot.id} className="relative pl-4 sm:pl-8">
                  <div className="absolute left-0 top-0 bottom-0 w-px bg-stone-200"></div>
                  
                  <div className="mb-3 flex items-center gap-3 relative">
                    <div className="absolute -left-5 sm:-left-9 w-2 h-2 rounded-full bg-primary-400 ring-4 ring-white"></div>
                    <span className="text-xs font-bold text-stone-400 uppercase tracking-wider flex items-center gap-2">
                      {slot.time === 'Morning' && '🌅'}
                      {slot.time === 'Afternoon' && '☀️'}
                      {slot.time === 'Evening' && '🌙'}
                      {slot.time}
                    </span>
                  </div>

                  {slot.type === 'location' ? (
                    <LocationCard 
                      location={slot.location} 
                      onViewOnMap={() => onViewOnMap(slot.location.id)} 
                    />
                  ) : (
                    <div className="bg-stone-50 p-4 rounded-xl border border-stone-100 border-dashed text-stone-600 flex items-center gap-3">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-stone-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" /></svg>
                      <span className="font-medium">{slot.info}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

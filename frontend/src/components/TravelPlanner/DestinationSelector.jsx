import React from 'react';

const destinations = [
  { id: 'Hampi', name: 'Hampi', tagline: 'Ruins of Vijayanagara' },
  { id: 'Badami', name: 'Badami & Aihole', tagline: 'Cradle of Temple Architecture' },
  { id: 'Mysuru', name: 'Mysuru', tagline: 'City of Palaces' },
  { id: 'Coastal', name: 'Coastal Karnataka', tagline: 'Temples & Pristine Beaches' }
];

export default function DestinationSelector({ selected, onSelect }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {destinations.map(dest => (
        <button
          key={dest.id}
          type="button"
          onClick={() => onSelect(dest.id)}
          className={`relative p-4 rounded-xl border-2 text-left overflow-hidden group transition-all h-24 ${
            selected === dest.id
              ? 'border-primary-600 shadow-md bg-white'
              : 'border-stone-200 bg-white hover:border-primary-300 hover:shadow-sm'
          }`}
        >
          <div className="relative z-10 flex flex-col justify-center h-full">
            <h4 className={`font-bold text-lg ${selected === dest.id ? 'text-primary-800' : 'text-stone-800 group-hover:text-primary-700'}`}>
              {dest.name}
            </h4>
            <p className="text-xs text-stone-500 mt-1">{dest.tagline}</p>
          </div>
          {selected === dest.id && (
            <div className="absolute top-4 right-4 text-primary-600">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          )}
        </button>
      ))}
    </div>
  );
}

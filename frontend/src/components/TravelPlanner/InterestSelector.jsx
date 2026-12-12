import React from 'react';

export default function InterestSelector({ interest, isSelected, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex items-center gap-2 px-4 py-3 rounded-full border transition-all duration-200 ${
        isSelected 
          ? 'bg-primary-50 border-primary-500 text-primary-900 shadow-sm' 
          : 'bg-white border-stone-200 text-stone-600 hover:border-primary-300 hover:bg-stone-50'
      }`}
    >
      <span className="text-xl">{interest.icon}</span>
      <span className="font-medium text-sm">{interest.label}</span>
      {isSelected && (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-primary-600 ml-1" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
        </svg>
      )}
    </button>
  );
}

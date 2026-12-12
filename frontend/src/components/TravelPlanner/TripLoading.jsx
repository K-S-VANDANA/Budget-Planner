import React, { useState, useEffect } from 'react';

const messages = [
  "Understanding your travel preferences...",
  "Exploring Karnataka's heritage...",
  "Finding places that match your interests...",
  "Connecting nearby heritage locations...",
  "Creating your personalized journey..."
];

export default function TripLoading() {
  const [msgIdx, setMsgIdx] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setMsgIdx(prev => (prev + 1) % messages.length);
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 bg-stone-50 z-50 flex flex-col items-center justify-center p-4">
      <div className="relative w-24 h-24 mb-8">
        <div className="absolute inset-0 border-4 border-stone-200 rounded-full"></div>
        <div className="absolute inset-0 border-4 border-primary-600 rounded-full border-t-transparent animate-spin"></div>
        <div className="absolute inset-0 flex items-center justify-center text-3xl text-primary-700 font-serif">
          A
        </div>
      </div>
      
      <h2 className="text-2xl font-serif font-bold text-stone-800 mb-4">Curating Your Heritage Journey</h2>
      
      <div className="h-8 relative w-full max-w-sm text-center">
        {messages.map((msg, idx) => (
          <p 
            key={idx}
            className={`absolute w-full left-0 transition-opacity duration-500 text-stone-500 font-medium ${idx === msgIdx ? 'opacity-100' : 'opacity-0'}`}
          >
            {msg}
          </p>
        ))}
      </div>
      
      <div className="mt-12 flex gap-2">
        <span className="w-2 h-2 rounded-full bg-primary-300 animate-pulse"></span>
        <span className="w-2 h-2 rounded-full bg-primary-400 animate-pulse" style={{ animationDelay: '150ms' }}></span>
        <span className="w-2 h-2 rounded-full bg-primary-500 animate-pulse" style={{ animationDelay: '300ms' }}></span>
      </div>
    </div>
  );
}

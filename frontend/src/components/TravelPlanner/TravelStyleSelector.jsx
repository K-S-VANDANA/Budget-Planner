import React from 'react';

const styles = [
  { id: 'Relaxed', icon: '☀️', title: 'Relaxed', desc: 'Slow paced, fewer sites, more leisure time' },
  { id: 'Balanced', icon: '⚖️', title: 'Balanced', desc: 'Mix of exploration and relaxation' },
  { id: 'Exploration Heavy', icon: '🧭', title: 'Exploration Heavy', desc: 'Action-packed, maximizing site visits' }
];

export default function TravelStyleSelector({ selected, onSelect }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {styles.map(style => (
        <button
          key={style.id}
          type="button"
          onClick={() => onSelect(style.id)}
          className={`flex flex-col items-start p-5 rounded-2xl border-2 text-left transition-all ${
            selected === style.id
              ? 'border-primary-600 bg-primary-50 shadow-md'
              : 'border-stone-100 bg-white hover:border-stone-300 hover:bg-stone-50'
          }`}
        >
          <span className="text-3xl mb-3">{style.icon}</span>
          <h4 className={`font-bold mb-1 ${selected === style.id ? 'text-primary-900' : 'text-stone-800'}`}>
            {style.title}
          </h4>
          <p className="text-xs text-stone-500 leading-relaxed">{style.desc}</p>
        </button>
      ))}
    </div>
  );
}

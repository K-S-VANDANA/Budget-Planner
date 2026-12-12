import React, { useState } from 'react';
import InterestSelector from '../TravelPlanner/InterestSelector';
import TravelStyleSelector from '../TravelPlanner/TravelStyleSelector';

export default function ModifyJourneyModal({ initialPreferences, onClose, onSubmit }) {
  const [formData, setFormData] = useState(initialPreferences);

  const updateField = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleInterestToggle = (interest) => {
    setFormData(prev => {
      const interests = prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest];
      return { ...prev, interests };
    });
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-sm">
      <div className="bg-white rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl relative">
        <div className="sticky top-0 bg-white/90 backdrop-blur border-b border-stone-100 p-6 flex justify-between items-center z-10">
          <h2 className="text-2xl font-serif font-bold text-stone-800">Modify Journey</h2>
          <button onClick={onClose} className="text-stone-400 hover:text-stone-600 bg-stone-100 p-2 rounded-full">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>
        
        <div className="p-6 sm:p-8 space-y-8">
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-bold text-stone-500 uppercase">From</label>
              <div className="bg-stone-50 p-3 rounded-lg border border-stone-200 font-medium text-stone-700">{formData.startingPoint}</div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-stone-500 uppercase">To</label>
              <div className="bg-stone-50 p-3 rounded-lg border border-stone-200 font-medium text-stone-700">{formData.destination}</div>
            </div>
          </div>

          <div className="space-y-4">
            <label className="block text-lg font-semibold text-stone-800">Adjust Duration (Days)</label>
            <div className="flex flex-wrap gap-2">
              {[1, 2, 3, 4, 5, 6, 7].map(day => (
                <button
                  key={day}
                  type="button"
                  onClick={() => updateField('days', day)}
                  className={`w-12 h-12 rounded-full font-semibold transition-all ${
                    formData.days === day 
                      ? 'bg-primary-700 text-white shadow-md' 
                      : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                  }`}
                >
                  {day}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <label className="block text-lg font-semibold text-stone-800">Update Interests</label>
            <div className="flex flex-wrap gap-3">
              {[
                { id: 'Architecture', icon: '🏛', label: 'Architecture' },
                { id: 'History', icon: '📜', label: 'History' },
                { id: 'Culture', icon: '🎭', label: 'Culture' },
                { id: 'Photography', icon: '📸', label: 'Photography' },
                { id: 'Family Friendly', icon: '👨‍👩‍👧', label: 'Family Friendly' }
              ].map(interest => (
                <InterestSelector 
                  key={interest.id}
                  interest={interest}
                  isSelected={formData.interests.includes(interest.id)}
                  onClick={() => handleInterestToggle(interest.id)}
                />
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <label className="block text-lg font-semibold text-stone-800">Travel Pace</label>
            <TravelStyleSelector 
              selected={formData.travelStyle} 
              onSelect={(val) => updateField('travelStyle', val)} 
            />
          </div>

        </div>

        <div className="sticky bottom-0 bg-stone-50 p-6 border-t border-stone-200 flex justify-end gap-3 z-10">
          <button onClick={onClose} className="px-6 py-3 font-semibold text-stone-600 hover:bg-stone-200 bg-stone-100 rounded-xl transition-colors">
            Cancel
          </button>
          <button 
            onClick={() => onSubmit(formData)} 
            className="px-6 py-3 font-semibold text-white bg-primary-600 hover:bg-primary-700 rounded-xl transition-all shadow-md flex items-center gap-2"
          >
            Regenerate Journey
          </button>
        </div>
      </div>
    </div>
  );
}

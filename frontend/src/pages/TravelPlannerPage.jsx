import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import InterestSelector from '../components/TravelPlanner/InterestSelector';
import TravelStyleSelector from '../components/TravelPlanner/TravelStyleSelector';
import DestinationSelector from '../components/TravelPlanner/DestinationSelector';

export default function TravelPlannerPage() {
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    startingPoint: '',
    destination: '',
    days: 3,
    travellers: 2,
    interests: [],
    travelStyle: 'Balanced',
    heritageTypes: []
  });

  const [errors, setErrors] = useState({});

  const updateField = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: null }));
    }
  };

  const handleInterestToggle = (interest) => {
    setFormData(prev => {
      const interests = prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest];
      return { ...prev, interests };
    });
    if (errors.interests) setErrors(prev => ({ ...prev, interests: null }));
  };

  const handleHeritageToggle = (type) => {
    setFormData(prev => {
      const types = prev.heritageTypes.includes(type)
        ? prev.heritageTypes.filter(t => t !== type)
        : [...prev.heritageTypes, type];
      return { ...prev, heritageTypes: types };
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!formData.startingPoint) newErrors.startingPoint = 'Required';
    if (!formData.destination) newErrors.destination = 'Required';
    if (formData.interests.length === 0) newErrors.interests = 'Select at least one interest';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      // Scroll to first error roughly
      window.scrollTo({ top: 500, behavior: 'smooth' });
      return;
    }

    navigate('/travel-planner/results', { state: { preferences: formData } });
  };

  const startingCities = ['Bengaluru', 'Mysuru', 'Hubballi', 'Belagavi', 'Ballari'];
  
  const heritageTypesList = [
    'Ancient Temples', 'Forts', 'Palaces', 'Archaeological Sites', 
    'Museums', 'Cultural Sites', 'Natural Heritage'
  ];

  return (
    <div className="min-h-screen bg-stone-50 pb-20">
      {/* Hero Section */}
      <section className="relative bg-primary-900 text-white overflow-hidden py-24 px-4 sm:px-6 lg:px-8 text-center">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary-600 via-primary-900 to-black"></div>
        <div className="relative max-w-3xl mx-auto z-10">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6 text-primary-50">
            Our Karnataka.<br />Your Heritage Journey.
          </h1>
          <p className="text-lg md:text-xl text-primary-100 mb-10 max-w-2xl mx-auto font-light">
            Explore Karnataka through a journey shaped around your interests. Discover ancient temples, majestic forts, and rich culture.
          </p>
          <button 
            onClick={() => document.getElementById('planner-form').scrollIntoView({ behavior: 'smooth' })}
            className="inline-flex items-center gap-2 bg-primary-500 hover:bg-primary-600 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            Start Planning
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M16.707 10.293a1 1 0 010 1.414l-6 6a1 1 0 01-1.414 0l-6-6a1 1 0 111.414-1.414L9 14.586V3a1 1 0 012 0v11.586l4.293-4.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
          </button>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 bg-white border-b border-stone-200 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-center text-sm font-bold text-stone-400 uppercase tracking-widest mb-10">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { num: '01', title: 'Tell us what you love', desc: 'Share your interests and travel style.' },
              { num: '02', title: 'AI finds the right heritage', desc: 'We match destinations to your profile.' },
              { num: '03', title: 'Your journey is personalized', desc: 'A custom itinerary is generated.' },
              { num: '04', title: 'Explore your route', desc: 'View detailed maps and recommendations.' }
            ].map((step, idx) => (
              <div key={idx} className="text-center">
                <div className="w-12 h-12 rounded-full bg-primary-100 text-primary-800 flex items-center justify-center font-bold text-xl mx-auto mb-4">{step.num}</div>
                <h3 className="font-semibold text-stone-800 mb-2">{step.title}</h3>
                <p className="text-stone-500 text-sm">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section id="planner-form" className="py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-serif font-bold text-stone-800 mb-3">Plan Your Heritage Journey</h2>
          <p className="text-stone-500">Tell us how you want to explore Karnataka, and we'll craft the perfect itinerary.</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white p-6 md:p-10 rounded-2xl shadow-xl border border-stone-100 space-y-10">
          
          {/* A. Starting Point */}
          <div className="space-y-3">
            <label className="block text-lg font-semibold text-stone-800">Where are you starting from?</label>
            <div className="relative">
              <input 
                type="text" 
                placeholder="e.g. Bengaluru"
                className={`w-full p-4 border rounded-xl bg-stone-50 focus:bg-white focus:ring-2 focus:ring-primary-500 outline-none transition-all ${errors.startingPoint ? 'border-red-500' : 'border-stone-200'}`}
                value={formData.startingPoint}
                onChange={(e) => updateField('startingPoint', e.target.value)}
                list="starting-cities"
              />
              <datalist id="starting-cities">
                {startingCities.map(city => <option key={city} value={city} />)}
              </datalist>
            </div>
            {errors.startingPoint && <p className="text-red-500 text-sm mt-1">{errors.startingPoint}</p>}
          </div>

          {/* B. Destination */}
          <div className="space-y-3">
            <label className="block text-lg font-semibold text-stone-800">Select your destination region</label>
            <DestinationSelector 
              selected={formData.destination} 
              onSelect={(val) => updateField('destination', val)} 
            />
            {errors.destination && <p className="text-red-500 text-sm mt-1">{errors.destination}</p>}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* C. Number of Days */}
            <div className="space-y-3">
              <label className="block text-lg font-semibold text-stone-800">Duration (Days)</label>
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

            {/* D. Number of Travellers */}
            <div className="space-y-3">
              <label className="block text-lg font-semibold text-stone-800">Travellers</label>
              <div className="flex items-center gap-4 bg-stone-50 p-2 rounded-xl border border-stone-200 w-fit">
                <button 
                  type="button"
                  onClick={() => formData.travellers > 1 && updateField('travellers', formData.travellers - 1)}
                  className="w-10 h-10 rounded-lg flex items-center justify-center bg-white text-stone-500 hover:text-stone-800 shadow-sm disabled:opacity-50"
                  disabled={formData.travellers <= 1}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" /></svg>
                </button>
                <span className="text-xl font-bold text-stone-800 w-8 text-center">{formData.travellers}</span>
                <button 
                  type="button"
                  onClick={() => updateField('travellers', formData.travellers + 1)}
                  className="w-10 h-10 rounded-lg flex items-center justify-center bg-white text-stone-500 hover:text-stone-800 shadow-sm"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" /></svg>
                </button>
              </div>
            </div>
          </div>

          {/* E. Interests */}
          <div className="space-y-3">
            <label className="block text-lg font-semibold text-stone-800">What interests you most?</label>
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
            {errors.interests && <p className="text-red-500 text-sm mt-1">{errors.interests}</p>}
          </div>

          {/* F. Travel Style */}
          <div className="space-y-3">
            <label className="block text-lg font-semibold text-stone-800">Pace of Travel</label>
            <TravelStyleSelector 
              selected={formData.travelStyle} 
              onSelect={(val) => updateField('travelStyle', val)} 
            />
          </div>

          {/* G. Heritage Types (Optional detail) */}
          <div className="space-y-3">
            <label className="block text-lg font-semibold text-stone-800">Specific Heritage Types (Optional)</label>
            <div className="flex flex-wrap gap-2">
              {heritageTypesList.map(type => (
                <button
                  key={type}
                  type="button"
                  onClick={() => handleHeritageToggle(type)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    formData.heritageTypes.includes(type)
                      ? 'bg-stone-800 text-white'
                      : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-6 border-t border-stone-100">
            <button 
              type="submit"
              className="w-full flex items-center justify-center gap-3 bg-primary-600 hover:bg-primary-700 text-white p-5 rounded-xl font-bold text-xl transition-all shadow-lg hover:shadow-primary-700/30 transform hover:-translate-y-1"
            >
              Generate My Heritage Journey
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
            </button>
          </div>

        </form>
      </section>
    </div>
  );
}

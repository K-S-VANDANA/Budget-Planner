import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { generateTrip } from '../services/travelService';
import TripLoading from '../components/TravelPlanner/TripLoading';
import TripOverview from '../components/TripResults/TripOverview';
import HeritageTrail from '../components/TripResults/HeritageTrail';
import DayItinerary from '../components/TripResults/DayItinerary';
import RecommendationReason from '../components/TripResults/RecommendationReason';
import TripActions from '../components/TripResults/TripActions';
import HeritageMap from '../components/Map/HeritageMap';
import ModifyJourneyModal from '../components/TripResults/ModifyJourneyModal';

export default function TravelPlannerResultsPage() {
  const location = useLocation();
  const navigate = useNavigate();
  
  const [loading, setLoading] = useState(true);
  const [tripData, setTripData] = useState(null);
  const [preferences, setPreferences] = useState(null);
  const [isModifyModalOpen, setIsModifyModalOpen] = useState(false);
  const [highlightedLocationId, setHighlightedLocationId] = useState(null);

  useEffect(() => {
    const prefs = location.state?.preferences;
    if (!prefs) {
      navigate('/travel-planner');
      return;
    }
    setPreferences(prefs);
    fetchTrip(prefs);
  }, [location, navigate]);

  const fetchTrip = async (prefs) => {
    setLoading(true);
    try {
      const data = await generateTrip(prefs);
      setTripData(data);
    } catch (err) {
      console.error(err);
      alert('Failed to generate trip. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleModifySubmit = (newPrefs) => {
    setIsModifyModalOpen(false);
    setPreferences(newPrefs);
    fetchTrip(newPrefs);
  };

  const handleViewOnMap = (locId) => {
    setHighlightedLocationId(locId);
    // On mobile, smooth scroll to map
    if (window.innerWidth < 1024) {
      document.getElementById('map-container').scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (loading || !tripData) {
    return <TripLoading />;
  }

  return (
    <div className="min-h-screen bg-stone-50 flex flex-col lg:flex-row">
      
      {/* Left Column: Itinerary Content */}
      <div className="w-full lg:w-3/5 order-2 lg:order-1 flex-shrink-0">
        <div className="p-4 sm:p-6 lg:p-8 max-w-3xl mx-auto space-y-10 pb-32">
          
          <div className="flex justify-between items-center">
            <h1 className="text-3xl font-serif font-bold text-stone-800">Your Journey</h1>
            <button 
              onClick={() => setIsModifyModalOpen(true)}
              className="text-primary-700 hover:text-primary-800 font-medium text-sm flex items-center gap-1 bg-primary-50 px-3 py-1.5 rounded-lg transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
              Modify
            </button>
          </div>

          <TripOverview data={tripData} />
          
          <div className="space-y-6">
            <h2 className="text-2xl font-serif font-bold text-stone-800 flex items-center gap-2">
              <span className="w-8 h-px bg-primary-500"></span> Itinerary
            </h2>
            <DayItinerary 
              itinerary={tripData.itinerary} 
              onViewOnMap={handleViewOnMap} 
            />
          </div>

          <div className="space-y-6">
            <h2 className="text-2xl font-serif font-bold text-stone-800 flex items-center gap-2">
              <span className="w-8 h-px bg-primary-500"></span> Route Trail
            </h2>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100">
              <HeritageTrail locations={tripData.locations} from={tripData.from} to={tripData.to} />
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="text-2xl font-serif font-bold text-stone-800 flex items-center gap-2">
              <span className="w-8 h-px bg-primary-500"></span> Why These Places?
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {tripData.reasons.map((reason, idx) => (
                <RecommendationReason key={idx} reason={reason} />
              ))}
            </div>
          </div>

          <div className="pt-8 border-t border-stone-200">
            <TripActions 
              onModify={() => setIsModifyModalOpen(true)} 
              tripData={tripData}
            />
          </div>

        </div>
      </div>

      {/* Right Column: Sticky Map */}
      <div id="map-container" className="w-full lg:w-2/5 order-1 lg:order-2 h-[50vh] lg:h-screen lg:sticky lg:top-0 border-l border-stone-200 bg-stone-100 z-10">
        <HeritageMap 
          locations={tripData.locations} 
          highlightedLocationId={highlightedLocationId} 
        />
      </div>

      {isModifyModalOpen && (
        <ModifyJourneyModal 
          initialPreferences={preferences}
          onClose={() => setIsModifyModalOpen(false)}
          onSubmit={handleModifySubmit}
        />
      )}
    </div>
  );
}

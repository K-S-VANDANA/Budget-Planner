import { Routes, Route, Navigate } from 'react-router-dom';
import TravelPlannerPage from './pages/TravelPlannerPage';
import TravelPlannerResultsPage from './pages/TravelPlannerResultsPage';

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-primary-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2 cursor-pointer">
            <span className="text-2xl font-bold text-primary-800 tracking-tight">Anvaya</span>
            <span className="text-sm font-medium text-stone-500 hidden sm:block uppercase tracking-widest mt-1">Heritage</span>
          </div>
          <nav className="hidden md:flex gap-6 text-sm font-medium text-stone-600">
            <a href="/" className="hover:text-primary-600 transition-colors">Destinations</a>
            <a href="/" className="hover:text-primary-600 transition-colors">Experiences</a>
            <a href="/travel-planner" className="text-primary-700 font-semibold border-b-2 border-primary-500">Plan Trip</a>
          </nav>
        </div>
      </header>
      
      <main className="flex-1 flex flex-col relative">
        <Routes>
          <Route path="/" element={<TravelPlannerPage />} />
          <Route path="/travel-planner" element={<TravelPlannerPage />} />
          <Route path="/travel-planner/results" element={<TravelPlannerResultsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      
      <footer className="bg-stone-900 text-stone-400 py-8 border-t border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center sm:text-left flex flex-col sm:flex-row justify-between items-center">
          <p className="mb-4 sm:mb-0">© 2026 Anvaya Travel Planner. All rights reserved.</p>
          <div className="flex gap-4 text-sm">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;

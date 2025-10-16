import React, { useState } from 'react';
import TravelForm from './components/TravelForm';
import ItineraryDisplay from './components/ItineraryDisplay';
import Header from './components/Header';
import ErrorBoundary from './components/ErrorBoundary';
import './App.css';

function App() {
  const [formData, setFormData] = useState(null);
  const [showItinerary, setShowItinerary] = useState(false);

  const handleFormSubmit = (data) => {
    setFormData(data);
    setShowItinerary(true);
  };

  const handleBackToForm = () => {
    setShowItinerary(false);
    setFormData(null);
  };

  return (
    <ErrorBoundary>
      <div className="app-container">
        <Header />
        <main className="app-main">
          {!showItinerary ? (
            <div className="app-form-container">
              <TravelForm onSubmit={handleFormSubmit} />
            </div>
          ) : (
            <div className="app-itinerary-container">
              <ItineraryDisplay 
                data={formData} 
                onBack={handleBackToForm}
              />
            </div>
          )}
        </main>
      </div>
    </ErrorBoundary>
  );
}

export default App;
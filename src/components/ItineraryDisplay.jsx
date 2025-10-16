import React from 'react';
import { usePDF } from 'react-to-pdf';
import './ItineraryDisplay.css';

const ItineraryDisplay = ({ data, onBack }) => {

  const { toPDF, targetRef } = usePDF({
    filename: `travel-itinerary-${data.destination || 'destination'}-${data.departureDate || 'date'}.pdf`,
    page: {
      margin: 20,
      format: 'a4',
      orientation: 'portrait',
    },
  });

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const calculateDuration = () => {
    if (!data.departureDate || !data.returnDate) return 0;
    const start = new Date(data.departureDate);
    const end = new Date(data.returnDate);
    const diffTime = Math.abs(end - start);
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  const generateItinerary = () => {
    const duration = calculateDuration();
    const itinerary = [];
    
    for (let i = 0; i < duration; i++) {
      const currentDate = new Date(data.departureDate);
      currentDate.setDate(currentDate.getDate() + i);
      
      const dayActivities = [];
      
      // Morning activities based on interests
      if (data.interests && data.interests.includes('Culture')) {
        dayActivities.push('Visit local museums and cultural sites');
      }
      if (data.interests && data.interests.includes('Nature')) {
        dayActivities.push('Explore parks and natural attractions');
      }
      if (data.interests && data.interests.includes('Food & Dining')) {
        dayActivities.push('Try local cuisine at recommended restaurants');
      }
      
      // Afternoon activities
      if (data.interests && data.interests.includes('Adventure')) {
        dayActivities.push('Adventure activities and outdoor experiences');
      }
      if (data.interests && data.interests.includes('History')) {
        dayActivities.push('Historical site visits and guided tours');
      }
      if (data.interests && data.interests.includes('Art & Museums')) {
        dayActivities.push('Art galleries and exhibitions');
      }
      
      // Evening activities
      if (data.interests && data.interests.includes('Nightlife')) {
        dayActivities.push('Evening entertainment and local nightlife');
      }
      if (data.interests && data.interests.includes('Shopping')) {
        dayActivities.push('Shopping at local markets and boutiques');
      }
      
      // Default activities if no specific interests
      if (dayActivities.length === 0) {
        dayActivities.push('Explore the city center', 'Visit local attractions', 'Enjoy local dining');
      }
      
      itinerary.push({
        day: i + 1,
        date: currentDate.toLocaleDateString('en-US', {
          weekday: 'long',
          month: 'short',
          day: 'numeric'
        }),
        activities: dayActivities.slice(0, 4) // Limit to 4 activities per day
      });
    }
    
    return itinerary;
  };

  const itinerary = generateItinerary();

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header with Back Button and Download */}
      <div className="flex justify-between items-center mb-8">
        <button
          onClick={onBack}
          className="flex items-center space-x-2 px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          <span>Back to Form</span>
        </button>
        
        <button
          onClick={() => toPDF()}
          className="btn-primary flex items-center space-x-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <span>Download PDF</span>
        </button>
      </div>

      {/* Itinerary Content */}
      <div ref={targetRef} className="card overflow-hidden">
        {/* Header Section */}
        <div className="card-header">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-4xl font-bold mb-2">Travel Itinerary</h1>
              <h2 className="text-2xl font-semibold mb-4">{data.destination || 'Your Destination'}</h2>
              <div className="flex items-center space-x-6 text-lg">
                <div className="flex items-center space-x-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <span>{formatDate(data.departureDate)} - {formatDate(data.returnDate)}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                  <span>{data.travelers || 1} {data.travelers === 1 ? 'Traveler' : 'Travelers'}</span>
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm opacity-90">Generated for</div>
              <div className="text-lg font-semibold">{data.name || 'Traveler'}</div>
              <div className="text-sm opacity-90">{data.email || 'email@example.com'}</div>
            </div>
          </div>
        </div>

        {/* Trip Overview */}
        <div className="card-body border-b border-gray-200">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Trip Overview</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-blue-50 p-4 rounded-lg">
              <h4 className="font-semibold text-blue-900 mb-2">Duration</h4>
              <p className="text-blue-700">{calculateDuration()} days</p>
            </div>
            <div className="bg-green-50 p-4 rounded-lg">
              <h4 className="font-semibold text-green-900 mb-2">Budget</h4>
              <p className="text-green-700">{data.budget || 'Not specified'}</p>
            </div>
            <div className="bg-purple-50 p-4 rounded-lg">
              <h4 className="font-semibold text-purple-900 mb-2">Interests</h4>
              <p className="text-purple-700">{data.interests && data.interests.length > 0 ? data.interests.join(', ') : 'General travel'}</p>
            </div>
          </div>
        </div>

        {/* Daily Itinerary */}
        <div className="card-body">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Daily Itinerary</h3>
          <div className="space-y-6">
            {itinerary.map((day, index) => (
              <div key={index} className="border border-gray-200 rounded-lg overflow-hidden">
                <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
                  <h4 className="text-xl font-semibold text-gray-900">
                    Day {day.day} - {day.date}
                  </h4>
                </div>
                <div className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {day.activities.map((activity, activityIndex) => (
                      <div key={activityIndex} className="activity-item">
                        <div className="activity-dot">
                          <div className="activity-dot-inner"></div>
                        </div>
                        <p className="text-gray-700">{activity}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Travel Tips */}
        <div className="card-body bg-gray-50">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Travel Tips & Recommendations</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Accommodation</h4>
              <p className="text-gray-700">
                {data.accommodation ? `Consider ${data.accommodation.toLowerCase()} options` : 'Research accommodation options in advance'}
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Transportation</h4>
              <p className="text-gray-700">
                {data.transportation ? `Plan for ${data.transportation.toLowerCase()} travel` : 'Arrange transportation between destinations'}
              </p>
            </div>
            {data.dietary && (
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Dietary Notes</h4>
                <p className="text-gray-700">{data.dietary}</p>
              </div>
            )}
            {data.accessibility && (
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Accessibility</h4>
                <p className="text-gray-700">{data.accessibility}</p>
              </div>
            )}
          </div>
          
          {data.specialRequests && (
            <div className="mt-6">
              <h4 className="font-semibold text-gray-900 mb-2">Special Requests</h4>
              <p className="text-gray-700">{data.specialRequests}</p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="pdf-footer text-center">
          <p className="text-lg font-semibold">Have a wonderful trip!</p>
          <p className="text-sm opacity-90 mt-2">Generated by TourCraft - Your AI Travel Assistant</p>
          <p className="text-xs opacity-75 mt-1">Made By AJAY SIHAG</p>
        </div>
      </div>
    </div>
  );
};

export default ItineraryDisplay;

import React, { useState } from 'react';
import './TravelForm.css';

const TravelForm = ({ onSubmit }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    destination: '',
    departureDate: '',
    returnDate: '',
    travelers: 1,
    budget: '',
    currency: 'USD',
    interests: [],
    accommodation: '',
    transportation: '',
    activities: [],
    dietary: '',
    accessibility: '',
    specialRequests: ''
  });

  const [currentStep, setCurrentStep] = useState(1);
  const [errors, setErrors] = useState({});
  const totalSteps = 4;

  const interestOptions = [
    { icon: '🏔️', label: 'Adventure' },
    { icon: '🎭', label: 'Culture' },
    { icon: '🍽️', label: 'Food & Dining' },
    { icon: '🌿', label: 'Nature' },
    { icon: '🏛️', label: 'History' },
    { icon: '🎨', label: 'Art & Museums' },
    { icon: '🌃', label: 'Nightlife' },
    { icon: '🛍️', label: 'Shopping' },
    { icon: '🏖️', label: 'Beaches' },
    { icon: '⛰️', label: 'Mountains' }
  ];

  const accommodationOptions = [
    { icon: '🏨', value: 'Hotel' },
    { icon: '🏠', value: 'Hostel' },
    { icon: '🏡', value: 'Airbnb' },
    { icon: '🏝️', value: 'Resort' },
    { icon: '🏘️', value: 'Guesthouse' },
    { icon: '⛺', value: 'Camping' }
  ];

  const transportationOptions = [
    { icon: '✈️', value: 'Flight' },
    { icon: '🚆', value: 'Train' },
    { icon: '🚌', value: 'Bus' },
    { icon: '🚗', value: 'Car Rental' },
    { icon: '🚇', value: 'Public Transport' },
    { icon: '🚶', value: 'Walking' }
  ];

  const validateStep = (step) => {
    const newErrors = {};
    
    if (step === 1) {
      if (!formData.name.trim()) {
        newErrors.name = 'Full name is required';
      }
      
      if (!formData.email.trim() && !formData.phone.trim()) {
        newErrors.email = 'Either email or phone number is required';
        newErrors.phone = 'Either email or phone number is required';
      }
      
      if (formData.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        newErrors.email = 'Please enter a valid email address';
      }
      
      if (formData.phone.trim() && !/^[\+]?[1-9][\d]{0,15}$/.test(formData.phone.replace(/[\s\-\(\)]/g, ''))) {
        newErrors.phone = 'Please enter a valid phone number';
      }
    }
    
    if (step === 2) {
      if (!formData.destination.trim()) {
        newErrors.destination = 'Destination is required';
      }
      
      if (!formData.departureDate) {
        newErrors.departureDate = 'Departure date is required';
      }
      
      if (!formData.returnDate) {
        newErrors.returnDate = 'Return date is required';
      }
      
      if (!formData.travelers || isNaN(formData.travelers) || formData.travelers < 1) {
        newErrors.travelers = 'Number of travelers must be a valid number (1 or more)';
      }
      
      if (formData.departureDate && formData.returnDate) {
        const departure = new Date(formData.departureDate);
        const returnDate = new Date(formData.returnDate);
        if (returnDate <= departure) {
          newErrors.returnDate = 'Return date must be after departure date';
        }
      }
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
    
    if (type === 'checkbox') {
      if (name === 'interests') {
        setFormData(prev => ({
          ...prev,
          interests: checked 
            ? [...prev.interests, value]
            : prev.interests.filter(item => item !== value)
        }));
      } else if (name === 'activities') {
        setFormData(prev => ({
          ...prev,
          activities: checked 
            ? [...prev.activities, value]
            : prev.activities.filter(item => item !== value)
        }));
      }
    } else {
      setFormData(prev => {
        const newData = {
          ...prev,
          [name]: value
        };
        
        if (name === 'currency') {
          newData.budget = '';
        }
        
        return newData;
      });
    }
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      if (currentStep < totalSteps) {
        setCurrentStep(currentStep + 1);
      }
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const renderStep1 = () => (
    <div className="form-step">
      <div className="step-header">
        <div className="step-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
        </div>
        <h2 className="form-step-title">Personal Information</h2>
        <p className="form-step-description">Let's start with your basic details</p>
      </div>
      
      <div className="form-grid">
        <div className="form-field">
          <label className="form-label">
            <span className="label-text">Full Name</span>
            <span className="label-required">*</span>
          </label>
          <div className="input-wrapper">
            <span className="input-icon">👤</span>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              className={`form-input ${errors.name ? 'input-error' : ''}`}
              placeholder="John Doe"
            />
          </div>
          {errors.name && <span className="error-message">{errors.name}</span>}
        </div>
        
        <div className="form-field">
          <label className="form-label">
            <span className="label-text">Email Address</span>
            {!formData.phone.trim() && <span className="label-required">*</span>}
          </label>
          <div className="input-wrapper">
            <span className="input-icon">✉️</span>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              className={`form-input ${errors.email ? 'input-error' : ''}`}
              placeholder="john@example.com"
            />
          </div>
          {errors.email && <span className="error-message">{errors.email}</span>}
        </div>
        
        <div className="form-field">
          <label className="form-label">
            <span className="label-text">Phone Number</span>
            {!formData.email.trim() && <span className="label-required">*</span>}
          </label>
          <div className="input-wrapper">
            <span className="input-icon">📞</span>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              className={`form-input ${errors.phone ? 'input-error' : ''}`}
              placeholder="+1 234 567 8900"
            />
          </div>
          {errors.phone && <span className="error-message">{errors.phone}</span>}
        </div>
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="form-step">
      <div className="step-header">
        <div className="step-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          </svg>
        </div>
        <h2 className="form-step-title">Travel Details</h2>
        <p className="form-step-description">Where and when would you like to travel?</p>
      </div>
      
      <div className="form-grid">
        <div className="form-field form-field-full">
          <label className="form-label">
            <span className="label-text">Destination</span>
            <span className="label-required">*</span>
          </label>
          <div className="input-wrapper">
            <span className="input-icon">📍</span>
            <input
              type="text"
              name="destination"
              value={formData.destination}
              onChange={handleInputChange}
              className={`form-input ${errors.destination ? 'input-error' : ''}`}
              placeholder="Paris, France"
            />
          </div>
          {errors.destination && <span className="error-message">{errors.destination}</span>}
        </div>
        
        <div className="form-field">
          <label className="form-label">
            <span className="label-text">Departure Date</span>
            <span className="label-required">*</span>
          </label>
          <div className="input-wrapper">
            <span className="input-icon">📅</span>
            <input
              type="date"
              name="departureDate"
              value={formData.departureDate}
              onChange={handleInputChange}
              className={`form-input ${errors.departureDate ? 'input-error' : ''}`}
            />
          </div>
          {errors.departureDate && <span className="error-message">{errors.departureDate}</span>}
        </div>
        
        <div className="form-field">
          <label className="form-label">
            <span className="label-text">Return Date</span>
            <span className="label-required">*</span>
          </label>
          <div className="input-wrapper">
            <span className="input-icon">📅</span>
            <input
              type="date"
              name="returnDate"
              value={formData.returnDate}
              onChange={handleInputChange}
              className={`form-input ${errors.returnDate ? 'input-error' : ''}`}
            />
          </div>
          {errors.returnDate && <span className="error-message">{errors.returnDate}</span>}
        </div>
        
        <div className="form-field">
          <label className="form-label">
            <span className="label-text">Number of Travelers</span>
            <span className="label-required">*</span>
          </label>
          <div className="input-wrapper">
            <span className="input-icon">👥</span>
            <input
              type="number"
              name="travelers"
              value={formData.travelers}
              onChange={handleInputChange}
              min="1"
              className={`form-input ${errors.travelers ? 'input-error' : ''}`}
              placeholder="2"
            />
          </div>
          {errors.travelers && <span className="error-message">{errors.travelers}</span>}
        </div>
        
        <div className="form-field form-field-full">
          <label className="form-label">
            <span className="label-text">Budget Range</span>
            <span className="label-optional">(Optional)</span>
          </label>
          <div className="budget-selection">
            <select
              name="currency"
              value={formData.currency}
              onChange={handleInputChange}
              className="currency-select"
            >
              <option value="USD">💵 USD</option>
              <option value="INR">💰 INR</option>
            </select>
            <select
              name="budget"
              value={formData.budget}
              onChange={handleInputChange}
              className="form-select budget-select"
            >
              <option value="">Select budget range</option>
              {formData.currency === 'USD' ? (
                <>
                  <option value="under-1000">Under $1,000</option>
                  <option value="1000-3000">$1,000 - $3,000</option>
                  <option value="3000-5000">$3,000 - $5,000</option>
                  <option value="5000-10000">$5,000 - $10,000</option>
                  <option value="over-10000">Over $10,000</option>
                </>
              ) : (
                <>
                  <option value="under-50000">Under ₹50,000</option>
                  <option value="50000-150000">₹50,000 - ₹1,50,000</option>
                  <option value="150000-250000">₹1,50,000 - ₹2,50,000</option>
                  <option value="250000-500000">₹2,50,000 - ₹5,00,000</option>
                  <option value="over-500000">Over ₹5,00,000</option>
                </>
              )}
            </select>
          </div>
        </div>
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="form-step">
      <div className="step-header">
        <div className="step-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </div>
        <h2 className="form-step-title">Travel Preferences</h2>
        <p className="form-step-description">Help us personalize your perfect trip</p>
      </div>
      
      <div className="preferences-section">
        <label className="section-label">
          What are you interested in?
          <span className="label-optional">(Optional - Select all that apply)</span>
        </label>
        <div className="interests-grid">
          {interestOptions.map(interest => (
            <label 
              key={interest.label} 
              className={`interest-card ${formData.interests.includes(interest.label) ? 'selected' : ''}`}
            >
              <input
                type="checkbox"
                name="interests"
                value={interest.label}
                checked={formData.interests.includes(interest.label)}
                onChange={handleInputChange}
                className="interest-checkbox"
              />
              <span className="interest-icon">{interest.icon}</span>
              <span className="interest-label">{interest.label}</span>
              <div className="interest-checkmark">✓</div>
            </label>
          ))}
        </div>
      </div>
      
      <div className="form-grid">
        <div className="form-field">
          <label className="form-label">
            <span className="label-text">Preferred Accommodation</span>
            <span className="label-optional">(Optional)</span>
          </label>
          <select
            name="accommodation"
            value={formData.accommodation}
            onChange={handleInputChange}
            className="form-select"
          >
            <option value="">Select accommodation type</option>
            {accommodationOptions.map(option => (
              <option key={option.value} value={option.value}>
                {option.icon} {option.value}
              </option>
            ))}
          </select>
        </div>
        
        <div className="form-field">
          <label className="form-label">
            <span className="label-text">Preferred Transportation</span>
            <span className="label-optional">(Optional)</span>
          </label>
          <select
            name="transportation"
            value={formData.transportation}
            onChange={handleInputChange}
            className="form-select"
          >
            <option value="">Select transportation</option>
            {transportationOptions.map(option => (
              <option key={option.value} value={option.value}>
                {option.icon} {option.value}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );

  const renderStep4 = () => (
    <div className="form-step">
      <div className="step-header">
        <div className="step-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        </div>
        <h2 className="form-step-title">Special Requirements</h2>
        <p className="form-step-description">Any special needs or requests? (All optional)</p>
      </div>
      
      <div className="special-requirements">
        <div className="form-field">
          <label className="form-label">
            <span className="label-text">🍽️ Dietary Requirements</span>
            <span className="label-optional">(Optional)</span>
          </label>
          <textarea
            name="dietary"
            value={formData.dietary}
            onChange={handleInputChange}
            rows={3}
            className="form-textarea"
            placeholder="Vegetarian, vegan, allergies, etc..."
          />
        </div>
        
        <div className="form-field">
          <label className="form-label">
            <span className="label-text">♿ Accessibility Needs</span>
            <span className="label-optional">(Optional)</span>
          </label>
          <textarea
            name="accessibility"
            value={formData.accessibility}
            onChange={handleInputChange}
            rows={3}
            className="form-textarea"
            placeholder="Wheelchair access, mobility aids, etc..."
          />
        </div>
        
        <div className="form-field">
          <label className="form-label">
            <span className="label-text">✨ Special Requests</span>
            <span className="label-optional">(Optional)</span>
          </label>
          <textarea
            name="specialRequests"
            value={formData.specialRequests}
            onChange={handleInputChange}
            rows={4}
            className="form-textarea"
            placeholder="Anniversary celebration, kid-friendly activities, specific landmarks to visit..."
          />
        </div>
      </div>
    </div>
  );

  return (
    <div className="form-container">
      <div className="form-card">
        <div className="form-progress">
          <div className="form-progress-header">
            <h1 className="form-progress-title">
              ✈️ Create Your Travel Itinerary
            </h1>
            <div className="form-progress-step">
              Step {currentStep} of {totalSteps}
            </div>
          </div>
          <div className="form-progress-bar">
            <div 
              className="form-progress-fill"
              style={{ width: `${(currentStep / totalSteps) * 100}%` }}
            />
          </div>
          <div className="progress-steps">
            {[1, 2, 3, 4].map((step) => (
              <div key={step} className={`progress-step ${currentStep >= step ? 'active' : ''}`}>
                <div className="progress-step-circle">{step}</div>
                <span className="progress-step-label">
                  {step === 1 && 'Personal'}
                  {step === 2 && 'Travel'}
                  {step === 3 && 'Preferences'}
                  {step === 4 && 'Requirements'}
                </span>
              </div>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-content">
            {currentStep === 1 && renderStep1()}
            {currentStep === 2 && renderStep2()}
            {currentStep === 3 && renderStep3()}
            {currentStep === 4 && renderStep4()}
          </div>

          <div className="form-navigation">
            <button
              type="button"
              onClick={handlePrevious}
              disabled={currentStep === 1}
              className={`nav-button nav-button-previous ${currentStep === 1 ? 'disabled' : ''}`}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Previous
            </button>
            
            {currentStep < totalSteps ? (
              <button
                type="button"
                onClick={handleNext}
                className="nav-button nav-button-next"
              >
                Next
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            ) : (
              <button
                type="submit"
                className="nav-button nav-button-submit"
              >
                <span>Generate Itinerary</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default TravelForm;
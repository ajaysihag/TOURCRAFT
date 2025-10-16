import React, { useState, useEffect } from 'react';
import './Header.css';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`header ${scrolled ? 'header-scrolled' : ''}`}>
      <div className="header-background">
        <div className="header-gradient-orb orb-1"></div>
        <div className="header-gradient-orb orb-2"></div>
        <div className="header-gradient-orb orb-3"></div>
      </div>

      <div className="header-container">
        <div className="header-content">
          <div className="header-brand">
            <div className="header-logo">
              <div className="logo-inner">
                <span className="header-logo-text">T</span>
                <div className="logo-shine"></div>
              </div>
              <div className="logo-pulse"></div>
            </div>
            <div className="header-text-group">
              <h1 className="header-title">
                TourCraft
                <span className="title-accent">.</span>
              </h1>
              <p className="header-subtitle">
                <span className="subtitle-icon">✨</span>
                Create Your Perfect Itinerary
              </p>
            </div>
          </div>

          <div className="header-right">
            <div className="header-ai-badge">
              <div className="ai-badge-glow"></div>
              <svg className="ai-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span className="header-ai-text">Powered by AI</span>
              <div className="ai-badge-dots">
                <span className="dot"></span>
                <span className="dot"></span>
                <span className="dot"></span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
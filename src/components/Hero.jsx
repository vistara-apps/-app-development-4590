import React from 'react';
import { Search, TrendingUp, MapPin } from 'lucide-react';

const Hero = ({ onGetStarted }) => {
  return (
    <section className="hero">
      <div className="container">
        <h1>Your AI-Powered Real Estate Assistant</h1>
        <p>
          Find your dream home with personalized recommendations, smart search, 
          and local market insights powered by advanced AI technology.
        </p>
        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button className="btn btn-primary" onClick={onGetStarted}>
            <Search size={20} />
            Get Started
          </button>
          <button className="btn btn-secondary">
            <TrendingUp size={20} />
            View Market Trends
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
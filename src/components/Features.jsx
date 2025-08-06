import React from 'react';
import { Brain, Search, TrendingUp, Calculator } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: <Brain size={32} />,
      title: 'AI-Powered Recommendations',
      description: 'Get personalized property suggestions based on your preferences, search history, and market trends.'
    },
    {
      icon: <Search size={32} />,
      title: 'Smart Search & Filtering',
      description: 'Use natural language to describe your dream home and let our AI find the perfect matches.'
    },
    {
      icon: <TrendingUp size={32} />,
      title: 'Hyper-Local Market Reports',
      description: 'Access detailed market analysis and forecasts for specific neighborhoods and areas.'
    },
    {
      icon: <Calculator size={32} />,
      title: 'Automated Valuation Models',
      description: 'Get accurate property valuations and price predictions using advanced AI algorithms.'
    }
  ];

  return (
    <section id="features" className="features-section">
      <div className="container">
        <h2>Powered by Advanced AI Technology</h2>
        <p>Discover how RealtyAI revolutionizes your property search experience</p>
        
        <div className="grid grid-2">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon">
                {feature.icon}
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
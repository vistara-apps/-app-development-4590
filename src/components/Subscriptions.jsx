import React, { useState } from 'react';
import { Check, Star } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

const Subscriptions = () => {
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [loading, setLoading] = useState(false);
  const { createSession } = usePaymentContext();

  const plans = [
    {
      id: 'basic',
      name: 'Basic',
      price: 29,
      period: 'month',
      features: [
        'Basic property search',
        'Email alerts',
        'Market overview',
        'Up to 10 saved properties'
      ]
    },
    {
      id: 'pro',
      name: 'Pro',
      price: 59,
      period: 'month',
      featured: true,
      features: [
        'AI-powered recommendations',
        'Advanced search filters',
        'Detailed market reports',
        'Unlimited saved properties',
        'Price prediction tools',
        'Priority support'
      ]
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      price: 129,
      period: 'month',
      features: [
        'Everything in Pro',
        'Custom market analysis',
        'API access',
        'Dedicated account manager',
        'White-label solutions',
        'Advanced analytics'
      ]
    }
  ];

  const handleSubscribe = async (plan) => {
    setSelectedPlan(plan.id);
    setLoading(true);
    
    try {
      await createSession();
      // Simulate successful subscription
      alert(`Successfully subscribed to ${plan.name} plan!`);
    } catch (error) {
      console.error('Subscription error:', error);
      alert('Please connect your wallet to subscribe');
    } finally {
      setLoading(false);
      setSelectedPlan(null);
    }
  };

  return (
    <section id="pricing" className="subscription-section">
      <div className="container">
        <h2>Choose Your Plan</h2>
        
        <div className="pricing-grid">
          {plans.map((plan) => (
            <div key={plan.id} className={`pricing-card ${plan.featured ? 'featured' : ''}`}>
              {plan.featured && (
                <div style={{ 
                  position: 'absolute', 
                  top: '-10px', 
                  left: '50%', 
                  transform: 'translateX(-50%)',
                  background: '#667eea',
                  color: 'white',
                  padding: '4px 16px',
                  borderRadius: '12px',
                  fontSize: '12px',
                  fontWeight: '600'
                }}>
                  <Star size={12} style={{ marginRight: '4px' }} />
                  MOST POPULAR
                </div>
              )}
              
              <h3>{plan.name}</h3>
              <div className="price">${plan.price}</div>
              <div className="period">per {plan.period}</div>
              
              <ul className="pricing-features">
                {plan.features.map((feature, index) => (
                  <li key={index}>
                    <Check size={16} color="#22c55e" />
                    {feature}
                  </li>
                ))}
              </ul>
              
              <button 
                className={`btn ${plan.featured ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => handleSubscribe(plan)}
                disabled={loading && selectedPlan === plan.id}
                style={{ width: '100%' }}
              >
                {loading && selectedPlan === plan.id ? 'Processing...' : 'Subscribe Now'}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Subscriptions;
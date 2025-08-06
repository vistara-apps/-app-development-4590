import React, { useState, useContext } from 'react';
import { Sparkles, TrendingUp, Target } from 'lucide-react';
import { UserContext } from '../context/UserContext';
import { generateRecommendations } from '../services/aiService';

const AIRecommendations = () => {
  const { user } = useContext(UserContext);
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleGetRecommendations = async () => {
    if (!user?.preferences) return;
    
    setLoading(true);
    try {
      const aiRecommendations = await generateRecommendations(user.preferences);
      setRecommendations(aiRecommendations);
    } catch (error) {
      console.error('Error getting recommendations:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!user?.preferences) {
    return null;
  }

  return (
    <div className="card" style={{ marginBottom: '32px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
        <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Sparkles size={20} />
          AI-Powered Recommendations
        </h3>
        <button 
          className="btn btn-primary" 
          onClick={handleGetRecommendations}
          disabled={loading}
        >
          {loading ? 'Generating...' : 'Get Recommendations'}
        </button>
      </div>
      
      {recommendations.length > 0 && (
        <div className="grid grid-3">
          {recommendations.map((rec, index) => (
            <div key={index} className="card" style={{ background: '#f8fafc' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                <Target size={16} color="#667eea" />
                <h4 style={{ fontSize: '16px', fontWeight: '600' }}>{rec.title}</h4>
              </div>
              <p style={{ color: '#64748b', fontSize: '14px' }}>{rec.description}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AIRecommendations;
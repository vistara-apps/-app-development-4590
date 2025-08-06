import React, { useState, useContext } from 'react';
import { X, ArrowRight, ArrowLeft } from 'lucide-react';
import { UserContext } from '../context/UserContext';

const OnboardingModal = ({ onComplete }) => {
  const { updateUser } = useContext(UserContext);
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    location: '',
    propertyType: '',
    budget: '',
    bedrooms: '',
    bathrooms: '',
    features: []
  });

  const steps = [
    {
      title: 'Welcome to RealtyAI',
      subtitle: 'Let\'s personalize your experience',
      fields: [
        { name: 'name', label: 'Full Name', type: 'text', required: true },
        { name: 'email', label: 'Email Address', type: 'email', required: true },
        { name: 'location', label: 'Preferred Location', type: 'text', required: true }
      ]
    },
    {
      title: 'Property Preferences',
      subtitle: 'Tell us about your ideal home',
      fields: [
        { 
          name: 'propertyType', 
          label: 'Property Type', 
          type: 'select',
          options: [
            { value: '', label: 'Select...' },
            { value: 'house', label: 'House' },
            { value: 'condo', label: 'Condo' },
            { value: 'townhouse', label: 'Townhouse' },
            { value: 'apartment', label: 'Apartment' }
          ],
          required: true 
        },
        { name: 'budget', label: 'Budget Range', type: 'text', placeholder: 'e.g., $300,000 - $500,000' },
        { 
          name: 'bedrooms', 
          label: 'Bedrooms', 
          type: 'select',
          options: [
            { value: '', label: 'Any' },
            { value: '1', label: '1' },
            { value: '2', label: '2' },
            { value: '3', label: '3' },
            { value: '4', label: '4+' }
          ]
        }
      ]
    },
    {
      title: 'Final Details',
      subtitle: 'Complete your profile',
      fields: [
        { 
          name: 'bathrooms', 
          label: 'Bathrooms', 
          type: 'select',
          options: [
            { value: '', label: 'Any' },
            { value: '1', label: '1' },
            { value: '2', label: '2' },
            { value: '3', label: '3+' }
          ]
        }
      ]
    }
  ];

  const handleInputChange = (name, value) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Complete onboarding
      updateUser({
        ...formData,
        preferences: {
          propertyType: formData.propertyType,
          budget: formData.budget,
          bedrooms: formData.bedrooms,
          bathrooms: formData.bathrooms,
          location: formData.location,
          features: formData.features
        }
      });
      onComplete();
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const currentStepData = steps[currentStep];
  const isLastStep = currentStep === steps.length - 1;

  return (
    <div className="modal-overlay">
      <div className="modal">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <h2>{currentStepData.title}</h2>
          <button 
            onClick={onComplete}
            style={{ background: 'none', border: 'none', cursor: 'pointer' }}
          >
            <X size={24} color="#64748b" />
          </button>
        </div>
        
        <p style={{ color: '#64748b', marginBottom: '24px' }}>
          {currentStepData.subtitle}
        </p>
        
        <div style={{ marginBottom: '8px', color: '#64748b', fontSize: '14px' }}>
          Step {currentStep + 1} of {steps.length}
        </div>
        <div style={{ 
          width: '100%', 
          height: '4px', 
          background: '#e2e8f0', 
          borderRadius: '2px',
          marginBottom: '32px'
        }}>
          <div style={{
            width: `${((currentStep + 1) / steps.length) * 100}%`,
            height: '100%',
            background: '#667eea',
            borderRadius: '2px',
            transition: 'width 0.3s'
          }} />
        </div>

        {currentStepData.fields.map(field => (
          <div key={field.name} className="form-group">
            <label>{field.label}</label>
            {field.type === 'select' ? (
              <select
                className="form-select"
                value={formData[field.name]}
                onChange={(e) => handleInputChange(field.name, e.target.value)}
              >
                {field.options.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            ) : (
              <input
                type={field.type}
                className="form-input"
                placeholder={field.placeholder}
                value={formData[field.name]}
                onChange={(e) => handleInputChange(field.name, e.target.value)}
                required={field.required}
              />
            )}
          </div>
        ))}

        <div style={{ display: 'flex', gap: '12px', marginTop: '32px' }}>
          {currentStep > 0 && (
            <button className="btn btn-secondary" onClick={handlePrevious}>
              <ArrowLeft size={16} />
              Previous
            </button>
          )}
          <button 
            className="btn btn-primary" 
            onClick={handleNext}
            style={{ flex: 1 }}
          >
            {isLastStep ? 'Complete Setup' : 'Next'}
            {!isLastStep && <ArrowRight size={16} />}
          </button>
        </div>
      </div>
    </div>
  );
};

export default OnboardingModal;
import React, { createContext, useState } from 'react';
import { generateMockProperties } from '../services/propertyService';

export const PropertyContext = createContext();

export const PropertyProvider = ({ children }) => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const searchProperties = async (query, filters) => {
    setLoading(true);
    setError(null);
    
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Generate mock properties based on search
      const mockProperties = generateMockProperties(query, filters);
      setProperties(mockProperties);
    } catch (err) {
      setError('Failed to search properties. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const resetSearch = () => {
    setProperties([]);
    setError(null);
  };

  return (
    <PropertyContext.Provider value={{
      properties,
      loading,
      error,
      searchProperties,
      resetSearch
    }}>
      {children}
    </PropertyContext.Provider>
  );
};
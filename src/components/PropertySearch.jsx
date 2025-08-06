import React, { useState, useContext } from 'react';
import { Search, Filter, MapPin, Bed, Bath, Square } from 'lucide-react';
import { PropertyContext } from '../context/PropertyContext';
import PropertyCard from './PropertyCard';
import AIRecommendations from './AIRecommendations';

const PropertySearch = () => {
  const { properties, searchProperties, loading, error } = useContext(PropertyContext);
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    minPrice: '',
    maxPrice: '',
    bedrooms: '',
    bathrooms: '',
    propertyType: ''
  });
  const [showFilters, setShowFilters] = useState(false);

  const handleSearch = async () => {
    await searchProperties(searchQuery, filters);
  };

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  return (
    <section id="search" className="search-section">
      <div className="container">
        <div className="search-container">
          <h2 style={{ textAlign: 'center', marginBottom: '32px', fontSize: '32px' }}>
            Find Your Perfect Property
          </h2>
          
          <div className="search-box">
            <input
              type="text"
              className="search-input"
              placeholder="Enter location, property type, or describe your dream home..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            />
            <button className="btn btn-primary" onClick={handleSearch} disabled={loading}>
              <Search size={20} />
              {loading ? 'Searching...' : 'Search'}
            </button>
            <button 
              className="btn btn-secondary" 
              onClick={() => setShowFilters(!showFilters)}
            >
              <Filter size={20} />
              Filters
            </button>
          </div>

          {showFilters && (
            <div className="card" style={{ marginBottom: '32px' }}>
              <h3 style={{ marginBottom: '20px' }}>Search Filters</h3>
              <div className="grid grid-3">
                <div className="form-group">
                  <label>Min Price</label>
                  <input
                    type="number"
                    className="form-input"
                    placeholder="$0"
                    value={filters.minPrice}
                    onChange={(e) => handleFilterChange('minPrice', e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label>Max Price</label>
                  <input
                    type="number"
                    className="form-input"
                    placeholder="No limit"
                    value={filters.maxPrice}
                    onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label>Property Type</label>
                  <select
                    className="form-select"
                    value={filters.propertyType}
                    onChange={(e) => handleFilterChange('propertyType', e.target.value)}
                  >
                    <option value="">Any</option>
                    <option value="house">House</option>
                    <option value="condo">Condo</option>
                    <option value="townhouse">Townhouse</option>
                    <option value="apartment">Apartment</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Bedrooms</label>
                  <select
                    className="form-select"
                    value={filters.bedrooms}
                    onChange={(e) => handleFilterChange('bedrooms', e.target.value)}
                  >
                    <option value="">Any</option>
                    <option value="1">1+</option>
                    <option value="2">2+</option>
                    <option value="3">3+</option>
                    <option value="4">4+</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Bathrooms</label>
                  <select
                    className="form-select"
                    value={filters.bathrooms}
                    onChange={(e) => handleFilterChange('bathrooms', e.target.value)}
                  >
                    <option value="">Any</option>
                    <option value="1">1+</option>
                    <option value="2">2+</option>
                    <option value="3">3+</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {error && (
            <div className="error">
              {error}
            </div>
          )}

          <AIRecommendations />

          {properties.length > 0 && (
            <div>
              <h3 style={{ marginBottom: '24px', fontSize: '24px' }}>
                Search Results ({properties.length} properties found)
              </h3>
              <div className="grid grid-2">
                {properties.map(property => (
                  <PropertyCard key={property.id} property={property} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default PropertySearch;
import React, { useState, useContext, useEffect } from 'react';
import { Search, Filter, MapPin, Bed, Bath, Square, X, Sliders, AlertCircle } from 'lucide-react';
import { PropertyContext } from '../context/PropertyContext';
import PropertyCard from './PropertyCard';
import AIRecommendations from './AIRecommendations';
import { SearchResultsLoading } from './LoadingStates';
import { SearchEmptyState } from './EmptyState';
import { useDebounce } from '../hooks/useDebounce';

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
  const [recentSearches, setRecentSearches] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  // Debounce search query for auto-search
  const debouncedSearchQuery = useDebounce(searchQuery, 500);

  // Load recent searches from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('realtyai_recent_searches');
    if (saved) {
      try {
        setRecentSearches(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse recent searches:', e);
      }
    }
  }, []);

  // Auto-search when debounced query changes (if user has searched before)
  useEffect(() => {
    if (debouncedSearchQuery && hasSearched) {
      handleSearch();
    }
  }, [debouncedSearchQuery]);

  const handleSearch = async () => {
    if (!searchQuery.trim() && !hasActiveFilters()) return;
    
    setHasSearched(true);
    setShowSuggestions(false);
    
    // Save to recent searches
    if (searchQuery.trim()) {
      const newRecentSearches = [
        searchQuery.trim(),
        ...recentSearches.filter(s => s !== searchQuery.trim())
      ].slice(0, 5);
      
      setRecentSearches(newRecentSearches);
      localStorage.setItem('realtyai_recent_searches', JSON.stringify(newRecentSearches));
    }
    
    await searchProperties(searchQuery, filters);
  };

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
    if (hasSearched) {
      // Auto-search when filters change if user has searched before
      setTimeout(() => searchProperties(searchQuery, { ...filters, [key]: value }), 100);
    }
  };

  const hasActiveFilters = () => {
    return Object.values(filters).some(value => value !== '');
  };

  const clearFilters = () => {
    setFilters({
      minPrice: '',
      maxPrice: '',
      bedrooms: '',
      bathrooms: '',
      propertyType: ''
    });
    if (hasSearched) {
      setTimeout(() => searchProperties(searchQuery, {}), 100);
    }
  };

  const handleRecentSearchClick = (search) => {
    setSearchQuery(search);
    setShowSuggestions(false);
    setTimeout(() => searchProperties(search, filters), 100);
  };

  return (
    <section id="search" className="search-section">
      <div className="container">
        <div className="search-container">
          <h2 style={{ textAlign: 'center', marginBottom: '32px', fontSize: '32px' }}>
            Find Your Perfect Property
          </h2>
          
          <div className="search-box" style={{ position: 'relative' }}>
            <div style={{ position: 'relative', flex: 1 }}>
              <input
                type="text"
                className="search-input"
                placeholder="Enter location, property type, or describe your dream home..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                onFocus={() => setShowSuggestions(recentSearches.length > 0)}
                onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                aria-label="Search properties"
                aria-expanded={showSuggestions}
                aria-haspopup="listbox"
              />
              
              {/* Recent Searches Dropdown */}
              {showSuggestions && recentSearches.length > 0 && (
                <div
                  role="listbox"
                  style={{
                    position: 'absolute',
                    top: '100%',
                    left: 0,
                    right: 0,
                    background: 'white',
                    border: '1px solid var(--color-gray-200)',
                    borderRadius: 'var(--radius-lg)',
                    boxShadow: 'var(--shadow-lg)',
                    zIndex: 10,
                    marginTop: 'var(--space-1)'
                  }}
                >
                  <div style={{ padding: 'var(--space-2) var(--space-4)', borderBottom: '1px solid var(--color-gray-100)' }}>
                    <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-gray-500)', fontWeight: 'var(--font-weight-medium)' }}>
                      Recent Searches
                    </span>
                  </div>
                  {recentSearches.map((search, index) => (
                    <button
                      key={index}
                      role="option"
                      onClick={() => handleRecentSearchClick(search)}
                      style={{
                        width: '100%',
                        padding: 'var(--space-3) var(--space-4)',
                        border: 'none',
                        background: 'none',
                        textAlign: 'left',
                        cursor: 'pointer',
                        fontSize: 'var(--font-size-base)',
                        color: 'var(--color-gray-700)',
                        transition: 'background-color var(--transition-base)'
                      }}
                      onMouseEnter={(e) => e.target.style.backgroundColor = 'var(--color-gray-50)'}
                      onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
                    >
                      <Search size={14} style={{ marginRight: 'var(--space-2)', color: 'var(--color-gray-400)' }} />
                      {search}
                    </button>
                  ))}
                </div>
              )}
            </div>
            
            <button 
              className="btn btn-primary" 
              onClick={handleSearch} 
              disabled={loading}
              aria-label={loading ? 'Searching...' : 'Search properties'}
            >
              <Search size={20} />
              {loading ? 'Searching...' : 'Search'}
            </button>
            
            <button 
              className={`btn ${showFilters ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setShowFilters(!showFilters)}
              aria-label="Toggle search filters"
              aria-expanded={showFilters}
            >
              <Filter size={20} />
              Filters
            </button>
          </div>

          {showFilters && (
            <div className="card" style={{ marginBottom: 'var(--space-8)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-5)' }}>
                <h3 style={{ margin: 0, fontSize: 'var(--font-size-lg)', fontWeight: 'var(--font-weight-semibold)' }}>
                  <Sliders size={20} style={{ marginRight: 'var(--space-2)', verticalAlign: 'middle' }} />
                  Search Filters
                </h3>
                {hasActiveFilters() && (
                  <button 
                    className="btn btn-ghost btn-sm"
                    onClick={clearFilters}
                    aria-label="Clear all filters"
                  >
                    <X size={16} />
                    Clear All
                  </button>
                )}
              </div>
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

          {/* Show AI Recommendations only if no search has been performed */}
          {!hasSearched && !loading && <AIRecommendations />}

          {/* Loading State */}
          {loading && (
            <div>
              <h3 style={{ 
                marginBottom: 'var(--space-6)', 
                fontSize: 'var(--font-size-2xl)',
                fontWeight: 'var(--font-weight-semibold)',
                color: 'var(--color-gray-900)'
              }}>
                Searching Properties...
              </h3>
              <SearchResultsLoading count={6} />
            </div>
          )}

          {/* Error State */}
          {error && !loading && (
            <div 
              className="card"
              style={{ 
                background: 'var(--color-error-50)', 
                borderColor: 'var(--color-error-200)',
                marginBottom: 'var(--space-8)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                <div style={{ color: 'var(--color-error-600)' }}>
                  <AlertCircle size={20} />
                </div>
                <div>
                  <h4 style={{ 
                    margin: 0, 
                    color: 'var(--color-error-800)',
                    fontSize: 'var(--font-size-base)',
                    fontWeight: 'var(--font-weight-semibold)'
                  }}>
                    Search Error
                  </h4>
                  <p style={{ 
                    margin: 0, 
                    color: 'var(--color-error-700)',
                    fontSize: 'var(--font-size-sm)',
                    marginTop: 'var(--space-1)'
                  }}>
                    {error}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Results Section */}
          {hasSearched && !loading && !error && (
            <div>
              {properties.length > 0 ? (
                <>
                  <div style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'center',
                    marginBottom: 'var(--space-6)',
                    flexWrap: 'wrap',
                    gap: 'var(--space-4)'
                  }}>
                    <h3 style={{ 
                      margin: 0,
                      fontSize: 'var(--font-size-2xl)',
                      fontWeight: 'var(--font-weight-semibold)',
                      color: 'var(--color-gray-900)'
                    }}>
                      Search Results
                      <span style={{ 
                        color: 'var(--color-gray-500)',
                        fontWeight: 'var(--font-weight-normal)',
                        fontSize: 'var(--font-size-base)',
                        marginLeft: 'var(--space-2)'
                      }}>
                        ({properties.length} {properties.length === 1 ? 'property' : 'properties'} found)
                      </span>
                    </h3>
                    
                    {hasActiveFilters() && (
                      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                        <span style={{ 
                          fontSize: 'var(--font-size-sm)', 
                          color: 'var(--color-gray-600)' 
                        }}>
                          Filters applied
                        </span>
                        <div className="badge badge-primary">
                          {Object.values(filters).filter(v => v !== '').length}
                        </div>
                      </div>
                    )}
                  </div>
                  
                  <div className="grid grid-2">
                    {properties.map(property => (
                      <PropertyCard 
                        key={property.id} 
                        property={property}
                        onViewDetails={(prop) => console.log('View details:', prop)}
                        onToggleFavorite={(id) => console.log('Toggle favorite:', id)}
                      />
                    ))}
                  </div>
                </>
              ) : (
                <SearchEmptyState 
                  onClearFilters={hasActiveFilters() ? clearFilters : null}
                  onExpandSearch={() => {
                    // Could implement expand search functionality
                    console.log('Expand search area');
                  }}
                />
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default PropertySearch;

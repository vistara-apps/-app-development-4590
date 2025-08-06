import React from 'react';
import { Search, Home, MapPin, AlertCircle, Wifi } from 'lucide-react';

const EmptyState = ({ 
  type = 'search', 
  title, 
  description, 
  action,
  icon: CustomIcon,
  className = '' 
}) => {
  const getDefaultContent = () => {
    switch (type) {
      case 'search':
        return {
          icon: Search,
          title: 'No properties found',
          description: 'Try adjusting your search criteria or explore different locations to find your perfect home.'
        };
      case 'favorites':
        return {
          icon: Home,
          title: 'No saved properties',
          description: 'Start exploring properties and save your favorites by clicking the heart icon.'
        };
      case 'location':
        return {
          icon: MapPin,
          title: 'No properties in this area',
          description: 'There are currently no properties available in your selected location. Try expanding your search radius.'
        };
      case 'error':
        return {
          icon: AlertCircle,
          title: 'Something went wrong',
          description: 'We encountered an error while loading properties. Please try again or contact support if the problem persists.'
        };
      case 'offline':
        return {
          icon: Wifi,
          title: 'No internet connection',
          description: 'Please check your internet connection and try again.'
        };
      default:
        return {
          icon: Search,
          title: 'No results',
          description: 'No items found.'
        };
    }
  };

  const defaultContent = getDefaultContent();
  const Icon = CustomIcon || defaultContent.icon;
  const displayTitle = title || defaultContent.title;
  const displayDescription = description || defaultContent.description;

  return (
    <div 
      className={`empty-state ${className}`}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: 'var(--space-12) var(--space-6)',
        minHeight: '400px'
      }}
    >
      <div
        style={{
          width: '80px',
          height: '80px',
          borderRadius: 'var(--radius-full)',
          background: 'var(--color-gray-100)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: 'var(--space-6)',
          color: 'var(--color-gray-400)'
        }}
      >
        <Icon size={32} />
      </div>

      <h3
        style={{
          fontSize: 'var(--font-size-xl)',
          fontWeight: 'var(--font-weight-semibold)',
          color: 'var(--color-gray-900)',
          marginBottom: 'var(--space-3)',
          lineHeight: 'var(--line-height-tight)'
        }}
      >
        {displayTitle}
      </h3>

      <p
        style={{
          fontSize: 'var(--font-size-base)',
          color: 'var(--color-gray-600)',
          lineHeight: 'var(--line-height-relaxed)',
          maxWidth: '400px',
          marginBottom: action ? 'var(--space-6)' : 0
        }}
      >
        {displayDescription}
      </p>

      {action && (
        <div style={{ marginTop: 'var(--space-6)' }}>
          {action}
        </div>
      )}
    </div>
  );
};

// Specific empty state components for common use cases
export const SearchEmptyState = ({ onClearFilters, onExpandSearch }) => (
  <EmptyState
    type="search"
    action={
      <div style={{ display: 'flex', gap: 'var(--space-3)', flexWrap: 'wrap', justifyContent: 'center' }}>
        {onClearFilters && (
          <button className="btn btn-outline" onClick={onClearFilters}>
            Clear Filters
          </button>
        )}
        {onExpandSearch && (
          <button className="btn btn-primary" onClick={onExpandSearch}>
            Expand Search Area
          </button>
        )}
      </div>
    }
  />
);

export const FavoritesEmptyState = ({ onBrowseProperties }) => (
  <EmptyState
    type="favorites"
    action={
      onBrowseProperties && (
        <button className="btn btn-primary" onClick={onBrowseProperties}>
          <Search size={16} />
          Browse Properties
        </button>
      )
    }
  />
);

export const ErrorEmptyState = ({ onRetry, error }) => (
  <EmptyState
    type="error"
    title="Oops! Something went wrong"
    description={error?.message || "We encountered an unexpected error. Please try again."}
    action={
      onRetry && (
        <button className="btn btn-primary" onClick={onRetry}>
          Try Again
        </button>
      )
    }
  />
);

export const OfflineEmptyState = ({ onRetry }) => (
  <EmptyState
    type="offline"
    action={
      onRetry && (
        <button className="btn btn-primary" onClick={onRetry}>
          Retry Connection
        </button>
      )
    }
  />
);

export default EmptyState;


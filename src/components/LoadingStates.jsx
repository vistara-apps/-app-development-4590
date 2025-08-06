import React from 'react';

// Loading Spinner Component
export const LoadingSpinner = ({ size = 'md', className = '' }) => {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-8 h-8',
    xl: 'w-12 h-12'
  };

  return (
    <div 
      className={`loading-spinner ${sizeClasses[size]} ${className}`}
      role="status"
      aria-label="Loading"
    >
      <span className="sr-only">Loading...</span>
    </div>
  );
};

// Skeleton Loading Component
export const Skeleton = ({ 
  width = '100%', 
  height = '1rem', 
  className = '',
  rounded = false 
}) => {
  const style = {
    width,
    height,
    borderRadius: rounded ? '50%' : undefined
  };

  return (
    <div 
      className={`loading-skeleton ${className}`}
      style={style}
      aria-hidden="true"
    />
  );
};

// Property Card Skeleton
export const PropertyCardSkeleton = () => {
  return (
    <div className="property-card">
      <Skeleton height="200px" className="property-image" />
      <div className="property-content">
        <Skeleton width="60%" height="1.5rem" className="mb-2" />
        <Skeleton width="80%" height="1rem" className="mb-3" />
        <div className="property-details">
          <Skeleton width="60px" height="1rem" />
          <Skeleton width="60px" height="1rem" />
          <Skeleton width="60px" height="1rem" />
        </div>
      </div>
    </div>
  );
};

// Search Results Loading
export const SearchResultsLoading = ({ count = 6 }) => {
  return (
    <div className="grid grid-2">
      {Array.from({ length: count }, (_, index) => (
        <PropertyCardSkeleton key={index} />
      ))}
    </div>
  );
};

// Button Loading State
export const ButtonLoading = ({ children, loading, ...props }) => {
  return (
    <button {...props} disabled={loading || props.disabled}>
      {loading && <LoadingSpinner size="sm" />}
      {children}
    </button>
  );
};

// Page Loading Overlay
export const PageLoading = ({ message = 'Loading...' }) => {
  return (
    <div 
      className="fixed inset-0 bg-white bg-opacity-75 flex items-center justify-center z-50"
      role="status"
      aria-live="polite"
    >
      <div className="text-center">
        <LoadingSpinner size="xl" className="mx-auto mb-4" />
        <p className="text-gray-600 font-medium">{message}</p>
      </div>
    </div>
  );
};

export default {
  LoadingSpinner,
  Skeleton,
  PropertyCardSkeleton,
  SearchResultsLoading,
  ButtonLoading,
  PageLoading
};


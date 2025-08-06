import React, { useState } from 'react';
import { MapPin, Bed, Bath, Square, Heart, Eye, TrendingUp } from 'lucide-react';

const PropertyCard = ({ property, onViewDetails, onToggleFavorite, isFavorite = false }) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  const formatSquareFootage = (sqft) => {
    return new Intl.NumberFormat('en-US').format(sqft);
  };

  const getPricePerSqft = () => {
    if (property.square_footage && property.price) {
      const pricePerSqft = property.price / property.square_footage;
      return `$${Math.round(pricePerSqft)}/sqft`;
    }
    return null;
  };

  const getPropertyStatus = () => {
    if (property.status === 'new') return { text: 'New Listing', class: 'badge-success' };
    if (property.status === 'price_reduced') return { text: 'Price Reduced', class: 'badge-warning' };
    if (property.status === 'hot') return { text: 'Hot Property', class: 'badge-error' };
    return null;
  };

  const handleImageLoad = () => setImageLoaded(true);
  const handleImageError = () => setImageError(true);

  const status = getPropertyStatus();
  const pricePerSqft = getPricePerSqft();

  return (
    <article className="property-card" role="article" aria-label={`Property at ${property.address}`}>
      <div className="property-image">
        {status && (
          <div className={`badge ${status.class}`} style={{ 
            position: 'absolute', 
            top: 'var(--space-3)', 
            left: 'var(--space-3)', 
            zIndex: 1 
          }}>
            {status.text}
          </div>
        )}
        
        {property.image_url && !imageError ? (
          <img
            src={property.image_url}
            alt={`Property at ${property.address}`}
            onLoad={handleImageLoad}
            onError={handleImageError}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              opacity: imageLoaded ? 1 : 0,
              transition: 'opacity var(--transition-base)'
            }}
          />
        ) : (
          <div style={{ 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center', 
            justifyContent: 'center',
            gap: 'var(--space-2)'
          }}>
            <Eye size={24} />
            <span>Property Image</span>
          </div>
        )}

        <button
          className={`btn btn-ghost ${isFavorite ? 'text-red-500' : ''}`}
          onClick={() => onToggleFavorite?.(property.id)}
          style={{
            position: 'absolute',
            top: 'var(--space-3)',
            right: 'var(--space-3)',
            padding: 'var(--space-2)',
            background: 'rgba(255, 255, 255, 0.9)',
            backdropFilter: 'blur(4px)',
            borderRadius: 'var(--radius-full)',
            minWidth: 'auto',
            width: '40px',
            height: '40px'
          }}
          aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          <Heart 
            size={16} 
            fill={isFavorite ? 'currentColor' : 'none'}
            style={{ color: isFavorite ? 'var(--color-error-500)' : 'var(--color-gray-600)' }}
          />
        </button>
      </div>

      <div className="property-content">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--space-2)' }}>
          <div className="property-price">{formatPrice(property.price)}</div>
          {pricePerSqft && (
            <div style={{ 
              fontSize: 'var(--font-size-sm)', 
              color: 'var(--color-gray-500)',
              display: 'flex',
              alignItems: 'center',
              gap: 'var(--space-1)'
            }}>
              <TrendingUp size={12} />
              {pricePerSqft}
            </div>
          )}
        </div>

        <div className="property-address">
          <MapPin size={14} />
          {property.address}
        </div>

        <div className="property-details">
          <div className="property-detail">
            <Bed size={16} />
            <span>{property.bedrooms} bed{property.bedrooms !== 1 ? 's' : ''}</span>
          </div>
          <div className="property-detail">
            <Bath size={16} />
            <span>{property.bathrooms} bath{property.bathrooms !== 1 ? 's' : ''}</span>
          </div>
          <div className="property-detail">
            <Square size={16} />
            <span>{formatSquareFootage(property.square_footage)} sqft</span>
          </div>
        </div>

        {property.description && (
          <p style={{
            fontSize: 'var(--font-size-sm)',
            color: 'var(--color-gray-600)',
            lineHeight: 'var(--line-height-relaxed)',
            marginBottom: 'var(--space-4)',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden'
          }}>
            {property.description}
          </p>
        )}

        <div style={{ display: 'flex', gap: 'var(--space-3)', marginTop: 'auto' }}>
          <button 
            className="btn btn-primary" 
            style={{ flex: 1 }}
            onClick={() => onViewDetails?.(property)}
          >
            <Eye size={16} />
            View Details
          </button>
          <button 
            className="btn btn-outline"
            onClick={() => window.open(`https://maps.google.com/?q=${encodeURIComponent(property.address)}`, '_blank')}
            aria-label="View on map"
          >
            <MapPin size={16} />
          </button>
        </div>
      </div>
    </article>
  );
};

export default PropertyCard;

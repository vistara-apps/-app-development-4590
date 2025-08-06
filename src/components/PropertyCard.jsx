import React from 'react';
import { MapPin, Bed, Bath, Square, Heart } from 'lucide-react';

const PropertyCard = ({ property }) => {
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

  return (
    <div className="property-card">
      <div className="property-image">
        Property Image Placeholder
      </div>
      <div className="property-content">
        <div className="property-price">{formatPrice(property.price)}</div>
        <div className="property-address">
          <MapPin size={14} style={{ marginRight: '4px' }} />
          {property.address}
        </div>
        <div className="property-details">
          <div className="property-detail">
            <Bed size={16} />
            {property.bedrooms} bed
          </div>
          <div className="property-detail">
            <Bath size={16} />
            {property.bathrooms} bath
          </div>
          <div className="property-detail">
            <Square size={16} />
            {formatSquareFootage(property.square_footage)} sqft
          </div>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button className="btn btn-primary" style={{ flex: 1 }}>
            View Details
          </button>
          <button className="btn btn-secondary">
            <Heart size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;
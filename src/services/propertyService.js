// Mock property data generator
export const generateMockProperties = (query, filters) => {
  const baseProperties = [
    {
      id: 1,
      address: "123 Oak Street, Anytown, CA 90210",
      price: 450000,
      bedrooms: 3,
      bathrooms: 2,
      square_footage: 1800,
      lot_size: 0.25,
      year_built: 2015,
      listing_details: "Modern home with updated kitchen and spacious backyard."
    },
    {
      id: 2,
      address: "456 Pine Avenue, Somewhere, CA 90211",
      price: 675000,
      bedrooms: 4,
      bathrooms: 3,
      square_footage: 2400,
      lot_size: 0.35,
      year_built: 2018,
      listing_details: "Beautiful family home with open floor plan and mountain views."
    },
    {
      id: 3,
      address: "789 Maple Drive, Elsewhere, CA 90212",
      price: 320000,
      bedrooms: 2,
      bathrooms: 2,
      square_footage: 1200,
      lot_size: 0.15,
      year_built: 2020,
      listing_details: "Contemporary condo with luxury finishes and city views."
    },
    {
      id: 4,
      address: "321 Elm Court, Newtown, CA 90213",
      price: 580000,
      bedrooms: 3,
      bathrooms: 2.5,
      square_footage: 2000,
      lot_size: 0.28,
      year_built: 2017,
      listing_details: "Charming townhouse with garage and private patio."
    },
    {
      id: 5,
      address: "654 Cedar Lane, Oldtown, CA 90214",
      price: 825000,
      bedrooms: 5,
      bathrooms: 4,
      square_footage: 3200,
      lot_size: 0.45,
      year_built: 2019,
      listing_details: "Luxury home with pool, spa, and premium upgrades throughout."
    },
    {
      id: 6,
      address: "987 Birch Street, Hometown, CA 90215",
      price: 395000,
      bedrooms: 3,
      bathrooms: 2,
      square_footage: 1650,
      lot_size: 0.22,
      year_built: 2016,
      listing_details: "Move-in ready home with solar panels and energy-efficient features."
    }
  ];

  let filteredProperties = [...baseProperties];

  // Apply filters
  if (filters.minPrice) {
    filteredProperties = filteredProperties.filter(p => p.price >= parseInt(filters.minPrice));
  }
  if (filters.maxPrice) {
    filteredProperties = filteredProperties.filter(p => p.price <= parseInt(filters.maxPrice));
  }
  if (filters.bedrooms) {
    filteredProperties = filteredProperties.filter(p => p.bedrooms >= parseInt(filters.bedrooms));
  }
  if (filters.bathrooms) {
    filteredProperties = filteredProperties.filter(p => p.bathrooms >= parseInt(filters.bathrooms));
  }

  // Simulate query-based filtering
  if (query && query.length > 0) {
    const queryLower = query.toLowerCase();
    if (queryLower.includes('luxury') || queryLower.includes('expensive')) {
      filteredProperties = filteredProperties.filter(p => p.price > 600000);
    }
    if (queryLower.includes('affordable') || queryLower.includes('cheap')) {
      filteredProperties = filteredProperties.filter(p => p.price < 500000);
    }
    if (queryLower.includes('large') || queryLower.includes('big')) {
      filteredProperties = filteredProperties.filter(p => p.square_footage > 2000);
    }
  }

  return filteredProperties;
};

// Mock market data
export const getMarketData = (neighborhood) => {
  return {
    neighborhood,
    average_price: 520000,
    price_trend: 5.2, // percentage change
    days_on_market: 28,
    inventory_levels: 'Moderate'
  };
};

// Mock property valuation
export const getPropertyValuation = (propertyId) => {
  return {
    estimated_value: 485000,
    confidence_range: { min: 460000, max: 510000 },
    comparable_sales: [
      { address: "Similar Home 1", price: 475000, sold_date: "2024-01-15" },
      { address: "Similar Home 2", price: 495000, sold_date: "2024-02-03" },
      { address: "Similar Home 3", price: 485000, sold_date: "2024-02-20" }
    ]
  };
};
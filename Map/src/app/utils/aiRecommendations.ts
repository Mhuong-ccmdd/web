import { ChargingStation } from '../types';

/**
 * AI-powered recommendation engine that optimizes charging station selection
 * based on multiple factors:
 * - Availability (higher weight)
 * - Price (lower is better)
 * - Rating (higher is better)
 * - Distance (could be added with user location)
 */
export function getRecommendedStations(stations: ChargingStation[]): ChargingStation[] {
  // Calculate score for each station
  const scoredStations = stations.map(station => {
    // Availability score (0-100)
    const availabilityScore = (station.availablePorts / station.totalPorts) * 100;
    
    // Price score (inverse, normalized to 0-100)
    const minPrice = Math.min(...stations.map(s => s.price));
    const maxPrice = Math.max(...stations.map(s => s.price));
    const priceScore = maxPrice > minPrice 
      ? ((maxPrice - station.price) / (maxPrice - minPrice)) * 100
      : 50;
    
    // Rating score (0-100)
    const ratingScore = (station.rating / 5) * 100;
    
    // Charging speed score
    let speedScore = 50;
    if (station.type === 'Ultra Fast') speedScore = 100;
    else if (station.type === 'Fast Charging') speedScore = 75;
    else speedScore = 50;
    
    // Weighted total score
    const totalScore = 
      availabilityScore * 0.4 +  // 40% weight on availability
      priceScore * 0.25 +         // 25% weight on price
      ratingScore * 0.20 +        // 20% weight on rating
      speedScore * 0.15;          // 15% weight on charging speed
    
    return {
      ...station,
      aiScore: totalScore
    };
  });

  // Sort by AI score (highest first) and return top stations
  return scoredStations
    .sort((a, b) => b.aiScore - a.aiScore)
    .filter(s => s.availablePorts > 0) // Only show available stations
    .slice(0, 5); // Top 5 recommendations
}

/**
 * Get personalized recommendations based on user preferences
 */
export function getPersonalizedRecommendations(
  stations: ChargingStation[],
  userPreferences: {
    preferFastCharging?: boolean;
    maxPrice?: number;
    requiredAmenities?: string[];
  }
): ChargingStation[] {
  let filtered = [...stations];

  // Filter by user preferences
  if (userPreferences.preferFastCharging) {
    filtered = filtered.filter(s => 
      s.type === 'Ultra Fast' || s.type === 'Fast Charging'
    );
  }

  if (userPreferences.maxPrice) {
    filtered = filtered.filter(s => s.price <= userPreferences.maxPrice);
  }

  if (userPreferences.requiredAmenities && userPreferences.requiredAmenities.length > 0) {
    filtered = filtered.filter(s =>
      userPreferences.requiredAmenities!.every(amenity =>
        s.amenities.some(a => a.toLowerCase().includes(amenity.toLowerCase()))
      )
    );
  }

  // Apply AI scoring to filtered results
  return getRecommendedStations(filtered);
}

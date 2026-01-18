export interface ChargingStation {
  id: string;
  name: string;
  address: string;
  lat: number;
  lng: number;
  totalPorts: number;
  availablePorts: number;
  type: 'Ultra Fast' | 'Fast Charging' | 'Standard Charging';
  power: string;
  price: number;
  amenities: string[];
  rating: number;
  operatingHours: string;
  status?: 'operational' | 'maintenance' | 'coming-soon' | 'temporarily-closed';
  networkProvider?: string;
  connectorTypes?: string[];
  peakHourSurcharge?: number;
  reservationFee?: number;
  estimatedWaitTime?: number;
  membershipDiscount?: number;
  weatherProtected?: boolean;
  wheelchairAccessible?: boolean;
  paymentMethods?: string[];
  energySource?: 'grid' | 'solar' | 'hybrid' | 'wind';
  loyaltyPoints?: number;
  advanceBooking?: boolean;
  lastUpdated?: string;
}

export interface BookingData {
  stationId: string;
  date: string;
  time: string;
  duration: number;
  portType: string;
}

export interface BookingHistory {
  id: string;
  stationId: string;
  stationName: string;
  stationAddress: string;
  date: string;
  time: string;
  duration: number;
  chargingType: string;
  power: string;
  estimatedCost: number;
  paymentMethod: string;
  status: 'upcoming' | 'completed' | 'cancelled';
  bookingDate: string;
  loyaltyPointsEarned?: number;
}
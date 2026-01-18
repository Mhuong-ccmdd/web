import { useState, useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { SearchBar } from './components/SearchBar';
import { StationList } from './components/StationList';
import { StationDetails } from './components/StationDetails';
import { BookingModal } from './components/BookingModal';
import { UserProfile } from './components/UserProfile';
import { BookingHistory } from './components/BookingHistory';
import { Login } from './components/Login';
import { ChargingStation, BookingHistory as BookingHistoryType } from './types';
import { getRecommendedStations } from './utils/aiRecommendations';
import { chargingStations } from '@/app/data/chargingStations';

// Use the imported charging stations data
const mockStations: ChargingStation[] = chargingStations;

// Load booking history from localStorage
const loadBookingHistory = (): BookingHistoryType[] => {
  try {
    const saved = localStorage.getItem('evBookingHistory');
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
};

// Save booking history to localStorage
const saveBookingHistory = (bookings: BookingHistoryType[]) => {
  try {
    localStorage.setItem('evBookingHistory', JSON.stringify(bookings));
  } catch (error) {
    console.error('Failed to save booking history:', error);
  }
};

// Load user session from localStorage
const loadUserSession = (): { email: string; name: string } | null => {
  try {
    const saved = localStorage.getItem('evUserSession');
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
};

// Save user session to localStorage
const saveUserSession = (email: string, name: string) => {
  try {
    localStorage.setItem('evUserSession', JSON.stringify({ email, name }));
  } catch (error) {
    console.error('Failed to save user session:', error);
  }
};

// Clear user session from localStorage
const clearUserSession = () => {
  try {
    localStorage.removeItem('evUserSession');
  } catch (error) {
    console.error('Failed to clear user session:', error);
  }
};

export default function App() {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersRef = useRef<L.Marker[]>([]);
  
  const [user, setUser] = useState<{ email: string; name: string } | null>(loadUserSession());
  const [stations, setStations] = useState<ChargingStation[]>(mockStations);
  const [filteredStations, setFilteredStations] = useState<ChargingStation[]>(mockStations);
  const [selectedStation, setSelectedStation] = useState<ChargingStation | null>(null);
  const [bookingStation, setBookingStation] = useState<ChargingStation | null>(null);
  const [showRecommended, setShowRecommended] = useState(false);
  const [bookingHistory, setBookingHistory] = useState<BookingHistoryType[]>(loadBookingHistory());
  const [showHistory, setShowHistory] = useState(false);

  const handleLogout = () => {
    setUser(null);
    clearUserSession();
    setBookingHistory([]);
    setSelectedStation(null);
    setBookingStation(null);
    setShowHistory(false);
  };

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current || !user) return;

    // Initialize map centered on Vietnam (center of the country)
    const map = L.map(mapRef.current).setView([16.0, 106.0], 6);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);

    mapInstanceRef.current = map;

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [user]);

  useEffect(() => {
    if (!mapInstanceRef.current || !user) return;

    // Clear existing markers
    markersRef.current.forEach(marker => marker.remove());
    markersRef.current = [];

    // Add markers for filtered stations
    filteredStations.forEach(station => {
      const availability = station.availablePorts / station.totalPorts;
      let iconColor = '#22c55e'; // green
      if (availability === 0) iconColor = '#ef4444'; // red
      else if (availability < 0.3) iconColor = '#f59e0b'; // orange

      const icon = L.divIcon({
        html: `
          <div style="background-color: ${iconColor}; width: 32px; height: 32px; border-radius: 50%; border: 3px solid white; box-shadow: 0 2px 8px rgba(0,0,0,0.3); display: flex; align-items: center; justify-content: center;">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
              <path d="M14.5 11l-3 6v-4h-2l3-6v4h2M7 18c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2m10 0c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2m-5-13c1.66 0 3-1.34 3-3S13.66 0 12 0s-3 1.34-3 3 1.34 3 3 3z"/>
            </svg>
          </div>
        `,
        className: 'custom-div-icon',
        iconSize: [32, 32],
        iconAnchor: [16, 16]
      });

      const marker = L.marker([station.lat, station.lng], { icon })
        .addTo(mapInstanceRef.current!)
        .on('click', () => setSelectedStation(station));

      markersRef.current.push(marker);
    });
  }, [filteredStations, user]);

  const handleSearch = (query: string, filters: any) => {
    let filtered = [...stations];

    // Text search
    if (query) {
      filtered = filtered.filter(s => 
        s.name.toLowerCase().includes(query.toLowerCase()) ||
        s.address.toLowerCase().includes(query.toLowerCase())
      );
    }

    // Availability filter
    if (filters.availability === 'available') {
      filtered = filtered.filter(s => s.availablePorts > 0);
    }

    // Type filter
    if (filters.type && filters.type !== 'all') {
      filtered = filtered.filter(s => s.type === filters.type);
    }

    setFilteredStations(filtered);
  };

  const handleGetRecommendations = () => {
    const recommended = getRecommendedStations(stations);
    setFilteredStations(recommended);
    setShowRecommended(true);
  };

  const handleResetFilters = () => {
    setFilteredStations(stations);
    setShowRecommended(false);
  };

  const handleBooking = (station: ChargingStation) => {
    setBookingStation(station);
  };

  const handleBookingComplete = (bookingData: {
    date: string;
    time: string;
    duration: number;
    paymentMethod: string;
    estimatedCost: number;
  }) => {
    if (!bookingStation) return;
    
    // Create new booking history entry
    const newBooking: BookingHistoryType = {
      id: `booking-${Date.now()}`,
      stationId: bookingStation.id,
      stationName: bookingStation.name,
      stationAddress: bookingStation.address,
      date: bookingData.date,
      time: bookingData.time,
      duration: bookingData.duration,
      chargingType: bookingStation.type,
      power: bookingStation.power,
      estimatedCost: bookingData.estimatedCost,
      paymentMethod: bookingData.paymentMethod,
      status: 'upcoming',
      bookingDate: new Date().toISOString(),
      loyaltyPointsEarned: bookingStation.loyaltyPoints
    };
    
    // Update booking history
    const updatedHistory = [newBooking, ...bookingHistory];
    setBookingHistory(updatedHistory);
    saveBookingHistory(updatedHistory);
    
    setBookingStation(null);
    // In a real app, refresh station data
  };

  // If user is not logged in, show login screen
  if (!user) {
    return (
      <Login
        onLogin={(email, name) => {
          setUser({ email, name });
          saveUserSession(email, name);
        }}
      />
    );
  }

  return (
    <div className="size-full flex">
      {/* Sidebar */}
      <div className="w-96 bg-white shadow-xl flex flex-col overflow-hidden">
        <div className="bg-gradient-to-r from-green-600 to-emerald-600 text-white p-6">
          <h1 className="text-2xl mb-1">EV Charging Finder</h1>
          <p className="text-sm text-green-100">Vietnam</p>
        </div>

        {/* User Profile */}
        <div className="p-4 border-b border-gray-200">
          <UserProfile 
            userName={user.name}
            userEmail={user.email}
            totalBookings={bookingHistory.length}
            onViewHistory={() => setShowHistory(true)}
            onLogout={handleLogout}
          />
        </div>

        <SearchBar 
          onSearch={handleSearch}
          onGetRecommendations={handleGetRecommendations}
          onReset={handleResetFilters}
          showRecommended={showRecommended}
        />

        <StationList 
          stations={filteredStations}
          selectedStation={selectedStation}
          onSelectStation={(station) => {
            setSelectedStation(station);
            if (mapInstanceRef.current) {
              mapInstanceRef.current.setView([station.lat, station.lng], 15);
            }
          }}
          onBookStation={handleBooking}
        />
      </div>

      {/* Map Container */}
      <div className="flex-1 relative">
        <div ref={mapRef} className="size-full" />
        
        {selectedStation && (
          <StationDetails 
            station={selectedStation}
            onClose={() => setSelectedStation(null)}
            onBook={() => handleBooking(selectedStation)}
          />
        )}
      </div>

      {bookingStation && (
        <BookingModal
          station={bookingStation}
          onClose={() => setBookingStation(null)}
          onConfirm={handleBookingComplete}
        />
      )}

      {showHistory && (
        <BookingHistory
          bookings={bookingHistory}
          onClose={() => setShowHistory(false)}
        />
      )}
    </div>
  );
}
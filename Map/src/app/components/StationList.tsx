import { ChargingStation } from '../types';
import { MapPin, Zap, Clock, Star, Calendar, AlertCircle, CheckCircle, Construction, Clock3, Award, Timer } from 'lucide-react';

interface StationListProps {
  stations: ChargingStation[];
  selectedStation: ChargingStation | null;
  onSelectStation: (station: ChargingStation) => void;
  onBookStation: (station: ChargingStation) => void;
}

export function StationList({ stations, selectedStation, onSelectStation, onBookStation }: StationListProps) {
  const getAvailabilityColor = (station: ChargingStation) => {
    const ratio = station.availablePorts / station.totalPorts;
    if (ratio === 0) return 'text-red-600 bg-red-50';
    if (ratio < 0.3) return 'text-orange-600 bg-orange-50';
    return 'text-green-600 bg-green-50';
  };

  const getAvailabilityText = (station: ChargingStation) => {
    if (station.availablePorts === 0) return 'Full';
    if (station.availablePorts === 1) return '1 port';
    return `${station.availablePorts} ports`;
  };

  const getStatusBadge = (station: ChargingStation) => {
    if (!station.status || station.status === 'operational') {
      return null; // Don't show badge for normal operational status
    }
    if (station.status === 'maintenance') {
      return <span className="flex items-center gap-1 px-2 py-0.5 rounded text-xs bg-yellow-50 text-yellow-700">
        <AlertCircle className="size-3" />
        Maintenance
      </span>;
    }
    if (station.status === 'coming-soon') {
      return <span className="flex items-center gap-1 px-2 py-0.5 rounded text-xs bg-blue-50 text-blue-700">
        <Construction className="size-3" />
        Coming Soon
      </span>;
    }
    if (station.status === 'temporarily-closed') {
      return <span className="flex items-center gap-1 px-2 py-0.5 rounded text-xs bg-red-50 text-red-700">
        <Clock3 className="size-3" />
        Closed
      </span>;
    }
  };

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="p-4">
        <p className="text-sm text-gray-600 mb-3">
          Found {stations.length} charging station{stations.length !== 1 ? 's' : ''}
        </p>

        <div className="space-y-3">
          {stations.map((station) => (
            <div
              key={station.id}
              onClick={() => onSelectStation(station)}
              className={`border rounded-lg p-4 cursor-pointer transition-all hover:shadow-md ${
                selectedStation?.id === station.id
                  ? 'border-green-500 bg-green-50 shadow-md'
                  : 'border-gray-200 hover:border-green-300'
              }`}
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">{station.name}</h3>
                  <div className="flex items-center gap-1 text-xs text-gray-500 mt-1">
                    <MapPin className="size-3" />
                    <span>{station.address}</span>
                  </div>
                  {station.networkProvider && (
                    <div className="text-xs text-gray-400 mt-0.5">
                      {station.networkProvider}
                    </div>
                  )}
                </div>
                <div className="flex items-center gap-1 text-yellow-500">
                  <Star className="size-4 fill-current" />
                  <span className="text-sm">{station.rating}</span>
                </div>
              </div>

              {/* Status */}
              <div className="flex items-center gap-2 mb-3 flex-wrap">
                <span className={`px-2 py-1 rounded text-xs font-medium ${getAvailabilityColor(station)}`}>
                  {getAvailabilityText(station)} available
                </span>
                <span className="px-2 py-1 rounded bg-blue-50 text-blue-700 text-xs font-medium">
                  {station.type}
                </span>
                {getStatusBadge(station)}
                {station.membershipDiscount && (
                  <span className="flex items-center gap-0.5 px-2 py-0.5 rounded text-xs bg-amber-50 text-amber-700">
                    <Award className="size-3" />
                    {station.membershipDiscount}% off
                  </span>
                )}
              </div>

              {/* Details */}
              <div className="grid grid-cols-2 gap-2 text-xs text-gray-600 mb-3">
                <div className="flex items-center gap-1">
                  <Zap className="size-3" />
                  <span>{station.power}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="size-3" />
                  <span>{station.operatingHours}</span>
                </div>
                {station.estimatedWaitTime !== undefined && station.estimatedWaitTime > 0 && (
                  <div className="flex items-center gap-1 text-orange-600 col-span-2">
                    <Timer className="size-3" />
                    <span>~{station.estimatedWaitTime}min wait</span>
                  </div>
                )}
              </div>

              {/* Price */}
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-lg font-bold text-green-600">
                    {station.price.toLocaleString()} ₫<span className="text-sm font-normal text-gray-500">/kWh</span>
                  </span>
                  {station.peakHourSurcharge && (
                    <div className="text-xs text-orange-600">
                      +{station.peakHourSurcharge}% peak hours
                    </div>
                  )}
                </div>
                
                {station.status === 'operational' && station.availablePorts > 0 && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onBookStation(station);
                    }}
                    className="px-3 py-1.5 bg-green-600 text-white rounded-lg text-sm hover:bg-green-700 transition-colors flex items-center gap-1"
                  >
                    <Calendar className="size-3" />
                    Book Now
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {stations.length === 0 && (
          <div className="text-center py-12">
            <MapPin className="size-12 mx-auto text-gray-300 mb-3" />
            <p className="text-gray-500">No charging stations found</p>
            <p className="text-sm text-gray-400 mt-1">Try adjusting your filters</p>
          </div>
        )}
      </div>
    </div>
  );
}
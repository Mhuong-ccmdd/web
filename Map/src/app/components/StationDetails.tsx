import { ChargingStation } from '../types';
import { X, MapPin, Zap, DollarSign, Clock, Star, Wifi, Coffee, Car, Shield, Activity, CreditCard, Leaf, Award, Accessibility, Timer, AlertCircle, CheckCircle, Construction, Clock3 } from 'lucide-react';

interface StationDetailsProps {
  station: ChargingStation;
  onClose: () => void;
  onBook: () => void;
}

export function StationDetails({ station, onClose, onBook }: StationDetailsProps) {
  const getAmenityIcon = (amenity: string) => {
    switch (amenity.toLowerCase()) {
      case 'wifi': return <Wifi className="size-4" />;
      case 'cafe': return <Coffee className="size-4" />;
      case 'parking': return <Car className="size-4" />;
      case 'security': return <Shield className="size-4" />;
      default: return null;
    }
  };

  const getStatusBadge = () => {
    if (!station.status || station.status === 'operational') {
      return <div className="flex items-center gap-1 text-green-600 text-xs bg-green-50 px-2 py-1 rounded-full">
        <CheckCircle className="size-3" />
        <span>Operational</span>
      </div>;
    }
    if (station.status === 'maintenance') {
      return <div className="flex items-center gap-1 text-yellow-600 text-xs bg-yellow-50 px-2 py-1 rounded-full">
        <AlertCircle className="size-3" />
        <span>Under Maintenance</span>
      </div>;
    }
    if (station.status === 'coming-soon') {
      return <div className="flex items-center gap-1 text-blue-600 text-xs bg-blue-50 px-2 py-1 rounded-full">
        <Construction className="size-3" />
        <span>Coming Soon</span>
      </div>;
    }
    if (station.status === 'temporarily-closed') {
      return <div className="flex items-center gap-1 text-red-600 text-xs bg-red-50 px-2 py-1 rounded-full">
        <Clock3 className="size-3" />
        <span>Temporarily Closed</span>
      </div>;
    }
  };

  const getEnergySourceIcon = () => {
    switch (station.energySource) {
      case 'solar':
        return <div className="flex items-center gap-1 text-amber-600 text-xs">
          <Leaf className="size-3" />
          <span>Solar Powered</span>
        </div>;
      case 'wind':
        return <div className="flex items-center gap-1 text-sky-600 text-xs">
          <Activity className="size-3" />
          <span>Wind Powered</span>
        </div>;
      case 'hybrid':
        return <div className="flex items-center gap-1 text-green-600 text-xs">
          <Leaf className="size-3" />
          <span>Hybrid Energy</span>
        </div>;
      default:
        return null;
    }
  };

  return (
    <div className="absolute top-4 right-4 w-96 bg-white rounded-xl shadow-2xl overflow-hidden z-40 max-h-[calc(100vh-2rem)] overflow-y-auto">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 to-emerald-600 text-white p-6 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1 hover:bg-white/20 rounded-full transition-colors"
        >
          <X className="size-5" />
        </button>
        
        <h2 className="text-xl mb-1 pr-8">{station.name}</h2>
        <div className="flex items-center gap-1 text-sm text-green-100">
          <MapPin className="size-4" />
          <span>{station.address}</span>
        </div>
        
        {station.networkProvider && (
          <div className="mt-2 text-xs text-green-100">
            Network: {station.networkProvider}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6 space-y-4">
        {/* Rating, Status & Energy */}
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 text-yellow-500">
              <Star className="size-5 fill-current" />
              <span className="text-lg font-semibold">{station.rating}</span>
            </div>
            <span className="text-sm text-gray-500">Rating</span>
          </div>
          
          <div className="flex items-center gap-2">
            {getStatusBadge()}
            {station.energySource && getEnergySourceIcon()}
          </div>
        </div>

        {/* Availability & Wait Time */}
        <div className="flex items-center justify-between">
          <div className={`px-3 py-1.5 rounded-lg font-medium ${
            station.availablePorts > 0 
              ? 'bg-green-100 text-green-700' 
              : 'bg-red-100 text-red-700'
          }`}>
            {station.availablePorts}/{station.totalPorts} Available
          </div>
          
          {station.estimatedWaitTime !== undefined && station.estimatedWaitTime > 0 && (
            <div className="flex items-center gap-1 text-orange-600 text-sm">
              <Timer className="size-4" />
              <span>~{station.estimatedWaitTime}min wait</span>
            </div>
          )}
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-gray-500">
              <Zap className="size-4" />
              <span className="text-sm">Charging Type</span>
            </div>
            <p className="font-semibold">{station.type}</p>
            <p className="text-sm text-gray-600">{station.power}</p>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2 text-gray-500">
              <DollarSign className="size-4" />
              <span className="text-sm">Price</span>
            </div>
            <p className="font-semibold text-green-600">
              {station.price.toLocaleString()} ₫
            </p>
            <p className="text-sm text-gray-600">per kWh</p>
            {station.peakHourSurcharge && (
              <p className="text-xs text-orange-600">+{station.peakHourSurcharge}% peak</p>
            )}
          </div>

          <div className="space-y-1 col-span-2">
            <div className="flex items-center gap-2 text-gray-500">
              <Clock className="size-4" />
              <span className="text-sm">Operating Hours</span>
            </div>
            <p className="font-semibold">{station.operatingHours}</p>
          </div>
        </div>

        {/* Connector Types */}
        {station.connectorTypes && station.connectorTypes.length > 0 && (
          <div>
            <h3 className="text-sm text-gray-500 mb-2">Connector Types</h3>
            <div className="flex flex-wrap gap-2">
              {station.connectorTypes.map((connector) => (
                <div
                  key={connector}
                  className="px-2 py-1 bg-blue-50 text-blue-700 rounded text-xs font-medium"
                >
                  {connector}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Amenities */}
        <div>
          <h3 className="text-sm text-gray-500 mb-2">Amenities</h3>
          <div className="flex flex-wrap gap-2">
            {station.amenities.map((amenity) => (
              <div
                key={amenity}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-100 rounded-lg text-sm"
              >
                {getAmenityIcon(amenity)}
                <span>{amenity}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Special Features */}
        <div className="grid grid-cols-2 gap-3 pt-2 border-t">
          {station.wheelchairAccessible && (
            <div className="flex items-center gap-1.5 text-xs text-gray-600">
              <Accessibility className="size-4 text-blue-600" />
              <span>Wheelchair Accessible</span>
            </div>
          )}
          {station.weatherProtected && (
            <div className="flex items-center gap-1.5 text-xs text-gray-600">
              <Shield className="size-4 text-purple-600" />
              <span>Weather Protected</span>
            </div>
          )}
          {station.advanceBooking && (
            <div className="flex items-center gap-1.5 text-xs text-gray-600">
              <Clock className="size-4 text-green-600" />
              <span>Advance Booking</span>
            </div>
          )}
          {station.membershipDiscount && (
            <div className="flex items-center gap-1.5 text-xs text-gray-600">
              <Award className="size-4 text-amber-600" />
              <span>{station.membershipDiscount}% Member Discount</span>
            </div>
          )}
        </div>

        {/* Payment Methods */}
        {station.paymentMethods && station.paymentMethods.length > 0 && (
          <div>
            <h3 className="text-sm text-gray-500 mb-2 flex items-center gap-1">
              <CreditCard className="size-4" />
              Payment Methods
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {station.paymentMethods.map((method) => (
                <span
                  key={method}
                  className="px-2 py-0.5 bg-gray-50 text-gray-700 rounded text-xs"
                >
                  {method}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Loyalty Points */}
        {station.loyaltyPoints && (
          <div className="bg-amber-50 rounded-lg p-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Award className="size-5 text-amber-600" />
              <span className="text-sm text-gray-700">Earn loyalty points</span>
            </div>
            <span className="font-semibold text-amber-600">{station.loyaltyPoints} pts</span>
          </div>
        )}

        {/* Reservation Fee */}
        {station.reservationFee && (
          <div className="text-xs text-gray-500 bg-gray-50 p-2 rounded">
            Reservation fee: {station.reservationFee.toLocaleString()} ₫ (refundable)
          </div>
        )}

        {/* Action Button */}
        {station.status === 'operational' && station.availablePorts > 0 ? (
          <button
            onClick={onBook}
            className="w-full py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium"
          >
            Book Charging Slot
          </button>
        ) : station.status === 'maintenance' ? (
          <div className="w-full py-3 bg-yellow-100 text-yellow-700 rounded-lg text-center font-medium">
            Station Under Maintenance
          </div>
        ) : station.status === 'coming-soon' ? (
          <div className="w-full py-3 bg-blue-100 text-blue-700 rounded-lg text-center font-medium">
            Opening Soon
          </div>
        ) : station.status === 'temporarily-closed' ? (
          <div className="w-full py-3 bg-red-100 text-red-700 rounded-lg text-center font-medium">
            Temporarily Closed
          </div>
        ) : (
          <div className="w-full py-3 bg-gray-100 text-gray-500 rounded-lg text-center font-medium">
            No Available Slots
          </div>
        )}
      </div>
    </div>
  );
}
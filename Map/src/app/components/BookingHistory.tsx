import { BookingHistory as BookingHistoryType } from '../types';
import { X, Calendar, Clock, Zap, MapPin, CreditCard, Award, CheckCircle, XCircle, Clock3 } from 'lucide-react';

interface BookingHistoryProps {
  bookings: BookingHistoryType[];
  onClose: () => void;
}

export function BookingHistory({ bookings, onClose }: BookingHistoryProps) {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'upcoming':
        return (
          <span className="flex items-center gap-1 px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
            <Clock3 className="size-3" />
            Upcoming
          </span>
        );
      case 'completed':
        return (
          <span className="flex items-center gap-1 px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
            <CheckCircle className="size-3" />
            Completed
          </span>
        );
      case 'cancelled':
        return (
          <span className="flex items-center gap-1 px-2 py-1 bg-red-100 text-red-700 rounded-full text-xs font-medium">
            <XCircle className="size-3" />
            Cancelled
          </span>
        );
    }
  };

  const getPaymentMethodIcon = (method: string) => {
    return <CreditCard className="size-3" />;
  };

  // Sort bookings by date (newest first)
  const sortedBookings = [...bookings].sort((a, b) => {
    const dateA = new Date(a.date + 'T' + a.time).getTime();
    const dateB = new Date(b.date + 'T' + b.time).getTime();
    return dateB - dateA;
  });

  // Separate upcoming and past bookings
  const now = new Date();
  const upcomingBookings = sortedBookings.filter(b => {
    const bookingDate = new Date(b.date + 'T' + b.time);
    return bookingDate > now && b.status === 'upcoming';
  });
  
  const pastBookings = sortedBookings.filter(b => {
    const bookingDate = new Date(b.date + 'T' + b.time);
    return bookingDate <= now || b.status !== 'upcoming';
  });

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { 
      weekday: 'short', 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const formatTime = (timeStr: string) => {
    return timeStr;
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[9999] p-4">
      <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-green-600 to-emerald-600 text-white p-6 relative flex-shrink-0">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1 hover:bg-white/20 rounded-full transition-colors"
          >
            <X className="size-5" />
          </button>
          
          <h2 className="text-2xl mb-1">Booking History</h2>
          <p className="text-sm text-green-100">View all your charging station reservations</p>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {bookings.length === 0 ? (
            <div className="text-center py-12">
              <Calendar className="size-16 mx-auto text-gray-300 mb-3" />
              <p className="text-gray-500 text-lg mb-1">No Bookings Yet</p>
              <p className="text-sm text-gray-400">Your booking history will appear here</p>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Upcoming Bookings */}
              {upcomingBookings.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <Clock3 className="size-5 text-blue-600" />
                    Upcoming Bookings ({upcomingBookings.length})
                  </h3>
                  <div className="space-y-3">
                    {upcomingBookings.map((booking) => (
                      <div
                        key={booking.id}
                        className="border-2 border-blue-200 bg-blue-50/50 rounded-xl p-4 hover:shadow-md transition-shadow"
                      >
                        {/* Booking Header */}
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex-1">
                            <h4 className="font-semibold text-gray-900 mb-1">{booking.stationName}</h4>
                            <div className="flex items-center gap-1 text-xs text-gray-600">
                              <MapPin className="size-3" />
                              <span>{booking.stationAddress}</span>
                            </div>
                          </div>
                          {getStatusBadge(booking.status)}
                        </div>

                        {/* Booking Details */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-3">
                          <div className="space-y-1">
                            <div className="flex items-center gap-1 text-xs text-gray-500">
                              <Calendar className="size-3" />
                              <span>Date</span>
                            </div>
                            <p className="text-sm font-medium">{formatDate(booking.date)}</p>
                          </div>

                          <div className="space-y-1">
                            <div className="flex items-center gap-1 text-xs text-gray-500">
                              <Clock className="size-3" />
                              <span>Time</span>
                            </div>
                            <p className="text-sm font-medium">{formatTime(booking.time)}</p>
                          </div>

                          <div className="space-y-1">
                            <div className="flex items-center gap-1 text-xs text-gray-500">
                              <Zap className="size-3" />
                              <span>Type</span>
                            </div>
                            <p className="text-sm font-medium">{booking.chargingType}</p>
                            <p className="text-xs text-gray-500">{booking.power}</p>
                          </div>

                          <div className="space-y-1">
                            <div className="flex items-center gap-1 text-xs text-gray-500">
                              <Clock className="size-3" />
                              <span>Duration</span>
                            </div>
                            <p className="text-sm font-medium">{booking.duration} min</p>
                          </div>
                        </div>

                        {/* Payment & Cost */}
                        <div className="flex items-center justify-between pt-3 border-t border-blue-200">
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                            {getPaymentMethodIcon(booking.paymentMethod)}
                            <span>{booking.paymentMethod}</span>
                          </div>
                          <div className="text-right">
                            <p className="text-lg font-bold text-green-600">
                              {booking.estimatedCost.toLocaleString()} ₫
                            </p>
                            {booking.loyaltyPointsEarned && (
                              <div className="flex items-center gap-1 text-xs text-amber-600 mt-0.5">
                                <Award className="size-3" />
                                <span>+{booking.loyaltyPointsEarned} points</span>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Past Bookings */}
              {pastBookings.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <CheckCircle className="size-5 text-gray-600" />
                    Past Bookings ({pastBookings.length})
                  </h3>
                  <div className="space-y-3">
                    {pastBookings.map((booking) => (
                      <div
                        key={booking.id}
                        className="border border-gray-200 rounded-xl p-4 hover:shadow-md transition-shadow"
                      >
                        {/* Booking Header */}
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex-1">
                            <h4 className="font-semibold text-gray-900 mb-1">{booking.stationName}</h4>
                            <div className="flex items-center gap-1 text-xs text-gray-600">
                              <MapPin className="size-3" />
                              <span>{booking.stationAddress}</span>
                            </div>
                          </div>
                          {getStatusBadge(booking.status)}
                        </div>

                        {/* Booking Details */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-3">
                          <div className="space-y-1">
                            <div className="flex items-center gap-1 text-xs text-gray-500">
                              <Calendar className="size-3" />
                              <span>Date</span>
                            </div>
                            <p className="text-sm font-medium">{formatDate(booking.date)}</p>
                          </div>

                          <div className="space-y-1">
                            <div className="flex items-center gap-1 text-xs text-gray-500">
                              <Clock className="size-3" />
                              <span>Time</span>
                            </div>
                            <p className="text-sm font-medium">{formatTime(booking.time)}</p>
                          </div>

                          <div className="space-y-1">
                            <div className="flex items-center gap-1 text-xs text-gray-500">
                              <Zap className="size-3" />
                              <span>Type</span>
                            </div>
                            <p className="text-sm font-medium">{booking.chargingType}</p>
                            <p className="text-xs text-gray-500">{booking.power}</p>
                          </div>

                          <div className="space-y-1">
                            <div className="flex items-center gap-1 text-xs text-gray-500">
                              <Clock className="size-3" />
                              <span>Duration</span>
                            </div>
                            <p className="text-sm font-medium">{booking.duration} min</p>
                          </div>
                        </div>

                        {/* Payment & Cost */}
                        <div className="flex items-center justify-between pt-3 border-t">
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                            {getPaymentMethodIcon(booking.paymentMethod)}
                            <span>{booking.paymentMethod}</span>
                          </div>
                          <div className="text-right">
                            <p className="text-lg font-bold text-green-600">
                              {booking.estimatedCost.toLocaleString()} ₫
                            </p>
                            {booking.loyaltyPointsEarned && booking.status === 'completed' && (
                              <div className="flex items-center gap-1 text-xs text-amber-600 mt-0.5">
                                <Award className="size-3" />
                                <span>+{booking.loyaltyPointsEarned} points earned</span>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer Stats */}
        {bookings.length > 0 && (
          <div className="flex-shrink-0 bg-gray-50 p-4 border-t">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-2xl font-bold text-green-600">{bookings.length}</p>
                <p className="text-xs text-gray-600">Total Bookings</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-blue-600">{upcomingBookings.length}</p>
                <p className="text-xs text-gray-600">Upcoming</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-600">
                  {bookings.filter(b => b.status === 'completed').length}
                </p>
                <p className="text-xs text-gray-600">Completed</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

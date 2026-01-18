import { useState } from 'react';
import { ChargingStation } from '../types';
import { X, Calendar, Clock, Zap, CheckCircle, CreditCard, Wallet, Building2 } from 'lucide-react';

interface BookingModalProps {
  station: ChargingStation;
  onClose: () => void;
  onConfirm: (bookingData: {
    date: string;
    time: string;
    duration: number;
    paymentMethod: string;
    estimatedCost: number;
  }) => void;
}

export function BookingModal({ station, onClose, onConfirm }: BookingModalProps) {
  const [step, setStep] = useState<'form' | 'confirmed'>('form');
  const [date, setDate] = useState(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  });
  const [time, setTime] = useState('09:00');
  const [duration, setDuration] = useState(60);
  const [paymentMethod, setPaymentMethod] = useState<'wallet' | 'card' | 'bank'>('wallet');

  const estimatedCost = station.price * (duration / 60) * 30;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('confirmed');
    
    // Call onConfirm with booking data
    const paymentMethodName = 
      paymentMethod === 'wallet' ? 'Wallet' :
      paymentMethod === 'card' ? 'Visa ****4242' :
      'Vietcombank';
    
    onConfirm({
      date,
      time,
      duration,
      paymentMethod: paymentMethodName,
      estimatedCost
    });
    
    setTimeout(() => {
      onClose();
    }, 2000);
  };

  if (step === 'confirmed') {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[9999] p-4">
        <div className="bg-white rounded-2xl p-8 max-w-md w-full text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="size-10 text-green-600" />
          </div>
          <h2 className="text-2xl mb-2">Booking Confirmed!</h2>
          <p className="text-gray-600 mb-1">Your charging slot has been reserved</p>
          <p className="text-sm text-gray-500">Confirmation sent to your email</p>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[9999] p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-green-600 to-emerald-600 text-white p-6 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1 hover:bg-white/20 rounded-full transition-colors"
          >
            <X className="size-5" />
          </button>
          
          <h2 className="text-xl mb-1">Book Charging Slot</h2>
          <p className="text-sm text-green-100">{station.name}</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Date Selection */}
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
              <Calendar className="size-4" />
              Booking Date
            </label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              min={new Date().toISOString().split('T')[0]}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          {/* Time Selection */}
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
              <Clock className="size-4" />
              Start Time
            </label>
            <input
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          {/* Duration Selection */}
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
              <Zap className="size-4" />
              Estimated Duration
            </label>
            <select
              value={duration}
              onChange={(e) => setDuration(Number(e.target.value))}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value={30}>30 minutes</option>
              <option value={60}>1 hour</option>
              <option value={90}>1.5 hours</option>
              <option value={120}>2 hours</option>
              <option value={180}>3 hours</option>
            </select>
          </div>

          {/* Payment Method Selection */}
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
              <CreditCard className="size-4" />
              Payment Method
            </label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setPaymentMethod('wallet')}
                className={`flex flex-col items-center gap-2 p-4 border-2 rounded-lg transition-all ${
                  paymentMethod === 'wallet' 
                    ? 'border-green-600 bg-green-50 text-green-700' 
                    : 'border-gray-300 hover:border-gray-400'
                }`}
              >
                <Wallet className="size-5" />
                <span className="text-xs font-medium">Wallet</span>
              </button>
              
              <button
                type="button"
                onClick={() => setPaymentMethod('card')}
                className={`flex flex-col items-center gap-2 p-4 border-2 rounded-lg transition-all ${
                  paymentMethod === 'card' 
                    ? 'border-green-600 bg-green-50 text-green-700' 
                    : 'border-gray-300 hover:border-gray-400'
                }`}
              >
                <CreditCard className="size-5" />
                <span className="text-xs font-medium">Card</span>
              </button>
              
              <button
                type="button"
                onClick={() => setPaymentMethod('bank')}
                className={`flex flex-col items-center gap-2 p-4 border-2 rounded-lg transition-all ${
                  paymentMethod === 'bank' 
                    ? 'border-green-600 bg-green-50 text-green-700' 
                    : 'border-gray-300 hover:border-gray-400'
                }`}
              >
                <Building2 className="size-5" />
                <span className="text-xs font-medium">Bank</span>
              </button>
            </div>
            
            {/* Payment Details */}
            {paymentMethod === 'wallet' && (
              <div className="mt-3 p-3 bg-green-50 border border-green-200 rounded-lg">
                <p className="text-sm text-green-800">
                  <span className="font-medium">Wallet Balance:</span> 250,000 ₫
                </p>
              </div>
            )}
            
            {paymentMethod === 'card' && (
              <div className="mt-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-sm text-blue-800">
                  <span className="font-medium">Visa ending in 4242</span>
                </p>
              </div>
            )}
            
            {paymentMethod === 'bank' && (
              <div className="mt-3 p-3 bg-purple-50 border border-purple-200 rounded-lg">
                <p className="text-sm text-purple-800">
                  <span className="font-medium">Vietcombank - **** 6789</span>
                </p>
              </div>
            )}
          </div>

          {/* Summary */}
          <div className="bg-gray-50 rounded-lg p-4 space-y-2">
            <h3 className="font-medium text-gray-900 mb-3">Booking Summary</h3>
            
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Charging Type</span>
              <span className="font-medium">{station.type}</span>
            </div>
            
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Power</span>
              <span className="font-medium">{station.power}</span>
            </div>
            
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Rate</span>
              <span className="font-medium">{station.price.toLocaleString()} ₫/kWh</span>
            </div>

            <div className="border-t pt-2 mt-2">
              <div className="flex justify-between">
                <span className="font-medium">Estimated Cost</span>
                <span className="text-lg font-bold text-green-600">
                  {estimatedCost.toLocaleString()} ₫
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-1">Based on average consumption of 30kWh/hour</p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium"
            >
              Confirm Booking
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
import { User, CreditCard, Settings, LogOut, Wallet, History } from 'lucide-react';
import { useState } from 'react';

interface UserProfileProps {
  onLogout?: () => void;
  onViewHistory?: () => void;
  totalBookings?: number;
  userName?: string;
  userEmail?: string;
}

export function UserProfile({ onLogout, onViewHistory, totalBookings = 0, userName = 'Nguyen Van A', userEmail = 'nguyenvana@email.com' }: UserProfileProps) {
  const [isOpen, setIsOpen] = useState(false);

  // Mock user data
  const user = {
    name: userName,
    email: userEmail,
    phone: '+84 98 765 4321',
    memberSince: 'January 2024',
    totalBookings: totalBookings,
    balance: 250000, // VND
    tier: 'Premium'
  };

  return (
    <div className="relative">
      {/* Profile Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-3 w-full p-3 hover:bg-green-50 rounded-lg transition-colors"
      >
        <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center text-white">
          <User className="size-5" />
        </div>
        <div className="flex-1 text-left">
          <p className="font-medium text-gray-900">{user.name}</p>
          <p className="text-xs text-gray-500">{user.tier} Member</p>
        </div>
        <svg
          className={`size-4 text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-xl shadow-xl z-50 overflow-hidden">
          {/* User Info Section */}
          <div className="p-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                <User className="size-6" />
              </div>
              <div>
                <p className="font-semibold">{user.name}</p>
                <p className="text-sm text-green-100">{user.email}</p>
              </div>
            </div>
            
            <div className="flex items-center justify-between pt-3 border-t border-white/20">
              <div>
                <p className="text-xs text-green-100">Wallet Balance</p>
                <p className="text-lg font-bold">{user.balance.toLocaleString()} ₫</p>
              </div>
              <button className="px-3 py-1.5 bg-white/20 hover:bg-white/30 rounded-lg text-sm transition-colors">
                Top Up
              </button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-3 p-4 bg-gray-50">
            <div className="text-center">
              <p className="text-2xl font-bold text-green-600">{user.totalBookings}</p>
              <p className="text-xs text-gray-600">Total Bookings</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-green-600">{user.tier}</p>
              <p className="text-xs text-gray-600">Member Tier</p>
            </div>
          </div>

          {/* Menu Items */}
          <div className="p-2">
            <button className="flex items-center gap-3 w-full p-3 hover:bg-gray-100 rounded-lg transition-colors text-left">
              <Wallet className="size-4 text-gray-600" />
              <span className="text-sm">Payment Methods</span>
            </button>
            
            <button 
              onClick={() => {
                setIsOpen(false);
                onViewHistory?.();
              }}
              className="flex items-center gap-3 w-full p-3 hover:bg-gray-100 rounded-lg transition-colors text-left"
            >
              <History className="size-4 text-gray-600" />
              <span className="text-sm">Booking History</span>
            </button>
            
            <button className="flex items-center gap-3 w-full p-3 hover:bg-gray-100 rounded-lg transition-colors text-left">
              <Settings className="size-4 text-gray-600" />
              <span className="text-sm">Account Settings</span>
            </button>

            <div className="border-t my-2" />
            
            <button 
              onClick={onLogout}
              className="flex items-center gap-3 w-full p-3 hover:bg-red-50 rounded-lg transition-colors text-left text-red-600"
            >
              <LogOut className="size-4" />
              <span className="text-sm">Logout</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
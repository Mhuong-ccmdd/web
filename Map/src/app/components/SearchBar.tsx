import { useState } from 'react';
import { Search, Sparkles, RotateCcw } from 'lucide-react';

interface SearchBarProps {
  onSearch: (query: string, filters: any) => void;
  onGetRecommendations: () => void;
  onReset: () => void;
  showRecommended: boolean;
}

export function SearchBar({ onSearch, onGetRecommendations, onReset, showRecommended }: SearchBarProps) {
  const [query, setQuery] = useState('');
  const [availability, setAvailability] = useState('all');
  const [type, setType] = useState('all');

  const handleSearchChange = (q: string) => {
    setQuery(q);
    onSearch(q, { availability, type });
  };

  const handleFilterChange = (newAvailability: string, newType: string) => {
    setAvailability(newAvailability);
    setType(newType);
    onSearch(query, { availability: newAvailability, type: newType });
  };

  return (
    <div className="p-4 border-b space-y-3">
      {/* Search Input */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-5 text-gray-400" />
        <input
          type="text"
          placeholder="Search stations or address..."
          value={query}
          onChange={(e) => handleSearchChange(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
        />
      </div>

      {/* Filters */}
      <div className="flex gap-2">
        <select
          value={availability}
          onChange={(e) => handleFilterChange(e.target.value, type)}
          className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
        >
          <option value="all">All Stations</option>
          <option value="available">Available Only</option>
        </select>

        <select
          value={type}
          onChange={(e) => handleFilterChange(availability, e.target.value)}
          className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
        >
          <option value="all">All Types</option>
          <option value="Ultra Fast">Ultra Fast</option>
          <option value="Fast Charging">Fast Charging</option>
          <option value="Standard Charging">Standard</option>
        </select>
      </div>

      {/* AI Recommendations */}
      <div className="flex gap-2">
        <button
          onClick={onGetRecommendations}
          className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all"
        >
          <Sparkles className="size-4" />
          <span className="text-sm">AI Recommendations</span>
        </button>

        {showRecommended && (
          <button
            onClick={onReset}
            className="px-3 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
          >
            <RotateCcw className="size-4" />
          </button>
        )}
      </div>

      {showRecommended && (
        <div className="bg-purple-50 border border-purple-200 rounded-lg p-3">
          <p className="text-sm text-purple-900">
            <Sparkles className="size-4 inline mr-1" />
            Showing AI-optimized stations based on availability, price, and ratings
          </p>
        </div>
      )}
    </div>
  );
}

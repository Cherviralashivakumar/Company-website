import React from 'react';
import { MapPin } from 'lucide-react';

interface LocationFilterProps {
  selectedLocation: string;
  setSelectedLocation: (value: string) => void;
  locations: string[];
}

const LocationFilter: React.FC<LocationFilterProps> = ({ 
  selectedLocation, 
  setSelectedLocation, 
  locations 
}) => {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">
        Location
      </label>
      <div className="relative">
        <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
        <select
          value={selectedLocation}
          onChange={(e) => setSelectedLocation(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent appearance-none bg-white"
        >
          <option value="">All Locations</option>
          {locations.map(location => (
            <option key={location} value={location}>{location}</option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default LocationFilter;

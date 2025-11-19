import React from 'react';
import SearchInput from './SearchInput';
import IndustryFilter from './IndustryFilter';
import LocationFilter from './LocationFilter';
import SortControls from './SortControls';
import  type { SortByType, SortOrderType } from '../types/company.types';

interface FilterSectionProps {
  searchTerm: string;
  setSearchTerm: (value: string) => void;
  selectedIndustry: string;
  setSelectedIndustry: (value: string) => void;
  selectedLocation: string;
  setSelectedLocation: (value: string) => void;
  industries: string[];
  locations: string[];
  sortBy: SortByType;
  setSortBy: (value: SortByType) => void;
  sortOrder: SortOrderType;
  setSortOrder: (value: SortOrderType) => void;
  clearFilters: () => void;
}

const FilterSection: React.FC<FilterSectionProps> = ({
  searchTerm,
  setSearchTerm,
  selectedIndustry,
  setSelectedIndustry,
  selectedLocation,
  setSelectedLocation,
  industries,
  locations,
  sortBy,
  setSortBy,
  sortOrder,
  setSortOrder,
  clearFilters
}) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <SearchInput searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        <IndustryFilter 
          selectedIndustry={selectedIndustry} 
          setSelectedIndustry={setSelectedIndustry}
          industries={industries}
        />
        <LocationFilter 
          selectedLocation={selectedLocation} 
          setSelectedLocation={setSelectedLocation}
          locations={locations}
        />
      </div>

      <SortControls
        sortBy={sortBy}
        setSortBy={setSortBy}
        sortOrder={sortOrder}
        setSortOrder={setSortOrder}
        clearFilters={clearFilters}
      />
    </div>
  );
};

export default FilterSection;

import React from 'react';
import type  { SortByType, SortOrderType } from '../types/company.types';

interface SortControlsProps {
  sortBy: SortByType;
  setSortBy: (value: SortByType) => void;
  sortOrder: SortOrderType;
  setSortOrder: (value: SortOrderType) => void;
  clearFilters: () => void;
}

const SortControls: React.FC<SortControlsProps> = ({ 
  sortBy, 
  setSortBy, 
  sortOrder, 
  setSortOrder, 
  clearFilters 
}) => {
  return (
    <div className="flex flex-wrap items-center justify-between mt-4 pt-4 border-t border-gray-200">
      <div className="flex items-center space-x-4">
        <label className="text-sm font-medium text-gray-700">Sort by:</label>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as SortByType)}
          className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
        >
          <option value="name">Name</option>
          <option value="employees">Employees</option>
          <option value="founded">Year Founded</option>
        </select>
        <button
          onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
          className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm hover:bg-gray-50 transition-colors"
        >
          {sortOrder === 'asc' ? '↑ Ascending' : '↓ Descending'}
        </button>
      </div>
      <button
        onClick={clearFilters}
        className="mt-2 sm:mt-0 px-4 py-1.5 text-sm text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50 rounded-lg transition-colors"
      >
        Clear Filters
      </button>
    </div>
  );
};

export default SortControls;

import React from 'react';
import { Briefcase } from 'lucide-react';

interface HeaderProps {
  totalCompanies: number;
  filteredCount: number;
}

const Header: React.FC<HeaderProps> = ({ totalCompanies, filteredCount }) => {
  return (
    <div className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Companies Directory</h1>
            <p className="mt-1 text-sm text-gray-600">
              Discover {totalCompanies} companies across various industries
            </p>
          </div>
          <div className="hidden sm:flex items-center space-x-2 text-sm text-gray-600">
            <Briefcase className="w-5 h-5" />
            <span className="font-medium">{filteredCount} Results</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;

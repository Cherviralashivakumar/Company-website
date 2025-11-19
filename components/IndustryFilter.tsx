import React from 'react';
import { Briefcase } from 'lucide-react';

interface IndustryFilterProps {
  selectedIndustry: string;
  setSelectedIndustry: (value: string) => void;
  industries: string[];
}

const IndustryFilter: React.FC<IndustryFilterProps> = ({ 
  selectedIndustry, 
  setSelectedIndustry, 
  industries 
}) => {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">
        Industry
      </label>
      <div className="relative">
        <Briefcase className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
        <select
          value={selectedIndustry}
          onChange={(e) => setSelectedIndustry(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent appearance-none bg-white"
        >
          <option value="">All Industries</option>
          {industries.map(industry => (
            <option key={industry} value={industry}>{industry}</option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default IndustryFilter;

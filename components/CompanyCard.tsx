import React from 'react';
import { Briefcase, MapPin, Users, TrendingUp, Globe } from 'lucide-react';
import type { Company } from '../types/company.types';

interface CompanyCardProps {
  company: Company;
}

const CompanyCard: React.FC<CompanyCardProps> = ({ company }) => {
  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden group">
      <div className="h-2 bg-linear-to-r from-indigo-500 to-purple-500"></div>
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-xl font-bold text-gray-900 group-hover:text-indigo-600 transition-colors">
              {company.name}
            </h3>
            <p className="text-sm text-gray-600 mt-1">{company.description}</p>
          </div>
        </div>

        <div className="space-y-3 mb-4">
          <div className="flex items-center text-sm text-gray-600">
            <Briefcase className="w-4 h-4 mr-2 text-indigo-500" />
            <span className="font-medium">{company.industry}</span>
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <MapPin className="w-4 h-4 mr-2 text-indigo-500" />
            <span>{company.location}</span>
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <Users className="w-4 h-4 mr-2 text-indigo-500" />
            <span>{company.employees.toLocaleString()} employees</span>
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <TrendingUp className="w-4 h-4 mr-2 text-indigo-500" />
            <span>{company.revenue} revenue</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-gray-200">
          <span className="text-xs text-gray-500">Founded {company.founded}</span>
          <div className="flex items-center text-sm text-indigo-600 hover:text-indigo-700">
            <Globe className="w-4 h-4 mr-1" />
            <span className="font-medium">{company.website}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompanyCard;

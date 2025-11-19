import React from 'react';
import CompanyCard from './CompanyCard';
import type { Company } from '../types/company.types';

interface CompaniesGridProps {
  companies: Company[];
}

const CompaniesGrid: React.FC<CompaniesGridProps> = ({ companies }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
      {companies.map((company) => (
        <CompanyCard key={company.id} company={company} />
      ))}
    </div>
  );
};

export default CompaniesGrid;

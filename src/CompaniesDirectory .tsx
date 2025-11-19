import React, { useState, useMemo } from 'react';
import Header from '../components/Header';
import FilterSection from '../components/FilterSection';
import CompaniesGrid from '../components/CompaniesGrid';
import Pagination from '../components/Pagination';
import EmptyState from '../components/EmptyState';
import { companiesData } from '../data/companiesData';

const CompaniesDirectory: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedIndustry, setSelectedIndustry] = useState<string>('');
  const [selectedLocation, setSelectedLocation] = useState<string>('');
  const [sortBy, setSortBy] = useState<'name' | 'employees' | 'founded'>('name');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const itemsPerPage = 6;

  const industries = useMemo(() => 
    [...new Set(companiesData.map(c => c.industry))].sort(),
    []
  );

  const locations = useMemo(() => 
    [...new Set(companiesData.map(c => c.location))].sort(),
    []
  );

  const filteredAndSortedCompanies = useMemo(() => {
    const filtered = companiesData.filter(company => {
      const matchesSearch = company.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           company.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesIndustry = !selectedIndustry || company.industry === selectedIndustry;
      const matchesLocation = !selectedLocation || company.location === selectedLocation;
      
      return matchesSearch && matchesIndustry && matchesLocation;
    });

    filtered.sort((a, b) => {
      let aVal: string | number;
      let bVal: string | number;
      
      switch(sortBy) {
        case 'name':
          aVal = a.name.toLowerCase();
          bVal = b.name.toLowerCase();
          break;
        case 'employees':
          aVal = a.employees;
          bVal = b.employees;
          break;
        case 'founded':
          aVal = a.founded;
          bVal = b.founded;
          break;
        default:
          aVal = a.name.toLowerCase();
          bVal = b.name.toLowerCase();
      }

      if (aVal < bVal) return sortOrder === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortOrder === 'asc' ? 1 : -1;
      return 0;
    });

    return filtered;
  }, [searchTerm, selectedIndustry, selectedLocation, sortBy, sortOrder]);

  const totalPages = Math.ceil(filteredAndSortedCompanies.length / itemsPerPage);
  const paginatedCompanies = filteredAndSortedCompanies.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  React.useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, selectedIndustry, selectedLocation]);

  const clearFilters = (): void => {
    setSearchTerm('');
    setSelectedIndustry('');
    setSelectedLocation('');
    setSortBy('name');
    setSortOrder('asc');
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 via-indigo-50 to-purple-50">
      <Header 
        totalCompanies={companiesData.length} 
        filteredCount={filteredAndSortedCompanies.length} 
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <FilterSection
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          selectedIndustry={selectedIndustry}
          setSelectedIndustry={setSelectedIndustry}
          selectedLocation={selectedLocation}
          setSelectedLocation={setSelectedLocation}
          industries={industries}
          locations={locations}
          sortBy={sortBy}
          setSortBy={setSortBy}
          sortOrder={sortOrder}
          setSortOrder={setSortOrder}
          clearFilters={clearFilters}
        />

        {paginatedCompanies.length === 0 ? (
          <EmptyState />
        ) : (
          <>
            <CompaniesGrid companies={paginatedCompanies} />
            {totalPages > 1 && (
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                setCurrentPage={setCurrentPage}
              />
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default CompaniesDirectory;

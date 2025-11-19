import React from 'react';
import { Briefcase } from 'lucide-react';

const EmptyState: React.FC = () => {
  return (
    <div className="text-center py-12">
      <Briefcase className="mx-auto w-16 h-16 text-gray-400 mb-4" />
      <h3 className="text-lg font-medium text-gray-900 mb-2">No companies found</h3>
      <p className="text-gray-600">Try adjusting your filters to see more results</p>
    </div>
  );
};

export default EmptyState;

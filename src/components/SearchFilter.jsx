import React from 'react';
import { Search, Filter } from 'lucide-react';

const SearchFilter = ({ searchTerm, setSearchTerm, filterCriteria, setFilterCriteria }) => {
  return (
    <div className="flex flex-col sm:flex-row gap-4 flex-1 max-w-2xl">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search subscriptions..."
          className="pl-10 input-field"
        />
      </div>

      <select
        value={filterCriteria.billingCycle}
        onChange={(e) => setFilterCriteria(prev => ({ ...prev, billingCycle: e.target.value }))}
        className="input-field sm:w-40"
      >
        <option value="all">All Cycles</option>
        <option value="monthly">Monthly</option>
        <option value="annual">Annual</option>
      </select>

      <select
        value={filterCriteria.sortBy}
        onChange={(e) => setFilterCriteria(prev => ({ ...prev, sortBy: e.target.value }))}
        className="input-field sm:w-40"
      >
        <option value="name">Sort by Name</option>
        <option value="cost">Sort by Cost</option>
        <option value="renewal">Sort by Renewal</option>
      </select>
    </div>
  );
};

export default SearchFilter;
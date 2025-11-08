import React from 'react';
import './SearchFilters.css';

const SearchFilters = ({ 
  searchQuery, 
  setSearchQuery, 
  filters, 
  setFilters,
  sortBy,
  setSortBy 
}) => {
  return (
    <div className="search-filters">
      <div className="search-box">
        <input
          type="text"
          placeholder="Search by patient name, location, or condition..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <span className="search-icon">
          <svg width="16" height="16" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M9 17A8 8 0 1 0 9 1a8 8 0 0 0 0 16zM19 19l-4.35-4.35" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </span>
      </div>
      
      <div className="filters-group">
        <select
          value={filters.status}
          onChange={(e) => setFilters({ ...filters, status: e.target.value })}
        >
          <option value="">All Status</option>
          <option value="In Transit">In Transit</option>
          <option value="Pending">Pending</option>
          <option value="Completed">Completed</option>
          <option value="Clinical Review">Clinical Review</option>
          <option value="Pre-Flight Check">Pre-Flight Check</option>
          <option value="Weather Hold">Weather Hold</option>
          <option value="Maintenance Check">Maintenance Check</option>
        </select>

        <select
          value={filters.priority}
          onChange={(e) => setFilters({ ...filters, priority: e.target.value })}
        >
          <option value="">All Priorities</option>
          <option value="Critical">Critical</option>
          <option value="High">High</option>
          <option value="Normal">Normal</option>
          <option value="Low">Low</option>
        </select>

        <select
          value={filters.type}
          onChange={(e) => setFilters({ ...filters, type: e.target.value })}
        >
          <option value="">All Types</option>
          <option value="Emergency">Emergency</option>
          <option value="Urgent">Urgent</option>
          <option value="Routine">Routine</option>
        </select>
      </div>

      <div className="sort-group">
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="date-desc">Latest First</option>
          <option value="date-asc">Oldest First</option>
          <option value="priority-high">Highest Priority</option>
          <option value="priority-low">Lowest Priority</option>
          <option value="cost-high">Highest Cost</option>
          <option value="cost-low">Lowest Cost</option>
          <option value="distance">Distance</option>
        </select>
      </div>
    </div>
  );
};

export default SearchFilters;
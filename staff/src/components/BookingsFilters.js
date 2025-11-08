import React from 'react';
import './bookingsFilters.css';

const BookingsFilters = ({ filters, setFilters }) => {
  return (
    <div className="bookings-filters">
      <input
        type="text"
        className="bf-search"
        placeholder="Search patient, from, to, condition..."
        value={filters.search}
        onChange={e => setFilters(prev => ({ ...prev, search: e.target.value }))}
        aria-label="search"
      />

      <select
        className="bf-select"
        value={filters.status}
        onChange={e => setFilters(prev => ({ ...prev, status: e.target.value }))}
        aria-label="status"
      >
        <option value="all">All statuses</option>
        <option value="in-transit">In Transit</option>
        <option value="airline-confirmed">Airline Confirmed</option>
        <option value="clinical-review">Clinical Review</option>
        <option value="pending">Pending</option>
        <option value="completed">Completed</option>
      </select>

      <select
        className="bf-select"
        value={filters.type}
        onChange={e => setFilters(prev => ({ ...prev, type: e.target.value }))}
        aria-label="type"
      >
        <option value="all">All types</option>
        <option value="Emergency">Emergency</option>
        <option value="Urgent">Urgent</option>
        <option value="Routine">Routine</option>
      </select>

      <button
        type="button"
        className="bf-clear"
        onClick={() => setFilters({ search: '', status: 'all', type: 'all' })}
        aria-label="clear"
      >
        Clear
      </button>
    </div>
  );
};

export default BookingsFilters;

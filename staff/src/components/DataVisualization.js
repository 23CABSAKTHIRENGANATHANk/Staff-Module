import React from 'react';
import './DataVisualization.css';

const SimpleBarChart = ({ data, valueKey, nameKey }) => {
  const maxValue = Math.max(...data.map(item => item[valueKey]));
  
  return (
    <div className="simple-chart">
      {data.map((item, index) => (
        <div key={index} className="chart-bar">
          <div className="bar-label">{item[nameKey]}</div>
          <div className="bar-container">
            <div 
              className="bar-fill"
              style={{ width: `${(item[valueKey] / maxValue) * 100}%` }}
            />
            <span className="bar-value">{item[valueKey]}</span>
          </div>
        </div>
      ))}
    </div>
  );
};

const DataVisualization = ({ bookings, fleet }) => {
  // Transform data for charts
  const bookingsByStatus = bookings.reduce((acc, booking) => {
    acc[booking.status] = (acc[booking.status] || 0) + 1;
    return acc;
  }, {});

  const statusData = Object.entries(bookingsByStatus).map(([name, value]) => ({
    name,
    value
  }));

  const flightData = fleet.map(aircraft => ({
    name: aircraft.id,
    value: parseInt(aircraft.flightHours || '0')
  }));

  // Top transfer costs chart removed per request

  const totalRevenue = bookings.reduce((sum, b) => sum + b.price, 0);
  const activeFleet = fleet.filter(a => a.status === 'Available').length;

  return (
    <div className="data-visualization">
      <div className="analytics">
        <div className="metric">
          <h3>Total Revenue</h3>
          <p>${totalRevenue.toLocaleString()}</p>
        </div>
        <div className="metric">
          <h3>Active Aircraft</h3>
          <p>{activeFleet} / {fleet.length}</p>
        </div>
      </div>
      <div className="chart-grid">
        <div className="chart-container">
          <h3>Booking Status Distribution</h3>
          <SimpleBarChart 
            data={statusData} 
            valueKey="value" 
            nameKey="name" 
          />
        </div>

        <div className="chart-container">
          <h3>Aircraft Flight Hours</h3>
          <SimpleBarChart 
            data={flightData} 
            valueKey="value" 
            nameKey="name" 
          />
        </div>

        {/* Top 5 Transfer Costs removed as requested */}
      </div>
    </div>
  );
};

export default DataVisualization;
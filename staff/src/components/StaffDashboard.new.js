import React, { useState, useEffect, useMemo } from 'react';
import './StaffDashboard.css';
import './FleetStatus.css';
import FlightHours from './FlightHours';
import BookingModal from './BookingModal';
import SearchFilters from './SearchFilters';
import DataVisualization from './DataVisualization';
import MaintenanceScheduler from './MaintenanceScheduler';
import { generateReportExcel } from '../utils/exportUtils';
import { format, differenceInHours } from 'date-fns';

const StaffDashboard = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [activeTab, setActiveTab] = useState('analytics');
  const [filters, setFilters] = useState({
    status: '',
    priority: '',
    type: ''
  });
  const [sortBy, setSortBy] = useState('date-desc');
  const [user] = useState({
    name: 'John Doe',
    role: 'Flight Administrator'
  });

  const [fleet, setFleet] = useState([
    {
      id: 'C-GSKY',
      model: 'King Air 350',
      status: 'Available'
    },
    {
      id: 'C-GMED',
      model: 'Pilatus PC-12',
      status: 'Available'
    },
    {
      id: 'C-GCARE',
      model: 'Cessna Citation CJ4',
      status: 'In Flight'
    },
    {
      id: 'C-GWNG',
      model: 'King Air B200',
      status: 'Maintenance'
    }
  ]);

  const [stats, setStats] = useState({
    activeTransfers: 3,
    pendingApprovals: 5,
    availableAircraft: 4,
    criticalPatients: 2
  });

  const [quickStats] = useState({
    totalHospitals: 4,
    totalAircraft: 4,
    totalBookings: 4,
    avgFlightTime: '105m'
  });

  const formatDuration = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    return `${hours}hr ${remainingMinutes}min`;
  };

  const handleExportData = () => {
    generateReportExcel(bookings, fleet);
  };

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to logout?')) {
      console.log('User logged out');
    }
  };

  const handleEdit = (id) => {
    const booking = bookings.find(b => b.id === id);
    setSelectedBooking(booking);
    setIsModalOpen(true);
  };

  const handleAdd = () => {
    setSelectedBooking(null);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedBooking(null);
  };

  const handleSaveBooking = (bookingData) => {
    if (selectedBooking) {
      setBookings(prev => prev.map(b => 
        b.id === selectedBooking.id ? { ...bookingData, id: b.id } : b
      ));
    } else {
      setBookings(prev => [...prev, { ...bookingData, id: Date.now() }]);
      setStats(prev => ({
        ...prev,
        activeTransfers: prev.activeTransfers + (bookingData.status === 'In Transit' ? 1 : 0),
        pendingApprovals: prev.pendingApprovals + (bookingData.status === 'Pending' ? 1 : 0),
        criticalPatients: prev.criticalPatients + (bookingData.priority === 'Critical' ? 1 : 0)
      }));
    }
    setIsModalOpen(false);
    setSelectedBooking(null);
  };

  return (
    <div>
      <div className="staff-dashboard">
        <header className="dashboard-header">
          <div className="brand">
            <span className="icon">✈️</span>
            <h1>AirSwift</h1>
            <span className="subtitle">Medical Transport</span>
          </div>
          <div className="user-info">
            <div>
              <strong>{user.name}</strong>
              <div className="role">{user.role}</div>
            </div>
            <button className="export-btn" onClick={handleExportData}>
              Export Reports
            </button>
            <button className="logout-btn" onClick={handleLogout}>Logout</button>
          </div>
        </header>

        <section className="fleet-status">
          <h2>Aircraft Fleet Status</h2>
          <div className="fleet-list">
            {fleet.map(aircraft => (
              <div key={aircraft.id} className="aircraft-item">
                <div className="aircraft-header">
                  <h3>{aircraft.id} - {aircraft.model}</h3>
                  <button 
                    className="delete-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      if (window.confirm(`Are you sure you want to remove aircraft ${aircraft.id}?`)) {
                        setFleet(fleet.filter(a => a.id !== aircraft.id));
                        setStats(prev => ({
                          ...prev,
                          availableAircraft: fleet.filter(a => a.status === 'Available').length - (aircraft.status === 'Available' ? 1 : 0)
                        }));
                      }
                    }}
                  >
                    ✖
                  </button>
                </div>
                <div 
                  className="aircraft-details"
                  onClick={() => {
                    const newStatus = prompt(
                      `Update status for ${aircraft.id} (Available/In Flight/Maintenance):`,
                      aircraft.status
                    );
                    if (newStatus) {
                      setFleet(fleet.map(a => 
                        a.id === aircraft.id 
                          ? { ...a, status: newStatus }
                          : a
                      ));
                      setStats(prev => ({
                        ...prev,
                        availableAircraft: fleet.filter(a => a.status === 'Available').length
                      }));
                    }
                  }}
                >
                  <p>Model: {aircraft.model}</p>
                  <p>Status: <span className={`status ${aircraft.status.toLowerCase().replace(' ', '-')}`}>{aircraft.status}</span></p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="dashboard-tabs">
          <button 
            className={`tab-button ${activeTab === 'analytics' ? 'active' : ''}`}
            onClick={() => setActiveTab('analytics')}
          >
            Analytics & Reports
          </button>
          <button 
            className={`tab-button ${activeTab === 'maintenance' ? 'active' : ''}`}
            onClick={() => setActiveTab('maintenance')}
          >
            Maintenance
          </button>
        </div>

        <div className="tab-content">
          {activeTab === 'analytics' && (
            <div className="analytics-section">
              <DataVisualization bookings={bookings} fleet={fleet} />
            </div>
          )}
          
          {activeTab === 'maintenance' && (
            <div className="maintenance-section">
              <MaintenanceScheduler fleet={fleet} setFleet={setFleet} />
            </div>
          )}
        </div>
      </div>

      <BookingModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSave={handleSaveBooking}
        booking={selectedBooking}
      />
    </div>
  );
};

export default StaffDashboard;
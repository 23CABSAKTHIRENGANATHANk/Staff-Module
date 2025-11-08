import React, { useState } from 'react';
import SidebarMenu from './components/SidebarMenu';
import HeaderBar from './components/HeaderBar';
import SummaryCards from './components/SummaryCards';
import BookingsList from './components/BookingsList';
import AirAmbulance from './components/AirAmbulance';
import './dashboard.css';

const Dashboard = () => {
  const [activeModule, setActiveModule] = useState('Dashboard');

  // mock summary data
  const summary = {
    transfers: 12,
    approvals: 4,
    aircraft: 3,
    critical: 2,
  };

  // mock bookings
  const bookings = [
    {
      id: 'BKG-001',
      patient: 'James Patel',
      case: 'Cardiac Transfer',
      eta: '2025-11-07 14:30',
      status: 'Confirmed',
      critical: false,
    },
    {
      id: 'BKG-002',
      patient: 'Olivia Martinez',
      case: 'Trauma - Road Accident',
      eta: '2025-11-07 15:10',
      status: 'Pending',
      critical: true,
    },
    {
      id: 'BKG-003',
      patient: 'Liam Chen',
      case: 'Stroke',
      eta: '2025-11-07 13:50',
      status: 'In Transit',
      critical: true,
    },
  ];

  return (
    <div className="dashboard-root">
      <SidebarMenu active={activeModule} onChange={setActiveModule} />
      <div className="dashboard-main">
        <HeaderBar user={{ name: 'Dr. Emily Rodriguez', role: 'Doctor' }} />
        <main className="dashboard-content">
          <section className="dashboard-summary">
            <SummaryCards data={summary} />
          </section>

          <aside className="dashboard-right">
            <div className="air-module">
              <h3>Air Ambulance</h3>
              <AirAmbulance size={380} />
            </div>

            <div className="recent-bookings">
              <h3>Recent Bookings</h3>
              <BookingsList bookings={bookings} />
            </div>
          </aside>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;

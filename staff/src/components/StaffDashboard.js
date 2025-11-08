import React, { useState, useRef } from 'react';
import './StaffDashboard.css';
import './FleetStatus.css';
import FlightHours from './FlightHours';
import BookingModal from './BookingModal';
import DataVisualization from './DataVisualization';
import MaintenanceScheduler from './MaintenanceScheduler';
import { generateReportExcel } from '../utils/exportUtils';
import BookingsFilters from './BookingsFilters';

const StaffDashboard = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState(null);
  
  const [user] = useState({ name: 'John Doe', role: 'Flight Administrator' });

  const [fleet, setFleet] = useState([
    { id: 'C-GSKY', model: 'King Air 350', status: 'Available' },
    { id: 'C-GMED', model: 'Pilatus PC-12', status: 'Available' },
    { id: 'C-GCARE', model: 'Cessna Citation CJ4', status: 'In Flight' },
    { id: 'C-GWNG', model: 'King Air B200', status: 'Maintenance' }
  ]);

  // Cleaned up bookings data (removed stray JSX and duplicates)
  const [bookings, setBookings] = useState([
    {
      id: 1,
      patientName: 'Robert Johnson',
      type: 'Emergency',
      status: 'in-transit',
      from: 'Community Health Center',
      to: 'Regional Cardiac Center',
      condition: 'Acute Myocardial Infarction',
      price: 25000
    },
    {
      id: 2,
      patientName: 'Lisa Chen',
      type: 'Urgent',
      status: 'airline-confirmed',
      from: "St. Mary's General Hospital",
      to: 'Northern Neuro Institute',
      condition: 'Stroke - Left MCA',
      price: 18000
    },
    {
      id: 3,
      patientName: 'Ahmed Hassan',
      type: 'Urgent',
      status: 'clinical-review',
      from: 'Community Health Center',
      to: "St. Mary's General Hospital",
      condition: 'Spinal Cord Injury T6',
      price: 22000
    },
    {
      id: 4,
      patientName: 'Maria Garcia',
      type: 'Routine',
      status: 'pending',
      from: 'Regional Cardiac Center',
      to: "St. Mary's General Hospital",
      condition: 'Post-Op Recovery',
      price: 15000
    }
  ]);

  // Filters for recent bookings
  const [filters, setFilters] = useState({ search: '', status: 'all', type: 'all' });

  const filteredBookings = bookings.filter(b => {
    const search = filters.search.trim().toLowerCase();
    if (search) {
      const hay = `${b.patientName} ${b.from} ${b.to} ${b.condition} ${b.type}`.toLowerCase();
      if (!hay.includes(search)) return false;
    }
    if (filters.status !== 'all' && b.status !== filters.status) return false;
    if (filters.type !== 'all' && b.type !== filters.type) return false;
    return true;
  });

  // Handlers
  const handleExportData = () => generateReportExcel(bookings, fleet);

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to logout?')) {
      console.log('User logged out');
    }
  };



  // Inline drawer state (replaces modal for editing)
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerBooking, setDrawerBooking] = useState(null);

  const openDrawer = (booking = null) => {
    setDrawerBooking(booking ? { ...booking } : {
      id: null, patientName: '', type: '', status: '', from: '', to: '', condition: '', price: 0
    });
    setDrawerOpen(true);
  };

  const closeDrawer = () => {
    setDrawerOpen(false);
    setDrawerBooking(null);
  };

  const saveDrawerBooking = (bookingData) => {
    if (bookingData.id) {
      setBookings(prev => prev.map(b => b.id === bookingData.id ? bookingData : b));
      // placeholder: persist update if API available
      const api = window.REACT_APP_API_URL || window.API_BASE_URL;
      if (api) {
        fetch(`${api}/bookings/${bookingData.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(bookingData)
        }).catch(() => {/* ignore network errors for now */});
      }
    } else {
      const newB = { ...bookingData, id: Date.now() };
      setBookings(prev => [newB, ...prev]);
      // placeholder: persist create if API available
      const api = window.REACT_APP_API_URL || window.API_BASE_URL;
      if (api) {
        fetch(`${api}/bookings`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(newB)
        }).catch(() => {/* ignore network errors for now */});
      }
    }
    closeDrawer();
  };

  const handleChangeStatus = (id, status) => {
    setBookings(prev => prev.map(b => b.id === id ? { ...b, status } : b));
    const api = window.REACT_APP_API_URL || window.API_BASE_URL;
    if (api) {
      fetch(`${api}/bookings/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      }).catch(() => {});
    }
  };

  const handleDeleteBooking = (id) => {
    // Optimistic remove + undo toast
    const toDelete = bookings.find(b => b.id === id);
    if (!toDelete) return;

    setBookings(prev => prev.filter(b => b.id !== id));

    // create toast with undo
    const toastId = Date.now();
    const undoWindow = 6000; // ms

    setToasts(prev => [...prev, { id: toastId, booking: toDelete }]);

    // schedule persistence after undo window
    const api = window.REACT_APP_API_URL || window.API_BASE_URL;
    const timer = setTimeout(() => {
      // if API exists, call delete
      if (api) {
        fetch(`${api}/bookings/${id}`, { method: 'DELETE' }).catch(() => {});
      }
      // remove toast if still present
      setToasts(prev => prev.filter(t => t.id !== toastId));
    }, undoWindow);

    // keep timer ref so we can cancel if undone
    pendingDeletesRef.current[toastId] = { timer, id };
  };

  const pendingDeletesRef = useRef({});

  const [toasts, setToasts] = useState([]);

  const handleUndo = (toastId) => {
    const t = toasts.find(x => x.id === toastId);
    if (!t) return;
    // cancel scheduled persistence
    const pd = pendingDeletesRef.current[toastId];
    if (pd && pd.timer) clearTimeout(pd.timer);
    delete pendingDeletesRef.current[toastId];

    // restore booking
    setBookings(prev => [t.booking, ...prev]);
    // remove toast
    setToasts(prev => prev.filter(x => x.id !== toastId));
  };

  const handleCloseModal = () => {
    setSelectedBooking(null);
    setIsModalOpen(false);
  };

  const handleSaveBooking = (booking) => {
    if (booking.id) {
      setBookings(bookings.map(b => (b.id === booking.id ? booking : b)));
    } else {
      const newBooking = { ...booking, id: Date.now() };
      setBookings([...bookings, newBooking]);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="staff-dashboard">
      <header className="dashboard-header">
        <div className="brand"><span className="icon">✈️</span><h1>AirSwift</h1><span className="subtitle">Medical Transport</span></div>
        <div className="user-info">
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontWeight: 700 }}>{user.name}</div>
            <div className="role">{user.role}</div>
          </div>
          <button className="export-btn" onClick={handleExportData}>Export Reports</button>
          <button className="logout-btn" onClick={handleLogout}>Logout</button>
        </div>
      </header>

      <div className="modules-container">
        {/* 1. Recent Bookings */}
        <section className="module-section recent-bookings">
          <div className="bookings-header">
            <h2>Recent Bookings</h2>
            <div className="bookings-controls">
              <button className="add-booking-btn" onClick={() => openDrawer()}>Add Booking</button>
            </div>
            <BookingsFilters filters={filters} setFilters={setFilters} />
          </div>
          <div className="booking-list">
            {filteredBookings.map(booking => (
              <div key={booking.id} className="booking-item" onDoubleClick={() => openDrawer(booking)}>
                <div className="booking-header">
                  <div className="patient-info">
                    <div className="patient-avatar">{booking.patientName.charAt(0)}</div>
                    <div>
                      <div className="patient-name">{booking.patientName}</div>
                      <div className="booking-type">{booking.type}</div>
                    </div>
                  </div>
                  <div className="status-actions">
                    <select className={`status-select booking-status ${booking.status}`} value={booking.status} onChange={(e) => { handleChangeStatus(booking.id, e.target.value); }}>
                      <option value="in-transit">In Transit</option>
                      <option value="airline-confirmed">Airline Confirmed</option>
                      <option value="clinical-review">Clinical Review</option>
                      <option value="pending">Pending</option>
                      <option value="completed">Completed</option>
                    </select>
                    <div className="booking-actions">
                      <button className="edit-btn" onClick={(e) => { e.stopPropagation(); openDrawer(booking); }}>Edit</button>
                      <button className="delete-booking-btn" onClick={(e) => { e.stopPropagation(); handleDeleteBooking(booking.id); }}>Delete</button>
                    </div>
                  </div>
                </div>
                <div className="booking-details">
                  <div className="transfer-info">{booking.from} → {booking.to}</div>
                  <div className="condition-info">{booking.condition}</div>
                  <div className="booking-price">${booking.price.toLocaleString()}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 2. Aircraft Fleet Status */}
        <section className="module-section fleet-status">
          <h2>Aircraft Fleet Status</h2>
          <div className="fleet-list">
            {fleet.map(a => (
              <div key={a.id} className="aircraft-item">
                <div className="aircraft-header">
                  <h3>{a.id} - {a.model}</h3>
                  <button className="delete-btn" onClick={(e) => { e.stopPropagation(); if (window.confirm(`Remove ${a.id}?`)) setFleet(fleet.filter(x => x.id !== a.id)); }}>✖</button>
                </div>
                <div className="aircraft-details" onClick={() => { const s = prompt(`Update status for ${a.id}:`, a.status); if (s) setFleet(fleet.map(x => x.id === a.id ? { ...x, status: s } : x)); }}>
                  <p>Model: {a.model}</p>
                  <p>Status: <span className={`status-badge status-${a.status.toLowerCase().replace(/\s+/g, '-')}`}>{a.status}</span></p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Flight Hours */}
        <section className="module-section flight-hours">
          <FlightHours fleet={fleet} onUpdateHours={(aircraftId, hours) => setFleet(fleet.map(a => a.id === aircraftId ? { ...a, flightHours: hours } : a))} />
        </section>

        
          <section className="module-section analytics">
            
            <div className="data-visualization">
              <h2 style={{ color: 'black' }}>Analytics & Reports</h2>
              <DataVisualization bookings={bookings} fleet={fleet} />
            </div>
          </section>

          {/* 5. Maintenance Schedule */}
        <section className="module-section maintenance">
          <h2>Maintenance Schedule</h2>
          <MaintenanceScheduler fleet={fleet} setFleet={setFleet} />
        </section>
      </div>

      {/* Inline drawer for editing/creating bookings */}
      <aside className={`inline-drawer ${drawerOpen ? 'open' : ''}`} aria-hidden={!drawerOpen}>
        <div className="drawer-header">
          <h3>{drawerBooking && drawerBooking.id ? 'Edit Booking' : 'New Booking'}</h3>
          <button className="close-drawer" onClick={closeDrawer}>✖</button>
        </div>
        {drawerBooking && (
          <form className="drawer-form" onSubmit={(e) => { e.preventDefault(); saveDrawerBooking(drawerBooking); }}>
            <label>Patient name
              <input value={drawerBooking.patientName} onChange={e => setDrawerBooking(prev => ({ ...prev, patientName: e.target.value }))} required />
            </label>
            <label>Type
              <input value={drawerBooking.type} onChange={e => setDrawerBooking(prev => ({ ...prev, type: e.target.value }))} />
            </label>
            <label>From
              <input value={drawerBooking.from} onChange={e => setDrawerBooking(prev => ({ ...prev, from: e.target.value }))} />
            </label>
            <label>To
              <input value={drawerBooking.to} onChange={e => setDrawerBooking(prev => ({ ...prev, to: e.target.value }))} />
            </label>
            <label>Condition
              <input value={drawerBooking.condition} onChange={e => setDrawerBooking(prev => ({ ...prev, condition: e.target.value }))} />
            </label>
            <label>Price
              <input type="number" value={drawerBooking.price} onChange={e => setDrawerBooking(prev => ({ ...prev, price: Number(e.target.value) }))} />
            </label>
            <label>Status
              <input value={drawerBooking.status} onChange={e => setDrawerBooking(prev => ({ ...prev, status: e.target.value }))} />
            </label>
            <div className="drawer-actions">
              <button type="submit" className="save-btn">Save</button>
              <button type="button" className="cancel-btn" onClick={closeDrawer}>Cancel</button>
            </div>
          </form>
        )}
      </aside>

      {/* Toasts for undo on delete */}
      <div className="toast-container">
        {toasts.map(t => (
          <div key={t.id} className="toast">
            <div>Booking deleted</div>
            <div className="toast-actions">
              <button className="undo-btn" onClick={() => handleUndo(t.id)}>Undo</button>
            </div>
          </div>
        ))}
      </div>

      <BookingModal isOpen={isModalOpen} onClose={handleCloseModal} onSave={handleSaveBooking} booking={selectedBooking} />
    </div>
  );
};

export default StaffDashboard;
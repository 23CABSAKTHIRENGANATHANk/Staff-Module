import React, { useState } from 'react';
import './FlightHours.css';

const FlightHours = ({ fleet = [], onUpdateHours = () => {} }) => {
  const [editingId, setEditingId] = useState(null);
  const [tempHours, setTempHours] = useState(0);

  const handleEdit = (aircraft) => {
    setEditingId(aircraft.id);
    setTempHours(aircraft.flightHours || 0);
  };

  const handleSave = (aircraftId) => {
    if (typeof onUpdateHours === 'function') onUpdateHours(aircraftId, tempHours);
    setEditingId(null);
  };

  const handleCancel = () => {
    setEditingId(null);
  };

  return (
    <div className="flight-hours-section">
      <div className="flight-hours-header">
        <h2>Aircraft Flight Hours</h2>
        <div className="header-actions">
          <button className="refresh-btn" onClick={() => window.location.reload()}>
            ↻ Refresh
          </button>
        </div>
      </div>
      <div className="flight-hours-grid">
        {fleet.map((aircraft) => (
          <div key={aircraft.id} className="flight-hours-card">
            <div className="card-header">
              <div className="aircraft-details">
                <h3>{aircraft.id}</h3>
                <span className="model-label">{aircraft.model}</span>
              </div>
              {editingId !== aircraft.id ? (
                <button 
                  className="edit-btn"
                  onClick={() => handleEdit(aircraft)}
                >
                  Edit
                </button>
              ) : (
                <div className="action-buttons">
                  <button 
                    className="save-btn"
                    onClick={() => handleSave(aircraft.id)}
                  >
                    Save
                  </button>
                  <button 
                    className="cancel-btn"
                    onClick={handleCancel}
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
            
            <div className="hours-display">
              {editingId === aircraft.id ? (
                <input
                  type="number"
                  value={tempHours}
                  onChange={(e) => setTempHours(Math.max(0, parseInt(e.target.value) || 0))}
                  className="hours-input"
                  min="0"
                />
              ) : (
                <div className="hours-value">
                  <span className="hours-number">{aircraft.flightHours || 0}</span>
                  <span className="hours-label">hours</span>
                </div>
              )}
            </div>

            <div className="status-indicator">
              <span className={`status-dot ${aircraft.status.replace(/\s+/g, '-').toLowerCase()}`}></span>
              <span className="status-text">{aircraft.status}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FlightHours;
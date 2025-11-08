import React, { useState } from 'react';
import './bookings.css';

const BookingsList = ({ bookings = [], onEdit, onDelete, onStatusChange }) => {
  const [expanded, setExpanded] = useState(null);
  return (
    <div className="bookings-root">
      <table className="bookings-table">
        <thead>
          <tr><th>Ref</th><th>Patient</th><th>Case</th><th>ETA</th><th>Status</th></tr>
        </thead>
        <tbody>
          {bookings.map(b => (
            <React.Fragment key={b.id}>
              <tr className={`booking-row ${b.critical ? 'critical' : ''}`} onClick={() => setExpanded(expanded === b.id ? null : b.id)}>
                <td>{b.id}</td>
                <td>{b.patient}</td>
                <td>{b.case}</td>
                <td>{b.eta}</td>
                <td>{b.status}</td>
              </tr>
              {expanded === b.id && (
                <tr className="booking-expanded"><td colSpan={5}>Details: urgent transfer</td></tr>
              )}
            </React.Fragment>
          ))}
        </tbody>
      </table>
      <div className="booking-list">
        {bookings.map(booking => (
          <div key={booking.id} className="booking-item">
            <div className="booking-header">
              <div className="patient-info">
                <div className="patient-avatar">{booking.patientName.charAt(0)}</div>
                <div>
                  <div className="patient-name">{booking.patientName}</div>
                  <div className="booking-type">{booking.type}</div>
                </div>
              </div>
              <div className="booking-actions">
                <select
                  className={`status-select booking-status ${booking.status}`}
                  value={booking.status}
                  onChange={(e) => onStatusChange(booking.id, e.target.value)}
                >
                  <option value="in-transit">In Transit</option>
                  <option value="airline-confirmed">Airline Confirmed</option>
                  <option value="clinical-review">Clinical Review</option>
                  <option value="pending">Pending</option>
                  <option value="completed">Completed</option>
                </select>
                <button onClick={() => onEdit(booking)}>Edit</button>
                <button onClick={() => onDelete(booking.id)}>Delete</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BookingsList;

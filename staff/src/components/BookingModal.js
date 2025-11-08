import React, { useState, useEffect } from 'react';
import './Modal.css';

const BookingModal = ({ isOpen, onClose, onSave, booking = null }) => {
  const [formData, setFormData] = useState({
    patientName: '',
    type: 'Routine',
    from: '',
    to: '',
    condition: '',
    price: 0,
    status: 'Pending',
    priority: 'Normal',
    estimatedDuration: '',
    medicalEquipment: '',
    specialInstructions: '',
    contactPerson: '',
    contactNumber: ''
  });

  useEffect(() => {
    if (booking) {
      setFormData(booking);
    }
  }, [booking]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h2>{booking ? 'Edit Booking' : 'New Booking'}</h2>
          <button className="close-button" onClick={onClose}>&times;</button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label>Patient Name</label>
              <input
                type="text"
                name="patientName"
                value={formData.patientName}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Transfer Type</label>
              <select
                name="type"
                value={formData.type}
                onChange={handleChange}
                required
              >
                <option value="Emergency">Emergency</option>
                <option value="Urgent">Urgent</option>
                <option value="Routine">Routine</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>From</label>
              <input
                type="text"
                name="from"
                value={formData.from}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label>To</label>
              <input
                type="text"
                name="to"
                value={formData.to}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>Medical Condition</label>
            <textarea
              name="condition"
              value={formData.condition}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Status</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                required
              >
                <option value="Pending">Pending</option>
                <option value="Pre-Flight Check">Pre-Flight Check</option>
                <option value="Weather Check">Weather Check</option>
                <option value="Clinical Review">Clinical Review</option>
                <option value="Crew Assigned">Crew Assigned</option>
                <option value="In Transit">In Transit</option>
                <option value="Weather Hold">Weather Hold</option>
                <option value="Maintenance Check">Maintenance Check</option>
                <option value="Completed">Completed</option>
                <option value="Cancelled">Cancelled</option>
              </select>
            </div>
            <div className="form-group">
              <label>Cost ($)</label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                required
                min="0"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Priority</label>
              <select
                name="priority"
                value={formData.priority}
                onChange={handleChange}
              >
                <option value="Critical">Critical</option>
                <option value="High">High</option>
                <option value="Normal">Normal</option>
                <option value="Low">Low</option>
              </select>
            </div>
            <div className="form-group">
              <label>Estimated Duration (minutes)</label>
              <input
                type="number"
                name="estimatedDuration"
                value={formData.estimatedDuration}
                onChange={handleChange}
                min="0"
              />
            </div>
          </div>

          <div className="form-group">
            <label>Required Medical Equipment</label>
            <textarea
              name="medicalEquipment"
              value={formData.medicalEquipment}
              onChange={handleChange}
              placeholder="List any special medical equipment needed..."
            />
          </div>

          <div className="form-group">
            <label>Special Instructions</label>
            <textarea
              name="specialInstructions"
              value={formData.specialInstructions}
              onChange={handleChange}
              placeholder="Any special requirements or instructions..."
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Contact Person</label>
              <input
                type="text"
                name="contactPerson"
                value={formData.contactPerson}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label>Contact Number</label>
              <input
                type="tel"
                name="contactNumber"
                value={formData.contactNumber}
                onChange={handleChange}
                placeholder="Enter phone number"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Assigned Crew</label>
              <select
                name="assignedCrew"
                value={formData.assignedCrew || ''}
                onChange={handleChange}
              >
                <option value="">Select Crew</option>
                <option value="Team A">Team A - Dr. Smith</option>
                <option value="Team B">Team B - Dr. Johnson</option>
                <option value="Team C">Team C - Dr. Williams</option>
              </select>
            </div>
            <div className="form-group">
              <label>Weather Conditions</label>
              <select
                name="weatherStatus"
                value={formData.weatherStatus || ''}
                onChange={handleChange}
              >
                <option value="">Select Status</option>
                <option value="Clear">Clear ☀️</option>
                <option value="Cloudy">Cloudy ☁️</option>
                <option value="Rain">Rain 🌧️</option>
                <option value="Storm">Storm ⛈️</option>
                <option value="Snow">Snow 🌨️</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Flight Plan</label>
            <textarea
              name="flightPlan"
              value={formData.flightPlan || ''}
              onChange={handleChange}
              placeholder="Enter detailed flight plan and routing information..."
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Fuel Requirements</label>
              <input
                type="number"
                name="fuelRequired"
                value={formData.fuelRequired || ''}
                onChange={handleChange}
                placeholder="Enter fuel in gallons"
              />
            </div>
            <div className="form-group">
              <label>Alternative Landing Sites</label>
              <input
                type="text"
                name="alternativeSites"
                value={formData.alternativeSites || ''}
                onChange={handleChange}
                placeholder="Enter comma-separated locations"
              />
            </div>
          </div>

          <div className="button-group">
            <button type="button" className="cancel-button" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="save-button">
              {booking ? 'Update Booking' : 'Create Booking'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BookingModal;
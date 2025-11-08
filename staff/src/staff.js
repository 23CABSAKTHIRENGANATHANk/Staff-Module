import React, { useState } from 'react';
import './App.css';

const initialFormState = {
  name: '',
  role: '',
  shift: '',
  startDate: '',
  endDate: ''
};

const CrewSchedule = () => {
  const [schedules, setSchedules] = useState([]);
  const [formData, setFormData] = useState(initialFormState);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [error, setError] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const validateForm = () => {
    for (const key in formData) {
      if (!formData[key]) {
        setError(`Please fill in the ${key.replace(/([A-Z])/g, ' $1').toLowerCase()}`);
        return false;
      }
    }
    setError('');
    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setSchedules(prev => [...prev, formData]);
    setFormData(initialFormState);
    setIsModalOpen(false);
  };

  return (
    <div className="crew-schedule">
      <h2>Crew Schedule Management</h2>
      
      {error && <div className="error-message">{error}</div>}
      
      <button className="add-button" onClick={() => setIsModalOpen(true)}>
        Add New Schedule
      </button>

      {isModalOpen && (
        <div className="modal">
          <div className="modal-content">
            <h3>Add New Schedule</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Name:</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                />
              </div>

              <div className="form-group">
                <label>Role:</label>
                <select name="role" value={formData.role} onChange={handleInputChange}>
                  <option value="">Select a role</option>
                  <option value="captain">Captain</option>
                  <option value="co-pilot">Co-Pilot</option>
                  <option value="flight-attendant">Flight Attendant</option>
                  <option value="engineer">Engineer</option>
                </select>
              </div>

              <div className="form-group">
                <label>Shift:</label>
                <select name="shift" value={formData.shift} onChange={handleInputChange}>
                  <option value="">Select a shift</option>
                  <option value="morning">Morning</option>
                  <option value="afternoon">Afternoon</option>
                  <option value="night">Night</option>
                </select>
              </div>

              <div className="form-group">
                <label>Start Date:</label>
                <input
                  type="date"
                  name="startDate"
                  value={formData.startDate}
                  onChange={handleInputChange}
                />
              </div>

              <div className="form-group">
                <label>End Date:</label>
                <input
                  type="date"
                  name="endDate"
                  value={formData.endDate}
                  onChange={handleInputChange}
                />
              </div>

              <div className="form-actions">
                <button type="submit">Save Schedule</button>
                <button type="button" onClick={() => setIsModalOpen(false)}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="schedules-list">
        {schedules.map((schedule, index) => (
          <div key={index} className="schedule-item">
            <h4>{schedule.name}</h4>
            <p>Role: {schedule.role}</p>
            <p>Shift: {schedule.shift}</p>
            <p>Period: {schedule.startDate} to {schedule.endDate}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CrewSchedule;

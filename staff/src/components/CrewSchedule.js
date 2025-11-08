import React, { useState, useEffect } from 'react';
import './CrewSchedule.css';

// Single coherent CrewSchedule component (no duplicate imports/exports)
const defaultCrews = [
  { id: 1, name: 'Dr. Sarah Chen', role: 'Senior Physician', department: 'Emergency Care', status: 'Available', specialty: 'Emergency Medicine' },
  { id: 2, name: 'Dr. Mark Lee', role: 'Flight Nurse', department: 'Critical Care', status: 'Rest', specialty: 'Critical Care' }
];

const initialForm = {
  crew: {
    name: '',
    role: '',
    department: '',
    specialty: '',
    certifications: [],
    contactNumber: '',
    flightHours: ''
  },
  schedule: {
    type: '',
    priority: '',
    departure: '',
    destination: '',
    startTime: '',
    estimatedDuration: '',
    assignedCrew: [],
    weather: '',
    notes: '',
    patient: {
      condition: '',
      requirements: []
    }
  }
};

export default function CrewSchedule() {
  const [crews, setCrews] = useState(defaultCrews);
  const [schedules, setSchedules] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formType, setFormType] = useState('crew'); // 'crew' or 'schedule'
  const [formData, setFormData] = useState(initialForm);
  const [editingItem, setEditingItem] = useState(null);
  const [formError, setFormError] = useState('');

  useEffect(() => {
    // ensure ids are unique if initial data changed
    if (!crews || crews.length === 0) setCrews(defaultCrews);
  }, []);

  const resetForm = () => {
    setFormData(initialForm);
    setEditingItem(null);
    setFormError('');
  };

  const openFormFor = (type, item = null) => {
    setFormType(type);
    if (item) {
      setEditingItem(item);
      if (type === 'crew') {
        setFormData(prev => ({ ...prev, crew: { ...item } }));
      } else {
        setFormData(prev => ({ ...prev, schedule: { ...item } }));
      }
    } else {
      resetForm();
    }
    setShowForm(true);
  };

  const handleInputChange = (e, section = 'crew', isPatient = false) => {
    const { name, value } = e.target;
    setFormData(prev => {
      if (section === 'crew') {
        return { ...prev, crew: { ...prev.crew, [name]: value } };
      }
      if (isPatient) {
        return { ...prev, schedule: { ...prev.schedule, patient: { ...prev.schedule.patient, [name]: value } } };
      }
      return { ...prev, schedule: { ...prev.schedule, [name]: value } };
    });
  };

  const handleMultiSelect = (e, section, field) => {
    const values = Array.from(e.target.selectedOptions, o => o.value);
    setFormData(prev => {
      if (section === 'crew') {
        return { ...prev, crew: { ...prev.crew, [field]: values } };
      }
      return { ...prev, schedule: { ...prev.schedule, [field]: values } };
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormError('');
    if (formType === 'crew') {
      const { name, role } = formData.crew;
      if (!name || !role) {
        setFormError('Crew name and role are required');
        return;
      }
      if (editingItem) {
        setCrews(prev => prev.map(c => (c.id === editingItem.id ? { ...editingItem, ...formData.crew } : c)));
      } else {
        const id = crews.length ? Math.max(...crews.map(c => c.id)) + 1 : 1;
        setCrews(prev => [...prev, { id, ...formData.crew }]);
      }
    } else {
      const { type, departure, destination, startTime } = formData.schedule;
      if (!type || !departure || !destination || !startTime) {
        setFormError('Schedule: type, departure, destination and start time are required');
        return;
      }
      // normalize assignedCrew to numbers
      const assignedCrew = (formData.schedule.assignedCrew || []).map(v => parseInt(v, 10));
      const scheduleObj = { ...formData.schedule, assignedCrew };
      if (editingItem) {
        setSchedules(prev => prev.map(s => (s.id === editingItem.id ? { ...editingItem, ...scheduleObj } : s)));
      } else {
        const id = schedules.length ? Math.max(...schedules.map(s => s.id)) + 1 : 1;
        setSchedules(prev => [...prev, { id, ...scheduleObj }]);
      }
    }
    resetForm();
    setShowForm(false);
  };

  const removeCrew = (id) => {
    // remove crew and unassign from schedules
    setCrews(prev => prev.filter(c => c.id !== id));
    setSchedules(prev => prev.map(s => ({ ...s, assignedCrew: s.assignedCrew.filter(cid => cid !== id) })));
  };

  const removeSchedule = (id) => setSchedules(prev => prev.filter(s => s.id !== id));

  return (
    <div className="crew-schedule-composite" style={{ display: 'flex', gap: 20 }}>
      <div className="left-panel" style={{ flex: 1 }}>
        <h2>Crews</h2>
        <div style={{ marginBottom: 12 }}>
          <button onClick={() => openFormFor('crew')}>Add Crew</button>
        </div>
        <div className="list">
          {crews.map(c => (
            <div key={c.id} className="item">
              <strong>{c.name}</strong>
              <div>Role: {c.role}</div>
              <div>Dept: {c.department}</div>
              <div>Specialty: {c.specialty}</div>
              <div style={{ marginTop: 8 }}>
                <button onClick={() => openFormFor('crew', c)}>Edit</button>{' '}
                <button onClick={() => removeCrew(c.id)} className="delete-btn">Remove</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="right-panel" style={{ width: 480 }}>
        <h2>Schedules</h2>
        <div style={{ marginBottom: 12 }}>
          <button onClick={() => openFormFor('schedule')}>Add Flight</button>
        </div>
        <div className="list">
          {schedules.length === 0 && <div>No scheduled flights</div>}
          {schedules.map(s => (
            <div key={s.id} className="item">
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <div><strong>{s.type}</strong> — {s.priority}</div>
                <div>
                  <button onClick={() => openFormFor('schedule', s)}>Edit</button>{' '}
                  <button onClick={() => removeSchedule(s.id)} className="delete-btn">Cancel</button>
                </div>
              </div>
              <div>From: {s.departure} → To: {s.destination}</div>
              <div>Start: {s.startTime}</div>
              <div>Duration: {s.estimatedDuration} minutes</div>
              <div>
                Assigned Crew:
                <div className="crew-tags">
                  {(s.assignedCrew || []).map(cid => {
                    const crew = crews.find(c => c.id === cid) || { name: `#${cid}` };
                    return <span key={cid} className="crew-tag">{crew.name}</span>;
                  })}
                </div>
              </div>
              <div>Weather: {s.weather}</div>
              <div>Patient: {s.patient?.condition}</div>
            </div>
          ))}
        </div>
      </div>

      {showForm && (
        <div className="modal-overlay">
          <div className="form-modal">
            <div className="modal-header">
              <h3>{editingItem ? `Edit ${formType === 'schedule' ? 'Flight' : 'Crew'}` : `New ${formType === 'schedule' ? 'Flight' : 'Crew Member'}`}</h3>
              <button className="close-btn" onClick={() => { setShowForm(false); resetForm(); }}>×</button>
            </div>

            <form onSubmit={handleSubmit}>
              {formError && <div className="error-message">{formError}</div>}

              {formType === 'schedule' ? (
                <>
                  <div className="form-group">
                    <label>Flight Type</label>
                    <select name="type" value={formData.schedule.type} onChange={(e) => handleInputChange(e, 'schedule')}>
                      <option value="">Select Type</option>
                      <option value="Emergency Transfer">Emergency Transfer</option>
                      <option value="Inter-facility Transport">Inter-facility Transport</option>
                      <option value="Organ Transport">Organ Transport</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Departure</label>
                    <input name="departure" value={formData.schedule.departure} onChange={(e) => handleInputChange(e, 'schedule')} />
                  </div>

                  <div className="form-group">
                    <label>Destination</label>
                    <input name="destination" value={formData.schedule.destination} onChange={(e) => handleInputChange(e, 'schedule')} />
                  </div>

                  <div className="form-group">
                    <label>Start Time</label>
                    <input type="datetime-local" name="startTime" value={formData.schedule.startTime} onChange={(e) => handleInputChange(e, 'schedule')} />
                  </div>

                  <div className="form-group">
                    <label>Assign Crew</label>
                    <select multiple name="assignedCrew" value={formData.schedule.assignedCrew} onChange={(e) => handleMultiSelect(e, 'schedule', 'assignedCrew')}>
                      {crews.map(c => (
                        <option key={c.id} value={c.id}>
                          {c.name} - {c.role}
                        </option>
                      ))}
                    </select>
                  </div>
                </>
              ) : (
                <>
                  <div className="form-group">
                    <label>Name</label>
                    <input name="name" value={formData.crew.name} onChange={(e) => handleInputChange(e, 'crew')} />
                  </div>

                  <div className="form-group">
                    <label>Role</label>
                    <input name="role" value={formData.crew.role} onChange={(e) => handleInputChange(e, 'crew')} />
                  </div>

                  <div className="form-group">
                    <label>Department</label>
                    <input name="department" value={formData.crew.department} onChange={(e) => handleInputChange(e, 'crew')} />
                  </div>
                </>
              )}

              <div className="form-actions">
                <button type="submit">{editingItem ? 'Save' : `Add ${formType === 'schedule' ? 'Flight' : 'Crew'}`}</button>
                <button type="button" onClick={() => { setShowForm(false); resetForm(); }}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
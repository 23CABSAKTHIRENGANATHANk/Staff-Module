import React, { useState } from 'react';
import './CrewManagement.css';

const CrewManagement = () => {
  const [crews, setCrews] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingCrew, setEditingCrew] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    role: '',
    status: 'Available',
    contact: '',
    flightCount: 0
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingCrew) {
      setCrews(crews.map(crew => 
        crew.id === editingCrew.id ? { ...formData, id: crew.id } : crew
      ));
    } else {
      setCrews([...crews, { ...formData, id: Date.now() }]);
    }
    setShowForm(false);
    setEditingCrew(null);
    setFormData({
      name: '',
      role: '',
      status: 'Available',
      contact: '',
      flightCount: 0
    });
  };

  const handleEdit = (crew) => {
    setEditingCrew(crew);
    setFormData(crew);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Remove crew member?')) {
      setCrews(crews.filter(crew => crew.id !== id));
    }
  };

  return (
    <div className="crew-management">
      <div className="crew-header">
        <h2>Crew Management</h2>
        <button className="add-button" onClick={() => setShowForm(true)}>
          Add Crew Member
        </button>
      </div>

      {showForm && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3>{editingCrew ? 'Edit Crew Member' : 'Add Crew Member'}</h3>
              <button className="close-button" onClick={() => {
                setShowForm(false);
                setEditingCrew(null);
              }}>×</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <label>Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-row">
                <label>Role</label>
                <input
                  type="text"
                  name="role"
                  value={formData.role}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-row">
                <label>Status</label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleInputChange}
                >
                  <option value="Available">Available</option>
                  <option value="On Duty">On Duty</option>
                  <option value="Off Duty">Off Duty</option>
                  <option value="On Leave">On Leave</option>
                </select>
              </div>
              <div className="form-row">
                <label>Contact</label>
                <input
                  type="text"
                  name="contact"
                  value={formData.contact}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-row">
                <label>Flight Count</label>
                <input
                  type="number"
                  name="flightCount"
                  value={formData.flightCount}
                  onChange={handleInputChange}
                  min="0"
                />
              </div>
              <div className="form-actions">
                <button type="submit" className="save-button">
                  {editingCrew ? 'Save Changes' : 'Add Crew'}
                </button>
                <button 
                  type="button" 
                  className="cancel-button"
                  onClick={() => {
                    setShowForm(false);
                    setEditingCrew(null);
                  }}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="crew-list">
        {crews.map(crew => (
          <div key={crew.id} className="crew-card">
            <div className="crew-info">
              <div className="crew-name">{crew.name}</div>
              <div className="crew-role">{crew.role}</div>
              <div className={`crew-status ${crew.status.toLowerCase().replace(' ', '-')}`}>
                {crew.status}
              </div>
            </div>
            <div className="crew-details">
              <div className="detail-item">
                <span className="label">Contact:</span>
                <span>{crew.contact}</span>
              </div>
              <div className="detail-item">
                <span className="label">Flights:</span>
                <span>{crew.flightCount}</span>
              </div>
            </div>
            <div className="crew-actions">
              <button 
                className="edit-button"
                onClick={() => handleEdit(crew)}
              >
                Edit
              </button>
              <button 
                className="delete-button"
                onClick={() => handleDelete(crew.id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
        {crews.length === 0 && (
          <div className="no-crews">
            No crew members added yet
          </div>
        )}
      </div>
    </div>
  );
};

export default CrewManagement;
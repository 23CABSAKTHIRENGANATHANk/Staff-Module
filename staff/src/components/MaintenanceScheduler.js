import React, { useState } from 'react';
import './MaintenanceScheduler.css';

const MaintenanceScheduler = ({ fleet, setFleet }) => {
  const [maintenanceSchedule, setMaintenanceSchedule] = useState([]);
  const [addFormOpen, setAddFormOpen] = useState(false);
  const [newTask, setNewTask] = useState({ aircraftId: fleet && fleet[0] ? fleet[0].id : '', type: '', date: '', description: '' });

  const addMaintenanceTask = (aircraftId) => {
    // fallback to simple prompt-driven flow for quick schedule from an aircraft card
    const promptTask = {
      id: Date.now(),
      aircraftId,
      type: prompt('Enter maintenance type:'),
      date: prompt('Enter maintenance date (YYYY-MM-DD):'),
      description: prompt('Enter maintenance description:'),
      status: 'Scheduled'
    };

    if (promptTask.type && promptTask.date && promptTask.description) {
      setMaintenanceSchedule(prev => [...prev, promptTask]);
      // Update aircraft status if maintenance is today
      if (new Date(promptTask.date).toDateString() === new Date().toDateString()) {
        setFleet(fleet.map(aircraft => 
          aircraft.id === aircraftId 
            ? { ...aircraft, status: 'Maintenance' }
            : aircraft
        ));
      }
    }
  };

  const submitNewTask = (e) => {
    e.preventDefault();
    if (!newTask.aircraftId || !newTask.type || !newTask.date || !newTask.description) return;
    const task = { ...newTask, id: Date.now(), status: 'Scheduled' };
    setMaintenanceSchedule(prev => [...prev, task]);
    // if date is today, set aircraft to maintenance
    if (new Date(task.date).toDateString() === new Date().toDateString()) {
      setFleet(fleet.map(a => a.id === task.aircraftId ? { ...a, status: 'Maintenance' } : a));
    }
    // reset form
    setNewTask({ aircraftId: fleet && fleet[0] ? fleet[0].id : '', type: '', date: '', description: '' });
    setAddFormOpen(false);
  };

  const completeTask = (taskId) => {
    setMaintenanceSchedule(maintenanceSchedule.map(task =>
      task.id === taskId ? { ...task, status: 'Completed' } : task
    ));
    
    // Update aircraft status
    const task = maintenanceSchedule.find(t => t.id === taskId);
    if (task) {
      setFleet(fleet.map(aircraft =>
        aircraft.id === task.aircraftId
          ? { ...aircraft, status: 'Available', lastMaintenance: new Date().toLocaleDateString() }
          : aircraft
      ));
    }
  };


  return (
    <div className="maintenance-scheduler">
      <div className="maintenance-header">
        <h2>Maintenance Schedule</h2>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <button className="schedule-btn" onClick={() => setAddFormOpen(prev => !prev)}>
            {addFormOpen ? 'Cancel' : 'Add Maintenance'}
          </button>
        </div>
        <div className="maintenance-stats">
          <div className="stat">
            <label>Scheduled</label>
            <span>
              {maintenanceSchedule.filter(task => task.status === 'Scheduled').length}
            </span>
          </div>
          <div className="stat">
            <label>Completed</label>
            <span>
              {maintenanceSchedule.filter(task => task.status === 'Completed').length}
            </span>
          </div>
        </div>
      </div>
      {addFormOpen && (
        <form className="add-maintenance-form" onSubmit={submitNewTask} style={{ marginBottom: 16, display: 'flex', gap: 8, alignItems: 'center' }}>
          <select value={newTask.aircraftId} onChange={e => setNewTask(prev => ({ ...prev, aircraftId: e.target.value }))} required>
            {fleet.map(a => <option key={a.id} value={a.id}>{a.id} — {a.model}</option>)}
          </select>
          <input type="text" placeholder="Type (e.g. Engine check)" value={newTask.type} onChange={e => setNewTask(prev => ({ ...prev, type: e.target.value }))} required />
          <input type="date" value={newTask.date} onChange={e => setNewTask(prev => ({ ...prev, date: e.target.value }))} required />
          <input type="text" placeholder="Description" value={newTask.description} onChange={e => setNewTask(prev => ({ ...prev, description: e.target.value }))} required />
          <button className="schedule-btn" type="submit">Save</button>
        </form>
      )}

      <div className="maintenance-grid">
        <div className="aircraft-maintenance">
          <h3>Aircraft Maintenance Status</h3>
          {fleet.map(aircraft => (
            <div key={aircraft.id} className="maintenance-card">
              <div className="aircraft-info">
                <h4>{aircraft.id}</h4>
                <span className="model">{aircraft.model}</span>
              </div>
              <div className="maintenance-info">
                <p>Last Maintenance: {aircraft.lastMaintenance || 'Never'}</p>
                <p>Flight Hours: {aircraft.flightHours || '0'}</p>
              </div>
              <button 
                className="schedule-btn"
                onClick={() => addMaintenanceTask(aircraft.id)}
              >
                Schedule Maintenance
              </button>
            </div>
          ))}
        </div>

        <div className="maintenance-schedule">
          <h3>Upcoming Maintenance</h3>
          {maintenanceSchedule
            .filter(task => task.status === 'Scheduled')
            .sort((a, b) => new Date(a.date) - new Date(b.date))
            .map(task => (
              <div key={task.id} className="task-card">
                <div className="task-header">
                  <h4>{task.type}</h4>
                  <span className="date">{task.date}</span>
                </div>
                <p className="aircraft-id">Aircraft: {task.aircraftId}</p>
                <p className="description">{task.description}</p>
                <button 
                  className="complete-btn"
                  onClick={() => completeTask(task.id)}
                >
                  Mark Complete
                </button>
              </div>
            ))}
        </div>
      </div>

      <div className="maintenance-history">
        <h3>Maintenance History</h3>
        <div className="history-table">
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Aircraft</th>
                <th>Type</th>
                <th>Description</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {maintenanceSchedule
                .filter(task => task.status === 'Completed')
                .map(task => (
                  <tr key={task.id}>
                    <td>{task.date}</td>
                    <td>{task.aircraftId}</td>
                    <td>{task.type}</td>
                    <td>{task.description}</td>
                    <td>
                      <span className="status completed">
                        {task.status}
                      </span>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default MaintenanceScheduler;
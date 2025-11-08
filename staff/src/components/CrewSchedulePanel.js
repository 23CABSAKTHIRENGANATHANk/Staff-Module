import React, { useState, useMemo } from 'react';
import './CrewSchedulePanel.css';

const defaultCrews = [
  { id: 1, name: 'Team A - Dr. Smith', status: 'Available', totalFlights: 45, hoursThisMonth: 120, specialization: 'Critical Care' },
  { id: 2, name: 'Team B - Dr. Johnson', status: 'On Flight', totalFlights: 38, hoursThisMonth: 98, specialization: 'Emergency Medicine' },
  { id: 3, name: 'Team C - Dr. Williams', status: 'Rest', totalFlights: 42, hoursThisMonth: 110, specialization: 'Trauma Care' }
];

const CrewSchedulePanel = ({ crews: externalCrews, setCrews: externalSetCrews }) => {
  const [localCrews, setLocalCrews] = useState(externalCrews || defaultCrews);
  const [assignments, setAssignments] = useState([]);

  // Choose which state to read from / write to
  const crews = externalCrews || localCrews;
  const setCrews = externalSetCrews || setLocalCrews;

  const changeStatus = (crewId) => {
    const crew = crews.find(c => c.id === crewId);
    if (!crew) return;
    const newStatus = prompt(`Set status for ${crew.name} (Available/On Flight/Rest):`, crew.status);
    if (!newStatus) return;
    const updated = crews.map(c => c.id === crewId ? { ...c, status: newStatus } : c);
    setCrews(updated);
  };

  const addAssignment = (crewId) => {
    const title = prompt('Assignment title (e.g. Transfer to Hospital X):');
    if (!title) return;
    const start = prompt('Start date (YYYY-MM-DD):');
    const end = prompt('End date (YYYY-MM-DD):');
    const newTask = { id: Date.now(), crewId, title, start, end, status: 'Scheduled' };
    setAssignments(prev => [newTask, ...prev]);
    // Optionally update crew status if assignment starts today
    if (new Date(start).toDateString() === new Date().toDateString()) {
      setCrews(crews.map(c => c.id === crewId ? { ...c, status: 'On Flight' } : c));
    }
  };

  const completeAssignment = (assignmentId) => {
    setAssignments(prev => prev.map(a => a.id === assignmentId ? { ...a, status: 'Completed' } : a));
    const task = assignments.find(a => a.id === assignmentId);
    if (task) {
      setCrews(crews.map(c => c.id === task.crewId ? { ...c, status: 'Available' } : c));
    }
  };

  const assignmentsByCrew = useMemo(() => {
    const map = {};
    assignments.forEach(a => {
      map[a.crewId] = map[a.crewId] || [];
      map[a.crewId].push(a);
    });
    return map;
  }, [assignments]);

  return (
    <div className="crew-schedule-panel">
      <div className="crew-header">
        <h2>Crew Schedule</h2>
        <div className="crew-actions">
          <button className="clear-btn" onClick={() => setAssignments([])}>Clear</button>
        </div>
      </div>

      <div className="crew-grid">
        <div className="crew-list">
          {crews.map(crew => (
            <div key={crew.id} className="crew-card">
              <div className="crew-top">
                <div>
                  <h3>{crew.name}</h3>
                  <div className="crew-meta">{crew.specialization || 'Crew'}</div>
                </div>
                <div className="crew-controls">
                  <span className={`crew-status ${crew.status.replace(/\s+/g, '-').toLowerCase()}`}>{crew.status}</span>
                  <button className="small-btn" onClick={() => changeStatus(crew.id)}>Change</button>
                </div>
              </div>

              <div className="crew-stats">
                <div><strong>{crew.totalFlights || 0}</strong><div className="stat-label">Flights</div></div>
                <div><strong>{crew.hoursThisMonth || 0}</strong><div className="stat-label">Hours</div></div>
              </div>

              <div className="crew-actions-row">
                <button className="assign-btn" onClick={() => addAssignment(crew.id)}>Add Assignment</button>
              </div>

              <div className="crew-assignments">
                {(assignmentsByCrew[crew.id] || []).slice(0,3).map(a => (
                  <div key={a.id} className={`assignment-mini ${a.status === 'Completed' ? 'done' : ''}`}>
                    <div className="title">{a.title}</div>
                    <div className="dates">{a.start} → {a.end}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="assignments">
          <h3>Assignments</h3>
          {assignments.length === 0 && <div className="empty">No assignments</div>}
          {assignments.map(a => (
            <div key={a.id} className={`assignment-card ${a.status === 'Completed' ? 'done' : ''}`}>
              <div className="assignment-top">
                <div>
                  <strong>{a.title}</strong>
                  <div className="assignment-meta">Crew: {crews.find(c => c.id === a.crewId)?.name || a.crewId}</div>
                </div>
                <div>
                  <div className="assignment-dates">{a.start} → {a.end}</div>
                </div>
              </div>
              <div className="assignment-actions">
                {a.status !== 'Completed' ? (
                  <button className="complete-btn" onClick={() => completeAssignment(a.id)}>Mark Complete</button>
                ) : (
                  <span className="completed-label">Completed</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CrewSchedulePanel;

import React, { useState } from 'react';
import { format } from 'date-fns';
import './CrewScheduler.css';

const CrewScheduler = ({ bookings, crews }) => {
  const [assignments, setAssignments] = useState([]);
  const [selectedAssignment, setSelectedAssignment] = useState(null);

  const handleAddAssignment = () => {
    const crew = prompt('Enter crew member name:');
    if (crew) {
      const start = prompt('Enter start date (YYYY-MM-DD):');
      const end = prompt('Enter end date (YYYY-MM-DD):');
      
      if (start && end) {
        const newAssignment = {
          id: Date.now(),
          crew,
          start: new Date(start),
          end: new Date(end)
        };
        setAssignments([...assignments, newAssignment]);
      }
    }
  };

  return (
    <div className="crew-scheduler">
      <div className="scheduler-header">
        <h2>Crew Schedule</h2>
        <div className="crew-stats">
          <div className="stat">
            <label>Available Crews</label>
            <span>{crews?.length || 0}</span>
          </div>
          <div className="stat">
            <label>Active Assignments</label>
            <span>{assignments.length}</span>
          </div>
        </div>
        <button className="add-assignment-btn" onClick={handleAddAssignment}>
          Add Assignment
        </button>
      </div>
      
      <div className="assignments-list">
        {assignments.map(assignment => (
          <div 
            key={assignment.id}
            className={`assignment-card ${selectedAssignment?.id === assignment.id ? 'selected' : ''}`}
            onClick={() => setSelectedAssignment(assignment)}
          >
            <h3>{assignment.crew}</h3>
            <div className="assignment-dates">
              <div>
                <strong>Start:</strong> {format(assignment.start, 'MMM d, yyyy')}
              </div>
              <div>
                <strong>End:</strong> {format(assignment.end, 'MMM d, yyyy')}
              </div>
            </div>
            <button 
              className="delete-btn"
              onClick={(e) => {
                e.stopPropagation();
                setAssignments(assignments.filter(a => a.id !== assignment.id));
                if (selectedAssignment?.id === assignment.id) {
                  setSelectedAssignment(null);
                }
              }}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CrewScheduler;
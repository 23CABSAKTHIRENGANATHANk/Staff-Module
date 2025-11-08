import React from 'react';
import './sidebar.css';

const items = ['Dashboard','Bookings','Patients','Hospitals','Aircraft','Reports','Settings'];

const SidebarMenu = ({ active='Dashboard', onChange=() => {} }) => {
  return (
    <aside className="sidebar">
      <div className="brand">Hospital Staff</div>
      <nav className="nav">
        {items.map(it => (
          <button key={it} className={`nav-item ${active===it? 'active':''}`} onClick={() => onChange(it)}>
            <span className="nav-label">{it}</span>
          </button>
        ))}
      </nav>
      <div className="sidebar-footer">v1.0 • Staff Console</div>
    </aside>
  );
};

export default SidebarMenu;

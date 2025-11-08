import React, { useState } from 'react';
import './header.css';

const HeaderBar = ({ user={name:'Dr. User'} }) => {
  const [open,setOpen] = useState(false);
  return (
    <header className="headerbar">
      <div className="header-left"><h2 className="page-title">Dashboard</h2></div>
      <div className="header-right">
        <div className="welcome">Welcome back, <strong>{user.name}</strong></div>
        <div className="profile">
          <button className="profile-btn" onClick={() => setOpen(s=>!s)}>
            <span className="avatar">👩‍⚕️</span>
            <span className="name">{user.name.split(' ')[0]}</span>
          </button>
          {open && (<div className="profile-menu"><div className="pm-item">Profile</div><div className="pm-item">Logout</div></div>)}
        </div>
      </div>
    </header>
  );
};

export default HeaderBar;

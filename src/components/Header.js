import React, { useState, useEffect } from 'react';
import './Header.css';

function Header({ onMenuClick, onNavigate }) {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  const formatTime = (d) =>
    d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' });

  const formatDate = (d) =>
    d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

  return (
    <header className="header">
      <div className="header-left">
        <button className="menu-btn" onClick={onMenuClick} aria-label="Menu">
          <span></span><span></span><span></span>
        </button>
        <div className="logo">
          <div className="logo-icon">🌿</div>
          <div className="logo-text">
            <span className="logo-title">Smart Park</span>
            <span className="logo-sub">City Nature Reserve</span>
          </div>
        </div>
      </div>

      <nav className="header-nav">
        <button className="nav-link" onClick={() => onNavigate(null)}>🗺 Map</button>
        <button className="nav-link" onClick={() => onNavigate('events')}>📅 Events</button>
        <button className="nav-link" onClick={() => onNavigate('rules')}>📋 Park Rules</button>
        <button className="nav-link" onClick={() => onNavigate('contact')}>📞 Contact</button>
      </nav>

      <div className="header-right">
        <div className="header-clock">
          <div className="clock-time mono">{formatTime(time)}</div>
          <div className="clock-date">{formatDate(time)}</div>
        </div>
        <div className="park-status open">
          <span className="status-dot"></span>
          Park Open
        </div>
      </div>
    </header>
  );
}

export default Header;

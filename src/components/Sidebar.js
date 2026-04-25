import React from 'react';
import './Sidebar.css';

const menuItems = [
  { icon: '🗺️', label: 'Interactive Map',  page: null,           active: true },
  { icon: '📅', label: 'Park Events',       page: 'events' },
  { icon: '📋', label: 'Park Rules',        page: 'rules' },
  { icon: '🌿', label: 'Flora & Fauna',     page: 'flora' },
  { icon: '🐾', label: 'Pet Policy',        page: 'pet' },
  { icon: '🎉', label: 'Book a Venue',      page: 'venue' },
  { icon: '♿', label: 'Accessibility',     page: 'accessibility' },
  { icon: '📞', label: 'Contact Us',        page: 'contact' },
];

const notices = [
  { type: 'info', text: 'BBQ Zone A open this weekend 10am–6pm' },
  { type: 'warn', text: 'North path maintenance: Mon–Tue' },
  { type: 'info', text: 'Yoga class: Sunday 7am, Central Lawn' },
];

function Sidebar({ isOpen, onClose, onNavigate }) {
  const handleItem = (item) => {
    if (item.page) {
      onNavigate(item.page);
    } else {
      onClose();
    }
  };

  return (
    <>
      <div className={`sidebar-overlay ${isOpen ? 'visible' : ''}`} onClick={onClose} />
      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <div className="sidebar-logo">
            <span>🌿</span>
            <div>
              <div className="sidebar-title">Smart Park</div>
              <div className="sidebar-sub">Navigation Menu</div>
            </div>
          </div>
          <button className="sidebar-close" onClick={onClose}>✕</button>
        </div>

        <nav className="sidebar-nav">
          {menuItems.map(item => (
            <button
              key={item.label}
              className={`sidebar-item ${item.active ? 'active' : ''}`}
              onClick={() => handleItem(item)}
            >
              <span className="sidebar-item-icon">{item.icon}</span>
              <span>{item.label}</span>
              {item.active && <span className="active-dot"></span>}
              {item.page && <span className="sidebar-arrow">›</span>}
            </button>
          ))}
        </nav>

        <div className="sidebar-section-title">📢 Notices</div>
        <div className="sidebar-notices">
          {notices.map((n, i) => (
            <div key={i} className={`sidebar-notice ${n.type}`}>
              {n.type === 'warn' ? '⚠️' : 'ℹ️'} {n.text}
            </div>
          ))}
        </div>

        <div className="sidebar-footer">
          <div className="sidebar-hours">
            <div className="sh-title">Park Hours</div>
            <div className="sh-row"><span>Mon–Fri</span><span>5am – 10pm</span></div>
            <div className="sh-row"><span>Sat–Sun</span><span>5am – 11pm</span></div>
            <div className="sh-row"><span>Holidays</span><span>6am – 9pm</span></div>
          </div>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;

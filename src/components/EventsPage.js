import React, { useState } from 'react';
import PageModal from './PageModal';
import './EventsPage.css';

const events = [
  {
    id: 1, date: 'Sun, Apr 27', time: '7:00 AM', title: 'Morning Yoga Session',
    category: 'Wellness', icon: '🧘', location: 'Central Lawn',
    desc: 'Start your Sunday with a calming yoga class led by certified instructor Sara Ali. All levels welcome. Bring your own mat.',
    spots: 20, filled: 14, free: true,
  },
  {
    id: 2, date: 'Sat, May 3', time: '10:00 AM', title: 'Kids Nature Walk',
    category: 'Education', icon: '🌿', location: 'Inner Nature Path',
    desc: 'A guided walk for children aged 5–12 exploring local plants, birds, and insects. Educational and fun!',
    spots: 30, filled: 22, free: true,
  },
  {
    id: 3, date: 'Sat, May 3', time: '4:00 PM', title: 'Community Clean-Up Drive',
    category: 'Volunteer', icon: '♻️', location: 'Whole Park',
    desc: 'Join fellow park-lovers in keeping our green space clean. Gloves and bags provided. Certificate of participation given.',
    spots: 50, filled: 18, free: true,
  },
  {
    id: 4, date: 'Sun, May 11', time: '6:00 PM', title: 'Sunset Photography Walk',
    category: 'Arts', icon: '📷', location: 'Lakeside Track',
    desc: 'A guided golden-hour photography walk. Professional photographer will share tips and tricks. Any camera welcome.',
    spots: 15, filled: 9, free: false, price: 'Rs 300',
  },
  {
    id: 5, date: 'Sat, May 17', time: '8:00 AM', title: '5K Fun Run',
    category: 'Sports', icon: '🏃', location: 'Main Walking Track',
    desc: 'Annual community 5K run around the park. Medals for top finishers. All ages welcome. T-shirt included in entry.',
    spots: 100, filled: 67, free: false, price: 'Rs 500',
  },
  {
    id: 6, date: 'Sun, May 25', time: '5:00 PM', title: 'Open Mic in the Park',
    category: 'Music', icon: '🎸', location: 'North Pavilion',
    desc: 'Monthly open mic event. Sign up to perform or just sit back and enjoy live music in the open air. Snacks available.',
    spots: 200, filled: 80, free: true,
  },
];

const categoryColors = {
  Wellness: 'green', Education: 'blue', Volunteer: 'yellow',
  Arts: 'blue', Sports: 'red', Music: 'yellow',
};

function EventsPage({ onClose }) {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Wellness', 'Education', 'Volunteer', 'Arts', 'Sports', 'Music'];
  const filtered = filter === 'All' ? events : events.filter(e => e.category === filter);

  return (
    <PageModal title="Park Events" icon="📅" onClose={onClose}>
      <div className="events-filter-bar">
        {categories.map(c => (
          <button key={c} className={`ev-filter-btn ${filter === c ? 'active' : ''}`} onClick={() => setFilter(c)}>
            {c}
          </button>
        ))}
      </div>

      <div className="events-list">
        {filtered.map(ev => {
          const pct = Math.round((ev.filled / ev.spots) * 100);
          return (
            <div key={ev.id} className="event-card">
              <div className="event-card-left">
                <div className="event-icon">{ev.icon}</div>
                <div className="event-date-col">
                  <div className="event-date">{ev.date}</div>
                  <div className="event-time">{ev.time}</div>
                </div>
              </div>
              <div className="event-card-body">
                <div className="event-card-top">
                  <div>
                    <span className={`modal-tag ${categoryColors[ev.category]}`}>{ev.category}</span>
                    {ev.free
                      ? <span className="modal-tag green">Free</span>
                      : <span className="modal-tag yellow">{ev.price}</span>}
                  </div>
                </div>
                <div className="event-title">{ev.title}</div>
                <div className="event-location">📍 {ev.location}</div>
                <p className="event-desc">{ev.desc}</p>
                <div className="event-spots-row">
                  <div className="event-spots-bar-wrap">
                    <div className="event-spots-bar" style={{ width: `${pct}%` }}></div>
                  </div>
                  <span className="event-spots-label">{ev.spots - ev.filled} spots left</span>
                </div>
                <button className="event-register-btn">
                  {ev.free ? 'Register Free' : `Register — ${ev.price}`} →
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </PageModal>
  );
}

export default EventsPage;

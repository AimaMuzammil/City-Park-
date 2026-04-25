import React, { useState } from 'react';
import PageModal from './PageModal';
import './BookVenuePage.css';

const venues = [
  { id: 'pavilion', icon: '🏛️', name: 'North Pavilion', capacity: 200, price: 'Rs 5,000 / day', features: ['Stage', 'Power outlets', 'Sound system', 'Parking access'], desc: 'Our largest covered venue. Perfect for concerts, large family gatherings, corporate events, and community meetings.' },
  { id: 'picnic-a', icon: '🌳', name: 'Picnic Zone A', capacity: 50, price: 'Rs 1,500 / day', features: ['6 tables', 'BBQ grill', 'Shade cover', 'Trash bins'], desc: 'Ideal for birthday parties, school picnics, and small group events. Comes with BBQ access on weekends.' },
  { id: 'lawn', icon: '🌿', name: 'Central Lawn', capacity: 300, price: 'Rs 8,000 / day', features: ['Open space', 'Tent-friendly', 'Power access', 'Near parking'], desc: 'Large open grass area for outdoor weddings, marathons, fairs, and large community events.' },
  { id: 'classroom', icon: '📚', name: 'Nature Classroom', capacity: 30, price: 'Rs 2,000 / half-day', features: ['Projector', 'Whiteboards', 'AC', 'WiFi'], desc: 'Enclosed indoor room near the nature path. Great for workshops, yoga classes, and educational sessions.' },
];

function BookVenuePage({ onClose }) {
  const [selected, setSelected] = useState(null);
  const [form, setForm] = useState({ name: '', email: '', phone: '', date: '', purpose: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selected) { alert('Please select a venue first.'); return; }
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <PageModal title="Book a Venue" icon="🎉" onClose={onClose}>
        <div style={{ textAlign: 'center', padding: '40px 20px' }}>
          <div style={{ fontSize: 64, marginBottom: 16 }}>🎉</div>
          <h3 style={{ fontSize: 22, marginBottom: 8 }}>Booking Request Sent!</h3>
          <p>Thank you, <strong>{form.name}</strong>! Your request for <strong>{venues.find(v=>v.id===selected)?.name}</strong> on <strong>{form.date}</strong> has been received.</p>
          <p>We will confirm via email to <strong>{form.email}</strong> within 24 hours.</p>
          <button
            onClick={onClose}
            style={{ marginTop: 20, padding: '10px 28px', background: 'var(--forest)', color: 'white', border: 'none', borderRadius: 10, fontSize: 14, fontWeight: 700, cursor: 'pointer' }}
          >
            Back to Park Map
          </button>
        </div>
      </PageModal>
    );
  }

  return (
    <PageModal title="Book a Venue" icon="🎉" onClose={onClose}>
      <p>Host your event in the park! Choose from our available spaces below and submit a booking request. We'll confirm within 24 hours.</p>

      <h3>📍 Select a Venue</h3>
      <div className="venue-grid">
        {venues.map(v => (
          <div
            key={v.id}
            className={`venue-card ${selected === v.id ? 'selected' : ''}`}
            onClick={() => setSelected(v.id)}
          >
            <div className="venue-top">
              <span className="venue-icon">{v.icon}</span>
              <div>
                <div className="venue-name">{v.name}</div>
                <div className="venue-price">{v.price}</div>
              </div>
              {selected === v.id && <span className="venue-check">✓</span>}
            </div>
            <p className="venue-desc">{v.desc}</p>
            <div className="venue-meta">
              <span className="modal-tag blue">👥 Up to {v.capacity}</span>
              {v.features.map(f => <span key={f} className="modal-tag green">{f}</span>)}
            </div>
          </div>
        ))}
      </div>

      <h3>📝 Your Details</h3>
      <form className="booking-form" onSubmit={handleSubmit}>
        <div className="form-row">
          <div className="form-group">
            <label>Full Name *</label>
            <input required placeholder="e.g. Ahmed Khan" value={form.name}
              onChange={e => setForm({...form, name: e.target.value})} />
          </div>
          <div className="form-group">
            <label>Phone *</label>
            <input required placeholder="e.g. 0300-1234567" value={form.phone}
              onChange={e => setForm({...form, phone: e.target.value})} />
          </div>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label>Email *</label>
            <input required type="email" placeholder="your@email.com" value={form.email}
              onChange={e => setForm({...form, email: e.target.value})} />
          </div>
          <div className="form-group">
            <label>Event Date *</label>
            <input required type="date" value={form.date}
              onChange={e => setForm({...form, date: e.target.value})}
              min={new Date().toISOString().split('T')[0]} />
          </div>
        </div>
        <div className="form-group">
          <label>Purpose of Event *</label>
          <textarea required placeholder="e.g. Birthday party for 40 people, need BBQ access..." rows={3}
            value={form.purpose} onChange={e => setForm({...form, purpose: e.target.value})} />
        </div>
        <button type="submit" className="booking-submit-btn">
          📨 Submit Booking Request
        </button>
      </form>
    </PageModal>
  );
}

export default BookVenuePage;

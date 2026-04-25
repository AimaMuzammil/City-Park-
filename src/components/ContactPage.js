import React, { useState } from 'react';
import PageModal from './PageModal';

const contacts = [
  { icon: '🏢', title: 'Main Office', detail: 'North Gate, Smart Park, City Centre', sub: 'Open Mon–Sat 8am–5pm' },
  { icon: '📞', title: 'General Enquiries', detail: '(042) 1234-5678', sub: 'Mon–Fri 8am–6pm' },
  { icon: '🚨', title: 'Park Security (24/7)', detail: '(042) 1234-9999', sub: 'Emergency line — always open' },
  { icon: '📧', title: 'Email Us', detail: 'info@smartpark.pk', sub: 'Reply within 24 hours' },
  { icon: '🌐', title: 'Website', detail: 'www.smartpark.pk', sub: 'Events, booking & updates' },
  { icon: '📱', title: 'WhatsApp', detail: '+92-300-1234567', sub: 'Quick queries & lost & found' },
];

const staff = [
  { name: 'Mr. Tariq Mehmood', role: 'Park Director', emoji: '👨‍💼' },
  { name: 'Ms. Ayesha Siddiqui', role: 'Events Coordinator', emoji: '👩‍💼' },
  { name: 'Mr. Hassan Raza', role: 'Head Groundskeeper', emoji: '👨‍🌾' },
  { name: 'Ms. Nadia Khan', role: 'Visitor Services', emoji: '👩‍💼' },
];

function ContactPage({ onClose }) {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      alert('Please fill all required fields.');
      return;
    }
    setSent(true);
  };

  return (
    <PageModal title="Contact Us" icon="📞" onClose={onClose}>

      {/* Contact Cards */}
      <div className="modal-grid-2" style={{ marginBottom: 24 }}>
        {contacts.map(c => (
          <div key={c.title} className="modal-card">
            <div className="modal-card-header">
              <span className="modal-card-icon">{c.icon}</span>
              <div>
                <div className="modal-card-title">{c.title}</div>
                <div style={{ fontSize: 13, fontWeight: 700, color: '#1a3a2a' }}>{c.detail}</div>
                <div className="modal-card-sub">{c.sub}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Staff */}
      <h3>👥 Our Team</h3>
      <div className="modal-grid-2" style={{ marginBottom: 24 }}>
        {staff.map(s => (
          <div key={s.name} className="modal-card" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ fontSize: 36 }}>{s.emoji}</div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 14, color: '#1a3a2a' }}>{s.name}</div>
              <div style={{ fontSize: 12, color: '#6b7f68' }}>{s.role}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Contact Form */}
      <h3>✉️ Send Us a Message</h3>
      {sent ? (
        <div className="modal-card" style={{ textAlign: 'center', padding: '32px 20px', background: 'rgba(125,184,122,0.1)' }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>✅</div>
          <h3 style={{ marginBottom: 8 }}>Message Sent!</h3>
          <p>Thank you, <strong>{form.name}</strong>! We'll get back to you at <strong>{form.email}</strong> within 24 hours.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div className="modal-grid-2">
            <div className="form-group">
              <label>Your Name *</label>
              <input className="form-input" placeholder="Ali Hassan" value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })} />
            </div>
            <div className="form-group">
              <label>Email Address *</label>
              <input className="form-input" type="email" placeholder="ali@email.com" value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })} />
            </div>
          </div>
          <div className="form-group">
            <label>Subject</label>
            <input className="form-input" placeholder="e.g. Event Enquiry, Lost Item, Feedback..." value={form.subject}
              onChange={e => setForm({ ...form, subject: e.target.value })} />
          </div>
          <div className="form-group">
            <label>Message *</label>
            <textarea className="form-input" rows={4} placeholder="Write your message here..."
              value={form.message} onChange={e => setForm({ ...form, message: e.target.value })}
              style={{ resize: 'vertical' }} />
          </div>
          <button type="submit" className="modal-submit-btn">Send Message 📤</button>
        </form>
      )}
    </PageModal>
  );
}

export default ContactPage;

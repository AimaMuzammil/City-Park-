import React from 'react';
import PageModal from './PageModal';

const allowed = [
  { icon: '🐕', title: 'Dogs on Leash', desc: 'Dogs are welcome throughout the park as long as they are on a leash (max 1.8m). Retractable leashes must be locked short.' },
  { icon: '🐈', title: 'Cats (Carried)', desc: 'Cats are allowed if carried in a pet carrier. Free-roaming cats are not permitted in the park.' },
  { icon: '🐇', title: 'Small Pets in Carriers', desc: 'Rabbits, guinea pigs, and birds are welcome if in a secure carrier or cage.' },
  { icon: '🦮', title: 'Guide & Service Animals', desc: 'Guide dogs and certified service animals are permitted everywhere in the park without restriction.' },
];

const notAllowed = [
  'Unleashed dogs in any area of the park',
  'Pets in the playground, toddler zone, or Picnic Zone A',
  'Pets in or around the central pond',
  'Aggressive or unvaccinated animals',
  'More than 2 pets per visitor',
  'Exotic or wild animals (snakes, monkeys, etc.)',
];

const petAmenities = [
  { icon: '🚰', title: 'Pet Water Bowls', loc: 'Near main fountain and east entrance' },
  { icon: '🗑️', title: 'Waste Bag Stations', loc: 'Every 100m along main track (6 stations)' },
  { icon: '🪢', title: 'Leash Posts', loc: 'Outside restrooms and near café' },
  { icon: '🐾', title: 'Pet-Friendly Path', loc: 'Inner Nature Path is extra pet-friendly' },
];

function PetPolicyPage({ onClose }) {
  return (
    <PageModal title="Pet Policy" icon="🐾" onClose={onClose}>
      <div className="modal-card" style={{ background: 'rgba(125,184,122,0.08)', marginBottom: 20 }}>
        <p style={{ margin: 0, fontSize: 14, fontWeight: 600, color: '#1a3a2a' }}>
          🐾 Smart Park is a <strong>pet-friendly park!</strong> We love well-behaved animals. Please follow these guidelines so all visitors — with and without pets — can enjoy the space comfortably.
        </p>
      </div>

      <h3>✅ Pets That Are Welcome</h3>
      <div className="modal-grid-2" style={{ marginBottom: 16 }}>
        {allowed.map(a => (
          <div key={a.title} className="modal-card">
            <div className="modal-card-header">
              <span className="modal-card-icon">{a.icon}</span>
              <div>
                <div className="modal-card-title">{a.title}</div>
              </div>
            </div>
            <p style={{ margin: 0, fontSize: 13, color: '#3d4f3a', lineHeight: 1.6 }}>{a.desc}</p>
          </div>
        ))}
      </div>

      <h3>🚫 Not Allowed</h3>
      <ul>
        {notAllowed.map((r, i) => <li key={i}>{r}</li>)}
      </ul>

      <h3>🏕️ Pet Amenities in the Park</h3>
      <div className="modal-grid-2">
        {petAmenities.map(a => (
          <div key={a.title} className="modal-card">
            <div className="modal-card-header">
              <span className="modal-card-icon">{a.icon}</span>
              <div>
                <div className="modal-card-title">{a.title}</div>
                <div className="modal-card-sub">📍 {a.loc}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <h3>⚠️ Enforcement</h3>
      <p>Park staff patrol regularly. Owners found violating the pet policy may be asked to leave. Repeat violations may result in a ban. Fines of up to Rs 2,000 may apply for uncleaned waste or unleashed dogs in restricted areas.</p>

      <div className="modal-card" style={{ background: 'rgba(74,144,196,0.08)', border: '1px solid rgba(74,144,196,0.2)' }}>
        <p style={{ margin: 0, fontSize: 13, color: '#2574a9' }}>
          📞 Questions about the pet policy? Contact park staff at <strong>1234-5678</strong> or visit the Main Office at North Gate.
        </p>
      </div>
    </PageModal>
  );
}

export default PetPolicyPage;

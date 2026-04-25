import React from 'react';
import PageModal from './PageModal';

const features = [
  { icon: '♿', title: 'Wheelchair Accessible Paths', desc: 'All main paths are paved, smooth, and wide enough (min. 1.5m) for wheelchairs and mobility scooters. Slopes have gentle gradients under 5%.' },
  { icon: '🅿️', title: 'Accessible Parking', desc: '4 designated accessible parking bays near the North Gate, each wider than standard bays. Blue badge/disabled permit required.' },
  { icon: '🚻', title: 'Accessible Restrooms', desc: 'Both restroom blocks have fully accessible stalls with grab rails, lowered sinks, emergency pull cords, and enough turning radius for wheelchairs.' },
  { icon: '🪑', title: 'Rest Benches Every 100m', desc: 'Benches with armrests are spaced throughout the park so visitors with limited mobility can rest frequently during their walk.' },
  { icon: '🦮', title: 'Guide & Service Animals', desc: 'All guide dogs and certified service animals are permitted everywhere in the park without restriction, including the playground and indoor areas.' },
  { icon: '🛗', title: 'Mobility Scooter Rental', desc: 'Free mobility scooter rental available at the Main Office (North Gate). ID required. Advance booking recommended on weekends.' },
  { icon: '🔊', title: 'Audio Signage', desc: 'Key junctions on the main track have audio beacon buttons that announce directions and nearby features for visually impaired visitors.' },
  { icon: '👁️', title: 'Braille Information Boards', desc: 'Park maps and key information boards at each entrance are available in Braille. Large-print versions also available at the Main Office.' },
  { icon: '🧏', title: 'Sign Language Support', desc: 'Sign language-assisted guided tours are available by appointment. Contact us at least 3 days in advance.' },
  { icon: '🌐', title: 'Accessible Website', desc: 'Our website meets WCAG 2.1 AA standards with screen reader support, keyboard navigation, and high contrast mode available.' },
];

const tips = [
  { tip: 'Best accessible entrance is the North Gate — flattest approach, closest to parking.' },
  { tip: 'The inner nature path has some uneven sections — stick to the main outer track for full accessibility.' },
  { tip: 'Call ahead to book a scooter on weekends: (042) 1234-5678.' },
  { tip: 'Early mornings (6–8am) are less crowded and easier to navigate for wheelchair users.' },
  { tip: 'Park staff wear green vests — always happy to assist.' },
];

function AccessibilityPage({ onClose }) {
  return (
    <PageModal title="Accessibility" icon="♿" onClose={onClose}>

      <div className="modal-card" style={{ background: 'rgba(74,144,196,0.08)', border: '1px solid rgba(74,144,196,0.25)', marginBottom: 24 }}>
        <p style={{ margin: 0, fontSize: 14, fontWeight: 600, color: '#2574a9' }}>
          ♿ Smart Park is committed to being fully inclusive. We continuously improve our facilities to ensure every visitor — regardless of ability — can enjoy the park comfortably and safely.
        </p>
      </div>

      <h3>🏗️ Accessibility Features</h3>
      <div className="modal-grid-2" style={{ marginBottom: 24 }}>
        {features.map(f => (
          <div key={f.title} className="modal-card">
            <div className="modal-card-header">
              <span className="modal-card-icon">{f.icon}</span>
              <div className="modal-card-title">{f.title}</div>
            </div>
            <p style={{ margin: 0, fontSize: 13, color: '#3d4f3a', lineHeight: 1.6 }}>{f.desc}</p>
          </div>
        ))}
      </div>

      <h3>💡 Visitor Tips</h3>
      <ul style={{ marginBottom: 24 }}>
        {tips.map((t, i) => <li key={i}>{t.tip}</li>)}
      </ul>

      <h3>📋 Accessibility Feedback</h3>
      <div className="modal-card" style={{ background: 'rgba(125,184,122,0.08)' }}>
        <p style={{ margin: 0, fontSize: 13, color: '#3d4f3a' }}>
          Have a suggestion to improve accessibility at Smart Park? We'd love to hear from you.<br /><br />
          📧 <strong>accessibility@smartpark.pk</strong><br />
          📞 <strong>(042) 1234-5678</strong> — ask for the Visitor Services team.
        </p>
      </div>
    </PageModal>
  );
}

export default AccessibilityPage;

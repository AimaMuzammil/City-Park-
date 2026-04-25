import React from 'react';
import PageModal from './PageModal';

const rulesSections = [
  {
    title: '⏰ Park Hours',
    rules: [
      'Monday – Friday: 5:00 AM to 10:00 PM',
      'Saturday – Sunday: 5:00 AM to 11:00 PM',
      'Public Holidays: 6:00 AM to 9:00 PM',
      'Park is closed on emergency weather alerts.',
    ],
  },
  {
    title: '🚫 Prohibited Activities',
    rules: [
      'No littering — use designated bins at all times.',
      'No open fires or BBQ outside designated zones.',
      'No alcohol or drug consumption anywhere in the park.',
      'No loud music after 8:00 PM (use earphones).',
      'No cycling on pedestrian walking tracks.',
      'No feeding of wild animals or ducks.',
      'No picking of flowers, plants, or fruits.',
      'No unauthorized commercial activity or vending.',
      'No drones without prior written permission.',
      'No camping or overnight stays.',
    ],
  },
  {
    title: '🐾 Pet Rules',
    rules: [
      'Dogs allowed but must be on leash at all times.',
      'Pets strictly prohibited in playground areas and picnic Zone A.',
      'Owner must clean up after their pet — bags available at entrance.',
      'Aggressive animals must wear a muzzle.',
      'Maximum 2 pets per visitor.',
    ],
  },
  {
    title: '🚗 Parking Rules',
    rules: [
      'Parking is free Monday–Friday.',
      'Weekend parking: Rs 50/hour, maximum 4 hours.',
      'Accessible parking spaces reserved for permit holders only.',
      'No overnight parking. Vehicles left after closing will be towed.',
      'Motorcycles park in designated 2-wheeler zone only.',
    ],
  },
  {
    title: '🏃 Recreation Rules',
    rules: [
      'Cyclists must use the cycling lane and wear helmets.',
      'Maximum speed for cyclists: 15 km/h.',
      'Joggers should run in the anti-clockwise direction on the main track.',
      'Ball games allowed only in the open grass areas — not near benches or paths.',
      'Swimming or wading in the pond is strictly prohibited.',
      'Playground equipment is for children under 12 only.',
    ],
  },
  {
    title: '🌿 Environment Rules',
    rules: [
      'Stay on designated paths — do not walk through planted areas.',
      'Respect all wildlife — observe from a distance.',
      'No pesticides, fertilizers, or chemical sprays allowed.',
      'Report any damaged facilities or vandalism to park staff.',
      'Tree climbing is not permitted.',
    ],
  },
  {
    title: '📋 General Rules',
    rules: [
      'Park management decisions are final and must be respected.',
      'Children under 8 must be supervised by an adult at all times.',
      'Visitors with medical emergencies: call park security at 1234-5678.',
      'Lost & Found: report to the main office at the North Gate.',
      'Violation of park rules may result in immediate removal and fines.',
    ],
  },
];

function ParkRulesPage({ onClose }) {
  return (
    <PageModal title="Park Rules & Regulations" icon="📋" onClose={onClose}>
      <div className="modal-card" style={{ background: 'rgba(244,200,66,0.08)', border: '1px solid rgba(244,200,66,0.3)', marginBottom: 20 }}>
        <p style={{ margin: 0, fontSize: 13, color: '#a07a00', fontWeight: 600 }}>
          ⚠️ All visitors are expected to follow these rules. Violation may result in removal from the park or a fine. These rules are in place to ensure everyone enjoys a safe, clean, and peaceful environment.
        </p>
      </div>

      {rulesSections.map(section => (
        <div key={section.title}>
          <h3>{section.title}</h3>
          <ul>
            {section.rules.map((rule, i) => (
              <li key={i}>{rule}</li>
            ))}
          </ul>
        </div>
      ))}

      <div className="modal-card" style={{ marginTop: 20, background: 'rgba(231,76,60,0.06)', border: '1px solid rgba(231,76,60,0.2)' }}>
        <p style={{ margin: 0, fontSize: 13, color: '#c0392b', fontWeight: 500 }}>
          🚨 To report a violation or emergency, call <strong>Park Security: 1234-5678</strong> or visit the Main Office at the North Gate.
        </p>
      </div>
    </PageModal>
  );
}

export default ParkRulesPage;

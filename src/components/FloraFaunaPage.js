import React, { useState } from 'react';
import PageModal from './PageModal';
import './FloraFaunaPage.css';

const flora = [
  { name: 'Gulmohar Tree', scientific: 'Delonix regia', icon: '🌺', season: 'Summer', desc: 'Iconic flame-red flowering tree found along the main track. Blooms brilliantly in May–June.', status: 'Common' },
  { name: 'Neem Tree', scientific: 'Azadirachta indica', icon: '🌿', season: 'Year-round', desc: 'Medicinal tree providing dense shade. Found near the benches and picnic areas. Anti-bacterial properties.', status: 'Common' },
  { name: 'Bougainvillea', scientific: 'Bougainvillea spectabilis', icon: '💜', season: 'Spring', desc: 'Vibrant purple and pink climbers decorating the boundary walls and trellises of the park.', status: 'Common' },
  { name: 'Water Lily', scientific: 'Nymphaea nouchali', icon: '🪷', season: 'Monsoon', desc: 'Beautiful aquatic flowers found floating on the central pond. National flower of Bangladesh.', status: 'Protected' },
  { name: 'Peepal Tree', scientific: 'Ficus religiosa', icon: '🍃', season: 'Year-round', desc: 'Sacred fig tree near the west gate. Hundreds of years old. Supports a large bird ecosystem.', status: 'Heritage' },
  { name: 'Rose Garden', scientific: 'Rosa × hybrida', icon: '🌹', season: 'Winter', desc: 'A curated garden of 40+ rose varieties near the east bench. Best visited October–February.', status: 'Cultivated' },
];

const fauna = [
  { name: 'Common Myna', scientific: 'Acridotheres tristis', icon: '🐦', type: 'Bird', desc: 'Highly vocal and social birds. Often seen in groups near the picnic area scavenging for food.', time: 'Morning & Evening' },
  { name: 'Rose-Ringed Parakeet', scientific: 'Psittacula krameri', icon: '🦜', type: 'Bird', desc: 'Bright green parakeets nesting in the Peepal and Neem trees. Heard before they are seen!', time: 'Morning' },
  { name: 'Indian Pond Heron', scientific: 'Ardeola grayii', icon: '🦢', type: 'Bird', desc: 'Solitary, patient hunter found standing motionless at the pond edge waiting for fish.', time: 'Dawn & Dusk' },
  { name: 'Indian Turtle Dove', scientific: 'Streptopelia chinensis', icon: '🕊️', type: 'Bird', desc: 'Gentle cooing doves. Often walk along pathways and are surprisingly tame around visitors.', time: 'All Day' },
  { name: 'Garden Lizard', scientific: 'Calotes versicolor', icon: '🦎', type: 'Reptile', desc: 'Common in grassy areas and rock patches. Males turn bright orange-red during breeding season.', time: 'Midday' },
  { name: 'Indian Pond Frog', scientific: 'Euphlyctis cyanophlyctis', icon: '🐸', type: 'Amphibian', desc: 'Found near and in the pond. Most active after rainfall. Important part of the pond ecosystem.', time: 'Night & Rain' },
  { name: 'Spotted Deer', scientific: 'Axis axis', icon: '🦌', type: 'Mammal', desc: 'A small group of spotted deer roams the forested north corner. Do not approach or feed them.', time: 'Early Morning' },
  { name: 'Common Butterfly', scientific: 'Various species', icon: '🦋', type: 'Insect', desc: '15+ butterfly species including lemon migrant, common crow, and plain tiger visit the flower beds.', time: 'Daytime' },
];

const typeColors = { Bird: 'blue', Reptile: 'yellow', Amphibian: 'green', Mammal: 'red', Insect: 'green' };

function FloraFaunaPage({ onClose }) {
  const [tab, setTab] = useState('flora');

  return (
    <PageModal title="Flora & Fauna" icon="🌿" onClose={onClose}>
      <div className="ff-tabs">
        <button className={`ff-tab ${tab === 'flora' ? 'active' : ''}`} onClick={() => setTab('flora')}>🌸 Flora (Plants)</button>
        <button className={`ff-tab ${tab === 'fauna' ? 'active' : ''}`} onClick={() => setTab('fauna')}>🐾 Fauna (Animals)</button>
      </div>

      {tab === 'flora' && (
        <div>
          <p>The park is home to a rich variety of trees, shrubs, and flowering plants. Many are native to the region and support local biodiversity.</p>
          <div className="ff-grid">
            {flora.map(f => (
              <div key={f.name} className="ff-card">
                <div className="ff-card-top">
                  <span className="ff-icon">{f.icon}</span>
                  <div>
                    <div className="ff-name">{f.name}</div>
                    <div className="ff-scientific">{f.scientific}</div>
                  </div>
                </div>
                <p className="ff-desc">{f.desc}</p>
                <div className="ff-tags">
                  <span className="modal-tag green">🗓 {f.season}</span>
                  <span className={`modal-tag ${f.status === 'Protected' || f.status === 'Heritage' ? 'red' : 'blue'}`}>{f.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'fauna' && (
        <div>
          <p>The park supports a surprising variety of wildlife. Please observe animals from a respectful distance and never feed or disturb them.</p>
          <div className="ff-grid">
            {fauna.map(f => (
              <div key={f.name} className="ff-card">
                <div className="ff-card-top">
                  <span className="ff-icon">{f.icon}</span>
                  <div>
                    <div className="ff-name">{f.name}</div>
                    <div className="ff-scientific">{f.scientific}</div>
                  </div>
                </div>
                <p className="ff-desc">{f.desc}</p>
                <div className="ff-tags">
                  <span className={`modal-tag ${typeColors[f.type] || 'green'}`}>{f.type}</span>
                  <span className="modal-tag yellow">⏰ {f.time}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="modal-card" style={{ marginTop: 16, background: 'rgba(125,184,122,0.08)' }}>
            <p style={{ margin: 0, fontSize: 13 }}>
              🌿 <strong>Wildlife Etiquette:</strong> Keep noise to a minimum near the pond and forested areas. Do not chase, corner, or feed any animals. Photography is encouraged — flash is not.
            </p>
          </div>
        </div>
      )}
    </PageModal>
  );
}

export default FloraFaunaPage;

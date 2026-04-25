import React, { useState } from 'react';
import './ParkMap.css';

const features = {
  walking: [
    { id: 'track-main', label: 'Main Walking Track', desc: 'A 1.4km looping track with smooth pavement, perfect for jogging or evening walks. Lit at night.', time: '~18 min loop', difficulty: 'Easy' },
    { id: 'track-inner', label: 'Inner Nature Path', desc: '0.7km scenic path through trees. Unpaved but well-maintained. Ideal for birdwatching.', time: '~10 min loop', difficulty: 'Easy' },
  ],
  benches: [
    { id: 'bench-1', label: 'Lakeside Bench', desc: 'Peaceful bench overlooking the pond. Great spot for morning tea with views of ducks and water lilies.', amenities: 'Shaded, trash nearby' },
    { id: 'bench-2', label: 'Rose Garden Bench', desc: 'Bench surrounded by seasonal roses. Best visited in spring. Near the water fountain.', amenities: 'Sunny spot' },
    { id: 'bench-3', label: 'North Rest Area', desc: 'Cluster of benches with picnic tables. Covered shade structure. BBQ allowed on weekends.', amenities: 'Covered, BBQ zone' },
    { id: 'bench-4', label: 'Playground Bench', desc: 'Parent-friendly seating right beside the playground with direct line of sight to all play equipment.', amenities: 'Shaded, rubber floor' },
  ],
  playground: [
    { id: 'playground-main', label: 'Main Playground', desc: 'Modern playground with slides, swings, climbing walls, and a sandpit. Safe rubber flooring. Ages 3–12.', hours: '6am–9pm', ageGroup: '3–12 years' },
    { id: 'playground-junior', label: 'Toddler Zone', desc: 'Gentle play equipment for toddlers. Fenced area with soft landing surface. Shaded canopy included.', hours: '6am–9pm', ageGroup: '1–4 years' },
  ],
  parking: [
    { id: 'parking-main', label: 'Main Parking Lot', desc: '40-space parking lot with 4 accessible spots. Free parking on weekdays. Rs 50/hr on weekends.', spaces: 40, accessible: 4 },
    { id: 'parking-side', label: 'Side Street Parking', desc: '8 on-street parking spaces near the north entrance. Always free.', spaces: 8, accessible: 1 },
  ],
  facilities: [
    { id: 'restroom-1', label: 'Main Restrooms', desc: 'Clean, modern restrooms near the central pavilion. Includes accessible stalls and baby changing.', accessible: true, babyChange: true },
    { id: 'restroom-2', label: 'East Restrooms', desc: 'Compact restroom block near the playground and east entrance.', accessible: true, babyChange: false },
    { id: 'fountain-1', label: 'Drinking Fountain', desc: 'Filtered water fountain near the main track intersection. Also has a dog-friendly lower bowl.', petFriendly: true },
    { id: 'fountain-2', label: 'Central Pond Fountain', desc: 'Decorative fountain in the center pond. Illuminated at night.', petFriendly: false },
    { id: 'picnic-1', label: 'Picnic Zone A', desc: 'Large open picnic area with 6 tables and a BBQ station. Bookable for events on the website.', tables: 6, bbq: true },
  ],
};

const allFeatures = Object.entries(features).flatMap(([type, items]) =>
  items.map(item => ({ ...item, type }))
);

function ParkMap({ activeFilter, onFeatureClick, selectedFeature }) {
  const [hovered, setHovered] = useState(null);

  const isVisible = (type) => activeFilter === 'all' || activeFilter === type;

  const getFeatureData = (id) => allFeatures.find(f => f.id === id);

  const handleClick = (id) => {
    const feature = getFeatureData(id);
    if (feature) onFeatureClick(feature);
  };

  const isSelected = (id) => selectedFeature?.id === id;

  return (
    <div className="map-container">
      <div className="map-wrapper">
        <svg
          viewBox="0 0 900 620"
          className="park-svg"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="3" stdDeviation="4" floodColor="rgba(0,0,0,0.2)" />
            </filter>
            <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="0" stdDeviation="6" floodColor="#f4c842" floodOpacity="0.8" />
            </filter>
            <radialGradient id="grassGrad" cx="50%" cy="50%" r="70%">
              <stop offset="0%" stopColor="#5a9e5a" />
              <stop offset="100%" stopColor="#3d7a52" />
            </radialGradient>
            <radialGradient id="pondGrad" cx="50%" cy="40%" r="60%">
              <stop offset="0%" stopColor="#87ceeb" />
              <stop offset="100%" stopColor="#4a90c4" />
            </radialGradient>
            <pattern id="grassPattern" patternUnits="userSpaceOnUse" width="20" height="20">
              <rect width="20" height="20" fill="#4a8a5a" />
              <circle cx="4" cy="4" r="1.5" fill="#5a9e5a" opacity="0.6" />
              <circle cx="12" cy="9" r="1.5" fill="#5a9e5a" opacity="0.6" />
              <circle cx="7" cy="16" r="1.5" fill="#5a9e5a" opacity="0.6" />
              <circle cx="17" cy="14" r="1.5" fill="#5a9e5a" opacity="0.6" />
            </pattern>
          </defs>

          {/* Park Background */}
          <rect x="20" y="20" width="860" height="580" rx="24" fill="url(#grassPattern)" stroke="#2d5a3d" strokeWidth="3" />

          {/* Trees decorative */}
          {treePositions.map((t, i) => (
            <g key={i} transform={`translate(${t.x},${t.y})`} opacity="0.8">
              <circle cx="0" cy="0" r={t.r || 12} fill={t.c || '#2d5a3d'} />
              <circle cx="-5" cy="3" r={(t.r || 12) * 0.7} fill={t.c2 || '#3d7a52'} opacity="0.7" />
            </g>
          ))}

          {/* Outer Walking Track */}
          {isVisible('walking') && (
            <g
              className="track-group"
              onClick={() => handleClick('track-main')}
              onMouseEnter={() => setHovered('track-main')}
              onMouseLeave={() => setHovered(null)}
            >
              <rect x="60" y="60" width="780" height="500" rx="180" fill="none"
                stroke={isSelected('track-main') ? '#f4c842' : hovered === 'track-main' ? '#a8d5a2' : '#7db87a'}
                strokeWidth={isSelected('track-main') ? 22 : 18}
                strokeDasharray="none"
                style={{ cursor: 'pointer', transition: 'all 0.2s' }}
              />
              <text x="450" y="50" textAnchor="middle" fill="#a8d5a2" fontSize="11" fontFamily="DM Sans" fontWeight="600" letterSpacing="2">
                MAIN WALKING TRACK — 1.4 KM
              </text>
              <circle cx="450" cy="575" r="5" fill="#7db87a" />
            </g>
          )}

          {/* Inner Nature Path */}
          {isVisible('walking') && (
            <g
              className="track-group"
              onClick={() => handleClick('track-inner')}
              onMouseEnter={() => setHovered('track-inner')}
              onMouseLeave={() => setHovered(null)}
            >
              <ellipse cx="450" cy="310" rx="180" ry="130"
                fill="none"
                stroke={isSelected('track-inner') ? '#f4c842' : hovered === 'track-inner' ? '#c8e6c5' : '#9ccc9a'}
                strokeWidth={isSelected('track-inner') ? 12 : 8}
                strokeDasharray="10,5"
                style={{ cursor: 'pointer', transition: 'all 0.2s' }}
              />
              <text x="450" y="220" textAnchor="middle" fill="#9ccc9a" fontSize="10" fontFamily="DM Sans" fontWeight="600" letterSpacing="1">
                INNER NATURE PATH
              </text>
            </g>
          )}

          {/* Central Pond */}
          <ellipse cx="450" cy="310" rx="90" ry="65" fill="url(#pondGrad)" stroke="#4a90c4" strokeWidth="2" />
          <ellipse cx="435" cy="300" rx="40" ry="25" fill="rgba(255,255,255,0.15)" />
          <text x="450" y="316" textAnchor="middle" fill="white" fontSize="11" fontFamily="DM Mono" opacity="0.9">🦆 Pond</text>
          {/* Pond Fountain */}
          {isVisible('facilities') && (
            <g
              onClick={() => handleClick('fountain-2')}
              style={{ cursor: 'pointer' }}
              filter={isSelected('fountain-2') ? 'url(#glow)' : ''}
            >
              <circle cx="450" cy="310" r="8" fill="white" opacity="0.5" />
              <text x="450" y="300" textAnchor="middle" fontSize="14">⛲</text>
            </g>
          )}

          {/* Pathways */}
          <line x1="450" y1="60" x2="450" y2="180" stroke="#c8b89a" strokeWidth="6" />
          <line x1="450" y1="440" x2="450" y2="560" stroke="#c8b89a" strokeWidth="6" />
          <line x1="60" y1="310" x2="270" y2="310" stroke="#c8b89a" strokeWidth="6" />
          <line x1="630" y1="310" x2="840" y2="310" stroke="#c8b89a" strokeWidth="6" />
          <line x1="270" y1="310" x2="360" y2="310" stroke="#c8b89a" strokeWidth="4" />
          <line x1="540" y1="310" x2="630" y2="310" stroke="#c8b89a" strokeWidth="4" />

          {/* Park Entrance Markers */}
          {[
            { x: 450, y: 48, label: 'North Gate' },
            { x: 450, y: 575, label: 'South Gate' },
            { x: 48, y: 310, label: 'West Gate' },
            { x: 855, y: 310, label: 'East Gate' },
          ].map(gate => (
            <g key={gate.label}>
              <circle cx={gate.x} cy={gate.y} r="10" fill="#e74c3c" stroke="white" strokeWidth="2" />
              <text x={gate.x} y={gate.y + 4} textAnchor="middle" fill="white" fontSize="8" fontWeight="bold">●</text>
            </g>
          ))}

          {/* Parking */}
          {isVisible('parking') && (
            <>
              <MapFeature id="parking-main" x={110} y={80} emoji="🅿️" label="Main Parking" color="#4a90c4"
                selected={isSelected('parking-main')} hovered={hovered === 'parking-main'}
                onClick={() => handleClick('parking-main')}
                onHover={(h) => setHovered(h ? 'parking-main' : null)} />
              <MapFeature id="parking-side" x={110} y={525} emoji="🅿️" label="Side Parking" color="#4a90c4"
                selected={isSelected('parking-side')} hovered={hovered === 'parking-side'}
                onClick={() => handleClick('parking-side')}
                onHover={(h) => setHovered(h ? 'parking-side' : null)} />
            </>
          )}

          {/* Benches */}
          {isVisible('benches') && (
            <>
              <MapFeature id="bench-1" x={300} y={430} emoji="🪑" label="Lakeside" color="#8b5e3c"
                selected={isSelected('bench-1')} hovered={hovered === 'bench-1'}
                onClick={() => handleClick('bench-1')}
                onHover={(h) => setHovered(h ? 'bench-1' : null)} />
              <MapFeature id="bench-2" x={600} y={430} emoji="🪑" label="Rose Garden" color="#8b5e3c"
                selected={isSelected('bench-2')} hovered={hovered === 'bench-2'}
                onClick={() => handleClick('bench-2')}
                onHover={(h) => setHovered(h ? 'bench-2' : null)} />
              <MapFeature id="bench-3" x={450} y={120} emoji="🪑" label="North Rest" color="#8b5e3c"
                selected={isSelected('bench-3')} hovered={hovered === 'bench-3'}
                onClick={() => handleClick('bench-3')}
                onHover={(h) => setHovered(h ? 'bench-3' : null)} />
              <MapFeature id="bench-4" x={750} y={160} emoji="🪑" label="Play Bench" color="#8b5e3c"
                selected={isSelected('bench-4')} hovered={hovered === 'bench-4'}
                onClick={() => handleClick('bench-4')}
                onHover={(h) => setHovered(h ? 'bench-4' : null)} />
            </>
          )}

          {/* Playgrounds */}
          {isVisible('playground') && (
            <>
              <g
                onClick={() => handleClick('playground-main')}
                style={{ cursor: 'pointer' }}
                transform="translate(720, 190)"
              >
                <rect x="-45" y="-35" width="90" height="70" rx="10"
                  fill={isSelected('playground-main') ? 'rgba(244,200,66,0.3)' : 'rgba(244,200,66,0.2)'}
                  stroke={isSelected('playground-main') ? '#f4c842' : '#e6b800'}
                  strokeWidth={isSelected('playground-main') ? 3 : 1.5}
                />
                <text x="0" y="-8" textAnchor="middle" fontSize="22">🎠</text>
                <text x="0" y="18" textAnchor="middle" fill="#c8900a" fontSize="9" fontWeight="700">MAIN PLAYGROUND</text>
              </g>

              <g
                onClick={() => handleClick('playground-junior')}
                style={{ cursor: 'pointer' }}
                transform="translate(720, 310)"
              >
                <rect x="-40" y="-30" width="80" height="60" rx="10"
                  fill={isSelected('playground-junior') ? 'rgba(244,200,66,0.3)' : 'rgba(244,200,66,0.15)'}
                  stroke={isSelected('playground-junior') ? '#f4c842' : '#e6b800'}
                  strokeWidth={isSelected('playground-junior') ? 3 : 1.5}
                />
                <text x="0" y="-5" textAnchor="middle" fontSize="18">🧸</text>
                <text x="0" y="16" textAnchor="middle" fill="#c8900a" fontSize="9" fontWeight="700">TODDLER ZONE</text>
              </g>
            </>
          )}

          {/* Facilities */}
          {isVisible('facilities') && (
            <>
              <MapFeature id="restroom-1" x={310} y={200} emoji="🚻" label="Restrooms" color="#9e9e8e"
                selected={isSelected('restroom-1')} hovered={hovered === 'restroom-1'}
                onClick={() => handleClick('restroom-1')}
                onHover={(h) => setHovered(h ? 'restroom-1' : null)} />
              <MapFeature id="restroom-2" x={750} y={430} emoji="🚻" label="Restrooms" color="#9e9e8e"
                selected={isSelected('restroom-2')} hovered={hovered === 'restroom-2'}
                onClick={() => handleClick('restroom-2')}
                onHover={(h) => setHovered(h ? 'restroom-2' : null)} />
              <MapFeature id="fountain-1" x={350} y={310} emoji="🚰" label="Water" color="#1abc9c"
                selected={isSelected('fountain-1')} hovered={hovered === 'fountain-1'}
                onClick={() => handleClick('fountain-1')}
                onHover={(h) => setHovered(h ? 'fountain-1' : null)} />
              <MapFeature id="picnic-1" x={200} y={430} emoji="🍱" label="Picnic Zone" color="#e67e22"
                selected={isSelected('picnic-1')} hovered={hovered === 'picnic-1'}
                onClick={() => handleClick('picnic-1')}
                onHover={(h) => setHovered(h ? 'picnic-1' : null)} />
            </>
          )}

          {/* Compass */}
          <g transform="translate(820, 80)">
            <circle cx="0" cy="0" r="28" fill="rgba(26,58,42,0.7)" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" />
            <text x="0" y="-12" textAnchor="middle" fill="white" fontSize="10" fontWeight="bold">N</text>
            <text x="0" y="18" textAnchor="middle" fill="rgba(255,255,255,0.6)" fontSize="8">S</text>
            <text x="15" y="4" textAnchor="middle" fill="rgba(255,255,255,0.6)" fontSize="8">E</text>
            <text x="-15" y="4" textAnchor="middle" fill="rgba(255,255,255,0.6)" fontSize="8">W</text>
            <polygon points="0,-20 4,0 0,4 -4,0" fill="#f4c842" />
            <polygon points="0,20 4,0 0,-4 -4,0" fill="rgba(255,255,255,0.4)" />
          </g>

          {/* Scale indicator */}
          <g transform="translate(60, 575)">
            <line x1="0" y1="0" x2="60" y2="0" stroke="white" strokeWidth="2" />
            <line x1="0" y1="-4" x2="0" y2="4" stroke="white" strokeWidth="2" />
            <line x1="60" y1="-4" x2="60" y2="4" stroke="white" strokeWidth="2" />
            <text x="30" y="-7" textAnchor="middle" fill="white" fontSize="9" fontFamily="DM Mono">100m</text>
          </g>
        </svg>

        {/* Tooltip */}
        {hovered && (
          <div className="map-tooltip">
            {allFeatures.find(f => f.id === hovered)?.label}
          </div>
        )}
      </div>
    </div>
  );
}

// Reusable feature marker
function MapFeature({ x, y, emoji, label, color, selected, hovered, onClick, onHover }) {
  return (
    <g
      transform={`translate(${x},${y})`}
      onClick={onClick}
      onMouseEnter={() => onHover(true)}
      onMouseLeave={() => onHover(false)}
      style={{ cursor: 'pointer' }}
    >
      <circle cx="0" cy="0" r={selected ? 22 : 18}
        fill={selected ? color : `${color}cc`}
        stroke={selected ? '#f4c842' : 'white'}
        strokeWidth={selected ? 3 : 1.5}
        style={{ transition: 'all 0.2s', transform: hovered && !selected ? 'scale(1.15)' : 'scale(1)' }}
      />
      <text x="0" y="5" textAnchor="middle" fontSize={selected ? 16 : 14}>{emoji}</text>
      {(selected || hovered) && (
        <text x="0" y="30" textAnchor="middle" fill="white" fontSize="9"
          fontFamily="DM Sans" fontWeight="700"
          style={{ textShadow: '0 1px 3px rgba(0,0,0,0.5)' }}>
          {label}
        </text>
      )}
    </g>
  );
}

const treePositions = [
  { x: 100, y: 150, r: 20, c: '#2d5a3d', c2: '#3d7a52' },
  { x: 150, y: 200, r: 15, c: '#234d33' },
  { x: 80, y: 280, r: 18, c: '#2d5a3d' },
  { x: 120, y: 400, r: 16, c: '#3d7a52' },
  { x: 160, y: 350, r: 12, c: '#234d33' },
  { x: 200, y: 150, r: 14, c: '#2d5a3d' },
  { x: 800, y: 150, r: 18, c: '#2d5a3d' },
  { x: 830, y: 420, r: 16, c: '#3d7a52' },
  { x: 780, y: 500, r: 20, c: '#234d33' },
  { x: 300, y: 80, r: 14, c: '#2d5a3d' },
  { x: 550, y: 80, r: 16, c: '#3d7a52' },
  { x: 200, y: 550, r: 14, c: '#234d33' },
  { x: 600, y: 540, r: 16, c: '#2d5a3d' },
  { x: 680, y: 90, r: 12, c: '#3d7a52' },
  { x: 360, y: 160, r: 10, c: '#234d33' },
  { x: 540, y: 160, r: 10, c: '#3d7a52' },
  { x: 360, y: 440, r: 10, c: '#2d5a3d' },
  { x: 540, y: 440, r: 10, c: '#234d33' },
];

export default ParkMap;

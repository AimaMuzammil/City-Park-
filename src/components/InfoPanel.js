import React from 'react';
import './InfoPanel.css';

const typeConfig = {
  walking: { color: '#7db87a', bg: 'rgba(125,184,122,0.1)', icon: '🚶' },
  benches: { color: '#8b5e3c', bg: 'rgba(139,94,60,0.1)', icon: '🪑' },
  playground: { color: '#e6b800', bg: 'rgba(244,200,66,0.1)', icon: '🎠' },
  parking: { color: '#4a90c4', bg: 'rgba(74,144,196,0.1)', icon: '🅿️' },
  facilities: { color: '#1abc9c', bg: 'rgba(26,188,156,0.1)', icon: '🏛️' },
};

function InfoPanel({ feature, onClose }) {
  const config = typeConfig[feature.type] || typeConfig.facilities;

  const openGoogleMaps = () => {
    const q = encodeURIComponent(`${feature.label} park`);
    window.open(`https://www.google.com/maps/search/${q}`, '_blank');
  };

  return (
    <div className="info-panel" style={{ borderColor: config.color }}>
      <div className="info-panel-header" style={{ background: config.bg }}>
        <div className="info-title-row">
          <span className="info-type-badge" style={{ background: config.color }}>
            {config.icon} {feature.type.charAt(0).toUpperCase() + feature.type.slice(1)}
          </span>
          <button className="info-close" onClick={onClose}>✕</button>
        </div>
        <h2 className="info-title">{feature.label}</h2>
      </div>

      <div className="info-body">
        <p className="info-desc">{feature.desc}</p>

        {/* Walking Track extras */}
        {feature.time && (
          <div className="info-tags">
            <span className="info-tag">⏱ {feature.time}</span>
            <span className="info-tag">📊 {feature.difficulty}</span>
          </div>
        )}

        {/* Bench extras */}
        {feature.amenities && (
          <div className="info-tags">
            <span className="info-tag">✅ {feature.amenities}</span>
          </div>
        )}

        {/* Playground extras */}
        {feature.ageGroup && (
          <div className="info-tags">
            <span className="info-tag">👶 Ages: {feature.ageGroup}</span>
            {feature.hours && <span className="info-tag">🕐 {feature.hours}</span>}
          </div>
        )}

        {/* Parking extras */}
        {feature.spaces && (
          <div className="info-tags">
            <span className="info-tag">🚗 {feature.spaces} spaces</span>
            <span className="info-tag">♿ {feature.accessible} accessible</span>
          </div>
        )}

        {/* Facility extras */}
        {feature.accessible === true && (
          <div className="info-tags">
            <span className="info-tag">♿ Accessible</span>
            {feature.babyChange && <span className="info-tag">👶 Baby change</span>}
          </div>
        )}
        {feature.petFriendly === true && (
          <div className="info-tags">
            <span className="info-tag">🐾 Pet friendly</span>
          </div>
        )}
        {feature.tables && (
          <div className="info-tags">
            <span className="info-tag">🪑 {feature.tables} tables</span>
            {feature.bbq && <span className="info-tag">🔥 BBQ available</span>}
          </div>
        )}
      </div>

      <div className="info-actions">
        <button className="info-action-btn primary" onClick={openGoogleMaps}>
          🧭 Get Directions
        </button>
        <button className="info-action-btn secondary" onClick={onClose}>
          ← Back to Map
        </button>
      </div>
    </div>
  );
}

export default InfoPanel;

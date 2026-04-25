import React, { useState } from 'react';
import './BestTimeWidget.css';

const hourlyData = [
  { hour: 6, crowd: 10, label: '6am' },
  { hour: 7, crowd: 35, label: '7am' },
  { hour: 8, crowd: 65, label: '8am' },
  { hour: 9, crowd: 55, label: '9am' },
  { hour: 10, crowd: 45, label: '10am' },
  { hour: 11, crowd: 50, label: '11am' },
  { hour: 12, crowd: 70, label: '12pm' },
  { hour: 13, crowd: 60, label: '1pm' },
  { hour: 14, crowd: 40, label: '2pm' },
  { hour: 15, crowd: 35, label: '3pm' },
  { hour: 16, crowd: 55, label: '4pm' },
  { hour: 17, crowd: 80, label: '5pm' },
  { hour: 18, crowd: 75, label: '6pm' },
  { hour: 19, crowd: 50, label: '7pm' },
  { hour: 20, crowd: 25, label: '8pm' },
];

const bestTimes = [
  { time: '6:00 AM – 7:30 AM', reason: 'Cool breeze, very peaceful', icon: '🌅' },
  { time: '2:00 PM – 4:00 PM', reason: 'Post-lunch quiet period', icon: '☕' },
  { time: '7:30 PM – 8:30 PM', reason: 'Evening stroll, well-lit', icon: '🌙' },
];

function BestTimeWidget() {
  const currentHour = new Date().getHours();
  const currentData = hourlyData.find(h => h.hour === currentHour) ||
    hourlyData.find(h => h.hour === 12);
  const [hovered, setHovered] = useState(null);

  const getCrowdLevel = (crowd) => {
    if (crowd < 30) return { label: 'Quiet', color: '#4ade80' };
    if (crowd < 60) return { label: 'Moderate', color: '#facc15' };
    return { label: 'Busy', color: '#fb923c' };
  };

  const crowdInfo = getCrowdLevel(currentData.crowd);

  return (
    <div className="best-time-widget">
      <div className="time-header">
        <span className="widget-label">🕒 Best Time to Visit</span>
      </div>

      <div className="current-crowd">
        <div className="crowd-now">
          <span className="crowd-dot" style={{ background: crowdInfo.color }}></span>
          <span className="crowd-label" style={{ color: crowdInfo.color }}>Currently: {crowdInfo.label}</span>
        </div>
        <div className="crowd-percent">{currentData.crowd}% full</div>
      </div>

      {/* Bar Chart */}
      <div className="crowd-chart">
        {hourlyData.map((h) => {
          const isNow = h.hour === currentHour;
          const barColor = h.crowd < 30 ? '#4ade80' : h.crowd < 60 ? '#7db87a' : '#e67e22';
          return (
            <div
              key={h.hour}
              className={`crowd-bar-wrap ${isNow ? 'now' : ''}`}
              onMouseEnter={() => setHovered(h)}
              onMouseLeave={() => setHovered(null)}
            >
              <div
                className="crowd-bar"
                style={{
                  height: `${h.crowd}%`,
                  background: isNow ? 'var(--sun)' : barColor,
                  opacity: hovered && hovered.hour !== h.hour ? 0.5 : 1,
                }}
              />
              {isNow && <div className="now-marker">▲</div>}
            </div>
          );
        })}
      </div>

      {hovered && (
        <div className="chart-tooltip">
          {hovered.label}: {hovered.crowd}% — {getCrowdLevel(hovered.crowd).label}
        </div>
      )}

      <div className="best-times-list">
        <div className="best-times-title">Recommended Times</div>
        {bestTimes.map((bt) => (
          <div key={bt.time} className="best-time-item">
            <span className="bt-icon">{bt.icon}</span>
            <div>
              <div className="bt-time">{bt.time}</div>
              <div className="bt-reason">{bt.reason}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default BestTimeWidget;

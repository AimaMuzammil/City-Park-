import React from 'react';
import './StepCounter.css';

const DAILY_GOAL = 8000;

function StepCounter({ steps, distance }) {
  const percent = Math.min((steps / DAILY_GOAL) * 100, 100);
  const calories = Math.round(steps * 0.04);
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (percent / 100) * circumference;

  return (
    <div className="step-counter">
      <div className="step-header">
        <span className="widget-label">🚶 Step Counter</span>
        <span className="step-goal-label">Goal: {DAILY_GOAL.toLocaleString()}</span>
      </div>

      <div className="step-ring-container">
        <svg viewBox="0 0 130 130" className="step-ring">
          <circle cx="65" cy="65" r={radius} fill="none" stroke="rgba(125,184,122,0.15)" strokeWidth="10" />
          <circle
            cx="65" cy="65" r={radius}
            fill="none"
            stroke="#7db87a"
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            transform="rotate(-90 65 65)"
            style={{ transition: 'stroke-dashoffset 0.8s ease' }}
          />
          <text x="65" y="58" textAnchor="middle" fill="#1a3a2a" fontSize="20" fontWeight="900" fontFamily="Playfair Display, serif">
            {steps.toLocaleString()}
          </text>
          <text x="65" y="74" textAnchor="middle" fill="#6b7f68" fontSize="9" fontFamily="DM Sans" fontWeight="600">
            STEPS
          </text>
          <text x="65" y="88" textAnchor="middle" fill="#7db87a" fontSize="9" fontFamily="DM Mono">
            {Math.round(percent)}%
          </text>
        </svg>
      </div>

      <div className="step-stats">
        <div className="step-stat">
          <span className="step-stat-val">{distance} km</span>
          <span className="step-stat-lbl">Distance</span>
        </div>
        <div className="step-stat">
          <span className="step-stat-val">{calories}</span>
          <span className="step-stat-lbl">Calories</span>
        </div>
        <div className="step-stat">
          <span className="step-stat-val">{Math.round(steps / 100)}</span>
          <span className="step-stat-lbl">Minutes</span>
        </div>
      </div>

      <div className="step-message">
        {steps === 0 && '🌿 Start your walk!'}
        {steps > 0 && steps < 2000 && '🌱 Just getting started!'}
        {steps >= 2000 && steps < 5000 && '🚶 Good momentum!'}
        {steps >= 5000 && steps < 8000 && '🔥 Almost there!'}
        {steps >= 8000 && '🏆 Daily goal reached!'}
      </div>
    </div>
  );
}

export default StepCounter;

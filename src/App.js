import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import ParkMap from './components/ParkMap';
import WeatherWidget from './components/WeatherWidget';
import StepCounter from './components/StepCounter';
import BestTimeWidget from './components/BestTimeWidget';
import InfoPanel from './components/InfoPanel';
import Sidebar from './components/Sidebar';
import EventsPage from './components/EventsPage';
import ParkRulesPage from './components/ParkRulesPage';
import ContactPage from './components/ContactPage';
import FloraFaunaPage from './components/FloraFaunaPage';
import PetPolicyPage from './components/PetPolicyPage';
import BookVenuePage from './components/BookVenuePage';
import AccessibilityPage from './components/AccessibilityPage';
import './App.css';

function App() {
  const [selectedFeature, setSelectedFeature] = useState(null);
  const [activeFilter, setActiveFilter] = useState('all');
  const [steps, setSteps] = useState(0);
  const [totalDistance, setTotalDistance] = useState(0);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activePage, setActivePage] = useState(null); // 'events'|'rules'|'contact'|'flora'|'pet'|'venue'|'accessibility'

  const openPage = (page) => {
    setActivePage(page);      // null means back to map, any string opens that page
    setSidebarOpen(false);
  };
  const closePage = () => setActivePage(null);

  // Simulate step counting
  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.6) {
        setSteps(s => {
          const newSteps = s + Math.floor(Math.random() * 3 + 1);
          setTotalDistance(+(newSteps * 0.000762).toFixed(2)); // avg stride 76.2cm
          return newSteps;
        });
      }
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  const handleFeatureClick = (feature) => {
    setSelectedFeature(feature);
    setSidebarOpen(false);
  };

  const handleCloseInfo = () => setSelectedFeature(null);

  return (
    <div className="app">
      <Header onMenuClick={() => setSidebarOpen(!sidebarOpen)} onNavigate={openPage} />

      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} onNavigate={openPage} />

      {/* Page Modals */}
      {activePage === 'events'        && <EventsPage        onClose={closePage} />}
      {activePage === 'rules'         && <ParkRulesPage     onClose={closePage} />}
      {activePage === 'contact'       && <ContactPage       onClose={closePage} />}
      {activePage === 'flora'         && <FloraFaunaPage    onClose={closePage} />}
      {activePage === 'pet'           && <PetPolicyPage     onClose={closePage} />}
      {activePage === 'venue'         && <BookVenuePage     onClose={closePage} />}
      {activePage === 'accessibility' && <AccessibilityPage onClose={closePage} />}

      <main className="main-layout">
        {/* Left Stats Column */}
        <aside className="stats-column">
          <WeatherWidget />
          <BestTimeWidget />
          <StepCounter steps={steps} distance={totalDistance} />
        </aside>

        {/* Map Center */}
        <section className="map-section">
          <div className="filter-bar">
            {['all', 'walking', 'benches', 'playground', 'parking', 'facilities'].map(f => (
              <button
                key={f}
                className={`filter-btn ${activeFilter === f ? 'active' : ''}`}
                onClick={() => setActiveFilter(f)}
              >
                {filterIcon(f)} {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
          <ParkMap
            activeFilter={activeFilter}
            onFeatureClick={handleFeatureClick}
            selectedFeature={selectedFeature}
          />
          {selectedFeature && (
            <InfoPanel feature={selectedFeature} onClose={handleCloseInfo} />
          )}
        </section>

        {/* Right Legend Column */}
        <aside className="legend-column">
          <div className="legend-card">
            <h3>Map Legend</h3>
            <div className="legend-items">
              {legendItems.map(item => (
                <div key={item.label} className="legend-item">
                  <span className="legend-dot" style={{ background: item.color }}></span>
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="quick-facts-card">
            <h3>Park Facts</h3>
            <div className="fact-grid">
              <div className="fact-item">
                <span className="fact-num">4.2</span>
                <span className="fact-label">Acres</span>
              </div>
              <div className="fact-item">
                <span className="fact-num">12</span>
                <span className="fact-label">Benches</span>
              </div>
              <div className="fact-item">
                <span className="fact-num">2.1</span>
                <span className="fact-label">km Track</span>
              </div>
              <div className="fact-item">
                <span className="fact-num">48</span>
                <span className="fact-label">Parking</span>
              </div>
            </div>
          </div>

          <div className="directions-card">
            <h3>🧭 Get Directions</h3>
            <p>Open in Google Maps for turn-by-turn navigation</p>
            <a
              href="https://www.google.com/maps/search/city+park+near+me"
              target="_blank"
              rel="noopener noreferrer"
              className="directions-btn"
            >
              Open Google Maps →
            </a>
          </div>

          <div className="emergency-card">
            <h3>🆘 Emergency</h3>
            <div className="emergency-items">
              <div>📞 Park Security: <strong>1234-5678</strong></div>
              <div>🏥 First Aid Post: <strong>Zone A</strong></div>
              <div>🚒 Emergency: <strong>1122</strong></div>
            </div>
          </div>
        </aside>
      </main>
    </div>
  );
}

function filterIcon(f) {
  const icons = { all: '🗺', walking: '🚶', benches: '🪑', playground: '🎠', parking: '🅿️', facilities: '🚻' };
  return icons[f] || '📍';
}

const legendItems = [
  { label: 'Walking Track', color: '#7db87a' },
  { label: 'Bench', color: '#8b5e3c' },
  { label: 'Playground', color: '#f4c842' },
  { label: 'Parking', color: '#4a90c4' },
  { label: 'Restroom', color: '#9e9e8e' },
  { label: 'Entrance', color: '#e74c3c' },
  { label: 'Fountain', color: '#1abc9c' },
  { label: 'Picnic Area', color: '#e67e22' },
];

export default App;

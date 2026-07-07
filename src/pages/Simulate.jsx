import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useJourney } from '../state/JourneyContext';
import PhaseNavBar from '../components/layout/PhaseNavBar';
import HomeButton from '../components/layout/HomeButton';
import { audioEngine, instruct } from '../utils/audio';
import ProfessorHoot from '../components/mascot/ProfessorHoot';
import ScaleSliderStation from '../components/simulate/ScaleSliderStation';
import TallyTableStation from '../components/simulate/TallyTableStation';
import BarBuilderStation from '../components/simulate/BarBuilderStation';
import SpotErrorStation from '../components/simulate/SpotErrorStation';
import './Simulate.css';

const stations = [
  { id: 'A', label: '📊 Tally Table', icon: '📊' },
  { id: 'B', label: '📈 Bar Builder', icon: '📈' },
  { id: 'C', label: '📏 Scale Slider', icon: '📏' },
  { id: 'D', label: '🔍 Spot Error', icon: '🔍' }
];

export default function Simulate() {
  const navigate = useNavigate();
  const { state, dispatch } = useJourney();
  const [activeStation, setActiveStation] = useState('A'); // Start at A
  const [completedStations, setCompletedStations] = useState([]); // Track progress

  const handleStationComplete = (stationId) => {
    if (!completedStations.includes(stationId)) {
      setCompletedStations(prev => [...prev, stationId]);
    }
  };

  useEffect(() => {
    audioEngine.narrate([instruct("Welcome to the Simulate phase! Here you can explore and discover with no wrong answers. Try each station and see how tables and charts work.")], true);
    return () => audioEngine.stop();
  }, []);

  const handleNextStation = () => {
    const currentIndex = stations.findIndex(s => s.id === activeStation);
    if (currentIndex < stations.length - 1) {
      setActiveStation(stations[currentIndex + 1].id);
    } else {
      dispatch({ type: 'COMPLETE_PHASE', phase: 'simulate' });
      navigate('/play');
    }
  };

  const isCurrentComplete = completedStations.includes(activeStation);

  return (
    <div className="simulate-screen">
      <HomeButton />
      <div className="phase-nav-container">
        <PhaseNavBar currentPhase="simulate" phaseStatus={state.phaseStatus} />
      </div>

      <div className="simulate-content">
        <div className="simulate-header">
          <h2 className="simulate-title">✏️ Simulate</h2>
          <p className="simulate-subtitle">Explore and discover — no wrong answers!</p>
        </div>

        <div className="station-tabs">
          {stations.map((station, index) => {
            const isUnlocked = index === 0 || completedStations.includes(stations[index - 1].id);
            return (
              <button
                key={station.id}
                className={`station-tab ${activeStation === station.id ? 'active' : ''} ${!isUnlocked ? 'locked' : ''}`}
                onClick={() => isUnlocked && setActiveStation(station.id)}
                disabled={!isUnlocked}
              >
                <span className="station-icon">{station.icon}</span>
                <span className="station-label">{station.label}</span>
              </button>
            );
          })}
        </div>

        <div className="station-container card">
          <div className="station-content">
            {activeStation === 'A' && <TallyTableStation onComplete={() => handleStationComplete('A')} />}
            {activeStation === 'B' && <BarBuilderStation onComplete={() => handleStationComplete('B')} />}
            {activeStation === 'C' && <ScaleSliderStation onComplete={() => handleStationComplete('C')} />}
            {activeStation === 'D' && <SpotErrorStation onComplete={() => handleStationComplete('D')} />}
          </div>
          
          <div className="simulate-navigation" style={{ marginTop: 'auto', paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
            <button 
              className="btn btn-secondary"
              onClick={() => navigate('/story')}
            >
              ← Previous Phase
            </button>
            <button 
              className="btn btn-primary"
              onClick={handleNextStation}
              disabled={!isCurrentComplete}
            >
              {activeStation === 'D' ? 'Finish Phase →' : 'Next Station →'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

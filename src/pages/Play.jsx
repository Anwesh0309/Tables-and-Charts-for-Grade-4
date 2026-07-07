import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useJourney } from '../state/JourneyContext';
import PhaseNavBar from '../components/layout/PhaseNavBar';
import HomeButton from '../components/layout/HomeButton';
import { WORLDS } from '../data/worlds';
import { audioEngine, instruct } from '../utils/audio';
import './Play.css';

export default function Play() {
  const navigate = useNavigate();
  const { state } = useJourney();

  useEffect(() => {
    audioEngine.narrate([instruct("Choose your world! Answer questions in each world to earn stars and XP.")], true);
    
    return () => audioEngine.stop();
  }, []);

  const handlePlayWorld = (worldId) => {
    navigate(`/play/${worldId}`);
  };

  return (
    <div className="play-screen">
      <HomeButton />
      <div className="phase-nav-container">
        <PhaseNavBar currentPhase="play" phaseStatus={state.phaseStatus} />
      </div>

      <div className="play-content">
        <div className="play-header">
          <h2 className="play-title">🎮 Play — Choose Your World!</h2>
          <p className="play-subtitle">Answer questions in each world. Earn stars and XP!</p>
        </div>

        <div className="worlds-grid">
          {state.worlds.map((world) => {
            const isUnlocked = world.unlocked;
            const stars = world.stars;

            return (
              <div key={world.id} className={`world-card card ${!isUnlocked ? 'locked' : ''}`}>
                <div className="world-icon">{world.icon}</div>
                <h3 className="world-name">{world.name}</h3>
                <p className="world-range">Questions {world.range[0]}-{world.range[1]}</p>
                
                <div className="world-stars">
                  {[1, 2, 3].map(star => (
                    <span key={star} className={`star ${star <= stars ? 'filled' : ''}`}>
                      ⭐
                    </span>
                  ))}
                </div>

                {isUnlocked ? (
                  <button 
                    className="btn btn-primary world-play-btn"
                    onClick={() => handlePlayWorld(world.id)}
                  >
                    ▶ PLAY
                  </button>
                ) : (
                  <div className="world-lock">🔒</div>
                )}
              </div>
            );
          })}
        </div>

        {state.worlds.every(world => world.attempts > 0) && (
          <button 
            className="btn btn-secondary"
            onClick={() => navigate('/reflect')}
          >
            Continue to Reflect →
          </button>
        )}
      </div>
    </div>
  );
}

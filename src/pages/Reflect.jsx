import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useJourney } from '../state/JourneyContext';
import PhaseNavBar from '../components/layout/PhaseNavBar';
import HomeButton from '../components/layout/HomeButton';
import ProfessorHoot from '../components/mascot/ProfessorHoot';
import { audioEngine, celebrate } from '../utils/audio';
import './Reflect.css';

export default function Reflect() {
  const navigate = useNavigate();
  const { state, dispatch } = useJourney();

  const totalAttempted = state.totalAttempted || 1;
  const percentage = Math.round((state.totalCorrect / totalAttempted) * 100) || 0;
  const worldsMastered = state.worlds.filter(w => w.stars >= 2).length;
  
  const getStars = () => {
    if (percentage >= 90) return 3;
    if (percentage >= 70) return 2;
    if (percentage >= 50) return 1;
    return 0;
  };

  const stars = getStars();

  const getFeedback = () => {
    if (percentage >= 90) return "Amazing work, data champion! You've mastered tables and charts!";
    if (percentage >= 70) return "Great job! You're becoming a data detective!";
    return "Good start! Try the worlds again to improve your score and earn more stars!";
  };

  useEffect(() => {
    dispatch({ type: 'COMPLETE_PHASE', phase: 'reflect' });
    audioEngine.narrate([
      celebrate("Journey complete! You finished all 5 phases!"),
      celebrate(getFeedback())
    ], true);

    return () => {
      audioEngine.stop();
    };
  }, []);

  const handlePlayAgain = () => {
    navigate('/');
  };

  const handleHome = () => {
    navigate('/');
  };

  return (
    <div className="reflect-screen">
      <HomeButton />
      <PhaseNavBar currentPhase="reflect" phaseStatus={state.phaseStatus} />

      <div className="reflect-content card">
        <div className="confetti-container">
          {[...Array(20)].map((_, i) => (
            <div key={i} className="confetti" style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
              backgroundColor: ['#ffb627', '#a78bfa', '#34d399', '#f43f5e', '#38bdf8'][i % 5]
            }} />
          ))}
        </div>

        <div className="reflect-trophy">🏆</div>
        <h2 className="reflect-title">Journey Complete!</h2>
        <p className="reflect-subtitle">You finished all 5 phases!</p>

        <div className="progress-ring-container">
          <svg className="progress-ring" width="200" height="200">
            <circle
              className="progress-ring-bg"
              cx="100"
              cy="100"
              r="85"
              strokeWidth="12"
            />
            <circle
              className="progress-ring-fill"
              cx="100"
              cy="100"
              r="85"
              strokeWidth="12"
              strokeDasharray={`${2 * Math.PI * 85}`}
              strokeDashoffset={`${2 * Math.PI * 85 * (1 - percentage / 100)}`}
            />
          </svg>
          <div className="progress-percentage">
            <span className="percentage-number">{percentage}%</span>
            <span className="percentage-label">{state.totalCorrect}/{state.totalAttempted}</span>
          </div>
        </div>

        <div className="reflect-stars">
          {[1, 2, 3].map(star => (
            <span key={star} className={`reflect-star ${star <= stars ? 'filled' : ''}`}>
              ⭐
            </span>
          ))}
        </div>

        <div className="reflect-stats">
          <div className="stat-chip card">
            <span className="stat-number">{state.xp}</span>
            <span className="stat-label">XP Earned</span>
          </div>
          <div className="stat-chip card">
            <span className="stat-number">🔥 {state.maxStreak}</span>
            <span className="stat-label">Max Streak</span>
          </div>
          <div className="stat-chip card">
            <span className="stat-number">{worldsMastered}/10</span>
            <span className="stat-label">Worlds Mastered</span>
          </div>
        </div>

        <div className="world-breakdown">
          {state.worlds.map(world => (
            <div key={world.id} className="world-row">
              <span className="world-row-icon">{world.icon}</span>
              <span className="world-row-name">{world.name}</span>
              <div className="world-row-stars">
                {[1, 2, 3].map(s => (
                  <span key={s} className={`mini-star ${s <= world.stars ? 'filled' : ''}`}>⭐</span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="reflect-mascot">
          <ProfessorHoot message={getFeedback()} size="medium" />
        </div>

        <div className="reflect-actions">
          <button 
            className="btn btn-primary"
            onClick={handlePlayAgain}
          >
            🔄 Play Again
          </button>
          <button 
            className="btn btn-secondary"
            onClick={handleHome}
          >
            🏠 Home
          </button>
        </div>
      </div>
    </div>
  );
}

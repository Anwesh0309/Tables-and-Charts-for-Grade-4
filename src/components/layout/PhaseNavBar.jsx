import React from 'react';
import MuteButton from './MuteButton';
import './PhaseNavBar.css';

const phases = [
  { id: 'wonder', number: '01', label: 'Wonder', icon: '🔍' },
  { id: 'story', number: '02', label: 'Story', icon: '📖' },
  { id: 'simulate', number: '03', label: 'Simulate', icon: '🧪' },
  { id: 'play', number: '04', label: 'Practice', icon: '🎮' },
  { id: 'reflect', number: '05', label: 'Reflect', icon: '📓' }
];

export default function PhaseNavBar({ currentPhase, phaseStatus }) {
  return (
    <div className="phase-nav-container">
      <nav className="phase-nav-bar">
        {phases.map((phase, index) => {
          const status = phaseStatus[phase.id];
          const isActive = currentPhase === phase.id;
          const isCompleted = status === 'completed';
          const isLocked = status === 'locked';

          return (
            <div key={phase.id} className="phase-step-wrapper">
              <div className={`phase-step ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''} ${isLocked ? 'locked' : ''}`}>
                <div className="phase-indicator">
                  {isCompleted ? '✓' : phase.number}
                </div>
                <div className="phase-content">
                  <span className="phase-icon">{phase.icon}</span>
                  <span className="phase-label">{phase.label}</span>
                </div>
              </div>
              {index < phases.length - 1 && (
                <div className="phase-separator"></div>
              )}
            </div>
          );
        })}
      </nav>
      <MuteButton />
    </div>
  );
}

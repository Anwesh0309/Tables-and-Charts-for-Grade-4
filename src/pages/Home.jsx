import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useJourney } from '../state/JourneyContext';
import ProfessorHoot from '../components/mascot/ProfessorHoot';
import { audioEngine, say } from '../utils/audio';
import './Home.css';

export default function Home() {
  const navigate = useNavigate();
  const { dispatch } = useJourney();

  useEffect(() => {
    // Reset progress every time user enters intro
    dispatch({ type: 'RESET_JOURNEY' });

    const greeting = "Ready to crack the data code? Let's explore tables and charts together!";
    audioEngine.narrate([say(greeting)], true);

    return () => {
      audioEngine.stop();
    };
  }, []);

  return (
    <div className="home-screen">
      <button className="close-button" onClick={() => navigate('/')}>
        ✕
      </button>

      <div className="home-content">
        <div className="curriculum-badge">
          ✨ Grade 4 : Tables and Charts
        </div>

        <h1 className="home-title">
          <span className="title-orange">Tables</span> <span className="title-white">and</span> <span className="title-yellow">Charts</span>
        </h1>

        <p className="home-subtitle">
          Data Detectives • Equal Groups Adventure
        </p>

        <div className="mascot-section">
          <div className="mascot-circle">
            <ProfessorHoot size="small" />
          </div>
          <div className="speech-bubble">
            <p>Ready for a number adventure? 🎉</p>
          </div>
        </div>

        <p className="home-description">
          Learn to split numbers into <strong style={{color: '#ffb627'}}>equal groups</strong>, connect division to multiplication, and master facts for ÷2, ÷3, ÷4, ÷5, and ÷10!
        </p>

        <div className="journey-panel card">
          <h3 className="journey-panel-title">YOUR LEARNING JOURNEY</h3>
          <div className="journey-phases-container">
            <div className="journey-phases-row">
              <div className="journey-phase">
                <div className="journey-phase-icon wonder-icon">🔍</div>
                <div className="journey-phase-text">
                  <span className="phase-name">Wonder</span>
                  <span className="phase-desc">A grouping mystery!</span>
                </div>
              </div>
              <div className="phase-connector">→</div>
              <div className="journey-phase">
                <div className="journey-phase-icon story-icon">📖</div>
                <div className="journey-phase-text">
                  <span className="phase-name">Story</span>
                  <span className="phase-desc">See division in action</span>
                </div>
              </div>
              <div className="phase-connector">→</div>
              <div className="journey-phase">
                <div className="journey-phase-icon simulate-icon">🧪</div>
                <div className="journey-phase-text">
                  <span className="phase-name">Simulate</span>
                  <span className="phase-desc">4 Interactive labs</span>
                </div>
              </div>
              <div className="phase-connector">→</div>
            </div>
            <div className="journey-phases-row" style={{ marginTop: '0.5rem' }}>
              <div className="journey-phase">
                <div className="journey-phase-icon play-icon">🎮</div>
                <div className="journey-phase-text">
                  <span className="phase-name">Play</span>
                  <span className="phase-desc">100 challenges</span>
                </div>
              </div>
              <div className="phase-connector">→</div>
              <div className="journey-phase">
                <div className="journey-phase-icon reflect-icon">📓</div>
                <div className="journey-phase-text">
                  <span className="phase-name">Reflect</span>
                  <span className="phase-desc">What did you learn?</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <button 
          className="btn btn-primary home-cta"
          onClick={() => navigate('/wonder')}
        >
          🚀 Begin Your Journey!
        </button>

        <div className="home-features">
          <div className="feature-card card">
            <div className="feature-icon">🎯</div>
            <div className="feature-label">100 Questions</div>
          </div>
          <div className="feature-card card">
            <div className="feature-icon">🧺</div>
            <div className="feature-label">Equal Groups</div>
          </div>
          <div className="feature-card card">
            <div className="feature-icon">✨</div>
            <div className="feature-label">Badges & XP</div>
          </div>
        </div>
      </div>
    </div>
  );
}

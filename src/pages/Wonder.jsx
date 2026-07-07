import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useJourney } from '../state/JourneyContext';
import PhaseNavBar from '../components/layout/PhaseNavBar';
import HomeButton from '../components/layout/HomeButton';
import ProfessorHoot from '../components/mascot/ProfessorHoot';
import { audioEngine, ask, emphasize } from '../utils/audio';
import './Wonder.css';

export default function Wonder() {
  const navigate = useNavigate();
  const { state, dispatch } = useJourney();

  useEffect(() => {
    const scenario = "Jiya asked her classmates about their favourite fruit. She got 8 votes for Apple, 5 for Mango, and 12 for Orange. How can she show this clearly to the whole class?";
    const question = "What if some numbers are too big to count one by one?";
    const hint = "We might need a bar graph with a bigger scale!";

    audioEngine.narrate([ask(scenario), ask(question), emphasize(hint)], true);

    return () => {
      audioEngine.stop();
    };
  }, []);

  const handleContinue = () => {
    dispatch({ type: 'COMPLETE_PHASE', phase: 'wonder' });
    navigate('/story');
  };

  return (
    <div className="wonder-screen">
      <HomeButton />
      <div className="phase-nav-container">
        <PhaseNavBar currentPhase="wonder" phaseStatus={state.phaseStatus} />
      </div>

      <div className="wonder-content">
        <ProfessorHoot message="Hmm... I wonder... 🤔" size="medium" />

        <div className="wonder-card card">
          <div className="wonder-icon">❓</div>
          <p className="wonder-scenario narration-text">
            <strong>Jiya asked her classmates about their favourite fruit.</strong> She got <span className="number-display">8</span> votes for Apple, <span className="number-display">5</span> for Mango, and <span className="number-display">12</span> for Orange. <strong>How can she show this clearly to the whole class?</strong>
          </p>
          
          <p className="wonder-question narration-text" style={{ fontStyle: 'italic', marginTop: '1rem' }}>
            What if some numbers are too big to count one by one?
          </p>

          <div className="wonder-hint">
            ✨ We might need a bar graph with a bigger scale! ✨
          </div>
        </div>

        <button 
          className="btn btn-primary"
          onClick={handleContinue}
        >
          🔍 Let's Investigate!
        </button>
      </div>
    </div>
  );
}

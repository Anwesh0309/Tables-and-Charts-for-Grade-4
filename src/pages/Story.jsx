import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useJourney } from '../state/JourneyContext';
import PhaseNavBar from '../components/layout/PhaseNavBar';
import HomeButton from '../components/layout/HomeButton';
import ProfessorHoot from '../components/mascot/ProfessorHoot';
import { storySlides } from '../data/storyContent';
import { audioEngine, say, emphasize } from '../utils/audio';
import './Story.css';

export default function Story() {
  const navigate = useNavigate();
  const { state, dispatch } = useJourney();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isNarrating, setIsNarrating] = useState(false);

  const slide = storySlides[currentSlide];

  useEffect(() => {
    // Stop any previous narration
    audioEngine.stop();
    setIsNarrating(true);

    // Narrate current slide
    const narrateSlide = async () => {
      await audioEngine.narrate([
        say(slide.paragraph),
        emphasize(slide.thought),
        say(slide.tip)
      ], true);
      setIsNarrating(false);
    };

    narrateSlide();

    return () => {
      audioEngine.stop();
    };
  }, [currentSlide]);

  const handleNext = () => {
    if (currentSlide < storySlides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      dispatch({ type: 'COMPLETE_PHASE', phase: 'story' });
      navigate('/simulate');
    }
  };

  const handleBack = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  return (
    <div className="story-screen">
      <HomeButton />
      <div className="phase-nav-container">
        <PhaseNavBar currentPhase="story" phaseStatus={state.phaseStatus} />
      </div>

      <div className="story-content">

        <div className="story-slide-container card">
          <div className="story-slide">
            <div className="story-illustration">
              <img 
                src={slide.imagePath} 
                alt={slide.title} 
                className="story-image"
              />
            </div>

            <div className="story-text">
              <h3 className="story-slide-title">{slide.title}</h3>
              
              <p className="narration-text story-paragraph">
                {slide.paragraph}
              </p>

              <div className="story-thought">
                <div className="thought-icon">💭</div>
                <p className="narration-text">{slide.thought}</p>
              </div>

              <div className="story-tip">
                <ProfessorHoot message={slide.tip} size="small" />
              </div>
            </div>
          </div>
        </div>

        <div className="story-navigation" style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <button 
            className="btn btn-secondary"
            onClick={handleBack}
            style={{ visibility: currentSlide === 0 ? 'hidden' : 'visible' }}
          >
            ← Back
          </button>

          <div className="story-dots" style={{ display: 'flex', gap: '0.5rem' }}>
            {storySlides.map((_, index) => (
              <div 
                key={index}
                className={`story-dot ${index === currentSlide ? 'active' : ''} ${index < currentSlide ? 'completed' : ''}`}
              />
            ))}
          </div>

          <button 
            className="btn btn-primary"
            onClick={handleNext}
          >
            {currentSlide === storySlides.length - 1 ? 'Continue →' : 'Next →'}
          </button>
        </div>
      </div>
    </div>
  );
}

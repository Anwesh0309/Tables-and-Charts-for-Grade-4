import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useJourney } from '../state/JourneyContext';
import HomeButton from '../components/layout/HomeButton';
import PhaseNavBar from '../components/layout/PhaseNavBar';
import { generateWorldQuestions, checkAnswer } from '../engine/questionGenerator';
import { ScoringEngine } from '../engine/scoringEngine';
import { audioEngine, ask, cheer, say } from '../utils/audio';
import './Quiz.css';

export default function Quiz() {
  const { worldId } = useParams();
  const navigate = useNavigate();
  const { state, dispatch } = useJourney();
  
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [scoringEngine] = useState(() => new ScoringEngine());
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  useEffect(() => {
    const worldQuestions = generateWorldQuestions(parseInt(worldId));
    setQuestions(worldQuestions);
    scoringEngine.reset();
  }, [worldId]);

  useEffect(() => {
    if (questions.length > 0 && !showFeedback) {
      const question = questions[currentIndex];
      audioEngine.narrate([ask(question.question)], true);
    }
  }, [currentIndex, questions]);

  useEffect(() => {
    return () => {
      audioEngine.stop();
    };
  }, []);

  const currentQuestion = questions[currentIndex];

  const handleAnswerSelect = async (answer) => {
    if (showFeedback) return;

    setSelectedAnswer(answer);
    const correct = checkAnswer(currentQuestion, answer);
    setIsCorrect(correct);
    setShowFeedback(true);

    if (correct) {
      scoringEngine.answerCorrect();
      await audioEngine.narrate([cheer("Correct!")], true);
    } else {
      // Just record wrong answer, no lives lost to game over
      scoringEngine.answerIncorrect(); // Ensure scoring engine doesn't throw game over error
      await audioEngine.narrate([say(`Not quite!`)], true);
    }

    // Auto-advance after 1.5 seconds regardless of correctness
    setTimeout(() => {
      handleNext();
    }, 1500);
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setSelectedAnswer(null);
      setShowFeedback(false);
    } else {
      handleEndQuiz();
    }
  };

  const handleEndQuiz = () => {
    const stars = scoringEngine.getStars();
    const accuracy = scoringEngine.getAccuracy();
    
    dispatch({
      type: 'UPDATE_WORLD_RESULT',
      worldId: parseInt(worldId),
      stars,
      accuracy,
      xp: scoringEngine.xp,
      maxStreak: scoringEngine.maxStreak,
      correct: scoringEngine.correctAnswers,
      attempted: scoringEngine.questionsAnswered
    });

    navigate('/play');
  };

  if (questions.length === 0) {
    return <div className="quiz-loading">Loading questions...</div>;
  }

  return (
    <div className="quiz-screen">
      <HomeButton />
      <div className="phase-nav-container" style={{ position: 'absolute', top: '1rem', width: '100%', zIndex: 10 }}>
        <PhaseNavBar currentPhase="play" phaseStatus={state.phaseStatus} />
      </div>

      <div className="quiz-hud" style={{ marginTop: '3rem' }}>
        <div className="hud-left">
          <div className="hud-item">
            <span className="hud-icon">⭐</span>
            <span className="hud-value">{scoringEngine.correctAnswers}</span>
          </div>
        </div>

        <div className="hud-center">
          <div className="hud-progress">
            <span className="progress-text">Question {currentIndex + 1}/{questions.length}</span>
            <div className="progress-bar">
              <div 
                className="progress-fill"
                style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
              />
            </div>
          </div>
        </div>

        <div className="hud-right">
          <div className="hud-item">
            <span className="hud-icon">🔥</span>
            <span className="hud-value">{scoringEngine.getStreakDisplay()}</span>
          </div>
        </div>
      </div>

      <div className="quiz-content">
        <div className="question-card card">
          <h2 className="question-text">{currentQuestion.question}</h2>

          {currentQuestion.data && currentQuestion.data.categories && currentQuestion.data.values && (
            <div className="quiz-bar-graph">
              {currentQuestion.data.categories.map((category, idx) => {
                const val = currentQuestion.data.values[idx];
                const maxVal = Math.max(...currentQuestion.data.values);
                // Ensure at least 10% height so the bar is visible for small values
                const heightPercent = Math.max(10, (val / maxVal) * 100);
                return (
                  <div key={category} className="quiz-bar-container">
                    <div className="quiz-bar" style={{ height: `${heightPercent}%` }}>
                      <span className="quiz-bar-val">{val}</span>
                    </div>
                    <span className="quiz-bar-label">{category}</span>
                  </div>
                );
              })}
            </div>
          )}

          <div className="answer-grid">
            {currentQuestion.options.map((option, index) => {
              const isSelected = selectedAnswer === option;
              const isCorrectAnswer = String(option) === String(currentQuestion.correctAnswer);
              
              let className = 'answer-tile';
              if (showFeedback) {
                if (isSelected && isCorrect) className += ' correct';
                else if (isSelected && !isCorrect) className += ' incorrect';
                else if (isCorrectAnswer) className += ' show-correct';
              }

              return (
                <button
                  key={index}
                  className={className}
                  onClick={() => handleAnswerSelect(option)}
                  disabled={showFeedback}
                >
                  <span className="answer-number">{option}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {showFeedback && (
        <div className="popup-overlay">
          {isCorrect ? (
            <div className="feedback-popup success-popup">
              <div className="popup-icon">🎉</div>
              <h3 className="popup-title">Correct!</h3>
              <p className="popup-desc">The answer is: {currentQuestion.correctAnswer}</p>
            </div>
          ) : (
            <div className="feedback-popup error-popup">
              <div className="popup-icon">🥺</div>
              <h3 className="popup-title">Not quite!</h3>
              <p className="popup-desc">The correct answer is: {currentQuestion.correctAnswer}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

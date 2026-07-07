import React from 'react';
import { useNavigate } from 'react-router-dom';
import './HomeButton.css';

export default function HomeButton() {
  const navigate = useNavigate();

  return (
    <button 
      className="home-button"
      onClick={() => navigate('/')}
      aria-label="Go to home"
    >
      <span className="home-icon">🏠</span>
      <span className="home-label">Home</span>
    </button>
  );
}

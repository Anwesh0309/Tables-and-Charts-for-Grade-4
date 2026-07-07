import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { audioEngine } from '../../utils/audio';
import './MuteButton.css';

export default function MuteButton() {
  const [isMuted, setIsMuted] = useState(audioEngine.isMuted);
  const location = useLocation();

  useEffect(() => {
    // Sync state in case it changes elsewhere
    const interval = setInterval(() => {
      if (isMuted !== audioEngine.isMuted) {
        setIsMuted(audioEngine.isMuted);
      }
    }, 500);
    return () => clearInterval(interval);
  }, [isMuted]);

  if (location.pathname === '/') {
    return null;
  }

  const handleToggleMute = () => {
    const newMutedState = audioEngine.toggleMute();
    setIsMuted(newMutedState);
  };

  return (
    <button 
      className="mute-button"
      onClick={handleToggleMute}
      aria-label={isMuted ? "Unmute audio" : "Mute audio"}
    >
      <span className="mute-icon">{isMuted ? '🔇' : '🔊'}</span>
    </button>
  );
}

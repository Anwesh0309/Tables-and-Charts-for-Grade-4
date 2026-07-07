import React from 'react';
import './ProfessorHoot.css';

export default function ProfessorHoot({ message, size = 'medium' }) {
  return (
    <div className={`professor-hoot ${size}`}>
      <div className="hoot-avatar">
        🦉
      </div>
      {message && (
        <div className="hoot-speech-bubble">
          <p className="narration-text">{message}</p>
        </div>
      )}
    </div>
  );
}

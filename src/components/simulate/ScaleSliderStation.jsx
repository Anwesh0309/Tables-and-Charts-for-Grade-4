import React, { useState, useEffect } from 'react';
import './ScaleSliderStation.css';
import { audioEngine, instruct } from '../../utils/audio';

export default function ScaleSliderStation({ onComplete }) {
  const [scale, setScale] = useState(1);
  const targetScales = [2, 5, 10];
  const [step, setStep] = useState(0);

  const targetScale = targetScales[step];
  const isComplete = scale === targetScale;

  useEffect(() => {
    audioEngine.narrate([instruct(`Drag the slider to change the scale of the bar graph. Set the scale to ${targetScale} so the data fits perfectly!`)], true);
    return () => audioEngine.stop();
  }, [step]); // Re-narrate when step changes, since instruction has target scale

  useEffect(() => {
    if (isComplete && step === 2 && onComplete) {
      onComplete();
    }
  }, [isComplete, step, onComplete]);

  const handleNextStep = () => {
    if (step < 2) {
      setStep(step + 1);
      setScale(1);
    }
  };

  return (
    <div className="scale-slider-station">
      <h3 className="station-title">📏 Scale Slider (Question {step + 1}/3)</h3>
      <p className="station-instruction narration-text">
        Drag the slider to change the scale of the bar graph. 
        Set the scale to {targetScale} so the data fits perfectly!
      </p>

      <div className="slider-container">
        <label className="slider-label">Current Scale: {scale}</label>
        <input
          type="range"
          min="1"
          max="10"
          step="1"
          value={scale}
          onChange={(e) => setScale(Number(e.target.value))}
          className="scale-slider"
        />
        <div className="slider-markers">
          <span>1</span>
          <span>2</span>
          <span>5</span>
          <span>10</span>
        </div>
      </div>

      <div className="graph-preview" style={{display: 'flex', gap: '20px', justifyContent: 'center', marginTop: '20px', height: '150px', alignItems: 'flex-end', borderBottom: '2px solid rgba(255,255,255,0.2)', paddingBottom: '10px'}}>
        {['Apple', 'Mango', 'Orange'].map((fruit, idx) => {
          const vals = [8, 5, 12];
          const val = vals[idx];
          const displayHeight = (val / scale) * 20; 
          return (
            <div key={fruit} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end', height: '100%'}}>
               <div style={{
                 width: '50px',
                 height: `${Math.min(displayHeight, 130)}px`,
                 background: '#38bdf8',
                 borderRadius: '4px 4px 0 0',
                 transition: 'all 0.3s ease',
                 boxShadow: '0 0 10px rgba(56, 189, 248, 0.4)'
               }} />
               <span style={{fontSize: '0.9rem', marginTop: '10px', fontWeight: 'bold'}}>{fruit}</span>
            </div>
          )
        })}
      </div>

      <div className="calculation-display" style={{marginTop: '20px'}}>
        <div className={`status-pill ${isComplete ? 'success' : 'warning'}`}>
          {isComplete ? (
            <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem'}}>
              <div>✅ Perfect! You set the scale to {targetScale}.</div>
              {step < 2 ? (
                <button className="btn btn-primary" onClick={handleNextStep}>Next Question →</button>
              ) : (
                <div>Station Complete! You can now move to the next station.</div>
              )}
            </div>
          ) : (
            <>⚠️ Keep sliding to reach the target scale of {targetScale}.</>
          )}
        </div>
      </div>
    </div>
  );
}

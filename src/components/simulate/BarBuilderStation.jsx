import React, { useState, useEffect } from 'react';
import './SimulateStations.css';
import { audioEngine, instruct } from '../../utils/audio';

export default function BarBuilderStation({ onComplete }) {
  const targets = [
    { Apple: 8, Mango: 5, Orange: 12 },
    { Dog: 4, Cat: 7, Bird: 2 },
    { Red: 10, Blue: 11, Green: 6 }
  ];

  const [step, setStep] = useState(0);
  const [bars, setBars] = useState(() => 
    Object.keys(targets[0]).reduce((acc, key) => ({...acc, [key]: 0}), {})
  );

  const target = targets[step];
  const maxVal = 14;

  const handleBarClick = (fruit) => {
    if (bars[fruit] < target[fruit]) {
      setBars(prev => ({
        ...prev,
        [fruit]: prev[fruit] + 1
      }));
    }
  };

  const isComplete = Object.keys(target).every(key => bars[key] === target[key]);

  useEffect(() => {
    audioEngine.narrate([instruct("Click the bars to make them grow! Match the heights to the target numbers.")], true);
    return () => audioEngine.stop();
  }, []);

  useEffect(() => {
    if (isComplete && step === 2 && onComplete) {
      onComplete();
    }
  }, [isComplete, step, onComplete]);

  const handleNextStep = () => {
    if (step < 2) {
      const nextStep = step + 1;
      setStep(nextStep);
      setBars(Object.keys(targets[nextStep]).reduce((acc, key) => ({...acc, [key]: 0}), {}));
    }
  };

  return (
    <div className="bar-builder-station">
      <div className="station-header">
        <h3 className="station-title">Build a Bar Graph (Question {step + 1}/3)</h3>
        <p className="station-desc">Click the bars to make them grow! Match the heights to the target numbers.</p>
      </div>

      <div className="builder-layout" style={{display: 'flex', gap: '2rem', marginTop: '2rem'}}>
        <div className="data-panel" style={{flex: 1}}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Item</th>
                <th>Target</th>
              </tr>
            </thead>
            <tbody>
              {Object.keys(target).map(fruit => (
                <tr key={fruit}>
                  <td>{fruit}</td>
                  <td>{target[fruit]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="graph-panel" style={{flex: 2, background: 'rgba(255,255,255,0.05)', padding: '2rem', borderRadius: '16px', position: 'relative', height: '300px', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-around'}}>
          
          {/* Y Axis Grid */}
          <div className="grid-lines" style={{position: 'absolute', top: 0, left: 0, right: 0, bottom: '40px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', zIndex: 0, paddingLeft: '30px', pointerEvents: 'none'}}>
            {[14, 12, 10, 8, 6, 4, 2, 0].map(val => (
              <div key={val} style={{borderBottom: '1px solid rgba(255,255,255,0.1)', height: 0, position: 'relative'}}>
                <span style={{position: 'absolute', left: '-25px', top: '-10px', fontSize: '0.8rem', color: '#94a3b8'}}>{val}</span>
              </div>
            ))}
          </div>

          {/* Bars */}
          {Object.keys(bars).map(fruit => {
            const heightPercent = (bars[fruit] / maxVal) * 100;
            const targetHeightPercent = (target[fruit] / maxVal) * 100;
            return (
              <div 
                key={fruit}
                className="interactive-bar-container"
                onClick={() => handleBarClick(fruit)}
                style={{
                  display: 'flex', 
                  flexDirection: 'column', 
                  alignItems: 'center', 
                  zIndex: 1, 
                  height: 'calc(100% - 40px)', 
                  justifyContent: 'flex-end', 
                  width: '60px',
                  cursor: bars[fruit] === target[fruit] ? 'default' : 'pointer'
                }}
              >
                <div style={{
                  width: '100%',
                  height: '100%',
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px dashed rgba(255, 255, 255, 0.2)',
                  borderRadius: '4px 4px 0 0',
                  display: 'flex',
                  alignItems: 'flex-end',
                  position: 'relative'
                }}>
                  <div 
                    className="interactive-bar"
                    style={{
                      width: '100%', 
                      height: `${heightPercent}%`, 
                      background: bars[fruit] === target[fruit] ? '#4ade80' : '#fbbf24', 
                      borderRadius: '4px 4px 0 0',
                      transition: 'all 0.3s ease',
                      boxShadow: bars[fruit] > 0 ? '0 0 10px rgba(0,0,0,0.2)' : 'none'
                    }}
                  >
                    <span style={{color: '#1e293b', fontWeight: 'bold', display: 'block', textAlign: 'center', marginTop: '5px'}}>{bars[fruit] > 0 ? bars[fruit] : ''}</span>
                  </div>
                </div>
                <div className="bar-label" style={{marginTop: '10px', fontWeight: 'bold', color: '#e2e8f0'}}>{fruit}</div>
              </div>
            );
          })}
        </div>
      </div>

      {isComplete && (
        <div style={{marginTop:'2rem', padding:'1rem', background:'rgba(74, 222, 128, 0.2)', color:'#4ade80', borderRadius:'12px', textAlign:'center', fontWeight:'bold', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem'}}>
          <div>Perfect match! Your bars show the data correctly! 🎉</div>
          {step < 2 ? (
            <button className="btn btn-primary" onClick={handleNextStep}>Next Question →</button>
          ) : (
            <div>Station Complete! You can now move to the next station.</div>
          )}
        </div>
      )}
    </div>
  );
}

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

  const items = Object.keys(bars);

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

        <div className="graph-panel" style={{
          flex: 2,
          background: 'rgba(255, 255, 255, 0.05)',
          padding: '1.5rem',
          borderRadius: '16px',
          display: 'flex',
          height: '320px',
          boxSizing: 'border-box'
        }}>
          {/* Y Axis Column */}
          <div style={{
            width: '45px',
            display: 'flex',
            flexDirection: 'column',
            height: '100%',
            paddingBottom: '35px',
            boxSizing: 'border-box'
          }}>
            <div style={{
              flex: 1,
              position: 'relative',
              color: '#94a3b8',
              fontSize: '0.8rem',
              fontWeight: '600'
            }}>
              {[14, 12, 10, 8, 6, 4, 2, 0].map(val => {
                const bottomPercent = (val / maxVal) * 100;
                return (
                  <span 
                    key={val} 
                    style={{
                      position: 'absolute',
                      bottom: `${bottomPercent}%`,
                      right: '8px',
                      transform: 'translateY(50%)',
                      lineHeight: 1
                    }}
                  >
                    {val}
                  </span>
                );
              })}
            </div>
          </div>

          {/* Main Chart Body (Plot Area + Gridlines + Columns) */}
          <div style={{
            flex: 1,
            position: 'relative',
            height: '100%',
            display: 'flex',
            flexDirection: 'column'
          }}>

            {/* Background Horizontal Gridlines */}
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: '35px',
              borderLeft: '2px solid rgba(255, 255, 255, 0.2)',
              borderBottom: '2px solid rgba(255, 255, 255, 0.2)',
              pointerEvents: 'none'
            }}>
              {[14, 12, 10, 8, 6, 4, 2, 0].map(val => {
                const bottomPercent = (val / maxVal) * 100;
                return (
                  <div
                    key={val}
                    style={{
                      position: 'absolute',
                      bottom: `${bottomPercent}%`,
                      left: 0,
                      right: 0,
                      borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
                    }}
                  />
                );
              })}
            </div>

            {/* Equal Columns (Each column contains Plot Slot + Name Label) */}
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              display: 'grid',
              gridTemplateColumns: `repeat(${items.length}, 1fr)`,
              zIndex: 1
            }}>
              {items.map(fruit => {
                const heightPercent = (bars[fruit] / maxVal) * 100;
                const targetHeightPercent = (target[fruit] / maxVal) * 100;
                return (
                  <div 
                    key={fruit}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      height: '100%',
                      width: '100%'
                    }}
                  >
                    {/* Unified Bar + Label Column Wrapper (Enforces exact same width for bar & label) */}
                    <div style={{
                      width: '65px',
                      maxWidth: '85%',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      height: '100%'
                    }}>
                      {/* Plot Slot for Bar */}
                      <div 
                        className="interactive-bar-container"
                        onClick={() => handleBarClick(fruit)}
                        style={{
                          flex: 1,
                          width: '100%',
                          position: 'relative',
                          cursor: bars[fruit] === target[fruit] ? 'default' : 'pointer'
                        }}
                      >
                        {/* Target dashed outline */}
                        <div style={{
                          position: 'absolute',
                          bottom: 0,
                          left: 0,
                          right: 0,
                          height: `${targetHeightPercent}%`,
                          border: '2px dashed rgba(255, 255, 255, 0.3)',
                          borderRadius: '6px 6px 0 0',
                          boxSizing: 'border-box',
                          pointerEvents: 'none'
                        }} />

                        {/* Filled interactive bar */}
                        <div 
                          className="interactive-bar"
                          style={{
                            position: 'absolute',
                            bottom: 0,
                            left: 0,
                            right: 0,
                            height: `${heightPercent}%`, 
                            background: bars[fruit] === target[fruit] ? '#4ade80' : '#fbbf24', 
                            borderRadius: '6px 6px 0 0',
                            transition: 'height 0.3s ease, background-color 0.3s ease',
                            boxShadow: bars[fruit] > 0 ? '0 0 10px rgba(0,0,0,0.2)' : 'none',
                            display: 'flex',
                            justify: 'center',
                            alignItems: 'flex-start',
                            overflow: 'hidden'
                          }}
                        >
                          {bars[fruit] > 0 && (
                            <span style={{
                              color: '#1e293b', 
                              fontWeight: 'bold', 
                              fontSize: '0.9rem', 
                              marginTop: '4px'
                            }}>
                              {bars[fruit]}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Name Label Directly Underneath Bar */}
                      <div style={{
                        height: '35px',
                        display: 'flex',
                        alignItems: 'center',
                        justify: 'center',
                        fontWeight: 'bold',
                        color: '#e2e8f0',
                        fontSize: '0.95rem',
                        textAlign: 'center',
                        width: '100%',
                        whiteSpace: 'nowrap'
                      }}>
                        {fruit}
                      </div>
                    </div>

                  </div>
                );
              })}
            </div>

          </div>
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

import React, { useState, useEffect } from 'react';
import './SimulateStations.css';
import { audioEngine, instruct } from '../../utils/audio';

const targets = [
  { Apple: 8, Mango: 5, Orange: 12 },
  { Dog: 4, Cat: 7, Bird: 2 },
  { Red: 10, Blue: 11, Green: 6 }
];

export default function SpotErrorStation({ onComplete }) {
  const [step, setStep] = useState(0);
  const [foundError, setFoundError] = useState(false);
  const [incorrectClick, setIncorrectClick] = useState(false);

  useEffect(() => {
    audioEngine.narrate([instruct("Look closely at the table and the graph. One of the bars is wrong! Tap the incorrect bar to fix it.")], true);
    return () => audioEngine.stop();
  }, []);
  
  const targetData = targets[step];
  const items = Object.keys(targetData);
  
  const [errorItem, setErrorItem] = useState(() => items[Math.floor(Math.random() * items.length)]);
  const [errorAmount, setErrorAmount] = useState(() => {
    let err = Math.floor(Math.random() * 3) + 1;
    return Math.random() > 0.5 ? err : -err;
  });

  const tableData = { ...targetData };
  const graphData = { ...targetData };
  
  const wrongAmountInitial = targetData[errorItem] + errorAmount;
  const clampedWrongAmount = Math.max(1, Math.min(14, wrongAmountInitial));

  if (!foundError) {
    graphData[errorItem] = clampedWrongAmount;
  }

  const handleBarClick = (item) => {
    if (foundError) return;

    if (item === errorItem) {
      setFoundError(true);
      setIncorrectClick(false);
    } else {
      setIncorrectClick(true);
      setTimeout(() => setIncorrectClick(false), 2000);
    }
  };

  useEffect(() => {
    if (foundError && step === 2 && onComplete) {
      onComplete();
    }
  }, [foundError, step, onComplete]);

  const handleNextStep = () => {
    if (step < 2) {
      const nextStep = step + 1;
      setStep(nextStep);
      setFoundError(false);
      setIncorrectClick(false);
      
      const newItems = Object.keys(targets[nextStep]);
      setErrorItem(newItems[Math.floor(Math.random() * newItems.length)]);
      
      let err = Math.floor(Math.random() * 3) + 1;
      setErrorAmount(Math.random() > 0.5 ? err : -err);
    }
  };

  return (
    <div className="spot-error-station">
      <div className="station-header">
        <h3 className="station-title">Spot the Error! (Question {step + 1}/3)</h3>
        <p className="station-desc">Look closely at the table and the graph. One of the bars is wrong! Tap the incorrect bar to fix it.</p>
      </div>

      <div className="builder-layout" style={{display: 'flex', gap: '2rem', marginTop: '2rem'}}>
        <div className="data-panel" style={{flex: 1}}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Item</th>
                <th>Votes</th>
              </tr>
            </thead>
            <tbody>
              {Object.keys(tableData).map(fruit => (
                <tr key={fruit}>
                  <td>{fruit}</td>
                  <td>{tableData[fruit]}</td>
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
          {Object.keys(graphData).map(item => {
            const heightPercent = (graphData[item] / 14) * 100;
            const isErrorBar = item === errorItem && !foundError;
            return (
              <div 
                key={item}
                className="interactive-bar-container"
                style={{display: 'flex', flexDirection: 'column', alignItems: 'center', zIndex: 1, height: 'calc(100% - 40px)', justifyContent: 'flex-end', width: '60px'}}
              >
                <div 
                  className={`interactive-bar ${isErrorBar ? 'error-bar-hover' : ''}`}
                  onClick={() => handleBarClick(item)}
                  style={{
                    width: '100%', 
                    height: `${heightPercent}%`, 
                    background: foundError ? '#4ade80' : '#38bdf8', 
                    borderRadius: '4px 4px 0 0',
                    transition: 'all 0.5s bounce',
                    cursor: foundError ? 'default' : 'pointer',
                    boxShadow: '0 0 10px rgba(0,0,0,0.2)'
                  }}
                >
                  <span style={{color: '#1e293b', fontWeight: 'bold', display: 'block', textAlign: 'center', marginTop: '5px'}}>{graphData[item]}</span>
                </div>
                <div className="bar-label" style={{marginTop: '10px', fontWeight: 'bold', color: '#e2e8f0'}}>{item}</div>
              </div>
            );
          })}
        </div>
      </div>

      {incorrectClick && !foundError && (
        <div style={{marginTop:'2rem', padding:'1rem', background:'rgba(248, 113, 113, 0.2)', color:'#f87171', borderRadius:'12px', textAlign:'center', fontWeight:'bold', animation: 'fadeIn 0.3s ease'}}>
          That bar is correct! Keep looking for the mistake... 👀
        </div>
      )}

      {foundError && (
        <div style={{marginTop:'2rem', padding:'1rem', background:'rgba(74, 222, 128, 0.2)', color:'#4ade80', borderRadius:'12px', textAlign:'center', fontWeight:'bold', animation: 'fadeIn 0.5s ease', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem'}}>
          <div>You found it! {errorItem} only had {targetData[errorItem]} votes, not {clampedWrongAmount}. Great detective work! 🕵️‍♀️</div>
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

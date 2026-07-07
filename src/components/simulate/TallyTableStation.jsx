import React, { useState, useEffect } from 'react';
import './SimulateStations.css';
import { audioEngine, instruct } from '../../utils/audio';

export default function TallyTableStation({ onComplete }) {
  const targets = [
    { Apple: 8, Mango: 5, Orange: 12 },
    { Dog: 4, Cat: 7, Bird: 2 },
    { Red: 10, Blue: 11, Green: 6 }
  ];

  const [step, setStep] = useState(0);
  const [tallies, setTallies] = useState(() => 
    Object.keys(targets[0]).reduce((acc, key) => ({...acc, [key]: 0}), {})
  );

  const target = targets[step];

  const handleAddTally = (fruit) => {
    if (tallies[fruit] < target[fruit]) {
      setTallies(prev => ({
        ...prev,
        [fruit]: prev[fruit] + 1
      }));
    }
  };

  const renderTallies = (count) => {
    const groupsOfFive = Math.floor(count / 5);
    const remainder = count % 5;
    
    let tallyMarks = [];
    for (let i = 0; i < groupsOfFive; i++) {
      tallyMarks.push(<span key={`group-${i}`} className="tally-group">卌</span>);
    }
    
    if (remainder > 0) {
      const bars = 'I'.repeat(remainder);
      tallyMarks.push(<span key="remainder" className="tally-remainder">{bars}</span>);
    }
    
    return tallyMarks.length > 0 ? tallyMarks : <span style={{color:'#94a3b8', fontStyle:'italic'}}>Click to add</span>;
  };

  const isComplete = Object.keys(target).every(key => tallies[key] === target[key]);

  useEffect(() => {
    audioEngine.narrate([instruct("Click the rows to add tally marks. Match the target numbers!")], true);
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
      setTallies(Object.keys(targets[nextStep]).reduce((acc, key) => ({...acc, [key]: 0}), {}));
    }
  };

  return (
    <div className="tally-station">
      <div className="station-header">
        <h3 className="station-title">Build a Tally Table (Question {step + 1}/3)</h3>
        <p className="station-desc">Click the rows to add tally marks. Match the target numbers!</p>
      </div>

      <div className="tally-board">
        <table className="data-table interactive">
          <thead>
            <tr>
              <th>Item</th>
              <th>Tally Marks</th>
              <th>Target</th>
            </tr>
          </thead>
          <tbody>
            {Object.keys(tallies).map(fruit => (
              <tr 
                key={fruit} 
                onClick={() => handleAddTally(fruit)}
                className={`interactive-row ${tallies[fruit] === target[fruit] ? 'row-complete' : 'row-active'}`}
                style={{cursor: 'pointer'}}
              >
                <td>{fruit}</td>
                <td className="tally-cell">{renderTallies(tallies[fruit])}</td>
                <td className="target-cell">{target[fruit]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isComplete && (
        <div style={{marginTop:'1rem', padding:'1rem', background:'rgba(74, 222, 128, 0.2)', color:'#4ade80', borderRadius:'12px', textAlign:'center', fontWeight:'bold', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem'}}>
          <div>Great job! You've matched all the tally marks! 🎉</div>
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

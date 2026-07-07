import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { WORLDS } from '../data/worlds';

const JourneyContext = createContext();

const initialState = {
  phaseStatus: {
    wonder: 'unlocked',
    story: 'locked',
    simulate: 'locked',
    play: 'locked',
    reflect: 'locked'
  },
  worlds: WORLDS.map(w => ({ 
    ...w, 
    stars: 0, 
    bestAccuracy: 0, 
    unlocked: w.id === 1,
    attempts: 0 
  })),
  xp: 0,
  maxStreak: 0,
  currentStreak: 0,
  totalCorrect: 0,
  totalAttempted: 0,
};

function journeyReducer(state, action) {
  switch (action.type) {
    case 'COMPLETE_PHASE':
      const phases = ['wonder', 'story', 'simulate', 'play', 'reflect'];
      const currentIndex = phases.indexOf(action.phase);
      const nextPhase = phases[currentIndex + 1];
      
      return {
        ...state,
        phaseStatus: {
          ...state.phaseStatus,
          [action.phase]: 'completed',
          ...(nextPhase && { [nextPhase]: 'unlocked' })
        }
      };

    case 'UPDATE_WORLD_RESULT':
      const updatedWorlds = state.worlds.map(world => {
        if (world.id === action.worldId) {
          const newStars = Math.max(world.stars, action.stars);
          return {
            ...world,
            stars: newStars,
            bestAccuracy: Math.max(world.bestAccuracy, action.accuracy),
            attempts: world.attempts + 1,
            unlocked: true
          };
        }
        // Unlock next world when current world is finished
        if (world.id === action.worldId + 1) {
          return { ...world, unlocked: true };
        }
        return world;
      });

      return {
        ...state,
        worlds: updatedWorlds,
        xp: state.xp + action.xp,
        maxStreak: Math.max(state.maxStreak, action.maxStreak),
        totalCorrect: state.totalCorrect + action.correct,
        totalAttempted: state.totalAttempted + action.attempted
      };

    case 'RESET_JOURNEY':
      return initialState;

    case 'LOAD_STATE':
      return { ...initialState, ...action.payload };

    default:
      return state;
  }
}

export function JourneyProvider({ children }) {
  const [state, dispatch] = useReducer(journeyReducer, initialState);

  // Removed localStorage persistence to ensure progress resets on entry.

  return (
    <JourneyContext.Provider value={{ state, dispatch }}>
      {children}
    </JourneyContext.Provider>
  );
}

export function useJourney() {
  const context = useContext(JourneyContext);
  if (!context) {
    throw new Error('useJourney must be used within JourneyProvider');
  }
  return context;
}

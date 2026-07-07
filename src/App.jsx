import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { JourneyProvider } from './state/JourneyContext';
import Home from './pages/Home';
import Wonder from './pages/Wonder';
import Story from './pages/Story';
import Simulate from './pages/Simulate';
import Play from './pages/Play';
import Quiz from './pages/Quiz';
import Reflect from './pages/Reflect';
import MuteButton from './components/layout/MuteButton';
import './styles/global.css';

function App() {
  return (
    <JourneyProvider>
      <BrowserRouter>
        <MuteButton />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/wonder" element={<Wonder />} />
          <Route path="/story" element={<Story />} />
          <Route path="/simulate" element={<Simulate />} />
          <Route path="/play" element={<Play />} />
          <Route path="/play/:worldId" element={<Quiz />} />
          <Route path="/reflect" element={<Reflect />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </JourneyProvider>
  );
}

export default App;

// TopBar.jsx - Game header with status and controls
import React from 'react';
import ModeSelector from './ModeSelector';

const TopBar = ({ status, currentMode, onModeChange, onNewGame }) => {
  return (
    <div className="top-bar">
      <h1 className="game-title">Tic Tac Toe</h1>
      <p className="game-status" role="status" aria-live="polite">
        {status}
      </p>
      <ModeSelector currentMode={currentMode} onModeChange={onModeChange} />
      <button 
        className="button-primary"
        onClick={onNewGame}
        aria-label="Start new game"
      >
        New Game
      </button>
    </div>
  );
};

export default TopBar;

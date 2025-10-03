// ModeSelector.jsx - Game mode selection component
import React from 'react';

const ModeSelector = ({ currentMode, onModeChange }) => {
  return (
    <div className="mode-selector" role="group" aria-label="Game mode selection">
      <button
        className={`mode-button ${currentMode === 'pvp' ? 'active' : ''}`}
        onClick={() => onModeChange('pvp')}
        aria-pressed={currentMode === 'pvp'}
      >
        Player vs Player
      </button>
      <button
        className={`mode-button ${currentMode === 'pvc' ? 'active' : ''}`}
        onClick={() => onModeChange('pvc')}
        aria-pressed={currentMode === 'pvc'}
      >
        vs Computer
      </button>
    </div>
  );
};

export default ModeSelector;

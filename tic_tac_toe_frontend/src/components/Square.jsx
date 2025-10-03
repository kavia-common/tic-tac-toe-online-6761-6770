// Square.jsx - Individual game board cell component
import React from 'react';

const Square = ({ value, onClick, disabled, isWinning }) => {
  const getAriaLabel = () => {
    if (!value) {
      return `Empty square. Click to place your mark`;
    }
    return `Square contains ${value}`;
  };

  return (
    <button
      className={`square hover-scale ${value?.toLowerCase() || ''} ${isWinning ? 'winning-square' : ''}`}
      onClick={onClick}
      disabled={disabled}
      aria-label={getAriaLabel()}
    >
      {value}
    </button>
  );
};

export default Square;

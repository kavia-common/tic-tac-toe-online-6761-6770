// Board.jsx - Game board component
import React from 'react';
import Square from './Square';

const Board = ({ squares, winningLine, onClick }) => {
  const renderSquare = (i) => {
    const isWinning = winningLine?.includes(i);
    return (
      <Square
        key={i}
        value={squares[i]}
        onClick={() => onClick(i)}
        disabled={squares[i] || winningLine}
        isWinning={isWinning}
      />
    );
  };

  return (
    <div className="game-board" role="grid">
      {Array(9).fill(null).map((_, i) => renderSquare(i))}
    </div>
  );
};

export default Board;

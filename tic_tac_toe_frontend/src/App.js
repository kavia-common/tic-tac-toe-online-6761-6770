import React, { useState, useEffect } from 'react';
import './styles/theme.css';
import './styles/app.css';
import Board from './components/Board';
import TopBar from './components/TopBar';

const calculateWinner = (squares) => {
  const lines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
    [0, 4, 8], [2, 4, 6] // Diagonals
  ];

  for (const [a, b, c] of lines) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return { winner: squares[a], line: [a, b, c] };
    }
  }
  return null;
};

const findBestMove = (squares, player) => {
  // Check for winning move
  for (let i = 0; i < 9; i++) {
    if (!squares[i]) {
      const testSquares = [...squares];
      testSquares[i] = player;
      if (calculateWinner(testSquares)) {
        return i;
      }
    }
  }

  // Check for blocking opponent's winning move
  const opponent = player === 'X' ? 'O' : 'X';
  for (let i = 0; i < 9; i++) {
    if (!squares[i]) {
      const testSquares = [...squares];
      testSquares[i] = opponent;
      if (calculateWinner(testSquares)) {
        return i;
      }
    }
  }

  // Take center if available
  if (!squares[4]) return 4;

  // Take corners
  const corners = [0, 2, 6, 8];
  const availableCorners = corners.filter(i => !squares[i]);
  if (availableCorners.length > 0) {
    return availableCorners[Math.floor(Math.random() * availableCorners.length)];
  }

  // Take any available space
  const availableSpaces = squares.map((sq, i) => !sq ? i : null).filter(i => i !== null);
  return availableSpaces[Math.floor(Math.random() * availableSpaces.length)];
};

function App() {
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);
  const [mode, setMode] = useState('pvp');
  const [history, setHistory] = useState([]);
  const [gameOver, setGameOver] = useState(false);

  const winner = calculateWinner(squares);
  const isDraw = !winner && squares.every(square => square);

  const status = winner
    ? `Winner: ${winner.winner}!`
    : isDraw
    ? "It's a Draw!"
    : `Next player: ${xIsNext ? 'X' : 'O'}`;

  useEffect(() => {
    if (mode === 'pvc' && !xIsNext && !gameOver) {
      // Add delay for better UX
      const timer = setTimeout(() => {
        handleComputerMove();
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [xIsNext, mode, gameOver]);

  const handleComputerMove = () => {
    if (winner || isDraw) return;

    const moveIndex = findBestMove(squares, 'O');
    const newSquares = [...squares];
    newSquares[moveIndex] = 'O';
    
    setSquares(newSquares);
    setXIsNext(true);
    setHistory([...history, { player: 'O', position: moveIndex }]);
    
    if (calculateWinner(newSquares) || newSquares.every(square => square)) {
      setGameOver(true);
    }
  };

  const handleClick = (i) => {
    if (squares[i] || winner || isDraw || (!xIsNext && mode === 'pvc')) return;

    const newSquares = [...squares];
    newSquares[i] = xIsNext ? 'X' : 'O';
    
    setSquares(newSquares);
    setXIsNext(!xIsNext);
    setHistory([...history, { player: xIsNext ? 'X' : 'O', position: i }]);
    
    if (calculateWinner(newSquares) || newSquares.every(square => square)) {
      setGameOver(true);
    }
  };

  const handleNewGame = () => {
    setSquares(Array(9).fill(null));
    setXIsNext(true);
    setHistory([]);
    setGameOver(false);
  };

  const handleModeChange = (newMode) => {
    setMode(newMode);
    handleNewGame();
  };

  return (
    <div className="game-container gradient-bg">
      <TopBar
        status={status}
        currentMode={mode}
        onModeChange={handleModeChange}
        onNewGame={handleNewGame}
      />
      
      <Board
        squares={squares}
        winningLine={winner?.line}
        onClick={handleClick}
      />

      <div className="history">
        <h2 className="history-title">Move History</h2>
        <div className="history-list">
          {history.map((move, index) => (
            <div key={index} className="history-item">
              {`Move ${index + 1}: ${move.player} placed at position ${move.position + 1}`}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;

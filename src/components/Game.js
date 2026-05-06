'use client';

import { useState } from 'react';
import styles from './Game.module.css';

const WINNING_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function calculateWinner(squares) {
  for (const [a, b, c] of WINNING_LINES) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return { winner: squares[a], line: [a, b, c] };
    }
  }
  return null;
}

function Square({ value, onClick, highlight }) {
  return (
    <button
      className={`${styles.square} ${highlight ? styles.highlight : ''} ${value ? styles[value.toLowerCase()] : ''}`}
      onClick={onClick}
    >
      {value}
    </button>
  );
}

export default function Game() {
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);
  const [scores, setScores] = useState({ X: 0, O: 0 });

  const result = calculateWinner(squares);
  const winner = result?.winner;
  const winLine = result?.line ?? [];
  const isDraw = !winner && squares.every(Boolean);

  function handleClick(i) {
    if (squares[i] || winner) return;
    const next = squares.slice();
    next[i] = xIsNext ? 'X' : 'O';
    setSquares(next);

    const newResult = calculateWinner(next);
    if (newResult) {
      setScores((s) => ({ ...s, [newResult.winner]: s[newResult.winner] + 1 }));
    }

    setXIsNext(!xIsNext);
  }

  function handleReset() {
    setSquares(Array(9).fill(null));
    setXIsNext(true);
  }

  function handleResetAll() {
    setSquares(Array(9).fill(null));
    setXIsNext(true);
    setScores({ X: 0, O: 0 });
  }

  let status;
  if (winner) {
    status = `Jogador ${winner} venceu!`;
  } else if (isDraw) {
    status = 'Empate!';
  } else {
    status = `Vez do jogador: ${xIsNext ? 'X' : 'O'}`;
  }

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Jogo da Velha</h1>

      <div className={styles.scoreboard}>
        <div className={`${styles.scoreCard} ${styles.x}`}>
          <span>X</span>
          <strong>{scores.X}</strong>
        </div>
        <div className={styles.scoreCard}>
          <span>Placar</span>
        </div>
        <div className={`${styles.scoreCard} ${styles.o}`}>
          <span>O</span>
          <strong>{scores.O}</strong>
        </div>
      </div>

      <div className={`${styles.status} ${winner ? styles.winner : ''} ${isDraw ? styles.draw : ''}`}>
        {status}
      </div>

      <div className={styles.board}>
        {squares.map((sq, i) => (
          <Square
            key={i}
            value={sq}
            onClick={() => handleClick(i)}
            highlight={winLine.includes(i)}
          />
        ))}
      </div>

      <div className={styles.actions}>
        <button className={styles.btn} onClick={handleReset}>
          Nova Partida
        </button>
        <button className={`${styles.btn} ${styles.btnSecondary}`} onClick={handleResetAll}>
          Zerar Placar
        </button>
      </div>
    </div>
  );
}

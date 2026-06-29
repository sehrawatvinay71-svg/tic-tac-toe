import React, { useState } from "react";
import "./Board.css";
import Square from "../Square/square";

const Board = () => {
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [isXturn, setIsXTurn] = useState(true);
  const [winner, setWinner] = useState(null);

  const checkWinner = (updatedSquares) => {
    if (
      updatedSquares[0] === updatedSquares[1] &&
      updatedSquares[1] === updatedSquares[2] &&
      updatedSquares[0] != null
    ) {
      if (isXturn) setWinner("x");
      else setWinner("o");
    }
    if (
      updatedSquares[3] === updatedSquares[4] &&
      updatedSquares[4] === updatedSquares[5] &&
      updatedSquares[3] != null
    ) {
      if (isXturn) setWinner("x");
      else setWinner("o");
    }
    if (
      updatedSquares[6] === updatedSquares[7] &&
      updatedSquares[7] === updatedSquares[8] &&
      updatedSquares[6] != null
    ) {
      if (isXturn) setWinner("x");
      else setWinner("o");
    }
    if (
      updatedSquares[0] === updatedSquares[4] &&
      updatedSquares[4] === updatedSquares[8] &&
      updatedSquares[0] != null
    ) {
      if (isXturn) setWinner("x");
      else setWinner("o");
    }
    if (
      updatedSquares[2] === updatedSquares[4] &&
      updatedSquares[4] === updatedSquares[6] &&
      updatedSquares[4] != null
    ) {
      if (isXturn) setWinner("x");
      else setWinner("o");
    }
    if (
      updatedSquares[0] === updatedSquares[3] &&
      updatedSquares[3] === updatedSquares[6] &&
      updatedSquares[0] != null
    ) {
      if (isXturn) setWinner("x");
      else setWinner("o");
    }
    if (
      updatedSquares[1] === updatedSquares[4] &&
      updatedSquares[4] === updatedSquares[7] &&
      updatedSquares[1] != null
    ) {
      if (isXturn) setWinner("x");
      else setWinner("o");
    }
    if (
      updatedSquares[2] === updatedSquares[5] &&
      updatedSquares[5] === updatedSquares[8] &&
      updatedSquares[2] != null
    ) {
      if (isXturn) setWinner("x");
      else setWinner("o");
    }
  };

  const resetGame = () => {
    setSquares(Array(9).fill(null));
    setWinner(false);
  };

  const handleSquareClick = (id) => {
    if (squares[id] !== null) return;

    let updatedSquares = [...squares];
    if (isXturn) {
      updatedSquares[id] = "x";
      setIsXTurn(false);
    } else {
      updatedSquares[id] = "o";
      setIsXTurn(true);
    }
    checkWinner(updatedSquares);
    setSquares(updatedSquares);
  };

  return (
    <div className="game-container">
      <div className="game-header">
        <h1>Tic Tac Toe</h1>

        <p className="turn-text">
          {isXturn ? "Player 1's Turn (X)" : "Player 2's Turn (O)"}
        </p>
      </div>

      <div className="board">
        {squares.map((value, index) => {
          return (
            <Square
              key={index}
              id={index}
              value={value}
              handleClick={handleSquareClick}
            />
          );
        })}
      </div>

      {winner && (
        <div className="winner-overlay">
          <div className="winner-popup">
            <h2>{winner === "x" ? "Player 1 Wins!" : "Player 2 Wins!"}</h2>

            <button onClick={resetGame}>Play Again</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Board;

import React from "react";
import "./square.css";
const Square = ({ id, value, handleClick }) => {
  return (
    <button
      className={`square ${value === "x" ? "square-x" : value === "o" ? "square-o" : ""}`}
      onClick={() => handleClick(id)}
    >
      {value}
    </button>
  );
};

export default Square;

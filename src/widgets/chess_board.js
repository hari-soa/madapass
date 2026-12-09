import { CHESS_BOARD, CHESS_LIGHT, CHESS_DARK, CHESS_CAPTION } from "../styles.js";

const PIECES = { k: "♚", q: "♛", r: "♜", b: "♝", n: "♞", p: "♟" };

export function createChessBoard(placement) {
  const element = document.createElement("div");
  const board = document.createElement("div");
  board.className = CHESS_BOARD;

  placement.split("/").forEach((row, rank) => {
    const squares = [...row].flatMap((symbol) => (/\d/.test(symbol) ? Array(Number(symbol)).fill("") : [symbol]));
    squares.forEach((symbol, file) => {
      const square = document.createElement("span");
      square.className = (rank + file) % 2 === 0 ? CHESS_LIGHT : CHESS_DARK;
      if (symbol) {
        square.textContent = `${PIECES[symbol.toLowerCase()]}︎`;
        const isWhite = symbol === symbol.toUpperCase();
        square.style.color = isWhite ? "#ffffff" : "#000000";
        square.style.textShadow = isWhite ? "0 0 3px #000000" : "none";
      }
      board.appendChild(square);
    });
  });

  const caption = document.createElement("p");
  caption.className = CHESS_CAPTION;
  caption.textContent = "White to move and checkmate in one.";
  element.append(board, caption);
  return element;
}

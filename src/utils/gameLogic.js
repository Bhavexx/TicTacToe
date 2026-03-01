import { WIN_PATTERNS } from "./constants"

// check for winner
export const checkWinner = (boardState) => {
  for (let pattern of WIN_PATTERNS) {
    const [a, b, c] = pattern
    if (boardState[a] && boardState[a] === boardState[b] && boardState[a] === boardState[c]) {
      return { winner: boardState[a], combo: pattern }
    }
  }
  return { winner: null, combo: [] }
}

// check for draw
export const isDraw = (boardState) => {
  return boardState.every(cell => cell !== "") && !checkWinner(boardState).winner
}

// create empty board
export const createEmptyBoard = () => Array(9).fill("")
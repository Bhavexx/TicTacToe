import { useState, useEffect } from 'react'
import { checkWinner, isDraw, createEmptyBoard } from '../utils/gameLogic'
import { getAIMove } from '../utils/aiLogic'
import { GameMode, Difficulty, Symbol } from '../utils/constants'

export const useTicTacToe = () => {
  const [board, setBoard] = useState(createEmptyBoard())
  const [isXNext, setIsXNext] = useState(true)
  const [winner, setWinner] = useState(null)
  const [gameMode, setGameMode] = useState(GameMode.MENU)
  const [difficulty, setDifficulty] = useState(Difficulty.MEDIUM)
  const [scores, setScores] = useState({ x: 0, o: 0, ties: 0 })
  const [winningCombo, setWinningCombo] = useState([])
  const [gameOver, setGameOver] = useState(false)
  const [playerSymbol, setPlayerSymbol] = useState(Symbol.X)
  const aiSymbol = playerSymbol === Symbol.X ? Symbol.O : Symbol.X
  
  const handleMove = (index) => {
    if (board[index] !== "" || gameOver || winner) return
    
    const newBoard = [...board]
    newBoard[index] = isXNext ? Symbol.X : Symbol.O
    setBoard(newBoard)
    
    const result = checkWinner(newBoard)
    
    if (result.winner) {
      setWinner(result.winner)
      setWinningCombo(result.combo)
      setGameOver(true)
      setScores(prev => ({
        ...prev,
        [result.winner]: prev[result.winner] + 1
      }))
    } else if (isDraw(newBoard)) {
      setGameOver(true)
      setScores(prev => ({ ...prev, ties: prev.ties + 1 }))
    } else {
      setIsXNext(!isXNext)
    }
    if(gameMode === GameMode.MULTI && !gameOver){
      setPlayerSymbol(playerSymbol === Symbol.X ? Symbol.O : Symbol.X)
    }
  }


  useEffect(() => {
    if (gameMode !== GameMode.SINGLE || gameOver || winner) return
    const isPlayerTurn = (isXNext && playerSymbol === Symbol.X) || (!isXNext && playerSymbol === Symbol.O)
    if (!isPlayerTurn) {
      const timer = setTimeout(() => {
        const aiMove = getAIMove(board, difficulty, playerSymbol, isXNext)
        if (aiMove !== null) {
          handleMove(aiMove)
        }
      }, 500)
      
      return () => clearTimeout(timer)
    }
  }, [isXNext, gameMode, board, gameOver, difficulty, winner, playerSymbol])


  const resetGame = () => {
    setBoard(createEmptyBoard())
    setWinner(null)
    setWinningCombo([])
    setGameOver(false)
    if (gameMode === GameMode.SINGLE) {
      setIsXNext(true) 
    } else {
      setPlayerSymbol(Symbol.X)
      setIsXNext(true) 
    }
  }

  
  const startGame = (mode, symbol = Symbol.X) => {
    setGameMode(mode)
    setBoard(createEmptyBoard())
    setWinner(null)
    setGameOver(false)
    setScores({ x: 0, o: 0, ties: 0 })
    
    if (mode === GameMode.SINGLE) {
      setPlayerSymbol(symbol)
      setIsXNext(true) 
    } else if (mode === GameMode.MULTI) {
      setPlayerSymbol(Symbol.X) 
      setIsXNext(true) 
    }
  }


  const backToMenu = () => {
    setGameMode(GameMode.MENU)
    setBoard(createEmptyBoard())
    setWinner(null)
    setGameOver(false)
    setScores({ x: 0, o: 0, ties: 0 })
    setPlayerSymbol(Symbol.X)
    setIsXNext(true)
  }

  return {
    board,
    isXNext,
    winner,
    gameMode,
    difficulty,
    scores,
    winningCombo,
    gameOver,
    playerSymbol,
    aiSymbol,
    
    setDifficulty,
    handleMove,
    resetGame,
    startGame,
    backToMenu,
    setGameMode,
    setPlayerSymbol,
  }
}
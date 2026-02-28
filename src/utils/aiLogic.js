import { Symbol, Difficulty, WIN_PATTERNS_BITMASK, POSITION_BITS } from './constants'
import { boardToBitmask, getAvailableMovesArray, wouldWin, findForkMove, getRealisticFirstMove,getRandomMove } from './utils'

export const getAIMove = (board, difficulty, playerSymbol, isXNext) => {
  const { xMask, oMask } = boardToBitmask(board)
  const availableMoves = getAvailableMovesArray(xMask, oMask)
  
  if (availableMoves.length === 0) return null
  const aiSymbol = playerSymbol === Symbol.X ? Symbol.O : Symbol.X
  const isAITurn = isXNext === (aiSymbol === Symbol.X)
  if (!isAITurn) return null
  const isFirstMove = (xMask | oMask) === 0

  switch(difficulty) {
    case Difficulty.EASY:
      return getEasyMove(xMask, oMask, availableMoves, isFirstMove, aiSymbol) 
    case Difficulty.MEDIUM:
      return getMediumMove(xMask, oMask, availableMoves, isFirstMove, aiSymbol)
    case Difficulty.HARD:
      return getHardMove(xMask, oMask, playerSymbol, isFirstMove)
    default:
      return getRandomMove(availableMoves)
  }
}

const getEasyMove = (xMask, oMask, availableMoves, isFirstMove, aiSymbol) => {
  if (isFirstMove && aiSymbol === Symbol.X) {
    return getRealisticFirstMove()
  }
  if (Math.random() < 0.1) {
    for (let move of availableMoves) {
      if (wouldWin(xMask, oMask, move, true)) return move
    }
    for (let move of availableMoves) {
      if (wouldWin(xMask, oMask, move, false)) return move
    }
  }
  
  return getRandomMove(availableMoves)
}

const getMediumMove = (xMask, oMask, availableMoves, isFirstMove, aiSymbol) => {
  if (isFirstMove && aiSymbol === Symbol.X) {
  /*  if (Math.random() < 0.7) {
      const strategicMoves = [4, 0, 2, 6, 8] 
      return strategicMoves[Math.floor(Math.random() * strategicMoves.length)]
    } else {*/
      return getRealisticFirstMove()
    //}
  }
  
  if (Math.random() < 0.9) {
    for (let move of availableMoves) {
      if (wouldWin(xMask, oMask, move, true)) return move
    }
    for (let move of availableMoves) {
      if (wouldWin(xMask, oMask, move, false)) return move
    }
    
    const forkMove = findForkMove(xMask, oMask, true)
    if (forkMove !== null) return forkMove
    
    const blockForkMove = findForkMove(xMask, oMask, false)
    if (blockForkMove !== null) return blockForkMove
  
    if (!(xMask | oMask) & POSITION_BITS[4]) return 4
    
    if (availableMoves.includes(0) || availableMoves.includes(2) || 
        availableMoves.includes(6) || availableMoves.includes(8)) {
      const corners = [0, 2, 6, 8].filter(i => availableMoves.includes(i))
      return corners[Math.floor(Math.random() * corners.length)]
    }
  }
  
  return getRandomMove(availableMoves)
}

const getHardMove = (xMask, oMask, playerSymbol, isFirstMove) => {
  if (isFirstMove) {
   /* if (Math.random() < 0.8) {
      return 4 
    } else {*/
      return getRealisticFirstMove()
    //}
  }
  return getMinimaxMoveBitmask(xMask, oMask, playerSymbol)
}

const getMinimaxMoveBitmask = (xMask, oMask, playerSymbol) => {
  const aiSymbol = playerSymbol === Symbol.X ? Symbol.O : Symbol.X
  const isAIMask = aiSymbol === Symbol.X
  
  let bestScore = -Infinity
  let bestMove = null
  const available = ~(xMask | oMask) & 0b111111111

  for (let i = 0; i < 9; i++) {
    const posBit = POSITION_BITS[i]
    if (!(available & posBit)) continue
    
    const newXMasks = isAIMask ? xMask | posBit : xMask
    const newOMasks = isAIMask ? oMask : oMask | posBit
    
    const score = minimaxBitmask(
      newXMasks, 
      newOMasks, 
      0, 
      false,
      aiSymbol, 
      playerSymbol
    )
    
    if (score > bestScore) {
      bestScore = score
      bestMove = i
    }
  }
  
  return bestMove
}

const minimaxBitmask = (xMask, oMask, depth, isMaximizing, aiSymbol, humanSymbol) => {
  
  for (const pattern of WIN_PATTERNS_BITMASK) {
    if ((xMask & pattern) === pattern) {
      return (aiSymbol === Symbol.X ? 10 - depth : depth - 10)
    }
    if ((oMask & pattern) === pattern) {
      return (aiSymbol === Symbol.O ? 10 - depth : depth - 10)
    }
  }
  
  if ((xMask | oMask) === 0b111111111) return 0

  if (isMaximizing) {
    let bestScore = -Infinity
    const available = ~(xMask | oMask) & 0b111111111
    
    for (let i = 0; i < 9; i++) {
      const posBit = POSITION_BITS[i]
      if (!(available & posBit)) continue
      
      const newXMasks = aiSymbol === Symbol.X ? xMask | posBit : xMask
      const newOMasks = aiSymbol === Symbol.X ? oMask : oMask | posBit
      
      const score = minimaxBitmask(newXMasks, newOMasks, depth + 1, false, aiSymbol, humanSymbol)
      bestScore = Math.max(score, bestScore)
    }
    return bestScore
  } else {
    let bestScore = Infinity
    const available = ~(xMask | oMask) & 0b111111111
    
    for (let i = 0; i < 9; i++) {
      const posBit = POSITION_BITS[i]
      if (!(available & posBit)) continue
      
      const newXMasks = humanSymbol === Symbol.X ? xMask | posBit : xMask
      const newOMasks = humanSymbol === Symbol.X ? oMask : oMask | posBit
      
      const score = minimaxBitmask(newXMasks, newOMasks, depth + 1, true, aiSymbol, humanSymbol)
      bestScore = Math.min(score, bestScore)
    }
    return bestScore
  }
}
import { Symbol, WIN_PATTERNS_BITMASK, POSITION_BITS, FIRST_MOVES } from './constants'

/**
 * so i use it to convert the array to bitmask 
 */
export const boardToBitmask = (board) => {
  let xMask = 0, oMask = 0
  for (let i = 0; i < 9; i++) {
    if (board[i] === Symbol.X) xMask |= POSITION_BITS[i]
    if (board[i] === Symbol.O) oMask |= POSITION_BITS[i]
  }
  return { xMask, oMask }
}

export const getAvailableMovesArray = (xMask, oMask) => {
  const taken = xMask | oMask
  const moves = []
  for (let i = 0; i < 9; i++) {
    if (!(taken & POSITION_BITS[i])) moves.push(i)
  }
  return moves
}

export const getRandomMove = (availableMoves) => {
  return availableMoves[Math.floor(Math.random() * availableMoves.length)]
}


export const wouldWin = (xMask, oMask, position, isAI) => {
  const mask = isAI ? xMask : oMask
  const newMask = mask | POSITION_BITS[position]
  
  for (const pattern of WIN_PATTERNS_BITMASK) {
    if ((newMask & pattern) === pattern) return true
  }
  return false
}

export const findForkMove = (xMask, oMask, isAITurn) => {
  const aiMask = isAITurn ? xMask : oMask
  const opponentMask = isAITurn ? oMask : xMask
  const available = ~(xMask | oMask) & 0b111111111
  
  let bestFork = null
  let maxThreats = 0
  
  for (let i = 0; i < 9; i++) {
    const posBit = POSITION_BITS[i]
    if (!(available & posBit)) continue
    
    let threatCount = 0
    const newAIMask = aiMask | posBit
    
    for (const pattern of WIN_PATTERNS_BITMASK) {
      const aiInPattern = newAIMask & pattern
      const opponentInPattern = opponentMask & pattern
      
      if (aiInPattern && !opponentInPattern) {
        const bitsInPattern = countBits(aiInPattern)
        if (bitsInPattern === 2) {
          threatCount++
        }
      }
    }
    
    if (threatCount > maxThreats) {
      maxThreats = threatCount
      bestFork = i
    }
  }
  
  return maxThreats >= 2 ? bestFork : null
}
const countBits = (n) => {
  let count = 0
  while (n) {
    count += n & 1
    n >>= 1
  }
  return count
}

export const getRealisticFirstMove = () => {
  const rand = Math.random() * 100
  
  if (rand < FIRST_MOVES.CENTER.weight) {
    return FIRST_MOVES.CENTER.position
  }
  
let cumulativeWeight = FIRST_MOVES.CENTER.weight
  for (const corner of FIRST_MOVES.CORNERS) {
    cumulativeWeight += corner.weight
    if (rand < cumulativeWeight) {
      return corner.position
    }
  }
  
  for (const edge of FIRST_MOVES.EDGES) {
    cumulativeWeight += edge.weight
    if (rand < cumulativeWeight) {
      return edge.position
    }
  }
  
  return 4
}

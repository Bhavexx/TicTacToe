
export const GameMode={
    MENU:'menu',
    MODE_SELECT:'mode-select',
    MULTI:'multi',
    SINGLE:'single',
}

export const Difficulty={
    EASY:'easy',
    MEDIUM:'medium',
    HARD:'hard',
    values: () => ['easy', 'medium', 'hard']
}

export const Symbol={
    X:'x',
    O:'o',
    EMPTY:'',
}

export const players={
  SINGLE_PLAYER:' 👤 Single Player',
  MULTI_PLAYER:' 👥 Two Players',
}

// this is the Winning combinations
export const WIN_PATTERNS = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
  [0, 4, 8], [2, 4, 6] // diagonals
]

/**
 * so this is the winning combinations as bitmasks
 * so the ai player will know it clearly what are the winning combinations
 * 0b111000000 means the first row is filled with x
 */

// Win patterns as bitmasks
export const WIN_PATTERNS_BITMASK = [
  0b111000000, // row 0: positions 0,1,2
  0b000111000, // row 1: positions 3,4,5
  0b000000111, // row 2: positions 6,7,8
  0b100100100, // col 0: positions 0,3,6
  0b010010010, // col 1: positions 1,4,7
  0b001001001, // col 2: positions 2,5,8
  0b100010001, // diagonal: positions 0,4,8
  0b001010100  // diagonal: positions 2,4,6
]

// it is a bitmask postion i use it as a look up table to check if a position is taken or not
export const POSITION_BITS = [
  0b000000001, // position 0
  0b000000010, // position 1
  0b000000100, // position 2
  0b000001000, // position 3
  0b000010000, // position 4
  0b000100000, // position 5
  0b001000000, // position 6
  0b010000000, // position 7
  0b100000000  // position 8
]

/*
so this first move option is for the ai player to make a realistic first move 
center is the most common move 
corners are the next most common move 
edges are the least common move 
 */
export const FIRST_MOVES = {
  CENTER: { position: 4, weight: 40 },
  CORNERS: [
    { position: 0, weight: 10 }, // top-left
    { position: 2, weight: 10 }, // top-right
    { position: 6, weight: 10 }, // bottom-left
    { position: 8, weight: 10 }  // bottom-right
  ],
  EDGES: [
    { position: 1, weight: 7 }, // top-middle
    { position: 3, weight: 7 }, // middle-left
    { position: 5, weight: 7 }, // middle-right
    { position: 7, weight: 7 }  // bottom-middle
  ]
}
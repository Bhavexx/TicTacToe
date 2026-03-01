import React from 'react'
import CrossIcon from '../../assets/cross.png'
import CircleIcon from '../../assets/circle.png'
import { GameMode, Difficulty, Symbol } from '../../utils/constants'

const ModeSelect = ({ difficulty, onDifficultyChange, onStartGame, onBack,setPlayerSymbol }) => {
  return (
    <div className="container menu-container">
      <h1 className="title">Choose Your Symbol</h1>
      <div className="menu-card">
        <div className="symbol-select">
          <button 
            className="symbol-btn" 
            onClick={() => {onStartGame(GameMode.SINGLE, Symbol.X);setPlayerSymbol(Symbol.X)}}
          >
            <img src={CrossIcon} alt="X" />
            <span>Play as X (First)</span>
          </button>
          <button 
            className="symbol-btn" 
            onClick={() => {onStartGame(GameMode.SINGLE, Symbol.O);setPlayerSymbol(Symbol.O)}}>
            <img src={CircleIcon} alt="O" />
            <span>Play as O (Second)</span>
          </button>
        </div>
        
        <div className="difficulty-select">
          <h3>Difficulty</h3>
          <div className="difficulty-buttons">
            {Difficulty.values().map(level => (
              <button
                key={level}
                className={`difficulty-btn ${difficulty === level ? 'active' : ''}`}
                onClick={() => onDifficultyChange(level)}
              >
                {level.charAt(0).toUpperCase() + level.slice(1)}
              </button>
            ))}
          </div>
        </div>
        
        <button className="back-btn" onClick={onBack}>← Back</button>
      </div>
    </div>
  )
}

export default ModeSelect
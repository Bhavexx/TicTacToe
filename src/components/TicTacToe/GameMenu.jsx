
import { GameMode,players } from '../../utils/constants'

const GameMenu = ({ onSelectMode }) => {
  return (
    <div className="container menu-container">
      <h1 className="title game-title">🎮 Tic Tac Toe</h1>
      <div className="menu-card">
        <h2>Select Game Mode</h2>
        <div className="menu-buttons">
          <button 
            className="menu-btn single-player" 
            onClick={() => onSelectMode(GameMode.MODE_SELECT)}
          >
            {players.SINGLE_PLAYER} vs AI
          </button>
          <button 
            className="menu-btn multi-player" 
            onClick={() => onSelectMode(GameMode.MULTI)}
          >
            {players.MULTI_PLAYER}
          </button>
        </div>
      </div>
    </div>
  )
}

export default GameMenu

import CrossIcon from '../../assets/cross.png'
import CircleIcon from '../../assets/circle.png'
import { GameMode,Symbol,players } from '../../utils/constants'

const GameHeader = ({ gameMode, difficulty, playerSymbol, aiSymbol, scores, onBack }) => {
  return (
    <>
      <div className="game-header">
        <button className="back-btn small" onClick={onBack}>← Menu</button>
        <h1 className="title">
          {gameMode === GameMode.SINGLE 
            ? (
              <>
                You are <img src={playerSymbol === Symbol.X ? CrossIcon : CircleIcon} className="player-icon" /> vs AI  <img src={aiSymbol === Symbol.X ? CrossIcon : CircleIcon} className="player-icon" />
              </>
            )
            : (
              <>
                Player <img src={playerSymbol === Symbol.X ? CrossIcon : CircleIcon} className="player-icon" />'s Turn
              </>
            )}
        </h1>
        <div className="game-mode-badge">
          {gameMode === GameMode.SINGLE ? players.SINGLE_PLAYER : players.MULTI_PLAYER}
          {gameMode === GameMode.SINGLE && <span className="difficulty-badge">{difficulty}</span>}
        </div>
      </div>

      <div className="score-board">
        <div className="score-card x-score">
          <img src={CrossIcon} alt="X" />
          <span>{scores.x}</span>
        </div>
        <div className="score-card ties">
          <span>Ties</span>
          <span>{scores.ties}</span>
        </div>
        <div className="score-card o-score">
          <img src={CircleIcon} alt="O" />
          <span>{scores.o}</span>
        </div>
      </div>
    </>
  )
}

export default GameHeader

import CrossIcon from '../../assets/cross.png'
import CircleIcon from '../../assets/circle.png'
import { GameMode ,Symbol} from '../../utils/constants'

const GameBoard = ({ board, winningCombo, gameMode, isXNext, playerSymbol, onCellClick }) => {
  return (
    <div className="board">
      {board.map((cell, index) => {
        const isWinning = winningCombo.includes(index)
        return (
          <div
            key={index}
            className={`boxes ${isWinning ? 'winning' : ''} ${cell ? 'filled' : ''}`}
            onClick={() => {
              if (gameMode === GameMode.MULTI) {
                onCellClick(index)   
              } else if (gameMode === GameMode.SINGLE && isXNext === (playerSymbol === Symbol.X)) {
                onCellClick(index)
              }

            }}
          >
            {cell && (
              <img 
                src={cell === Symbol.X ? CrossIcon : CircleIcon} 
                alt={cell.toUpperCase()}
                className={cell === Symbol.X ? 'cross' : 'circle'}
              />
            )}
          </div>
        )
      })}
    </div>
  )
}

export default GameBoard
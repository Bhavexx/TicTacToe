import { useTicTacToe } from '../../hooks/useTicTacToe'
import GameMenu from './GameMenu'
import ModeSelect from './ModeSelect'
import GameHeader from './GameHeader'
import GameBoard from './GameBoard'
import GameOverModal from './GameOverModel'
import { GameMode } from '../../utils/constants'

const TicTacToe = () => {
  const {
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
  } = useTicTacToe()

  if (gameMode === GameMode.MENU) {
    return <GameMenu onSelectMode={(mode) => {
      if (mode === GameMode.MULTI) {
        startGame(GameMode.MULTI)
      } else {
        setGameMode(GameMode.MODE_SELECT)
      }
    }} />
  }

  if (gameMode === GameMode.MODE_SELECT) {
    return (
      <ModeSelect
        difficulty={difficulty}
        onDifficultyChange={setDifficulty}
        onStartGame={startGame}
        onBack={backToMenu}
        setPlayerSymbol={setPlayerSymbol}
      />
    )
  }

  return (
    <div className="container game-container">
      <GameHeader
        gameMode={gameMode}
        difficulty={difficulty}
        playerSymbol={playerSymbol}
        aiSymbol={aiSymbol}
        scores={scores}
        onBack={backToMenu}
      />

      <GameBoard
        board={board}
        winningCombo={winningCombo}
        gameMode={gameMode}
        isXNext={isXNext}
        playerSymbol={playerSymbol}
        onCellClick={handleMove}
      />

      <div className="game-controls">
        <button className="reset" onClick={resetGame}>
          🔄 New Game
        </button>
      </div>

      {gameOver && <GameOverModal onPlayAgain={resetGame} winner={winner} />}
    </div>
  )
}

export default TicTacToe
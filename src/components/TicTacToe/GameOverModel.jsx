
import CrossIcon from '../../assets/cross.png'
import CircleIcon from '../../assets/circle.png'
const GameOverModal = ({ onPlayAgain ,winner}) => {
  return (

    <div className="game-over-overlay">
      <div className="game-over-modal">
        {winner ? <h3>The winner is {winner === 'x' ? <img src={CrossIcon} alt="X"style={{ width: "30px", height: "30px" }} /> :
         <img src={CircleIcon} alt="O" style={{ width: "30px", height: "30px" }} />}</h3> : <h3>Draw!</h3>}
        <button className="reset" onClick={onPlayAgain}>Play Again</button>
      </div>
    </div>
  )
}

export default GameOverModal
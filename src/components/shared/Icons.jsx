
import CircleIcon from '../../assets/circle.png'
import CrossIcon from '../../assets/cross.png'

export const XIcon = ({ className = '', size = 40 }) => (
  <img 
    src={CrossIcon} 
    alt="X" 
    className={`cross-icon ${className}`}
    style={{ width: size, height: size }}
  />
)

export const OIcon = ({ className = '', size = 40 }) => (
  <img 
    src={CircleIcon} 
    alt="O" 
    className={`circle-icon ${className}`}
    style={{ width: size, height: size }}
  />
)

export const PlayerIcon = ({ player, className = '', size = 40 }) => {
  return player === 'x' ? (
    <XIcon className={className} size={size} />
  ) : (
    <OIcon className={className} size={size} />
  )
}

export const GameIcons = {
  X: XIcon,
  O: OIcon,
  Player: PlayerIcon
}

export default GameIcons
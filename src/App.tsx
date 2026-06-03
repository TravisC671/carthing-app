import './App.css'
import Player from './components/player';
import { useTime } from "./hooks/useTime"

function App() {
  const time = useTime();

  return (
    <div className='main-container'>
      <div className="paper-bg"/>
      <h1 className="time-text">{time.time}</h1>
      <h1 className="time-meridiem">{time.meridiem}</h1>
      <Player />
    </div>
  )
}

export default App

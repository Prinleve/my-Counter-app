import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [isActive, setIsActive] = useState(false);


  useEffect(() => {
    let interval = null;

    if (isActive === true) {
      // Create an interval that increments the count every second
      interval = setInterval(() => {
        setCount((prevCount) => prevCount + 1);
      }, 1000);
    } else {
      // Clear interval if counter is stopped
      clearInterval(interval);
    }

    // Cleanup function to clear interval on unmount or when isActive changes
    return () => clearInterval(interval);
  }, [isActive]);


  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Counter App</h1>
      <div className="card count" >
          <h3>count {count} </h3>  
      </div>

      <div className="btn-section">
        <button class="start-btn-section" type="button" onClick={() => setIsActive(true)}>
          Start
        </button>
        <button class="stop-btn-section" type="button" onClick={() => setIsActive(false)}>
          Stop
        </button>
        <button class="reset-btn-section" type="button" onClick={() => {
            setIsActive(false);
            setCount(0);
          }}>Reset</button>
      </div>

    </>
  )
}

export default App

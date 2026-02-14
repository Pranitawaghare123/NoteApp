import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Home from './Components/Home'

// import './index.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    
      <div className='bg-black w-screen h-screen' >
      <Home/>
      </div>
    </>
  )
}

export default App

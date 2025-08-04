import { useState } from 'react'
import './App.css'
import Practice from './components/Practice'
import Description from './components/Description'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Practice/>
      {/* <Description/> */}
    </>
  )
}

export default App

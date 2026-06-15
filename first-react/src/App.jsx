import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Counter from './Counter'

function App() {
  
  function handleClick() {
    alert('Button clicked!')
  }

  const handleClick2 = () => {
    alert('Button clicked!  This is the second button.')
  }

  const handleAdd3 = (num) => {
    const newNum = num + 3
    alert(newNum)

  }



  return (
    <>  
        <div>
          <h1>Get started</h1>
          <Counter></Counter>



          <button onClick={handleClick}>Click me</button>
          <button onClick={handleClick2}>Click me too</button>
          <button onClick={() => handleAdd3(5)}>Add 3 to 5</button>
        </div>      
    </>
  )

}
export default App

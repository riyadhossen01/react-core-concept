import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Counter from './Counter'
import User from './User'
import { Suspense } from 'react'
import Friend from './Friends'

const fetchUser = fetch('https://jsonplaceholder.typicode.com/users')
  .then(res => res.json())

const fetchFriend = async () => {
  const res = await fetch('https://jsonplaceholder.typicode.com/users');
  return res.json();
}

function App() {
  const friendPromise = fetchFriend();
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

          <Suspense fallback={<h3>Loading...</h3>}>
            <User fetchUser={fetchUser}></User>
          </Suspense>

          <Suspense fallback={<h3>Friends List Loading...</h3>}>
            <Friend friendPromise={friendPromise}></Friend>
          </Suspense>

          <Counter></Counter>

          <button onClick={handleClick}>Click me</button>
          <button onClick={handleClick2}>Click me too</button>
          <button onClick={() => handleAdd3(5)}>Add 3 to 5</button>
        </div>      
    </>
  )

}
export default App

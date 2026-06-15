import { useState } from "react"

export default function Counter() {

    const [Count, setCount] = useState(0);

    const counterStyle ={
        border: '2px solid yellow' 
            
    }

  return (
    <div style={counterStyle}>
      <h3>Count : {Count}</h3>
      <button onClick={() => setCount(Count + 2)}>Add</button>

    </div>
  )
}

import { useState } from "react";

const Counter = () => {

  const [count, setCount] = useState(0)

  const increaseTheCount = () => {
    setCount(count + 1)
  }

  const decreaseTheCount = () => {
    setCount(count - 1)
  }

  const reset = () => {
    setCount(0)
  }

  return (
    <div className="counter">
      <h2>React Counter</h2>
      <h1>{count}</h1>
      <button onClick={increaseTheCount}>Increase Me</button>
      <button onClick={decreaseTheCount}>Decrease Me</button>
      <button onClick={reset}>Reset Me</button>




    </div>
  )



}

export default Counter
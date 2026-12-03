
import { useState } from "react";
import "./App.css";

function App() {

  const [count, setCount] = useState(0);

  // Increment
  const increment = () => {
    setCount(count + 1);
  };

  // Decrement
  const decrement = () => {
    setCount(count - 1);
  };

  // Reset
  const reset = () => {
    setCount(0);
  };

  return (
    <div className="app">

      <div className="counter-container">

        <h1>Counter App</h1>
        <p>Manage Your Count Easily</p>

        <div className="counter-display">
          {count}
        </div>

        <div className="buttons">

          <button className="decrement" onClick={decrement}>
            - Decrease
          </button>

          <button className="reset" onClick={reset}>
            Reset
          </button>

          <button className="increment" onClick={increment}>
            + Increase
          </button>

        </div>

        <h4>
          {count === 0
            ? "Start Counting!"
            : count > 0
            ? "Positive Count"
            : "Negative Count"}
        </h4>

      </div>

    </div>
  );
}

export default App;

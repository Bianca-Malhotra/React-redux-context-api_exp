import React, { useContext } from "react";
import "./App.css";
import { CounterContext } from "./context/CounterContext";

function App() {
  const { count, increment, decrement } = useContext(CounterContext);

  return (
    <div className="context-page">
      <div className="context-card">
        <h1 className="context-title">Context API Counter</h1>
        <p className="context-subtitle">Global State using Context</p>

        <div className="context-count">
          {count}
        </div>

        <div className="context-buttons">
          <button className="context-btn add" onClick={increment}>
            + Increment
          </button>
          <button className="context-btn sub" onClick={decrement}>
            − Decrement
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;

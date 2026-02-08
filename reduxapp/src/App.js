import { useSelector, useDispatch } from "react-redux";
import "./App.css";

function App() {
  const count = useSelector(state => state.count);
  const dispatch = useDispatch();

  return (
    <div className="redux-page">
      <div className="redux-card">
        <h1 className="redux-title">Redux Counter</h1>
        <p className="redux-subtitle">Centralized Store</p>

        <div className="redux-count-box">
          {count}
        </div>

        <div className="redux-actions">
          <button
            className="redux-btn increment"
            onClick={() => dispatch({ type: "INCREMENT" })}
          >
            + Increment
          </button>

          <button
            className="redux-btn decrement"
            onClick={() => dispatch({ type: "DECREMENT" })}
          >
            − Decrement
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;

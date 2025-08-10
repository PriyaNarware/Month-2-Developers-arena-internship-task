import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);

  const increment = () => setCount((c) => c + step);
  const decrement = () => setCount((c) => c - step);
  const reset = () => setCount(0);

  const handleStepChange = (e) => {
    const val = Number(e.target.value);
    setStep(Number.isNaN(val) ? 1 : Math.max(1, Math.floor(val)));
  };

  return (
    <div className="card">
      <h1 className="title">React Counter</h1>

      <div className="count-display">{count}</div>

      <div className="controls">
        <button className="btn" onClick={decrement}>-</button>
        <button className="btn primary" onClick={increment}>+</button>
      </div>

      <div className="options">
        <label>
          Step:
          <input
            type="number"
            min="1"
            value={step}
            onChange={handleStepChange}
            className="step-input"
          />
        </label>

        <button className="btn reset" onClick={reset}>Reset</button>
      </div>

      <p className="hint">Tip: change the step to increase/decrease by more than 1</p>
    </div>
  );
}


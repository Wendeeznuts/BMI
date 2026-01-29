import { useState } from "react";
import "./App.css";

export default function App() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [bmi, setBmi] = useState(null);
  const [status, setStatus] = useState("");

  const calculateBMI = () => {
    if (!height || !weight) return;

    const h = height / 100;
    const result = (weight / (h * h)).toFixed(1);
    setBmi(result);

    if (result < 18.5) setStatus("Underweight");
    else if (result < 25) setStatus("Healthy Weight");
    else if (result < 30) setStatus("Overweight");
    else setStatus("Obese");
  };

  const resetForm = () => {
    setHeight("");
    setWeight("");
    setBmi(null);
    setStatus("");
  };

  return (
    <div className="container">
      <header className="header">
        <h1>
          HealthTrack <span>BMI Calculator</span>
        </h1>
      </header>

      <div className="card">
        <div className="calculator">
          <h3>Select Measurement System</h3>

          <input
            type="number"
            placeholder="Height (cm)"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
          />

          <input
            type="number"
            placeholder="Weight (kg)"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
          />

          <button onClick={calculateBMI}>Calculate My BMI</button>
          <button className="reset" onClick={resetForm}>
            Reset
          </button>

          {bmi && (
            <div className="result">
              <h2>{bmi}</h2>
              <p>{status}</p>
            </div>
          )}
        </div>

        <div className="promo">
          <h2>Beyond numbers:</h2>
          <p>Personalize your health journey.</p>
          <button className="promo-btn">Book a Discovery Call →</button>
        </div>
      </div>
    </div>
  );
}

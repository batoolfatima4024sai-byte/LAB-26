import React, { useState } from 'react';

function App() {
  const [features, setFeatures] = useState(["", "", "", ""]);
  const [prediction, setPrediction] = useState(null);

  const handleChange = (index, value) => {
    const newFeatures = [...features];
    newFeatures[index] = value;
    setFeatures(newFeatures);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const response = await fetch('http://localhost:5000/predict', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ features: features.map(Number) })
    });
    const data = await response.json();
    setPrediction(data.prediction);
  };

  return (
    <div style={{ padding: 30 }}>
      <h2>🌼 Iris Flower Predictor (React + Flask)</h2>
      <form onSubmit={handleSubmit}>
        {["Sepal Length", "Sepal Width", "Petal Length", "Petal Width"].map((label, i) => (
          <div key={i}>
            <label>{label}: </label>
            <input
              type="number"
              step="any"
              value={features[i]}
              onChange={(e) => handleChange(i, e.target.value)}
              required
            />
          </div>
        ))}
        <button type="submit" style={{ marginTop: 10 }}>Predict</button>
      </form>
      {prediction !== null && (
        <h3 style={{ marginTop: 20 }}>Prediction: Class {prediction}</h3>
      )}
    </div>
  );
}

export default App;

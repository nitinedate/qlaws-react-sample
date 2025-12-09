import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [items, setItems] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    // Adjust backend URL as per your deployment
    fetch("http://localhost:8000/items")
      .then((res) => res.json())
      .then(setItems)
      .catch((e) => setError(e.message));
  }, []);

  return (
    <div className="App">
      <header className="App-header">
        <h1>QLaws Frontend Sample</h1>
        <p>Simple React app to test CI/CD pipeline.</p>
        {error && <p className="error">Error: {error}</p>}
        <ul>
          {items.map((item) => (
            <li key={item.id}>
              <strong>{item.name}</strong> – {item.description}
            </li>
          ))}
        </ul>
      </header>
    </div>
  );
}

export default App;

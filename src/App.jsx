import "./App.css";
import { useState } from "react";

function App() {
  const [advice, setAdvice] = useState({
    advice: "You have as many hours in a day as the people you admire most.",
    id: 1,
  });
  const [loading, setLoading] = useState(false);

  const handleClick = async () => {
    try {
      setLoading(true);
      const res = await fetch("https://api.adviceslip.com/advice");
      const data = await res.json();

      if (!res.ok) {
        throw new Error("Failed to fetch advice");
      }

      setAdvice(data.slip);
    } catch {
      setAdvice({ advice: "Failed to fetch advice. Please try again.", id: 0 });
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="app">
      <div className="advice-box">
        <span className="advice-number">Advice #{advice.id}</span>

        <p className="advice">{advice.advice}</p>
        <div className="pattern" />
        <button className="btn" onClick={handleClick} disabled={loading}>
          <img className="dice" src="/assets/icon-dice.svg" alt="dice" />
        </button>
      </div>
    </main>
  );
}

export default App;

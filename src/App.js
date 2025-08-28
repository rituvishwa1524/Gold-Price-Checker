import React, { useState } from "react";
import useMetalsAPI from "./hooks/useMetalsAPI";
import MetalCard from "./components/MetalCard";
import "./App.css";

function App() {
  const [apiKey, setApiKey] = useState("");
  const [currency, setCurrency] = useState("USD");
  const [grams, setGrams] = useState(1);

  const { loading, error, rates, date } = useMetalsAPI(apiKey, currency);

 function calcPriceForMetal(metal, grams) {
  if (!rates || !rates[metal]) return null;
  const perOunce = rates[metal]; 
  const perGram = perOunce / 31.1034768;
  return (perGram * grams).toFixed(2); 
}

  return (
    <div className="container">
      <h1>Gold & Silver Price Checker</h1>

      <div className="controls">
        <input
          type="text"
          placeholder="Enter Metals-API Key"
          value={apiKey}
          onChange={(e) => setApiKey(e.target.value)}
        />
        <select value={currency} onChange={(e) => setCurrency(e.target.value)}>
          <option>USD</option>
          <option>INR</option>
          <option>EUR</option>
          <option>GBP</option>
          <option>JPY</option>
        </select>
      </div>

      <div className="controls">
        <label>Convert grams → Price:</label>
        <input
          type="number"
          min="0"
          value={grams}
          onChange={(e) => setGrams(Number(e.target.value))}
        />
        <div>
          Gold: <b>{calcPriceForMetal("XAU", grams)} {currency}</b>
        </div>
        <div>
          Silver: <b>{calcPriceForMetal("XAG", grams)} {currency}</b>
        </div>
      </div>

      {loading && <p>Loading latest rates...</p>}
      {error && <p className="error">Error: {error}</p>}

      <div className="cards">
        {rates && (
          <>
          <MetalCard metal="Gold (XAU)" perOunce={rates.XAU} currency={currency} /> {/* FIX */}
          <MetalCard metal="Silver (XAG)" perOunce={rates.XAG} currency={currency} /> {/* FIX */}
          </>
        )}
      </div>

      {date && <p className="footer">As of: {date}</p>}
    </div>
  );
}

export default App;

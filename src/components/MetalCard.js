import React from "react";

function MetalCard({ metal, perOunce, currency }) {
  const perGram = perOunce / 31.1034768;

  return (
    <div className="card">
      <h3>{metal}</h3>
      <p><b>{perOunce.toFixed(2)} {currency}</b> per troy ounce</p>
      <p><b>{perGram.toFixed(2)} {currency}</b> per gram</p>
    </div>
  );
}

export default MetalCard;

import React, { useState } from "react";


const CoinFlipper = () => {
  const [side, setSide] = useState(""); // "Heads" or "Tails"
  const [count, setCount] = useState(0); // Track flips

  const flipCoin = () => {
    const newSide = Math.random() < 0.5 ? "Heads" : "Tails";
    setSide(newSide);
    setCount(count + 1);
  };

  return (
    <div className="Box">
      <h1>Coin Flipper</h1>
      <div className="coin" style={{ transform: `rotateY(${count * 180}deg)` }}>
        {side === "Heads" ? "🙂" : side === "Tails" ? "🙃" : "🪙"}
      </div>
      <button onClick={flipCoin}>Flip Coin</button>
      <p>Flips: {count}</p>
      <p className="Para">Here Head shows "🙂" and Tail shows "🙃" </p>
    </div>
  );
};

export default CoinFlipper;

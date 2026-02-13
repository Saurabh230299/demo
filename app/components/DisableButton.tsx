import React, { useState } from "react";

export default function DisableButtonAtLimit() {
  const [count, setCount] = useState(0);
  const LIMIT = 5;

  const handleIncrement = () => {
    if (count < LIMIT) {
      setCount(count + 1);
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Count: {count}</h2>

      <button
        onClick={handleIncrement}
        disabled={count >= LIMIT}
        style={{
          padding: "10px 20px",
          cursor: count >= LIMIT ? "not-allowed" : "pointer",
          opacity: count >= LIMIT ? 0.5 : 1,
        }}
      >
        {count >= LIMIT ? "Limit Reached" : "Increment"}
      </button>
    </div>
  );
}

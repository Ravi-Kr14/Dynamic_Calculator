import React, { useState } from "react";

export default function DynamicCalculator() {
  const [input, setInput] = useState("");

  // Handle button click (numbers & operators)
  const handleClick = (value) => {
    setInput((prev) => prev + value);
  };

  // Clear screen
  const clearInput = () => {
    setInput("");
  };

  // Delete last character
  const backspace = () => {
    setInput((prev) => prev.slice(0, -1));
  };

  // Evaluate expression
  const calculateResult = () => {
    try {
      // eslint-disable-next-line no-eval
      setInput(eval(input).toString());
    } catch {
      setInput("Error");
    }
  };

  // Buttons layout (dynamic generation)
  const buttons = [
    "7", "8", "9", "/",
    "4", "5", "6", "*",
    "1", "2", "3", "-",
    "0", ".", "=", "+"
  ];

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h2>Dynamic Calculator</h2>

      {/* Display Screen */}
      <input 
        type="text" 
        value={input} 
        readOnly 
        style={{ width: "250px", height: "40px", textAlign: "right", fontSize: "20px" }} 
      />
      <br /><br />

      {/* Clear & Backspace */}
      <button onClick={clearInput}>C</button>
      <button onClick={backspace}>⌫</button>
      <br /><br />

      {/* Dynamic Buttons */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 60px)", gap: "10px", justifyContent: "center" }}>
        {buttons.map((btn, index) => (
          <button
            key={index}
            onClick={() => btn === "=" ? calculateResult() : handleClick(btn)}
            style={{ height: "50px", fontSize: "18px" }}
          >
            {btn}
          </button>
        ))}
      </div>
    </div>
  );
}

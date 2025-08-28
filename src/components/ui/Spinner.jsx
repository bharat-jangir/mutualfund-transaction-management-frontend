// Spinner.jsx
import React from "react";

function Spinner({ size = "md" }) {
  const sizeClass = size === "lg" ? "w-12 h-12" : "w-6 h-6"; // Adjust size based on prop

  return (
    <div className={`border-t-4 border-blue-600 border-solid rounded-full animate-spin ${sizeClass}`} />
  );
}

export default Spinner;

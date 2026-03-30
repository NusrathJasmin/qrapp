import React from "react";

const Spinner = ({ width = 20, height = 20 }) => {
  const spinnerStyle = {
    width: `${width}px`,
    height: `${height}px`,
    border: "3px solid rgba(255, 255, 255, 0.3)",
    borderTop: "3px solid #000000",
    borderRadius: "50%",
    animation: "spin 1s linear infinite",
  };

  return (
    <div style={spinnerStyle}>
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default Spinner;

import React from "react";

const colorMap = {
  green:  "#22c55e",
  yellow: "#f59e0b",
  red:    "#EF4444",
  blue:   "#4A6CF7",
};

const ProgressBar = ({ percent = 0, color = "blue" }) => {
  const fill = colorMap[color] || colorMap.blue;
  return (
    <div style={{ background: "#E5EAF7", borderRadius: 999, height: 6, overflow: "hidden" }}>
      <div style={{
        width: `${Math.min(percent, 100)}%`,
        height: "100%",
        background: fill,
        borderRadius: 999,
        transition: "width 0.5s ease",
      }} />
    </div>
  );
};

export default ProgressBar;

import React from "react";

const colorMap = {
  green:  ["#22c55e", "#86efac"],
  yellow: ["#f59e0b", "#fcd34d"],
  red:    ["#f43f5e", "#fca5a5"],
  blue:   ["#6366f1", "#a5b4fc"],
};

const ProgressBar = ({ percent = 0, color = "blue" }) => {
  const [from, to] = colorMap[color] || colorMap.blue;
  return (
    <div style={{ background: "#f1f5f9", borderRadius: 999, height: 8, overflow: "hidden" }}>
      <div style={{
        width: `${Math.min(percent, 100)}%`,
        height: "100%",
        background: `linear-gradient(90deg, ${from}, ${to})`,
        borderRadius: 999,
        transition: "width 0.5s ease"
      }} />
    </div>
  );
};

export default ProgressBar;

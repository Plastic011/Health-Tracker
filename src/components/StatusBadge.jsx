import React from "react";

const colorMap = {
  green:  { bg: "#f0fdf4", text: "#15803d", dot: "#22c55e" },
  yellow: { bg: "#fefce8", text: "#a16207", dot: "#eab308" },
  red:    { bg: "#fff1f2", text: "#be123c", dot: "#f43f5e" },
  blue:   { bg: "#eff6ff", text: "#1d4ed8", dot: "#3b82f6" },
};

const StatusBadge = ({ status, color = "green", emoji }) => {
  const c = colorMap[color] || colorMap.green;
  return (
    <span style={{
      background: c.bg, color: c.text,
      borderRadius: 999, padding: "4px 12px",
      fontSize: 12, fontWeight: 600,
      display: "inline-flex", alignItems: "center", gap: 6,
    }}>
      <span style={{ width: 6, height: 6, borderRadius: "50%", background: c.dot, display: "inline-block" }} />
      {emoji && <span style={{ fontSize: 13 }}>{emoji}</span>}
      {status}
    </span>
  );
};

export default StatusBadge;

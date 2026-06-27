import React from "react";

const colorMap = {
  green:  { bg: "#D1FAE5", text: "#065F46", dot: "#059669" },
  yellow: { bg: "#FEF9C3", text: "#92400E", dot: "#D97706" },
  red:    { bg: "#FFE4E4", text: "#9B1C1C", dot: "#EF4444" },
  blue:   { bg: "#EEF2FF", text: "#3730A3", dot: "#4A6CF7" },
};

const StatusBadge = ({ status, color = "green", emoji }) => {
  const c = colorMap[color] || colorMap.green;
  return (
    <span style={{
      background: c.bg, color: c.text,
      borderRadius: 999, padding: "5px 12px",
      fontSize: 12, fontWeight: 700,
      display: "inline-flex", alignItems: "center", gap: 6,
      whiteSpace: "nowrap",
    }}>
      <span style={{ width: 6, height: 6, borderRadius: "50%", background: c.dot, display: "inline-block", flexShrink: 0 }} />
      {emoji && <span style={{ fontSize: 13 }}>{emoji}</span>}
      {status}
    </span>
  );
};

export default StatusBadge;

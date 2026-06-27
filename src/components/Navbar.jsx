import React, { useState } from "react";
import { useHealth } from "../context/HealthContext";

const NAV_ITEMS = [
  { id: "dashboard", label: "Home",        emoji: "🏠" },
  { id: "diabetes",  label: "Blood Sugar", emoji: "🩸" },
  { id: "fitness",   label: "Fitness",     emoji: "🏃" },
  { id: "history",   label: "History",     emoji: "📈" },
];

/* ── Top bar ── */
export const TopBar = () => (
  <div style={{
    background: "rgba(255,255,255,0.72)",
    backdropFilter: "blur(20px)",
    WebkitBackdropFilter: "blur(20px)",
    borderBottom: "1px solid rgba(255,255,255,0.9)",
    padding: "14px 20px",
    position: "sticky", top: 0, zIndex: 100,
    display: "flex", justifyContent: "space-between", alignItems: "center",
  }}>
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <div style={{
        width: 36, height: 36, borderRadius: 10,
        background: "linear-gradient(135deg,#4A6CF7,#7B5CF7)",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 18,
      }}>❤️</div>
      <span style={{ fontSize: 17, fontWeight: 800, color: "#1a1f36" }}>HealthTrack</span>
    </div>
    <div style={{
      width: 36, height: 36, borderRadius: "50%",
      background: "linear-gradient(135deg,#4A6CF7,#7B5CF7)",
      display: "flex", alignItems: "center", justifyContent: "center",
      color: "#fff", fontSize: 13, fontWeight: 700,
    }}>You</div>
  </div>
);

/* ── Bottom navigation ── */
const Navbar = () => {
  const { activePage, setActivePage } = useHealth();

  return (
    <nav style={{
      position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)",
      width: "100%", maxWidth: 520,
      background: "rgba(255,255,255,0.82)",
      backdropFilter: "blur(24px)",
      WebkitBackdropFilter: "blur(24px)",
      borderTop: "1px solid rgba(255,255,255,0.9)",
      padding: "10px 20px 20px",
      display: "flex", justifyContent: "space-around",
      zIndex: 200,
    }}>
      {NAV_ITEMS.map((item) => {
        const active = activePage === item.id;
        return (
          <button key={item.id}
            onClick={() => setActivePage(item.id)}
            style={{
              display: "flex", flexDirection: "column", alignItems: "center", gap: 4,
              cursor: "pointer", padding: "6px 16px", borderRadius: 12, border: "none",
              background: active ? "#4A6CF7" : "transparent",
              color: active ? "#fff" : "#8b93b5",
              transition: "all 0.2s",
              fontFamily: "inherit",
            }}>
            <span style={{ fontSize: 20 }}>{item.emoji}</span>
            <span style={{ fontSize: 10, fontWeight: 600 }}>{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
};

export default Navbar;

import React, { useState } from "react";
import { useHealth } from "../context/HealthContext";

const NAV_ITEMS = [
  { id: "dashboard", label: "Dashboard", icon: "⊞" },
  { id: "diabetes", label: "Blood Sugar", icon: "◉" },
  { id: "fitness", label: "Fitness", icon: "◈" },
  { id: "history", label: "History", icon: "≡" },
];

const Navbar = () => {
  const { activePage, setActivePage } = useHealth();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav style={{
      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      boxShadow: "0 4px 24px rgba(102,126,234,0.25)"
    }} className="sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-5 py-0 flex items-center justify-between h-16">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div style={{
            background: "rgba(255,255,255,0.2)",
            borderRadius: "10px",
            width: 36, height: 36,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 18
          }}>⚡</div>
          <div>
            <p className="text-white font-bold text-base leading-tight">HealthTracker</p>
            <p style={{ color: "rgba(255,255,255,0.65)", fontSize: 11 }}>Diabetes & Fitness</p>
          </div>
        </div>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => setActivePage(item.id)}
                style={activePage === item.id ? {
                  background: "rgba(255,255,255,0.22)",
                  color: "#fff",
                  borderRadius: 10,
                } : {
                  color: "rgba(255,255,255,0.72)",
                  borderRadius: 10,
                }}
                className="px-4 py-2 text-sm font-medium transition-all flex items-center gap-2 hover:bg-white hover:bg-opacity-10"
              >
                <span style={{ fontSize: 13 }}>{item.icon}</span>
                {item.label}
              </button>
            </li>
          ))}
        </ul>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-white p-2 rounded-lg"
          style={{ background: "rgba(255,255,255,0.15)" }}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{ background: "rgba(255,255,255,0.97)", borderTop: "1px solid rgba(255,255,255,0.2)" }}
          className="md:hidden px-4 py-3 space-y-1">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => { setActivePage(item.id); setMenuOpen(false); }}
              style={activePage === item.id ? {
                background: "linear-gradient(135deg, #667eea22, #764ba222)",
                color: "#667eea"
              } : { color: "#475569" }}
              className="w-full text-left px-4 py-3 rounded-xl text-sm font-medium flex items-center gap-3"
            >
              <span>{item.icon}</span>{item.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;

import React, { useState } from "react";
import { useHealth } from "../context/HealthContext";
import { classifySteps } from "../utils/healthUtils";
import Card from "../components/Card";
import StatusBadge from "../components/StatusBadge";
import ProgressBar from "../components/ProgressBar";

const GOALS = [
  { label: "Sedentary",    steps: 3000  },
  { label: "Active",       steps: 7500  },
  { label: "Fitness goal", steps: 10000 },
];
const ACTIVITIES = [
  { name: "Light walk · 30m", steps: 3000 },
  { name: "Brisk walk · 45m", steps: 5000 },
  { name: "Jog · 30m",        steps: 4500 },
  { name: "Run · 30m",         steps: 6000 },
  { name: "Office day",        steps: 2500 },
];
const resBg = {
  green:  "linear-gradient(135deg,#f0fdf4,#dcfce7)",
  yellow: "linear-gradient(135deg,#fefce8,#fef9c3)",
  red:    "linear-gradient(135deg,#fff1f2,#ffe4e6)",
  blue:   "linear-gradient(135deg,#eef2ff,#e0e7ff)",
};

const inp = {
  width: "100%", border: "1.5px solid #dce5f8", borderRadius: 12,
  padding: "13px 15px", fontSize: 16, fontWeight: 700,
  fontFamily: "Inter,sans-serif", color: "#1a1f36",
  background: "rgba(255,255,255,0.85)", outline: "none",
};
const inpSm = { ...inp, fontSize: 14, fontWeight: 500 };

const FitnessTracker = () => {
  const { addFitnessRecord } = useHealth();
  const [steps, setSteps] = useState("");
  const [calories, setCalories] = useState("");
  const [distance, setDistance] = useState("");
  const [note, setNote] = useState("");
  const [result, setResult] = useState(null);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  const handleCheck = () => {
    setError(""); setSaved(false);
    const num = parseInt(steps, 10);
    if (!steps || isNaN(num) || num < 0 || num > 100000) { setError("Enter a valid step count between 0 and 100,000."); return; }
    setResult(classifySteps(num));
  };
  const handleSave = () => {
    if (!result) return;
    addFitnessRecord({ steps: parseInt(steps, 10), calories: calories ? parseFloat(calories) : null, distance: distance ? parseFloat(distance) : null, note, date: new Date().toISOString() });
    setSaved(true);
  };
  const handleReset = () => { setSteps(""); setCalories(""); setDistance(""); setNote(""); setResult(null); setSaved(false); setError(""); };

  const num = parseInt(steps, 10);
  const valid = steps && !isNaN(num);
  const estCal = valid ? Math.round(num * 0.04) : null;

  return (
    <div style={{ padding: "20px 20px 0" }}>
      <div style={{ marginBottom: 22 }}>
        <h1 style={{ fontSize: 22, fontWeight: 800, color: "#1a1f36" }}>Fitness Tracker</h1>
        <p style={{ fontSize: 13, color: "#8b93b5", marginTop: 3 }}>Track your steps and daily activity</p>
      </div>

      {/* Quick add pills */}
      <Card style={{ marginBottom: 14 }}>
        <p style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: ".06em", color: "#8b93b5", marginBottom: 12 }}>Quick add</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {ACTIVITIES.map(a => (
            <button key={a.name} onClick={() => { setSteps(String(a.steps)); setResult(null); setSaved(false); }} style={{
              background: "#EEF2FF", color: "#3730A3", border: "none", borderRadius: 9,
              padding: "7px 13px", fontSize: 12, fontWeight: 600, cursor: "pointer", fontFamily: "inherit",
            }}>{a.name}</button>
          ))}
        </div>
      </Card>

      <Card style={{ marginBottom: 14 }}>
        {/* Steps input */}
        <p style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: ".06em", color: "#8b93b5", marginBottom: 8 }}>Steps taken</p>
        <input type="number" min="0" max="100000" value={steps} placeholder="e.g. 8,500"
          onChange={e => { setSteps(e.target.value); setResult(null); setSaved(false); setError(""); }}
          style={inp} />
        {error && <p style={{ color: "#ef4444", fontSize: 12, marginTop: 5 }}>{error}</p>}

        {/* Goal bars */}
        {valid && (
          <div style={{ marginTop: 16, marginBottom: 8 }}>
            {GOALS.map(g => {
              const pct = Math.min(Math.round((num / g.steps) * 100), 100);
              const c = pct >= 100 ? "green" : pct >= 60 ? "yellow" : "red";
              return (
                <div key={g.label} style={{ marginBottom: 10 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                    <span style={{ fontSize: 12, color: "#64748b" }}>{g.label} ({g.steps.toLocaleString()})</span>
                    <span style={{ fontSize: 12, fontWeight: 700, color: "#1a1f36" }}>{pct}%</span>
                  </div>
                  <ProgressBar percent={pct} color={c} />
                </div>
              );
            })}
          </div>
        )}

        {/* Calories & distance */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 16, marginBottom: 16 }}>
          <div>
            <p style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: ".06em", color: "#8b93b5", marginBottom: 8 }}>
              Calories {estCal && <span style={{ fontWeight: 400, textTransform: "none" }}>~{estCal} est.</span>}
            </p>
            <input type="number" value={calories} placeholder={estCal || "kcal"} onChange={e => setCalories(e.target.value)} style={inpSm} />
          </div>
          <div>
            <p style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: ".06em", color: "#8b93b5", marginBottom: 8 }}>Distance (km)</p>
            <input type="number" step="0.1" value={distance} placeholder="0.0" onChange={e => setDistance(e.target.value)} style={inpSm} />
          </div>
        </div>

        <p style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: ".06em", color: "#8b93b5", marginBottom: 8 }}>Note (optional)</p>
        <input type="text" value={note} placeholder="e.g. Morning jog in the park..." onChange={e => setNote(e.target.value)} style={inpSm} />

        <div style={{ display: "flex", gap: 10, marginTop: 18 }}>
          <button onClick={handleCheck} style={{ background: "#4A6CF7", color: "#fff", border: "none", borderRadius: 12, padding: "13px 24px", fontWeight: 700, cursor: "pointer", fontSize: 14, fontFamily: "inherit" }}>Check Status</button>
          <button onClick={handleReset} style={{ background: "rgba(255,255,255,.85)", color: "#5a6482", border: "1.5px solid #dce5f8", borderRadius: 12, padding: "13px 20px", fontWeight: 600, cursor: "pointer", fontSize: 14, fontFamily: "inherit" }}>Reset</button>
        </div>
      </Card>

      {result && (
        <div style={{ background: resBg[result.color] || resBg.blue, borderRadius: 18, padding: 18, marginBottom: 14 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
            <div>
              <span style={{ fontSize: 28, fontWeight: 800, color: "#1a1f36" }}>{num.toLocaleString()}</span>
              <span style={{ fontSize: 13, color: "#64748b" }}> steps</span>
              {estCal && <p style={{ fontSize: 12, color: "#64748b", marginTop: 3 }}>~{estCal} kcal burned</p>}
            </div>
            <StatusBadge status={result.status} color={result.color} emoji={result.emoji} />
          </div>
          <p style={{ fontSize: 13, color: "#475569", lineHeight: 1.7, marginBottom: 14 }}>{result.advice}</p>
          {!saved
            ? <button onClick={handleSave} style={{ background: "#1a1f36", color: "#fff", border: "none", borderRadius: 10, padding: "10px 20px", fontWeight: 700, cursor: "pointer", fontSize: 13, fontFamily: "inherit" }}>Save record</button>
            : <p style={{ color: "#059669", fontWeight: 700, fontSize: 13 }}>✓ Saved successfully</p>}
        </div>
      )}
    </div>
  );
};

export default FitnessTracker;

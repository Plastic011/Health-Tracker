import React, { useState } from "react";
import { useHealth } from "../context/HealthContext";
import { classifySteps } from "../utils/healthUtils";
import Card from "../components/Card";
import StatusBadge from "../components/StatusBadge";
import ProgressBar from "../components/ProgressBar";

const GOALS = [
  { label: "Sedentary", steps: 3000 },
  { label: "Active", steps: 7500 },
  { label: "Fitness goal", steps: 10000 },
];

const ACTIVITIES = [
  { name: "Light walk · 30 min", steps: 3000 },
  { name: "Brisk walk · 45 min", steps: 5000 },
  { name: "Jog · 30 min", steps: 4500 },
  { name: "Run · 30 min", steps: 6000 },
  { name: "Office day", steps: 2500 },
];

const resultBg = {
  green: "linear-gradient(135deg, #f0fdf4, #dcfce7)",
  yellow: "linear-gradient(135deg, #fefce8, #fef9c3)",
  red: "linear-gradient(135deg, #fff1f2, #ffe4e6)",
  blue: "linear-gradient(135deg, #eef2ff, #e0e7ff)",
};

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
    if (!steps || isNaN(num) || num < 0 || num > 100000) {
      setError("Enter a valid step count between 0 and 100,000.");
      return;
    }
    setResult(classifySteps(num));
  };

  const handleSave = () => {
    if (!result) return;
    addFitnessRecord({
      steps: parseInt(steps, 10),
      calories: calories ? parseFloat(calories) : null,
      distance: distance ? parseFloat(distance) : null,
      note, date: new Date().toISOString(),
    });
    setSaved(true);
  };

  const handleReset = () => { setSteps(""); setCalories(""); setDistance(""); setNote(""); setResult(null); setSaved(false); setError(""); };

  const estCalories = steps && !isNaN(parseInt(steps)) ? Math.round(parseInt(steps) * 0.04) : null;

  const inputStyle = {
    width: "100%", border: "1.5px solid #e2e8f0", borderRadius: 14,
    padding: "13px 16px", fontSize: 15, outline: "none",
    fontFamily: "Inter, sans-serif", color: "#0f172a",
  };

  return (
    <div style={{ maxWidth: 600, margin: "0 auto", padding: "32px 20px" }}>

      {/* Header */}
      <div style={{ marginBottom: 28 }}>
        <h2 style={{ fontSize: 26, fontWeight: 800, color: "#0f172a" }}>Fitness Tracker</h2>
        <p style={{ color: "#94a3b8", fontSize: 14, marginTop: 3 }}>Track your steps and daily activity</p>
      </div>

      {/* Quick add */}
      <Card style={{ marginBottom: 16 }}>
        <p style={{ fontSize: 12, fontWeight: 600, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.07em", marginBottom: 12 }}>Quick add</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {ACTIVITIES.map(a => (
            <button key={a.name} onClick={() => { setSteps(String(a.steps)); setResult(null); setSaved(false); }} style={{
              background: "#eef2ff", color: "#4338ca",
              border: "none", borderRadius: 10,
              padding: "7px 14px", fontSize: 12, fontWeight: 600, cursor: "pointer"
            }}>
              {a.name}
            </button>
          ))}
        </div>
      </Card>

      {/* Input Card */}
      <Card style={{ marginBottom: 16 }}>
        {/* Steps */}
        <p style={{ fontSize: 12, fontWeight: 600, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.07em", marginBottom: 8 }}>Steps taken</p>
        <input type="number" min="0" max="100000" value={steps} placeholder="e.g. 8500"
          onChange={e => { setSteps(e.target.value); setResult(null); setSaved(false); setError(""); }}
          style={{ ...inputStyle, fontSize: 22, fontWeight: 700, marginBottom: 4 }} />
        {error && <p style={{ color: "#f43f5e", fontSize: 12, marginBottom: 8 }}>{error}</p>}

        {/* Goal progress */}
        {steps && !isNaN(parseInt(steps)) && (
          <div style={{ marginTop: 16, marginBottom: 8 }}>
            {GOALS.map(g => {
              const pct = Math.min(Math.round((parseInt(steps) / g.steps) * 100), 100);
              const c = pct >= 100 ? "green" : pct >= 60 ? "yellow" : "red";
              return (
                <div key={g.label} style={{ marginBottom: 10 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                    <span style={{ fontSize: 12, color: "#64748b" }}>{g.label} ({g.steps.toLocaleString()} steps)</span>
                    <span style={{ fontSize: 12, fontWeight: 600, color: "#0f172a" }}>{pct}%</span>
                  </div>
                  <ProgressBar percent={pct} color={c} />
                </div>
              );
            })}
          </div>
        )}

        {/* Calories & Distance */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 16 }}>
          <div>
            <p style={{ fontSize: 12, fontWeight: 600, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.07em", marginBottom: 8 }}>
              Calories {estCalories && <span style={{ fontWeight: 400, textTransform: "none", letterSpacing: 0 }}>~{estCalories} est.</span>}
            </p>
            <input type="number" value={calories} placeholder={estCalories || "kcal"}
              onChange={e => setCalories(e.target.value)} style={{ ...inputStyle, fontSize: 14 }} />
          </div>
          <div>
            <p style={{ fontSize: 12, fontWeight: 600, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.07em", marginBottom: 8 }}>Distance (km)</p>
            <input type="number" step="0.1" value={distance} placeholder="0.0"
              onChange={e => setDistance(e.target.value)} style={{ ...inputStyle, fontSize: 14 }} />
          </div>
        </div>

        {/* Note */}
        <p style={{ fontSize: 12, fontWeight: 600, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.07em", margin: "16px 0 8px" }}>Note (optional)</p>
        <input type="text" value={note} placeholder="e.g. Morning jog in the park..."
          onChange={e => setNote(e.target.value)} style={inputStyle} />

        {/* Actions */}
        <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
          <button onClick={handleCheck} style={{
            background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
            color: "#fff", border: "none", borderRadius: 12,
            padding: "12px 24px", fontWeight: 700, cursor: "pointer", fontSize: 14
          }}>Check Status</button>
          <button onClick={handleReset} style={{
            background: "#f8faff", color: "#64748b",
            border: "1.5px solid #e2e8f0", borderRadius: 12,
            padding: "12px 20px", fontWeight: 600, cursor: "pointer", fontSize: 14
          }}>Reset</button>
        </div>
      </Card>

      {/* Result */}
      {result && (
        <Card style={{ background: resultBg[result.color] || resultBg.blue, border: "none", marginBottom: 16 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
            <div>
              <p style={{ fontSize: 28, fontWeight: 800, color: "#0f172a" }}>{parseInt(steps).toLocaleString()} <span style={{ fontSize: 14, fontWeight: 400, color: "#64748b" }}>steps</span></p>
              {estCalories && <p style={{ fontSize: 12, color: "#64748b", marginTop: 2 }}>~{estCalories} kcal burned</p>}
            </div>
            <StatusBadge status={result.status} color={result.color} emoji={result.emoji} />
          </div>
          <p style={{ fontSize: 13, color: "#475569", lineHeight: 1.7, marginBottom: 16 }}>{result.advice}</p>
          {!saved ? (
            <button onClick={handleSave} style={{
              background: "#0f172a", color: "#fff", border: "none",
              borderRadius: 10, padding: "10px 20px", fontWeight: 600,
              cursor: "pointer", fontSize: 13
            }}>Save record</button>
          ) : (
            <p style={{ color: "#16a34a", fontWeight: 600, fontSize: 13 }}>✓ Saved successfully</p>
          )}
        </Card>
      )}
    </div>
  );
};

export default FitnessTracker;

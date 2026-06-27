import React, { useState } from "react";
import { useHealth } from "../context/HealthContext";
import { classifySugar } from "../utils/healthUtils";
import Card from "../components/Card";
import StatusBadge from "../components/StatusBadge";

const REFERENCE = [
  { label: "Fasting — Normal", range: "70–99 mg/dL", status: "Normal", color: "green" },
  { label: "Fasting — Prediabetes", range: "100–125 mg/dL", status: "Borderline", color: "yellow" },
  { label: "Fasting — Diabetes", range: "126+ mg/dL", status: "High", color: "red" },
  { label: "Post-meal — Normal", range: "< 140 mg/dL", status: "Normal", color: "green" },
  { label: "Post-meal — High", range: "> 200 mg/dL", status: "High", color: "red" },
  { label: "Hypoglycemia", range: "< 70 mg/dL", status: "Low", color: "yellow" },
];

const resultBg = {
  green: "linear-gradient(135deg, #f0fdf4, #dcfce7)",
  yellow: "linear-gradient(135deg, #fefce8, #fef9c3)",
  red: "linear-gradient(135deg, #fff1f2, #ffe4e6)",
};

const DiabetesTracker = () => {
  const { addSugarRecord } = useHealth();
  const [value, setValue] = useState("");
  const [note, setNote] = useState("");
  const [type, setType] = useState("fasting");
  const [result, setResult] = useState(null);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  const handleCheck = () => {
    setError(""); setSaved(false);
    const num = parseFloat(value);
    if (!value || isNaN(num) || num <= 0 || num > 600) {
      setError("Enter a valid value between 1 and 600 mg/dL.");
      return;
    }
    setResult(classifySugar(num));
  };

  const handleSave = () => {
    if (!result) return;
    addSugarRecord({ value: parseFloat(value), type, note, date: new Date().toISOString() });
    setSaved(true);
  };

  const handleReset = () => { setValue(""); setNote(""); setType("fasting"); setResult(null); setSaved(false); setError(""); };

  const inputStyle = {
    width: "100%", border: "1.5px solid #e2e8f0", borderRadius: 14,
    padding: "13px 16px", fontSize: 15, outline: "none",
    fontFamily: "Inter, sans-serif", color: "#0f172a",
    transition: "border-color 0.2s"
  };

  return (
    <div style={{ maxWidth: 600, margin: "0 auto", padding: "32px 20px" }}>

      {/* Header */}
      <div style={{ marginBottom: 28 }}>
        <h2 style={{ fontSize: 26, fontWeight: 800, color: "#0f172a" }}>Blood Sugar</h2>
        <p style={{ color: "#94a3b8", fontSize: 14, marginTop: 3 }}>Log and classify your glucose readings</p>
      </div>

      {/* Input Card */}
      <Card style={{ marginBottom: 16 }}>
        {/* Type selector */}
        <p style={{ fontSize: 12, fontWeight: 600, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.07em", marginBottom: 10 }}>Measurement type</p>
        <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
          {["fasting", "post-meal", "random"].map(t => (
            <button key={t} onClick={() => setType(t)} style={{
              padding: "8px 16px", borderRadius: 10, fontSize: 13, fontWeight: 600,
              border: type === t ? "none" : "1.5px solid #e2e8f0",
              background: type === t ? "linear-gradient(135deg, #f43f5e, #fb7185)" : "#fff",
              color: type === t ? "#fff" : "#64748b", cursor: "pointer"
            }}>
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>

        {/* Value input */}
        <p style={{ fontSize: 12, fontWeight: 600, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.07em", marginBottom: 8 }}>Blood sugar level (mg/dL)</p>
        <input
          type="number" min="1" max="600" value={value} placeholder="e.g. 95"
          onChange={e => { setValue(e.target.value); setResult(null); setSaved(false); setError(""); }}
          style={{ ...inputStyle, fontSize: 22, fontWeight: 700, marginBottom: 4 }}
        />
        {error && <p style={{ color: "#f43f5e", fontSize: 12, marginBottom: 8 }}>{error}</p>}

        {/* Note */}
        <p style={{ fontSize: 12, fontWeight: 600, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.07em", margin: "16px 0 8px" }}>Note (optional)</p>
        <input type="text" value={note} placeholder="e.g. Before breakfast..."
          onChange={e => setNote(e.target.value)} style={inputStyle} />

        {/* Actions */}
        <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
          <button onClick={handleCheck} style={{
            background: "linear-gradient(135deg, #f43f5e, #fb7185)",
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
        <Card style={{ background: resultBg[result.color], border: "none", marginBottom: 16 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
            <div>
              <p style={{ fontSize: 28, fontWeight: 800, color: "#0f172a" }}>{value} <span style={{ fontSize: 14, fontWeight: 400, color: "#64748b" }}>mg/dL</span></p>
              <p style={{ fontSize: 12, color: "#64748b", marginTop: 2 }}>{type} reading</p>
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

      {/* Reference */}
      <Card>
        <p style={{ fontWeight: 700, fontSize: 15, color: "#0f172a", marginBottom: 16 }}>Reference Guide</p>
        <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
          {REFERENCE.map((r, i) => (
            <div key={i} style={{
              display: "flex", justifyContent: "space-between", alignItems: "center",
              padding: "11px 0",
              borderBottom: i < REFERENCE.length - 1 ? "1px solid #f1f5f9" : "none"
            }}>
              <span style={{ fontSize: 13, color: "#475569" }}>{r.label}</span>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ fontSize: 12, color: "#64748b", fontWeight: 500 }}>{r.range}</span>
                <StatusBadge status={r.status} color={r.color} />
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default DiabetesTracker;

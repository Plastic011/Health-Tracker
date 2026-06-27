import React, { useState } from "react";
import { useHealth } from "../context/HealthContext";
import { classifySugar } from "../utils/healthUtils";
import Card from "../components/Card";
import StatusBadge from "../components/StatusBadge";

const REFERENCE = [
  { label: "Fasting — Normal",     range: "70–99 mg/dL",  status: "Normal",    color: "green" },
  { label: "Fasting — Prediabetes",range: "100–125 mg/dL",status: "Borderline",color: "yellow" },
  { label: "Fasting — Diabetes",   range: "126+ mg/dL",   status: "High",      color: "red" },
  { label: "Post-meal — Normal",   range: "< 140 mg/dL",  status: "Normal",    color: "green" },
  { label: "Post-meal — High",     range: "> 200 mg/dL",  status: "High",      color: "red" },
  { label: "Hypoglycemia",         range: "< 70 mg/dL",   status: "Low",       color: "yellow" },
];

const resBg = {
  green:  "linear-gradient(135deg,#f0fdf4,#dcfce7)",
  yellow: "linear-gradient(135deg,#fefce8,#fef9c3)",
  red:    "linear-gradient(135deg,#fff1f2,#ffe4e6)",
};

const inp = {
  width: "100%", border: "1.5px solid #dce5f8", borderRadius: 12,
  padding: "13px 15px", fontSize: 16, fontWeight: 700,
  fontFamily: "Inter,sans-serif", color: "#1a1f36",
  background: "rgba(255,255,255,0.85)", outline: "none",
};
const inpSm = { ...inp, fontSize: 14, fontWeight: 500 };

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
    if (!value || isNaN(num) || num <= 0 || num > 600) { setError("Enter a valid value between 1 and 600 mg/dL."); return; }
    setResult(classifySugar(num));
  };
  const handleSave = () => {
    if (!result) return;
    addSugarRecord({ value: parseFloat(value), type, note, date: new Date().toISOString() });
    setSaved(true);
  };
  const handleReset = () => { setValue(""); setNote(""); setType("fasting"); setResult(null); setSaved(false); setError(""); };

  return (
    <div style={{ padding: "20px 20px 0" }}>
      <div style={{ marginBottom: 22 }}>
        <h1 style={{ fontSize: 22, fontWeight: 800, color: "#1a1f36" }}>Blood Sugar</h1>
        <p style={{ fontSize: 13, color: "#8b93b5", marginTop: 3 }}>Log and classify your glucose readings</p>
      </div>

      <Card style={{ marginBottom: 14 }}>
        {/* Type selector */}
        <p style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: ".06em", color: "#8b93b5", marginBottom: 10 }}>Measurement type</p>
        <div style={{ display: "flex", gap: 8, marginBottom: 18 }}>
          {["fasting", "post-meal", "random"].map(t => (
            <button key={t} onClick={() => setType(t)} style={{
              flex: 1, padding: "9px 0", borderRadius: 10, border: "1.5px solid",
              borderColor: type === t ? "#4A6CF7" : "#dce5f8",
              background: type === t ? "#4A6CF7" : "#fff",
              color: type === t ? "#fff" : "#5a6482",
              fontSize: 12, fontWeight: 600, cursor: "pointer", fontFamily: "inherit",
              transition: "all .2s",
            }}>
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>

        {/* Value */}
        <p style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: ".06em", color: "#8b93b5", marginBottom: 8 }}>Blood sugar level (mg/dL)</p>
        <input type="number" min="1" max="600" value={value} placeholder="e.g. 95"
          onChange={e => { setValue(e.target.value); setResult(null); setSaved(false); setError(""); }}
          style={inp} />
        {error && <p style={{ color: "#ef4444", fontSize: 12, marginTop: 5 }}>{error}</p>}

        {/* Note */}
        <p style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: ".06em", color: "#8b93b5", margin: "16px 0 8px" }}>Note (optional)</p>
        <input type="text" value={note} placeholder="e.g. Before breakfast..."
          onChange={e => setNote(e.target.value)} style={inpSm} />

        <div style={{ display: "flex", gap: 10, marginTop: 18 }}>
          <button onClick={handleCheck} style={{ background: "#4A6CF7", color: "#fff", border: "none", borderRadius: 12, padding: "13px 24px", fontWeight: 700, cursor: "pointer", fontSize: 14, fontFamily: "inherit" }}>Check Status</button>
          <button onClick={handleReset} style={{ background: "rgba(255,255,255,.85)", color: "#5a6482", border: "1.5px solid #dce5f8", borderRadius: 12, padding: "13px 20px", fontWeight: 600, cursor: "pointer", fontSize: 14, fontFamily: "inherit" }}>Reset</button>
        </div>
      </Card>

      {result && (
        <div style={{ background: resBg[result.color] || resBg.green, borderRadius: 18, padding: 18, marginBottom: 14 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
            <div>
              <span style={{ fontSize: 28, fontWeight: 800, color: "#1a1f36" }}>{value}</span>
              <span style={{ fontSize: 13, color: "#64748b" }}> mg/dL</span>
              <p style={{ fontSize: 12, color: "#64748b", marginTop: 3 }}>{type} reading</p>
            </div>
            <StatusBadge status={result.status} color={result.color} emoji={result.emoji} />
          </div>
          <p style={{ fontSize: 13, color: "#475569", lineHeight: 1.7, marginBottom: 14 }}>{result.advice}</p>
          {!saved
            ? <button onClick={handleSave} style={{ background: "#1a1f36", color: "#fff", border: "none", borderRadius: 10, padding: "10px 20px", fontWeight: 700, cursor: "pointer", fontSize: 13, fontFamily: "inherit" }}>Save record</button>
            : <p style={{ color: "#059669", fontWeight: 700, fontSize: 13 }}>✓ Saved successfully</p>}
        </div>
      )}

      <Card>
        <p style={{ fontWeight: 700, fontSize: 15, color: "#1a1f36", marginBottom: 14 }}>Reference Guide</p>
        {REFERENCE.map((r, i) => (
          <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: i < REFERENCE.length - 1 ? "1px solid #EEF2FF" : "none" }}>
            <span style={{ fontSize: 13, color: "#475569" }}>{r.label}</span>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ fontSize: 12, color: "#8b93b5", fontWeight: 500 }}>{r.range}</span>
              <StatusBadge status={r.status} color={r.color} />
            </div>
          </div>
        ))}
      </Card>
    </div>
  );
};

export default DiabetesTracker;

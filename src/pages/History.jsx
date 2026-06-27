import React from "react";
import { useHealth } from "../context/HealthContext";
import Card from "../components/Card";
import StatusBadge from "../components/StatusBadge";
import { classifySugar, classifySteps, formatDate } from "../utils/healthUtils";

const History = () => {
  const { sugarRecords, fitnessRecords } = useHealth();

  return (
    <div style={{ maxWidth: 700, margin: "0 auto", padding: "32px 20px" }}>
      <div style={{ marginBottom: 28 }}>
        <h2 style={{ fontSize: 26, fontWeight: 800, color: "#0f172a" }}>History</h2>
        <p style={{ color: "#94a3b8", fontSize: 14, marginTop: 3 }}>All your logged readings in one place</p>
      </div>

      {/* Sugar */}
      <Card style={{ marginBottom: 16 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <p style={{ fontWeight: 700, fontSize: 15, color: "#0f172a" }}>Blood Sugar</p>
          <span style={{ background: "#fff1f2", color: "#f43f5e", borderRadius: 8, padding: "4px 10px", fontSize: 12, fontWeight: 600 }}>
            {sugarRecords.length} records
          </span>
        </div>
        {sugarRecords.length === 0 ? (
          <p style={{ color: "#94a3b8", fontSize: 13, textAlign: "center", padding: "24px 0" }}>No readings logged yet.</p>
        ) : sugarRecords.map((r, i) => {
          const res = classifySugar(r.value);
          return (
            <div key={i} style={{
              display: "flex", justifyContent: "space-between", alignItems: "center",
              padding: "12px 0", borderBottom: i < sugarRecords.length - 1 ? "1px solid #f1f5f9" : "none",
              gap: 12, flexWrap: "wrap"
            }}>
              <div>
                <p style={{ fontWeight: 700, fontSize: 16, color: "#0f172a" }}>{r.value} <span style={{ fontWeight: 400, fontSize: 12, color: "#94a3b8" }}>mg/dL</span></p>
                <p style={{ fontSize: 12, color: "#94a3b8", marginTop: 2 }}>{formatDate(r.date)} · {r.type}</p>
                {r.note && <p style={{ fontSize: 12, color: "#64748b", marginTop: 2, fontStyle: "italic" }}>"{r.note}"</p>}
              </div>
              {res && <StatusBadge status={res.status} color={res.color} emoji={res.emoji} />}
            </div>
          );
        })}
      </Card>

      {/* Fitness */}
      <Card>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <p style={{ fontWeight: 700, fontSize: 15, color: "#0f172a" }}>Fitness</p>
          <span style={{ background: "#eef2ff", color: "#6366f1", borderRadius: 8, padding: "4px 10px", fontSize: 12, fontWeight: 600 }}>
            {fitnessRecords.length} records
          </span>
        </div>
        {fitnessRecords.length === 0 ? (
          <p style={{ color: "#94a3b8", fontSize: 13, textAlign: "center", padding: "24px 0" }}>No activity logged yet.</p>
        ) : fitnessRecords.map((r, i) => {
          const res = classifySteps(r.steps);
          return (
            <div key={i} style={{
              display: "flex", justifyContent: "space-between", alignItems: "center",
              padding: "12px 0", borderBottom: i < fitnessRecords.length - 1 ? "1px solid #f1f5f9" : "none",
              gap: 12, flexWrap: "wrap"
            }}>
              <div>
                <p style={{ fontWeight: 700, fontSize: 16, color: "#0f172a" }}>{r.steps.toLocaleString()} <span style={{ fontWeight: 400, fontSize: 12, color: "#94a3b8" }}>steps</span></p>
                <p style={{ fontSize: 12, color: "#94a3b8", marginTop: 2 }}>
                  {formatDate(r.date)}{r.calories ? ` · ${r.calories} kcal` : ""}{r.distance ? ` · ${r.distance} km` : ""}
                </p>
                {r.note && <p style={{ fontSize: 12, color: "#64748b", marginTop: 2, fontStyle: "italic" }}>"{r.note}"</p>}
              </div>
              {res && <StatusBadge status={res.status} color={res.color} emoji={res.emoji} />}
            </div>
          );
        })}
      </Card>
    </div>
  );
};

export default History;

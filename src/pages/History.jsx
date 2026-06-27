import React from "react";
import { useHealth } from "../context/HealthContext";
import Card from "../components/Card";
import StatusBadge from "../components/StatusBadge";
import { classifySugar, classifySteps, formatDate } from "../utils/healthUtils";

const History = () => {
  const { sugarRecords, fitnessRecords } = useHealth();

  return (
    <div style={{ padding: "20px 20px 0" }}>
      <div style={{ marginBottom: 22 }}>
        <h1 style={{ fontSize: 22, fontWeight: 800, color: "#1a1f36" }}>History</h1>
        <p style={{ fontSize: 13, color: "#8b93b5", marginTop: 3 }}>All your logged readings in one place</p>
      </div>

      <Card style={{ marginBottom: 14 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
          <p style={{ fontWeight: 700, fontSize: 15, color: "#1a1f36" }}>Blood Sugar</p>
          <span style={{ background: "#fff1f2", color: "#f43f5e", borderRadius: 8, padding: "4px 10px", fontSize: 12, fontWeight: 700 }}>
            {sugarRecords.length} records
          </span>
        </div>
        {sugarRecords.length === 0
          ? <p style={{ color: "#8b93b5", fontSize: 13, textAlign: "center", padding: "20px 0" }}>No readings logged yet.</p>
          : sugarRecords.map((r, i) => {
            const res = classifySugar(r.value);
            return (
              <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0", borderBottom: i < sugarRecords.length - 1 ? "1px solid #EEF2FF" : "none", gap: 12, flexWrap: "wrap" }}>
                <div>
                  <p style={{ fontWeight: 800, fontSize: 16, color: "#1a1f36" }}>{r.value} <span style={{ fontWeight: 400, fontSize: 12, color: "#8b93b5" }}>mg/dL</span></p>
                  <p style={{ fontSize: 12, color: "#8b93b5", marginTop: 2 }}>{formatDate(r.date)} · {r.type}</p>
                  {r.note && <p style={{ fontSize: 12, color: "#64748b", marginTop: 2, fontStyle: "italic" }}>"{r.note}"</p>}
                </div>
                {res && <StatusBadge status={res.status} color={res.color} emoji={res.emoji} />}
              </div>
            );
          })}
      </Card>

      <Card>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
          <p style={{ fontWeight: 700, fontSize: 15, color: "#1a1f36" }}>Fitness</p>
          <span style={{ background: "#EEF2FF", color: "#4A6CF7", borderRadius: 8, padding: "4px 10px", fontSize: 12, fontWeight: 700 }}>
            {fitnessRecords.length} records
          </span>
        </div>
        {fitnessRecords.length === 0
          ? <p style={{ color: "#8b93b5", fontSize: 13, textAlign: "center", padding: "20px 0" }}>No activity logged yet.</p>
          : fitnessRecords.map((r, i) => {
            const res = classifySteps(r.steps);
            return (
              <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0", borderBottom: i < fitnessRecords.length - 1 ? "1px solid #EEF2FF" : "none", gap: 12, flexWrap: "wrap" }}>
                <div>
                  <p style={{ fontWeight: 800, fontSize: 16, color: "#1a1f36" }}>{r.steps.toLocaleString()} <span style={{ fontWeight: 400, fontSize: 12, color: "#8b93b5" }}>steps</span></p>
                  <p style={{ fontSize: 12, color: "#8b93b5", marginTop: 2 }}>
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

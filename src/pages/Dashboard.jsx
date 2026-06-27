import React from "react";
import { useHealth } from "../context/HealthContext";
import Card from "../components/Card";
import StatusBadge from "../components/StatusBadge";
import ProgressBar from "../components/ProgressBar";
import { classifySugar, classifySteps, getOverallHealth, formatDate } from "../utils/healthUtils";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const StatCard = ({ label, value, unit, icon, gradient, sub, badge }) => (
  <div style={{
    background: gradient,
    borderRadius: 20,
    padding: "22px 24px",
    color: "#fff",
    position: "relative",
    overflow: "hidden",
  }}>
    <div style={{ position: "absolute", right: 16, top: 16, fontSize: 28, opacity: 0.25 }}>{icon}</div>
    <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.08em", opacity: 0.8, textTransform: "uppercase" }}>{label}</p>
    <p style={{ fontSize: 34, fontWeight: 800, marginTop: 6, lineHeight: 1 }}>
      {value} {unit && <span style={{ fontSize: 14, fontWeight: 400, opacity: 0.75 }}>{unit}</span>}
    </p>
    {sub && <p style={{ fontSize: 11, opacity: 0.7, marginTop: 4 }}>{sub}</p>}
    {badge && <div style={{ marginTop: 10 }}>{badge}</div>}
  </div>
);

const Dashboard = () => {
  const { sugarRecords, fitnessRecords, setActivePage, resetAllData } = useHealth();

  const latestSugar = sugarRecords[0] || null;
  const latestFitness = fitnessRecords[0] || null;
  const sugarResult = latestSugar ? classifySugar(latestSugar.value) : null;
  const fitnessResult = latestFitness ? classifySteps(latestFitness.steps) : null;
  const overall = sugarResult && fitnessResult ? getOverallHealth(sugarResult.status, fitnessResult.status) : null;

  const chartData = sugarRecords.slice(0, 7).reverse().map((r, i) => ({
    name: `#${i + 1}`, sugar: r.value, date: formatDate(r.date),
  }));
  const fitnessChart = fitnessRecords.slice(0, 7).reverse().map((r, i) => ({
    name: `#${i + 1}`, steps: r.steps, date: formatDate(r.date),
  }));

  const hasData = latestSugar || latestFitness;

  return (
    <div style={{ maxWidth: 860, margin: "0 auto", padding: "32px 20px" }}>

      {/* Header */}
      <div style={{ marginBottom: 28, display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div>
          <h2 style={{ fontSize: 26, fontWeight: 800, color: "#0f172a" }}>Good day 👋</h2>
          <p style={{ color: "#94a3b8", fontSize: 14, marginTop: 3 }}>Here's your health snapshot</p>
        </div>
        {hasData && (
          <button onClick={() => { if (window.confirm("Clear all health data?")) resetAllData(); }}
            style={{ fontSize: 12, color: "#f43f5e", background: "#fff1f2", border: "none",
              borderRadius: 10, padding: "8px 14px", cursor: "pointer", fontWeight: 500 }}>
            Clear data
          </button>
        )}
      </div>

      {/* Empty state */}
      {!hasData && (
        <Card style={{ textAlign: "center", padding: "56px 24px" }}>
          <div style={{ fontSize: 52, marginBottom: 16 }}>📋</div>
          <h3 style={{ fontSize: 20, fontWeight: 700, color: "#0f172a", marginBottom: 8 }}>Nothing logged yet</h3>
          <p style={{ color: "#94a3b8", marginBottom: 28, fontSize: 14 }}>Start tracking your blood sugar or daily steps.</p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <button onClick={() => setActivePage("diabetes")} style={{
              background: "linear-gradient(135deg, #f43f5e, #fb7185)",
              color: "#fff", border: "none", borderRadius: 12, padding: "12px 24px",
              fontWeight: 600, cursor: "pointer", fontSize: 14
            }}>🩸 Log Blood Sugar</button>
            <button onClick={() => setActivePage("fitness")} style={{
              background: "linear-gradient(135deg, #6366f1, #818cf8)",
              color: "#fff", border: "none", borderRadius: 12, padding: "12px 24px",
              fontWeight: 600, cursor: "pointer", fontSize: 14
            }}>🏃 Log Steps</button>
          </div>
        </Card>
      )}

      {hasData && (
        <>
          {/* Stat Cards */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16, marginBottom: 20 }}>
            <StatCard
              label="Blood Sugar"
              value={latestSugar ? latestSugar.value : "—"}
              unit={latestSugar ? "mg/dL" : ""}
              icon="🩸"
              gradient="linear-gradient(135deg, #f43f5e 0%, #fb923c 100%)"
              sub={latestSugar ? formatDate(latestSugar.date) : "No reading yet"}
            />
            <StatCard
              label="Steps Today"
              value={latestFitness ? latestFitness.steps.toLocaleString() : "—"}
              icon="👟"
              gradient="linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)"
              sub={latestFitness ? formatDate(latestFitness.date) : "No steps yet"}
            />
            <StatCard
              label="Overall Health"
              value={overall ? overall.label : "—"}
              icon="💪"
              gradient="linear-gradient(135deg, #0ea5e9 0%, #6366f1 100%)"
              sub={overall ? `Score: ${overall.percent}%` : "Log both metrics"}
            />
          </div>

          {/* Status + Advice row */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 20 }}>
            {sugarResult && (
              <Card>
                <p style={{ fontSize: 11, fontWeight: 600, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.07em", marginBottom: 10 }}>Sugar Status</p>
                <StatusBadge status={sugarResult.status} color={sugarResult.color} emoji={sugarResult.emoji} />
                <p style={{ fontSize: 13, color: "#64748b", marginTop: 12, lineHeight: 1.6 }}>{sugarResult.advice}</p>
              </Card>
            )}
            {fitnessResult && (
              <Card>
                <p style={{ fontSize: 11, fontWeight: 600, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.07em", marginBottom: 10 }}>Fitness Status</p>
                <StatusBadge status={fitnessResult.status} color={fitnessResult.color} emoji={fitnessResult.emoji} />
                <p style={{ fontSize: 13, color: "#64748b", marginTop: 12, lineHeight: 1.6 }}>{fitnessResult.advice}</p>
              </Card>
            )}
          </div>

          {/* Charts */}
          {chartData.length > 1 && (
            <Card style={{ marginBottom: 16 }}>
              <p style={{ fontWeight: 700, fontSize: 15, marginBottom: 18, color: "#0f172a" }}>Blood Sugar Trend</p>
              <ResponsiveContainer width="100%" height={180}>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="name" tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} domain={["auto", "auto"]} />
                  <Tooltip formatter={(v) => [`${v} mg/dL`, "Sugar"]}
                    contentStyle={{ borderRadius: 12, border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.1)", fontSize: 12 }} />
                  <Line type="monotone" dataKey="sugar" stroke="#f43f5e" strokeWidth={2.5}
                    dot={{ r: 4, fill: "#f43f5e", stroke: "#fff", strokeWidth: 2 }} />
                </LineChart>
              </ResponsiveContainer>
            </Card>
          )}

          {fitnessChart.length > 1 && (
            <Card style={{ marginBottom: 20 }}>
              <p style={{ fontWeight: 700, fontSize: 15, marginBottom: 18, color: "#0f172a" }}>Steps Trend</p>
              <ResponsiveContainer width="100%" height={180}>
                <LineChart data={fitnessChart}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="name" tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} domain={["auto", "auto"]} />
                  <Tooltip formatter={(v) => [v.toLocaleString(), "Steps"]}
                    contentStyle={{ borderRadius: 12, border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.1)", fontSize: 12 }} />
                  <Line type="monotone" dataKey="steps" stroke="#6366f1" strokeWidth={2.5}
                    dot={{ r: 4, fill: "#6366f1", stroke: "#fff", strokeWidth: 2 }} />
                </LineChart>
              </ResponsiveContainer>
            </Card>
          )}

          {/* Quick actions */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <button onClick={() => setActivePage("diabetes")} style={{
              background: "linear-gradient(135deg, #fff1f2, #ffe4e6)",
              border: "1px solid #fecdd3", borderRadius: 16, padding: "18px 20px",
              textAlign: "left", cursor: "pointer"
            }}>
              <div style={{ fontSize: 24, marginBottom: 8 }}>🩸</div>
              <p style={{ fontWeight: 700, color: "#be123c", fontSize: 14 }}>Log Blood Sugar</p>
              <p style={{ color: "#f43f5e", fontSize: 12, marginTop: 2 }}>{sugarRecords.length} entries</p>
            </button>
            <button onClick={() => setActivePage("fitness")} style={{
              background: "linear-gradient(135deg, #eef2ff, #e0e7ff)",
              border: "1px solid #c7d2fe", borderRadius: 16, padding: "18px 20px",
              textAlign: "left", cursor: "pointer"
            }}>
              <div style={{ fontSize: 24, marginBottom: 8 }}>🏃</div>
              <p style={{ fontWeight: 700, color: "#4338ca", fontSize: 14 }}>Log Steps</p>
              <p style={{ color: "#6366f1", fontSize: 12, marginTop: 2 }}>{fitnessRecords.length} entries</p>
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Dashboard;

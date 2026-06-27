import React from "react";
import { useHealth } from "../context/HealthContext";
import Card from "../components/Card";
import StatusBadge from "../components/StatusBadge";
import { classifySugar, classifySteps, getOverallHealth, formatDate } from "../utils/healthUtils";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

const s = {
  page: { padding: "20px 20px 0" },
  greeting: { marginBottom: 22 },
  greetTitle: { fontSize: 22, fontWeight: 800, color: "#1a1f36" },
  greetSub: { fontSize: 13, color: "#8b93b5", marginTop: 3 },

  heroCard: {
    background: "linear-gradient(135deg,#4A6CF7 0%,#7B5CF7 100%)",
    borderRadius: 22, padding: "22px 22px 18px", marginBottom: 16,
    color: "#fff", position: "relative", overflow: "hidden",
  },
  heroBubble1: {
    position: "absolute", right: -30, top: -30,
    width: 130, height: 130, borderRadius: "50%",
    background: "rgba(255,255,255,0.12)", pointerEvents: "none",
  },
  heroBubble2: {
    position: "absolute", right: 20, bottom: -40,
    width: 90, height: 90, borderRadius: "50%",
    background: "rgba(255,255,255,0.08)", pointerEvents: "none",
  },
  heroLabel: { fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: ".06em", opacity: .75, marginBottom: 6 },
  heroValue: { fontSize: 40, fontWeight: 800, lineHeight: 1 },
  heroUnit: { fontSize: 14, fontWeight: 400, opacity: .7, marginLeft: 4 },
  heroSub: { fontSize: 12, opacity: .65, marginTop: 6 },
  heroBadge: {
    position: "absolute", right: 18, top: 20,
    background: "rgba(255,255,255,0.22)", borderRadius: 10,
    padding: "6px 12px", fontSize: 12, fontWeight: 700,
  },

  statsRow: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 16 },
  statCard: {
    background: "rgba(255,255,255,0.72)",
    backdropFilter: "blur(16px)", WebkitBackdropFilter: "blur(16px)",
    border: "1px solid rgba(255,255,255,0.9)", borderRadius: 18, padding: "18px 16px",
  },
  statIcon: { width: 36, height: 36, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, marginBottom: 10 },
  statLabel: { fontSize: 11, fontWeight: 600, color: "#8b93b5", textTransform: "uppercase", letterSpacing: ".05em", marginBottom: 4 },
  statValue: { fontSize: 22, fontWeight: 800, color: "#1a1f36" },
  statUnit: { fontSize: 12, fontWeight: 400, color: "#8b93b5" },
  statSub: { fontSize: 11, color: "#8b93b5", marginTop: 3 },

  sectionHeader: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 },
  sectionTitle: { fontSize: 16, fontWeight: 700, color: "#1a1f36" },

  bravoCard: {
    background: "linear-gradient(135deg,#EEF4FF,#E0E8FF)",
    borderRadius: 18, padding: "16px", marginBottom: 14,
    display: "flex", alignItems: "flex-start", gap: 12,
  },
  bravoIcon: { width: 40, height: 40, background: "#fff", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 },
  bravoTitle: { fontSize: 14, fontWeight: 700, color: "#1a1f36" },
  bravoText: { fontSize: 12, color: "#5a6482", marginTop: 3, lineHeight: 1.5 },

  quickRow: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 16 },
  quickBtn: {
    background: "rgba(255,255,255,0.72)", backdropFilter: "blur(16px)", WebkitBackdropFilter: "blur(16px)",
    border: "1px solid rgba(255,255,255,0.9)", borderRadius: 18,
    padding: "18px 16px", cursor: "pointer", textAlign: "left",
    fontFamily: "inherit",
  },
  quickIcon: { fontSize: 24, marginBottom: 8 },
  quickLabel: { fontSize: 14, fontWeight: 700, color: "#1a1f36", display: "block" },
  quickCount: { fontSize: 12, color: "#8b93b5", marginTop: 2, display: "block" },

  clearBtn: {
    width: "100%", background: "rgba(255,255,255,0.7)", border: "1.5px solid #fecdd3",
    borderRadius: 12, padding: 12, fontSize: 13, color: "#ef4444",
    fontWeight: 600, cursor: "pointer", marginTop: 4, fontFamily: "inherit",
  },
  emptyCard: { textAlign: "center", padding: "40px 24px" },
  emptyIcon: { fontSize: 48, marginBottom: 14 },
  emptyTitle: { fontSize: 18, fontWeight: 800, color: "#1a1f36", marginBottom: 8 },
  emptyDesc: { fontSize: 14, color: "#8b93b5", marginBottom: 24 },
  emptyBtns: { display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" },
  emptyBtn: { color: "#fff", border: "none", borderRadius: 12, padding: "12px 22px", fontWeight: 700, cursor: "pointer", fontSize: 14, fontFamily: "inherit" },
};

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: "#fff", borderRadius: 10, padding: "8px 14px", boxShadow: "0 4px 20px rgba(0,0,0,0.1)", fontSize: 12, border: "1px solid #EEF2FF" }}>
      <p style={{ fontWeight: 700, color: "#1a1f36" }}>{payload[0].value} mg/dL</p>
    </div>
  );
};

const Dashboard = () => {
  const { sugarRecords, fitnessRecords, setActivePage, resetAllData } = useHealth();
  const ls = sugarRecords[0] || null;
  const lf = fitnessRecords[0] || null;
  const sr = ls ? classifySugar(ls.value) : null;
  const fr = lf ? classifySteps(lf.steps) : null;
  const ov = sr && fr ? getOverallHealth(sr.status, fr.status) : null;
  const hasData = ls || lf;
  const hour = new Date().getHours();
  const greet = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
  const chartData = sugarRecords.slice(0, 7).reverse().map((r, i) => ({ name: `D${i + 1}`, sugar: r.value }));

  return (
    <div style={s.page}>
      <div style={s.greeting}>
        <h1 style={s.greetTitle}>{greet} 👋</h1>
        <p style={s.greetSub}>Here's your health snapshot</p>
      </div>

      {!hasData ? (
        <Card style={s.emptyCard}>
          <div style={s.emptyIcon}>📋</div>
          <h3 style={s.emptyTitle}>Nothing logged yet</h3>
          <p style={s.emptyDesc}>Start tracking your blood sugar or daily steps to see your health data here.</p>
          <div style={s.emptyBtns}>
            <button style={{ ...s.emptyBtn, background: "linear-gradient(135deg,#f43f5e,#fb7185)" }} onClick={() => setActivePage("diabetes")}>🩸 Log Blood Sugar</button>
            <button style={{ ...s.emptyBtn, background: "linear-gradient(135deg,#4A6CF7,#7B5CF7)" }} onClick={() => setActivePage("fitness")}>🏃 Log Steps</button>
          </div>
        </Card>
      ) : (
        <>
          {/* Hero card */}
          {ls && (
            <div style={s.heroCard}>
              <div style={s.heroBubble1} />
              <div style={s.heroBubble2} />
              <p style={s.heroLabel}>Blood Sugar</p>
              <p style={s.heroValue}>{ls.value}<span style={s.heroUnit}>mg/dL</span></p>
              <p style={s.heroSub}>{formatDate(ls.date)}</p>
              {sr && <div style={s.heroBadge}>{sr.emoji} {sr.status}</div>}
            </div>
          )}

          {/* Stat cards */}
          <div style={s.statsRow}>
            <div style={s.statCard}>
              <div style={{ ...s.statIcon, background: "#EEF2FF" }}>🏃</div>
              <p style={s.statLabel}>Steps</p>
              <p style={s.statValue}>{lf ? lf.steps.toLocaleString() : "—"}</p>
              <p style={s.statSub}>{fr ? `${fr.emoji} ${fr.status}` : "No data yet"}</p>
            </div>
            <div style={s.statCard}>
              <div style={{ ...s.statIcon, background: "#F3EEFF" }}>💪</div>
              <p style={s.statLabel}>Overall</p>
              <p style={s.statValue}>{ov ? ov.label : "—"}</p>
              <p style={s.statSub}>{ov ? `Score: ${ov.percent}%` : "Log both metrics"}</p>
            </div>
          </div>

          {/* Bravo banner */}
          {ov && (ov.label === "Excellent" || ov.label === "Good") && (
            <div style={s.bravoCard}>
              <div style={s.bravoIcon}>👑</div>
              <div>
                <p style={s.bravoTitle}>Bravo! You Crushed It!</p>
                <p style={s.bravoText}>Your health scores are looking great. Keep up the consistency!</p>
              </div>
            </div>
          )}

          {/* Chart */}
          {chartData.length > 1 && (
            <Card style={{ marginBottom: 16 }}>
              <p style={{ fontWeight: 700, fontSize: 15, color: "#1a1f36", marginBottom: 14 }}>Blood Sugar Trend</p>
              <ResponsiveContainer width="100%" height={150}>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#EEF2FF" vertical={false} />
                  <XAxis dataKey="name" tick={{ fontSize: 11, fill: "#8b93b5" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: "#8b93b5" }} axisLine={false} tickLine={false} domain={["auto", "auto"]} width={30} />
                  <Tooltip content={<CustomTooltip />} />
                  <Line type="monotone" dataKey="sugar" stroke="#4A6CF7" strokeWidth={2.5}
                    dot={{ r: 4, fill: "#4A6CF7", stroke: "#fff", strokeWidth: 2 }} />
                </LineChart>
              </ResponsiveContainer>
            </Card>
          )}

          {/* Sugar status card */}
          {sr && (
            <Card style={{ marginBottom: 16 }}>
              <p style={{ fontSize: 11, fontWeight: 700, color: "#8b93b5", textTransform: "uppercase", letterSpacing: ".06em", marginBottom: 10 }}>Sugar Status</p>
              <StatusBadge status={sr.status} color={sr.color} emoji={sr.emoji} />
              <p style={{ fontSize: 13, color: "#475569", marginTop: 10, lineHeight: 1.7 }}>{sr.advice}</p>
            </Card>
          )}

          {/* Quick actions */}
          <div style={s.sectionHeader}><span style={s.sectionTitle}>Quick Actions</span></div>
          <div style={s.quickRow}>
            <button style={s.quickBtn} onClick={() => setActivePage("diabetes")}>
              <span style={s.quickIcon}>🩸</span>
              <span style={s.quickLabel}>Log Blood Sugar</span>
              <span style={s.quickCount}>{sugarRecords.length} entries</span>
            </button>
            <button style={s.quickBtn} onClick={() => setActivePage("fitness")}>
              <span style={s.quickIcon}>🏃</span>
              <span style={s.quickLabel}>Log Steps</span>
              <span style={s.quickCount}>{fitnessRecords.length} entries</span>
            </button>
          </div>

          <button style={s.clearBtn} onClick={() => { if (window.confirm("Clear all health data?")) resetAllData(); }}>
            Clear all data
          </button>
        </>
      )}
    </div>
  );
};

export default Dashboard;

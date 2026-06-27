export const classifySugar = (value) => {
  const num = parseFloat(value);
  if (isNaN(num) || num <= 0) return null;
  if (num < 70) return { status: "Low", color: "yellow", emoji: "⚠️", advice: "Your sugar is too low. Eat something sweet immediately and consult your doctor." };
  if (num <= 140) return { status: "Normal", color: "green", emoji: "✅", advice: "Great! Your blood sugar is in the normal range. Keep up your healthy habits." };
  return { status: "High", color: "red", emoji: "🚨", advice: "Your sugar is high. Avoid sweets, drink water, exercise lightly, and consult your doctor." };
};

export const classifySteps = (value) => {
  const num = parseInt(value, 10);
  if (isNaN(num) || num < 0) return null;
  if (num < 3000) return { status: "Low Activity", color: "red", emoji: "😴", advice: "Very low activity. Try to walk more throughout the day." };
  if (num < 7500) return { status: "Moderate", color: "yellow", emoji: "🚶", advice: "Moderate activity. Aim for 8,000–10,000 steps for better health." };
  if (num < 10000) return { status: "Active", color: "green", emoji: "🏃", advice: "Good job! You're active. Keep it up!" };
  return { status: "Very Active", color: "blue", emoji: "🏅", advice: "Excellent! You are very active today. Outstanding work!" };
};

export const getOverallHealth = (sugarStatus, stepsStatus) => {
  const scores = { Normal: 2, Active: 2, "Very Active": 2, Moderate: 1, Low: 0, High: 0, "Low Activity": 0 };
  const s = (scores[sugarStatus] ?? 0) + (scores[stepsStatus] ?? 0);
  if (s >= 4) return { label: "Excellent", color: "green", percent: 100 };
  if (s === 3) return { label: "Good", color: "green", percent: 75 };
  if (s === 2) return { label: "Fair", color: "yellow", percent: 50 };
  if (s === 1) return { label: "Poor", color: "red", percent: 25 };
  return { label: "Critical", color: "red", percent: 10 };
};

const SUGAR_KEY = "ht_sugar_records";
const FITNESS_KEY = "ht_fitness_records";

export const saveSugarRecord = (record) => {
  const existing = getSugarRecords();
  existing.unshift(record);
  localStorage.setItem(SUGAR_KEY, JSON.stringify(existing.slice(0, 30)));
};

export const getSugarRecords = () => {
  try {
    return JSON.parse(localStorage.getItem(SUGAR_KEY)) || [];
  } catch {
    return [];
  }
};

export const saveFitnessRecord = (record) => {
  const existing = getFitnessRecords();
  existing.unshift(record);
  localStorage.setItem(FITNESS_KEY, JSON.stringify(existing.slice(0, 30)));
};

export const getFitnessRecords = () => {
  try {
    return JSON.parse(localStorage.getItem(FITNESS_KEY)) || [];
  } catch {
    return [];
  }
};

export const clearAllData = () => {
  localStorage.removeItem(SUGAR_KEY);
  localStorage.removeItem(FITNESS_KEY);
};

export const formatDate = (iso) => {
  const d = new Date(iso);
  return d.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
};

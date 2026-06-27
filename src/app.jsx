import './index.css';
import './App_Modern.css';
import { HealthProvider, useHealth } from "./context/HealthContext";
import Dashboard from "./pages/Dashboard";
import DiabetesTracker from "./pages/Diabetestracker";
import FitnessTracker from "./pages/Fitnesstracker";
import History from "./pages/History";
import Navbar, { TopBar } from "./components/Navbar";

const AppContent = () => {
  const { activePage } = useHealth();

  const renderPage = () => {
    switch (activePage) {
      case "dashboard": return <Dashboard />;
      case "diabetes":  return <DiabetesTracker />;
      case "fitness":   return <FitnessTracker />;
      case "history":   return <History />;
      default:          return <Dashboard />;
    }
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(160deg,#dce8f5 0%,#e8ecff 50%,#d8e8f8 100%)",
      display: "flex", flexDirection: "column", alignItems: "center",
    }}>
      <div style={{ width: "100%", maxWidth: 520, position: "relative" }}>
        <TopBar />
        <main style={{ paddingBottom: 90 }}>
          {renderPage()}
        </main>
        <Navbar />
      </div>
    </div>
  );
};

function App() {
  return (
    <HealthProvider>
      <AppContent />
    </HealthProvider>
  );
}

export default App;

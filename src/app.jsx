import './App_Modern.css';
import { HealthProvider, useHealth } from "./context/HealthContext";
import { motion } from 'framer-motion';
import { useState } from 'react';
import Dashboard from "./pages/Dashboard";
import DiabetesTracker from "./pages/Diabetestracker";
import FitnessTracker from "./pages/Fitnesstracker";
import History from "./pages/History";

const Navigation = ({ activePage, setActivePage }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', emoji: '❤️' },
    { id: 'diabetes', label: 'Blood Sugar', emoji: '📊' },
    { id: 'fitness', label: 'Fitness', emoji: '🏃' },
    { id: 'history', label: 'History', emoji: '📈' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-white/80 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center text-xl">
              ❤️
            </div>
            <span className="text-xl font-bold gradient-text">HealthTrack</span>
          </motion.div>

          <div className="hidden md:flex items-center gap-2">
            {navItems.map((item, idx) => {
              return (
                <motion.button
                  key={item.id}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  onClick={() => setActivePage(item.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition-all ${
                    activePage === item.id
                      ? 'bg-purple-500 text-white shadow-lg'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <span className="text-lg">{item.emoji}</span>
                  {item.label}
                </motion.button>
              );
            })}
          </div>

          <button
            className="md:hidden p-2 hover:bg-gray-100 rounded-lg text-xl"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? '✕' : '☰'}
          </button>
        </div>

        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden mt-4 space-y-2"
          >
            {navItems.map((item) => {
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActivePage(item.id);
                    setIsOpen(false);
                  }}
                  className={`w-full flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition-all ${
                    activePage === item.id
                      ? 'bg-purple-500 text-white'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <span className="text-lg">{item.emoji}</span>
                  {item.label}
                </button>
              );
            })}
          </motion.div>
        )}
      </div>
    </nav>
  );
};

const AppContent = () => {
  const { activePage, setActivePage } = useHealth();

  const renderPage = () => {
    switch (activePage) {
      case "dashboard": return <Dashboard />;
      case "diabetes": return <DiabetesTracker />;
      case "fitness": return <FitnessTracker />;
      case "history": return <History />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <Navigation activePage={activePage} setActivePage={setActivePage} />
      <main className="pt-20">
        {renderPage()}
      </main>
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
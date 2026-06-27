import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import {
  getSugarRecords,
  getFitnessRecords,
  saveSugarRecord,
  saveFitnessRecord,
  clearAllData,
} from "../utils/healthUtils";

const HealthContext = createContext();

export const HealthProvider = ({ children }) => {
  const [sugarRecords, setSugarRecords] = useState([]);
  const [fitnessRecords, setFitnessRecords] = useState([]);
  const [activePage, setActivePage] = useState("dashboard");

  useEffect(() => {
    setSugarRecords(getSugarRecords());
    setFitnessRecords(getFitnessRecords());
  }, []);

  const addSugarRecord = useCallback((record) => {
    saveSugarRecord(record);
    setSugarRecords(getSugarRecords());
  }, []);

  const addFitnessRecord = useCallback((record) => {
    saveFitnessRecord(record);
    setFitnessRecords(getFitnessRecords());
  }, []);

  const resetAllData = useCallback(() => {
    clearAllData();
    setSugarRecords([]);
    setFitnessRecords([]);
  }, []);

  return (
    <HealthContext.Provider
      value={{
        sugarRecords,
        fitnessRecords,
        addSugarRecord,
        addFitnessRecord,
        resetAllData,
        activePage,
        setActivePage,
      }}
    >
      {children}
    </HealthContext.Provider>
  );
};

export const useHealth = () => useContext(HealthContext);
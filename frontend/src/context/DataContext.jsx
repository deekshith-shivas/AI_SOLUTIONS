import { createContext, useContext, useState } from 'react';

const DataContext = createContext(null);

export function DataProvider({ children }) {
  const [profile, setProfile] = useState(null);
  const [predictions, setPredictions] = useState(null);
  const [recommendations, setRecommendations] = useState(null);
  const [simulation, setSimulation] = useState(null);

  const clearData = () => {
    setProfile(null);
    setPredictions(null);
    setRecommendations(null);
    setSimulation(null);
  };

  return (
    <DataContext.Provider value={{
      profile, setProfile,
      predictions, setPredictions,
      recommendations, setRecommendations,
      simulation, setSimulation,
      clearData,
    }}>
      {children}
    </DataContext.Provider>
  );
}

export const useData = () => useContext(DataContext);

import { useEffect, useState } from "react";

const STORAGE_KEY = "pizzaBonusDemo";
export const emptyData = () => ({ name: "", turns: 0, spins: [], usedCodes: [], availableTurns: 0 });

function load() {
  try {
    return { ...emptyData(), ...(JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}) };
  } catch {
    return emptyData();
  }
}

// Состояние приложения, которое сохраняется в localStorage.
export function useStoredData() {
  const [data, setData] = useState(load);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); } catch { /* ignore */ }
  }, [data]);

  const reset = () => {
    try { localStorage.removeItem(STORAGE_KEY); } catch { /* ignore */ }
    setData(emptyData());
  };

  return [data, setData, reset];
}

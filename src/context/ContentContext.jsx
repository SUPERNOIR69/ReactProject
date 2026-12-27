import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { seedEquipment, seedExercises, seedPrograms, seedStores } from "../data/seed";

/*
 * Site content (exercises, programs, equipment, stores).
 * Defaults come from data/seed.js; admin edits are saved to localStorage.
 * To move to a real backend, replace load() / persist() below with API calls.
 */

const STORAGE_KEY = "calihub:content:v1";
const COLLECTIONS = ["exercises", "programs", "equipment", "stores"];

const ContentContext = createContext(null);

const clone = (v) => JSON.parse(JSON.stringify(v));

function seedState() {
  return {
    exercises: clone(seedExercises),
    programs: clone(seedPrograms),
    equipment: clone(seedEquipment),
    stores: clone(seedStores),
  };
}

function isValidState(s) {
  return (
    s &&
    typeof s === "object" &&
    COLLECTIONS.every(
      (c) => Array.isArray(s[c]) && s[c].every((i) => i && typeof i === "object" && typeof i.id === "string" && i.id),
    )
  );
}

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (isValidState(parsed)) return Object.fromEntries(COLLECTIONS.map((c) => [c, parsed[c]]));
    }
  } catch { /* fall through to defaults */ }
  return seedState();
}

export function ContentProvider({ children }) {
  const [data, setData] = useState(load);
  const [storageError, setStorageError] = useState("");
  const dirty = useRef(false); // don't write defaults to storage until something is edited

  useEffect(() => {
    if (!dirty.current) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      setStorageError("");
    } catch {
      setStorageError(
        "Your browser couldn't save this change (storage is full or blocked). Try smaller images or export your data.",
      );
    }
  }, [data]);

  // Reflect edits made in another tab.
  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === STORAGE_KEY || e.key === null) setData(load());
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const saveItem = useCallback((collection, item) => {
    dirty.current = true;
    setData((prev) => {
      const list = prev[collection];
      const exists = list.some((i) => i.id === item.id);
      return { ...prev, [collection]: exists ? list.map((i) => (i.id === item.id ? item : i)) : [...list, item] };
    });
  }, []);

  const deleteItem = useCallback((collection, id) => {
    dirty.current = true;
    setData((prev) => ({ ...prev, [collection]: prev[collection].filter((i) => i.id !== id) }));
  }, []);

  const resetAll = useCallback(() => {
    dirty.current = false;
    try { localStorage.removeItem(STORAGE_KEY); } catch { /* ignore */ }
    setStorageError("");
    setData(seedState());
  }, []);

  const exportData = useCallback(
    () => ({ app: "calihub", version: 1, exportedAt: new Date().toISOString(), ...data }),
    [data],
  );

  const importData = useCallback((obj) => {
    if (!isValidState(obj)) {
      return { ok: false, error: "That file isn't a valid CaliHub export (each section needs a list of items with ids)." };
    }
    dirty.current = true;
    setData(Object.fromEntries(COLLECTIONS.map((c) => [c, obj[c]])));
    return { ok: true };
  }, []);

  const value = useMemo(
    () => ({ ...data, storageError, saveItem, deleteItem, resetAll, exportData, importData }),
    [data, storageError, saveItem, deleteItem, resetAll, exportData, importData],
  );

  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useContent() {
  const ctx = useContext(ContentContext);
  if (!ctx) throw new Error("useContent must be used inside <ContentProvider>");
  return ctx;
}

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { safeEqual, sha256Hex } from "../lib/sha256";

/*
 * Admin access is a normal username + password login.
 *
 * Only a SHA-256 hash of "<username>:<password>" lives in the app
 * (VITE_ADMIN_CREDENTIALS_HASH, set in .env). Create it with:
 *     npm run admin-account -- admin "your password"
 * Anyone who logs in with that account gets the admin UI.
 *
 * IMPORTANT: this project has no backend, so the check runs in the browser. It keeps
 * casual visitors out of the admin UI, but it is NOT real security: the hash ships in the
 * bundle and content lives in localStorage. For production, verify credentials on a server.
 */

const KEY_HASH = (import.meta.env.VITE_ADMIN_CREDENTIALS_HASH || "").trim().toLowerCase();
const SESSION_KEY = "calihub:admin-session";
const LOCK_KEY = "calihub:admin-lock";
const SESSION_MS = 8 * 60 * 60 * 1000; // 8 hours (tab session)
const REMEMBER_MS = 7 * 24 * 60 * 60 * 1000; // 7 days ("remember me")
const MAX_FAILS = 5;
const stamp = KEY_HASH.slice(0, 16); // ties sessions to the current key: changing the credentials signs everyone out

const AuthContext = createContext(null);

function readSession() {
  for (const store of [sessionStorage, localStorage]) {
    try {
      const raw = store.getItem(SESSION_KEY);
      if (!raw) continue;
      const s = JSON.parse(raw);
      if (s && s.h === stamp && typeof s.exp === "number" && s.exp > Date.now()) return s;
      store.removeItem(SESSION_KEY);
    } catch { /* ignore unreadable session */ }
  }
  return null;
}

function readLock() {
  try {
    return JSON.parse(localStorage.getItem(LOCK_KEY)) || { fails: 0, until: 0 };
  } catch {
    return { fails: 0, until: 0 };
  }
}

export function AuthProvider({ children }) {
  const [session, setSession] = useState(readSession);
  const [lock, setLock] = useState(readLock);

  const adminConfigured = /^[a-f0-9]{64}$/.test(KEY_HASH);
  const isAdmin = !!session && adminConfigured;

  // Sign out automatically when the session expires.
  useEffect(() => {
    if (!session) return undefined;
    const ms = Math.max(0, session.exp - Date.now());
    const id = window.setTimeout(() => setSession(null), Math.min(ms, 2_147_000_000));
    return () => window.clearTimeout(id);
  }, [session]);

  // Keep tabs in sync (sign-out / sign-in elsewhere).
  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === SESSION_KEY) setSession(readSession());
      if (e.key === LOCK_KEY) setLock(readLock());
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const login = useCallback(
    async (username, password, remember = false) => {
      if (!adminConfigured) {
        return { ok: false, error: "Admin access isn't configured. Set VITE_ADMIN_CREDENTIALS_HASH in your .env file." };
      }
      const current = readLock();
      if (current.until > Date.now()) {
        setLock(current);
        return { ok: false, locked: true, error: "Too many attempts. Please wait before trying again." };
      }

      const hash = await sha256Hex(`${(username || "").trim().toLowerCase()}:${password || ""}`);
      if (safeEqual(hash, KEY_HASH)) {
        const next = { h: stamp, exp: Date.now() + (remember ? REMEMBER_MS : SESSION_MS) };
        try {
          sessionStorage.removeItem(SESSION_KEY);
          localStorage.removeItem(SESSION_KEY);
          (remember ? localStorage : sessionStorage).setItem(SESSION_KEY, JSON.stringify(next));
          localStorage.removeItem(LOCK_KEY);
        } catch { /* storage unavailable: session lasts for this page view only */ }
        setLock({ fails: 0, until: 0 });
        setSession(next);
        return { ok: true };
      }

      const fails = current.fails + 1;
      const blocks = Math.floor(fails / MAX_FAILS);
      const until = fails % MAX_FAILS === 0 ? Date.now() + Math.min(30_000 * 2 ** (blocks - 1), 300_000) : 0;
      const nextLock = { fails, until };
      try { localStorage.setItem(LOCK_KEY, JSON.stringify(nextLock)); } catch { /* ignore */ }
      setLock(nextLock);
      return {
        ok: false,
        locked: until > 0,
        error: until > 0 ? "Too many attempts. Please wait before trying again." : "Incorrect username or password.",
      };
    },
    [adminConfigured],
  );

  const logout = useCallback(() => {
    try {
      sessionStorage.removeItem(SESSION_KEY);
      localStorage.removeItem(SESSION_KEY);
    } catch { /* ignore */ }
    setSession(null);
  }, []);

  const value = useMemo(
    () => ({ isAdmin, adminConfigured, lockedUntil: lock.until, sessionExpiresAt: session?.exp ?? null, login, logout }),
    [isAdmin, adminConfigured, lock.until, session, login, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}

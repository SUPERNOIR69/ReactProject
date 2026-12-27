import { useRef, useState } from "react";
import { FiCheck, FiDownload, FiLogOut, FiMonitor, FiMoon, FiRotateCcw, FiSun, FiUpload } from "react-icons/fi";
import { useAuth } from "../context/AuthContext";
import { useContent } from "../context/ContentContext";
import { useTheme } from "../context/ThemeContext";
import { ACCENTS } from "../data/accents";
import { Btn, Card, ConfirmDialog, PageHeader } from "./ui";
import { useToast } from "./toast";

const MODES = [
  { id: "light", label: "Light", icon: FiSun },
  { id: "dark", label: "Dark", icon: FiMoon },
  { id: "system", label: "System", icon: FiMonitor },
];

export default function SettingsAdmin() {
  const { mode, setMode, accent, setAccent } = useTheme();
  const { exportData, importData, resetAll } = useContent();
  const { logout, sessionExpiresAt } = useAuth();
  const notify = useToast();
  const fileRef = useRef(null);
  const [pendingImport, setPendingImport] = useState(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(exportData(), null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `calihub-content-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    notify("Content exported");
  };

  const handleFile = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    try {
      if (file.size > 10 * 1024 * 1024) throw new Error("too large");
      setPendingImport(JSON.parse(await file.text()));
    } catch {
      notify("That file couldn't be read as a CaliHub export.", "error");
    }
  };

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Admin"
        title="Settings"
        subtitle="Choose how the site looks, back up your content and manage your admin session."
      />

      {/* Appearance */}
      <Card>
        <h2 className="text-xl font-black uppercase">Appearance</h2>

        <p className="mt-6 text-xs font-bold uppercase tracking-wider text-muted">Color mode</p>
        <div role="radiogroup" aria-label="Color mode" className="mt-3 grid grid-cols-3 gap-3 sm:max-w-md">
          {MODES.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              role="radio"
              aria-checked={mode === id}
              onClick={() => setMode(id)}
              className={`flex flex-col items-center gap-2 rounded-2xl border px-4 py-4 text-sm font-bold transition ${
                mode === id ? "border-accent bg-accent/10 text-accent-text" : "border-line text-muted hover:border-fg/30 hover:text-fg"
              }`}
            >
              <Icon size={20} /> {label}
            </button>
          ))}
        </div>

        <p className="mt-8 text-xs font-bold uppercase tracking-wider text-muted">Accent color</p>
        <div role="radiogroup" aria-label="Accent color" className="mt-3 flex flex-wrap gap-4">
          {ACCENTS.map((a) => (
            <button
              key={a.id}
              type="button"
              role="radio"
              aria-checked={accent === a.id}
              aria-label={a.label}
              title={a.label}
              onClick={() => setAccent(a.id)}
              className={`flex h-12 w-12 items-center justify-center rounded-full ring-offset-2 ring-offset-surface transition hover:scale-110 ${
                accent === a.id ? "ring-2 ring-fg" : ""
              }`}
              style={{ backgroundColor: a.swatch }}
            >
              {accent === a.id && <FiCheck size={20} className="text-white drop-shadow" />}
            </button>
          ))}
        </div>
        <p className="mt-4 text-xs text-subtle">Theme choices apply across the whole site and are saved on this device.</p>
      </Card>

      {/* Content data */}
      <Card>
        <h2 className="text-xl font-black uppercase">Content data</h2>
        <p className="mt-3 max-w-2xl text-sm text-muted">
          Your edits are stored in this browser. Export a JSON backup to keep them safe or move them to another device,
          and import it there to restore.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Btn variant="ghost" onClick={handleExport}>
            <FiDownload size={15} /> Export
          </Btn>
          <Btn variant="ghost" onClick={() => fileRef.current?.click()}>
            <FiUpload size={15} /> Import
          </Btn>
          <input ref={fileRef} type="file" accept="application/json,.json" onChange={handleFile} className="hidden" />
          <Btn variant="ghost" onClick={() => setConfirmReset(true)} className="hover:!border-red-500 hover:!text-danger">
            <FiRotateCcw size={15} /> Restore defaults
          </Btn>
        </div>
      </Card>

      {/* Security */}
      <Card>
        <h2 className="text-xl font-black uppercase">Security</h2>
        <p className="mt-3 text-sm text-muted">
          {sessionExpiresAt
            ? `You're signed in as admin until ${new Date(sessionExpiresAt).toLocaleString()}.`
            : "You're signed in as admin."}
        </p>
        <div className="mt-5">
          <Btn
            variant="ghost"
            onClick={logout}
          >
            <FiLogOut size={15} /> Log out
          </Btn>
        </div>

        <div className="mt-8 rounded-2xl bg-surface-2 p-5 text-sm text-muted">
          <p className="font-bold text-fg">Changing the admin username or password</p>
          <p className="mt-2">
            The admin account is stored as a hash in <code className="font-bold">.env</code>. To change it, run{" "}
            <code className="rounded bg-bg px-1.5 py-0.5 font-bold">npm run admin-account -- admin "new password"</code>,
            put the printed value in <code className="font-bold">VITE_ADMIN_CREDENTIALS_HASH</code>, then rebuild.
            Everyone is signed out when the credentials change.
          </p>
          <p className="mt-3 text-subtle">
            Heads up: with no backend, this lock runs in the browser. It keeps visitors out of the admin screens, but it
            isn't a substitute for server-side authentication.
          </p>
        </div>
      </Card>

      <ConfirmDialog
        open={!!pendingImport}
        title="Replace all content?"
        message="Importing replaces the current exercises, programs, equipment and stores with the contents of this file."
        confirmLabel="Import"
        onCancel={() => setPendingImport(null)}
        onConfirm={() => {
          const result = importData(pendingImport);
          setPendingImport(null);
          notify(result.ok ? "Content imported" : result.error, result.ok ? "success" : "error");
        }}
      />

      <ConfirmDialog
        open={confirmReset}
        title="Restore defaults?"
        message="This discards all your changes and restores the original exercises, programs, equipment and stores."
        confirmLabel="Restore"
        onCancel={() => setConfirmReset(false)}
        onConfirm={() => {
          resetAll();
          setConfirmReset(false);
          notify("Defaults restored");
        }}
      />
    </div>
  );
}

import { useEffect, useId, useRef, useState } from "react";
import { FiEdit2, FiImage, FiTrash2, FiUpload, FiX } from "react-icons/fi";
import Picture from "../components/Picture";
import { fileToResizedDataUrl } from "../lib/image";

export const inputCls =
  "w-full rounded-xl border border-line bg-surface-2 px-4 py-3 text-fg outline-none transition placeholder:text-subtle focus:border-accent";

/* ───────── Buttons ───────── */
const variants = {
  primary: "bg-accent text-accent-fg hover:bg-accent-hover",
  ghost: "border border-line text-muted hover:border-accent hover:text-accent-text",
  danger: "bg-red-600 text-white hover:bg-red-500",
};

export function Btn({ variant = "primary", className = "", type = "button", ...props }) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-black uppercase tracking-wide transition disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${className}`}
      {...props}
    />
  );
}

/* ───────── Layout bits ───────── */
export function PageHeader({ eyebrow, title, subtitle, action }) {
  return (
    <header className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
      <div>
        {eyebrow && <p className="text-sm font-bold uppercase tracking-[0.25em] text-accent-text">{eyebrow}</p>}
        <h1 className="mt-2 text-4xl font-black uppercase sm:text-5xl">{title}</h1>
        {subtitle && <p className="mt-3 max-w-2xl text-muted">{subtitle}</p>}
      </div>
      {action}
    </header>
  );
}

export function Card({ className = "", ...props }) {
  return <div className={`rounded-3xl border border-line bg-surface p-6 ${className}`} {...props} />;
}

export function Field({ label, hint, error, children }) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-xs font-bold uppercase tracking-wider text-muted">
        {label}
      </label>
      {typeof children === "function" ? children(id) : children}
      {hint && !error && <p className="mt-1.5 text-xs text-subtle">{hint}</p>}
      {error && <p className="mt-1.5 text-xs font-bold text-danger">{error}</p>}
    </div>
  );
}

/* ───────── Modal / confirm ───────── */
export function Modal({ open, title, onClose, children, wide = false }) {
  const panel = useRef(null);
  const titleId = useId();
  const closeRef = useRef(onClose);
  useEffect(() => {
    closeRef.current = onClose;
  });

  useEffect(() => {
    if (!open) return undefined;
    const previouslyFocused = document.activeElement;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && closeRef.current();
    window.addEventListener("keydown", onKey);
    const body = panel.current?.querySelector("[data-modal-body]");
    (body?.querySelector("input:not([type=hidden]):not(.hidden), select, textarea") ?? body?.querySelector("button"))?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      previouslyFocused?.focus?.();
    };
  }, [open]);

  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-[70] flex items-start justify-center overflow-y-auto bg-black/60 px-4 py-10 backdrop-blur-sm"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={`w-full ${wide ? "max-w-3xl" : "max-w-md"} rounded-3xl border border-line bg-surface p-6 shadow-2xl sm:p-8`}
      >
        <div className="flex items-start justify-between gap-4">
          <h2 id={titleId} className="text-2xl font-black uppercase">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="rounded-full p-2 text-muted transition hover:bg-surface-2 hover:text-fg"
          >
            <FiX size={20} />
          </button>
        </div>
        <div data-modal-body className="mt-6">{children}</div>
      </div>
    </div>
  );
}

export function ConfirmDialog({ open, title, message, confirmLabel = "Delete", onConfirm, onCancel }) {
  return (
    <Modal open={open} title={title} onClose={onCancel}>
      <p className="text-muted">{message}</p>
      <div className="mt-8 flex justify-end gap-3">
        <Btn variant="ghost" onClick={onCancel}>
          Cancel
        </Btn>
        <Btn variant="danger" onClick={onConfirm}>
          {confirmLabel}
        </Btn>
      </div>
    </Modal>
  );
}

export function FormActions({ onCancel, saveLabel = "Save" }) {
  return (
    <div className="mt-8 flex justify-end gap-3 border-t border-line pt-6">
      <Btn variant="ghost" onClick={onCancel}>
        Cancel
      </Btn>
      <Btn type="submit">{saveLabel}</Btn>
    </div>
  );
}

/* ───────── Table ───────── */
export function ResourceTable({ columns, rows, onEdit, onDelete, empty = "Nothing here yet." }) {
  if (!rows.length) {
    return (
      <div className="rounded-3xl border border-dashed border-line px-6 py-16 text-center text-subtle">{empty}</div>
    );
  }
  return (
    <div className="overflow-x-auto rounded-3xl border border-line bg-surface">
      <table className="w-full min-w-[640px] text-left text-sm">
        <thead>
          <tr className="border-b border-line text-xs uppercase tracking-wider text-subtle">
            {columns.map((c) => (
              <th key={c.header} className={`px-5 py-4 font-bold ${c.className ?? ""}`}>
                {c.header}
              </th>
            ))}
            <th className="sticky right-0 bg-surface px-5 py-4 text-right font-bold">Actions</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id} className="border-b border-line last:border-0 hover:bg-fg/[0.03]">
              {columns.map((c) => (
                <td key={c.header} className={`px-5 py-3 align-middle ${c.className ?? ""}`}>
                  {c.render(row)}
                </td>
              ))}
              <td className="sticky right-0 bg-surface px-5 py-3">
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => onEdit(row)}
                    aria-label="Edit"
                    title="Edit"
                    className="rounded-full border border-line p-2.5 text-muted transition hover:border-accent hover:text-accent-text"
                  >
                    <FiEdit2 size={15} />
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(row)}
                    aria-label="Delete"
                    title="Delete"
                    className="rounded-full border border-line p-2.5 text-muted transition hover:border-red-500 hover:text-danger"
                  >
                    <FiTrash2 size={15} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ───────── Image picker (upload or URL) ───────── */
export function ImageField({ value, onChange, name }) {
  const fileRef = useRef(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const isData = value?.startsWith("data:");
  const isAsset = value?.startsWith("asset:");

  const handleFile = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (file.size > 15 * 1024 * 1024) {
      setError("That file is too large (max 15 MB).");
      return;
    }
    setBusy(true);
    setError("");
    try {
      onChange(await fileToResizedDataUrl(file));
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="flex flex-col gap-4 sm:flex-row">
      <div className="h-32 w-32 shrink-0 overflow-hidden rounded-2xl border border-line bg-surface-2">
        {value ? (
          <Picture src={value} alt={name || "Preview"} className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full items-center justify-center text-subtle">
            <FiImage size={28} />
          </div>
        )}
      </div>

      <div className="min-w-0 flex-1 space-y-3">
        <div className="flex flex-wrap gap-2">
          <Btn variant="ghost" onClick={() => fileRef.current?.click()} disabled={busy}>
            <FiUpload size={15} /> {busy ? "Processing…" : "Upload"}
          </Btn>
          {value && (
            <Btn variant="ghost" onClick={() => onChange("")}>
              Remove
            </Btn>
          )}
          <input ref={fileRef} type="file" accept="image/*" onChange={handleFile} className="hidden" />
        </div>

        <input
          type="url"
          aria-label="Image URL"
          value={isData || isAsset ? "" : value || ""}
          onChange={(e) => onChange(e.target.value)}
          placeholder={isData ? "Uploaded image in use" : isAsset ? "Built-in image in use" : "…or paste an image URL"}
          className={inputCls}
        />
        <p className="text-xs text-subtle">Uploads are resized to fit browser storage.</p>
        {error && <p className="text-xs font-bold text-danger">{error}</p>}
      </div>
    </div>
  );
}

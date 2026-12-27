import { useState } from "react";
import { FiPlus } from "react-icons/fi";
import Picture from "../components/Picture";
import { useContent } from "../context/ContentContext";
import { shortId } from "../lib/slug";
import { safeHref } from "../lib/url";
import { Btn, ConfirmDialog, Field, FormActions, ImageField, Modal, PageHeader, ResourceTable, inputCls } from "./ui";
import { useToast } from "./toast";

const LEVELS = ["Beginner", "Intermediate", "Advanced"];

function ProgramForm({ initial, onSave, onCancel }) {
  const [f, setF] = useState(() => ({
    title: initial?.title ?? "",
    level: initial?.level ?? "Beginner",
    duration: initial?.duration ?? "",
    days: initial?.days ?? "",
    description: initial?.description ?? "",
    pdf: initial?.pdf ?? "",
    image: initial?.image ?? "",
  }));
  const [errors, setErrors] = useState({});
  const set = (k) => (e) => setF((p) => ({ ...p, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const next = {};
    if (!f.title.trim()) next.title = "Title is required.";
    if (!f.duration.trim()) next.duration = "Required, e.g. “6 Weeks”.";
    if (!f.days.trim()) next.days = "Required, e.g. “4 Days / Week”.";
    if (!f.description.trim()) next.description = "Add a short description.";
    if (f.pdf.trim() && !safeHref(f.pdf)) next.pdf = "Use a full http(s) URL or a path starting with “/”.";
    setErrors(next);
    if (Object.keys(next).length) return;
    onSave({
      ...initial,
      title: f.title.trim(),
      level: f.level,
      duration: f.duration.trim(),
      days: f.days.trim(),
      description: f.description.trim(),
      pdf: f.pdf.trim(),
      image: f.image.trim(),
    });
  };

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      <Field label="Title" error={errors.title}>
        {(id) => <input id={id} value={f.title} onChange={set("title")} maxLength={80} className={inputCls} />}
      </Field>

      <div className="grid gap-5 sm:grid-cols-3">
        <Field label="Level">
          {(id) => (
            <select id={id} value={f.level} onChange={set("level")} className={inputCls}>
              {LEVELS.map((l) => <option key={l}>{l}</option>)}
            </select>
          )}
        </Field>
        <Field label="Duration" error={errors.duration}>
          {(id) => <input id={id} value={f.duration} onChange={set("duration")} placeholder="6 Weeks" className={inputCls} />}
        </Field>
        <Field label="Training days" error={errors.days}>
          {(id) => <input id={id} value={f.days} onChange={set("days")} placeholder="4 Days / Week" className={inputCls} />}
        </Field>
      </div>

      <Field label="Description" error={errors.description}>
        {(id) => <textarea id={id} value={f.description} onChange={set("description")} rows={3} className={inputCls} />}
      </Field>

      <Field label="PDF link" hint="A file in /public (e.g. /programs/beginner.pdf) or a full URL. Leave empty to show “PDF coming soon”." error={errors.pdf}>
        {(id) => <input id={id} value={f.pdf} onChange={set("pdf")} placeholder="/programs/my-program.pdf" className={inputCls} />}
      </Field>

      <Field label="Cover image">{() => <ImageField value={f.image} onChange={(v) => setF((p) => ({ ...p, image: v }))} name={f.title} />}</Field>

      <FormActions onCancel={onCancel} saveLabel={initial ? "Save changes" : "Add program"} />
    </form>
  );
}

export default function ProgramsAdmin() {
  const { programs, saveItem, deleteItem } = useContent();
  const notify = useToast();
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);

  const handleSave = (item) => {
    const isNew = !item.id;
    const withId = isNew ? { ...item, id: `program-${shortId()}` } : item;
    saveItem("programs", withId);
    setEditing(null);
    notify(isNew ? `“${withId.title}” added` : `“${withId.title}” updated`);
  };

  const columns = [
    {
      header: "Program",
      render: (p) => (
        <div className="flex items-center gap-4">
          <Picture src={p.image} alt={p.title} className="h-12 w-12 shrink-0 rounded-xl object-cover" />
          <p className="font-bold">{p.title}</p>
        </div>
      ),
    },
    { header: "Level", render: (p) => <span className="font-bold text-accent-text">{p.level}</span> },
    { header: "Duration", render: (p) => <span className="text-muted">{p.duration}</span> },
    { header: "Schedule", render: (p) => <span className="text-muted">{p.days}</span> },
    {
      header: "PDF",
      render: (p) => (safeHref(p.pdf) ? <span className="text-muted">Attached</span> : <span className="text-subtle">None</span>),
    },
  ];

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Content"
        title="Programs"
        subtitle="Manage the structured training programs shown on the Programs page."
        action={
          <Btn onClick={() => setEditing("new")}>
            <FiPlus size={16} /> Add program
          </Btn>
        }
      />

      <ResourceTable columns={columns} rows={programs} onEdit={setEditing} onDelete={setDeleting} empty="No programs yet." />

      <Modal open={!!editing} wide title={editing === "new" ? "Add program" : "Edit program"} onClose={() => setEditing(null)}>
        {editing && <ProgramForm initial={editing === "new" ? null : editing} onSave={handleSave} onCancel={() => setEditing(null)} />}
      </Modal>

      <ConfirmDialog
        open={!!deleting}
        title="Delete program?"
        message={deleting ? `“${deleting.title}” will be removed from the site.` : ""}
        onCancel={() => setDeleting(null)}
        onConfirm={() => {
          deleteItem("programs", deleting.id);
          notify(`“${deleting.title}” deleted`);
          setDeleting(null);
        }}
      />
    </div>
  );
}

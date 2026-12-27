import { useState } from "react";
import { FiPlus, FiSearch, FiStar } from "react-icons/fi";
import Picture from "../components/Picture";
import { useContent } from "../context/ContentContext";
import { fromLines, toLines } from "../lib/lines";
import { uniqueSlug } from "../lib/slug";
import { Btn, ConfirmDialog, Field, FormActions, ImageField, Modal, PageHeader, ResourceTable, inputCls } from "./ui";
import { useToast } from "./toast";

const CATEGORIES = ["Push", "Pull", "Skill"];
const LEVELS = ["Beginner", "Intermediate", "Advanced"];

function ExerciseForm({ initial, onSave, onCancel }) {
  const [f, setF] = useState(() => ({
    name: initial?.name ?? "",
    category: initial?.category ?? "Push",
    level: initial?.level ?? "Beginner",
    muscle: initial?.muscle ?? "",
    summary: initial?.summary ?? "",
    description: initial?.description ?? "",
    image: initial?.image ?? "",
    training: toLines(initial?.training),
    workout: toLines(initial?.workout),
    progressions: toLines(initial?.progressions),
    featured: initial?.featured ?? false,
  }));
  const [errors, setErrors] = useState({});
  const set = (k) => (e) => setF((p) => ({ ...p, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const next = {};
    if (!f.name.trim()) next.name = "Name is required.";
    if (!f.muscle.trim()) next.muscle = "List at least one muscle group.";
    if (!f.summary.trim()) next.summary = "Add a short summary for the cards.";
    setErrors(next);
    if (Object.keys(next).length) return;
    onSave({
      ...initial,
      name: f.name.trim(),
      category: f.category,
      level: f.level,
      muscle: f.muscle.trim(),
      summary: f.summary.trim(),
      description: f.description.trim() || f.summary.trim(),
      image: f.image.trim(),
      training: fromLines(f.training),
      workout: fromLines(f.workout),
      progressions: fromLines(f.progressions),
      featured: f.featured,
    });
  };

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      <Field label="Name" error={errors.name}>
        {(id) => <input id={id} value={f.name} onChange={set("name")} maxLength={80} className={inputCls} placeholder="e.g. Diamond Push Ups" />}
      </Field>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Category">
          {(id) => (
            <select id={id} value={f.category} onChange={set("category")} className={inputCls}>
              {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
            </select>
          )}
        </Field>
        <Field label="Level">
          {(id) => (
            <select id={id} value={f.level} onChange={set("level")} className={inputCls}>
              {LEVELS.map((c) => <option key={c}>{c}</option>)}
            </select>
          )}
        </Field>
      </div>

      <Field label="Primary muscles" hint="Comma separated. The first one shows on the exercise card." error={errors.muscle}>
        {(id) => <input id={id} value={f.muscle} onChange={set("muscle")} className={inputCls} placeholder="Chest, Shoulders, Triceps" />}
      </Field>

      <Field label="Short summary" hint="Shown on the exercise cards." error={errors.summary}>
        {(id) => <input id={id} value={f.summary} onChange={set("summary")} maxLength={160} className={inputCls} />}
      </Field>

      <Field label="Full description" hint="Shown on the exercise page. Defaults to the summary.">
        {(id) => <textarea id={id} value={f.description} onChange={set("description")} rows={3} className={inputCls} />}
      </Field>

      <Field label="Image">{() => <ImageField value={f.image} onChange={(v) => setF((p) => ({ ...p, image: v }))} name={f.name} />}</Field>

      <Field label="How to perform" hint="One step per line.">
        {(id) => <textarea id={id} value={f.training} onChange={set("training")} rows={5} className={inputCls} />}
      </Field>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Recommended workout" hint="One item per line, e.g. “3 sets”.">
          {(id) => <textarea id={id} value={f.workout} onChange={set("workout")} rows={4} className={inputCls} />}
        </Field>
        <Field label="Progressions" hint="One per line, easiest first.">
          {(id) => <textarea id={id} value={f.progressions} onChange={set("progressions")} rows={4} className={inputCls} />}
        </Field>
      </div>

      <label className="flex items-center gap-3 text-sm">
        <input
          type="checkbox"
          checked={f.featured}
          onChange={(e) => setF((p) => ({ ...p, featured: e.target.checked }))}
          className="h-4 w-4 accent-accent"
        />
        <span>
          <strong>Feature on home page</strong> <span className="text-subtle">(the first 4 featured exercises are shown)</span>
        </span>
      </label>

      <FormActions onCancel={onCancel} saveLabel={initial ? "Save changes" : "Add exercise"} />
    </form>
  );
}

export default function ExercisesAdmin() {
  const { exercises, saveItem, deleteItem } = useContent();
  const notify = useToast();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [editing, setEditing] = useState(null); // null | "new" | exercise
  const [deleting, setDeleting] = useState(null);

  const rows = exercises.filter(
    (e) => (category === "All" || e.category === category) && e.name.toLowerCase().includes(query.toLowerCase()),
  );

  const handleSave = (item) => {
    const isNew = !item.id;
    const withId = isNew ? { ...item, id: uniqueSlug(item.name, exercises.map((e) => e.id)) } : item;
    saveItem("exercises", withId);
    setEditing(null);
    notify(isNew ? `“${withId.name}” added` : `“${withId.name}” updated`);
  };

  const columns = [
    {
      header: "Exercise",
      render: (e) => (
        <div className="flex items-center gap-4">
          <Picture src={e.image} alt={e.name} className="h-12 w-12 shrink-0 rounded-xl object-cover" />
          <div className="min-w-0">
            <p className="truncate font-bold">{e.name}</p>
            <p className="truncate text-xs text-subtle">/exercises/{e.id}</p>
          </div>
        </div>
      ),
    },
    { header: "Category", render: (e) => <span className="font-bold text-accent-text">{e.category}</span> },
    { header: "Level", render: (e) => <span className="text-muted">{e.level}</span> },
    {
      header: "Featured",
      render: (e) => (
        <button
          type="button"
          onClick={() => saveItem("exercises", { ...e, featured: !e.featured })}
          aria-label={e.featured ? `Remove ${e.name} from featured` : `Feature ${e.name} on home page`}
          aria-pressed={!!e.featured}
          className={`rounded-full p-2 transition hover:bg-surface-2 ${e.featured ? "text-accent-text" : "text-subtle"}`}
        >
          <FiStar size={18} fill={e.featured ? "currentColor" : "none"} />
        </button>
      ),
    },
  ];

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Content"
        title="Exercises"
        subtitle="Add, edit or remove exercises. Changes appear on the public site immediately."
        action={
          <Btn onClick={() => setEditing("new")}>
            <FiPlus size={16} /> Add exercise
          </Btn>
        }
      />

      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <FiSearch className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-subtle" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search exercises…"
            aria-label="Search exercises"
            className={`${inputCls} pl-11`}
          />
        </div>
        <select value={category} onChange={(e) => setCategory(e.target.value)} aria-label="Filter by category" className={`${inputCls} sm:w-48`}>
          {["All", ...CATEGORIES].map((c) => <option key={c}>{c}</option>)}
        </select>
      </div>

      <ResourceTable
        columns={columns}
        rows={rows}
        onEdit={setEditing}
        onDelete={setDeleting}
        empty={exercises.length ? "No exercises match your search." : "No exercises yet. Add your first one."}
      />

      <Modal open={!!editing} wide title={editing === "new" ? "Add exercise" : "Edit exercise"} onClose={() => setEditing(null)}>
        {editing && <ExerciseForm initial={editing === "new" ? null : editing} onSave={handleSave} onCancel={() => setEditing(null)} />}
      </Modal>

      <ConfirmDialog
        open={!!deleting}
        title="Delete exercise?"
        message={deleting ? `“${deleting.name}” will be removed from the site. This can't be undone (you can restore defaults from Settings).` : ""}
        onCancel={() => setDeleting(null)}
        onConfirm={() => {
          deleteItem("exercises", deleting.id);
          notify(`“${deleting.name}” deleted`);
          setDeleting(null);
        }}
      />
    </div>
  );
}

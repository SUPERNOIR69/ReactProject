import { useState } from "react";
import { FiPlus } from "react-icons/fi";
import { useContent } from "../context/ContentContext";
import { fromLines, toLines } from "../lib/lines";
import { shortId } from "../lib/slug";
import { safeHref } from "../lib/url";
import { Btn, ConfirmDialog, Field, FormActions, Modal, PageHeader, ResourceTable, inputCls } from "./ui";
import { useToast } from "./toast";

const CATEGORIES = ["Essential", "Useful", "Advanced", "Support"];

function EquipmentForm({ initial, onSave, onCancel }) {
  const [f, setF] = useState(() => ({
    name: initial?.name ?? "",
    category: initial?.category ?? "Essential",
    icon: initial?.icon ?? "",
    description: initial?.description ?? "",
    exercises: toLines(initial?.exercises),
  }));
  const [errors, setErrors] = useState({});
  const set = (k) => (e) => setF((p) => ({ ...p, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const next = {};
    if (!f.name.trim()) next.name = "Name is required.";
    if (!f.description.trim()) next.description = "Add a short description.";
    setErrors(next);
    if (Object.keys(next).length) return;
    onSave({
      ...initial,
      name: f.name.trim(),
      category: f.category,
      icon: f.icon.trim() || "🏋️",
      description: f.description.trim(),
      exercises: fromLines(f.exercises),
    });
  };

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      <Field label="Name" error={errors.name}>
        {(id) => <input id={id} value={f.name} onChange={set("name")} maxLength={80} className={inputCls} />}
      </Field>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Category">
          {(id) => (
            <select id={id} value={f.category} onChange={set("category")} className={inputCls}>
              {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
            </select>
          )}
        </Field>
        <Field label="Icon" hint="One emoji or symbol.">
          {(id) => <input id={id} value={f.icon} onChange={set("icon")} maxLength={4} placeholder="🏋️" className={inputCls} />}
        </Field>
      </div>
      <Field label="Description" error={errors.description}>
        {(id) => <textarea id={id} value={f.description} onChange={set("description")} rows={3} className={inputCls} />}
      </Field>
      <Field label="Useful for" hint="One exercise per line.">
        {(id) => <textarea id={id} value={f.exercises} onChange={set("exercises")} rows={5} className={inputCls} />}
      </Field>
      <FormActions onCancel={onCancel} saveLabel={initial ? "Save changes" : "Add equipment"} />
    </form>
  );
}

function StoreForm({ initial, onSave, onCancel }) {
  const [f, setF] = useState(() => ({
    name: initial?.name ?? "",
    description: initial?.description ?? "",
    url: initial?.url ?? "",
  }));
  const [errors, setErrors] = useState({});
  const set = (k) => (e) => setF((p) => ({ ...p, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const next = {};
    if (!f.name.trim()) next.name = "Name is required.";
    if (!f.description.trim()) next.description = "Add a short description.";
    if (!safeHref(f.url) || !/^https?:\/\//i.test(f.url.trim())) next.url = "Enter a full URL starting with http:// or https://";
    setErrors(next);
    if (Object.keys(next).length) return;
    onSave({ ...initial, name: f.name.trim(), description: f.description.trim(), url: f.url.trim() });
  };

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      <Field label="Store name" error={errors.name}>
        {(id) => <input id={id} value={f.name} onChange={set("name")} maxLength={80} className={inputCls} />}
      </Field>
      <Field label="Description" error={errors.description}>
        {(id) => <textarea id={id} value={f.description} onChange={set("description")} rows={3} className={inputCls} />}
      </Field>
      <Field label="Website" error={errors.url}>
        {(id) => <input id={id} type="url" value={f.url} onChange={set("url")} placeholder="https://" className={inputCls} />}
      </Field>
      <FormActions onCancel={onCancel} saveLabel={initial ? "Save changes" : "Add store"} />
    </form>
  );
}

export default function EquipmentAdmin() {
  const { equipment, stores, saveItem, deleteItem } = useContent();
  const notify = useToast();
  const [tab, setTab] = useState("items");
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);

  const isItems = tab === "items";
  const collection = isItems ? "equipment" : "stores";
  const list = isItems ? equipment : stores;
  const noun = isItems ? "equipment" : "store";

  const handleSave = (item) => {
    const isNew = !item.id;
    const withId = isNew ? { ...item, id: `${noun}-${shortId()}` } : item;
    saveItem(collection, withId);
    setEditing(null);
    notify(isNew ? `“${withId.name}” added` : `“${withId.name}” updated`);
  };

  const itemColumns = [
    {
      header: "Equipment",
      render: (e) => (
        <div className="flex items-center gap-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-surface-2 text-2xl">{e.icon}</span>
          <p className="font-bold">{e.name}</p>
        </div>
      ),
    },
    { header: "Category", render: (e) => <span className="font-bold text-accent-text">{e.category}</span> },
    { header: "Useful for", render: (e) => <span className="text-muted">{(e.exercises ?? []).length} exercises</span> },
  ];

  const storeColumns = [
    { header: "Store", render: (s) => <p className="font-bold">{s.name}</p> },
    { header: "Website", render: (s) => <span className="block max-w-xs truncate text-muted">{s.url}</span> },
  ];

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Content"
        title="Equipment"
        subtitle="Manage the equipment guide and the recommended stores."
        action={
          <Btn onClick={() => setEditing("new")}>
            <FiPlus size={16} /> Add {noun}
          </Btn>
        }
      />

      <div role="tablist" aria-label="Equipment sections" className="inline-flex gap-1 rounded-full border border-line bg-surface p-1">
        {[
          ["items", `Equipment (${equipment.length})`],
          ["stores", `Stores (${stores.length})`],
        ].map(([id, label]) => (
          <button
            key={id}
            role="tab"
            type="button"
            aria-selected={tab === id}
            onClick={() => setTab(id)}
            className={`rounded-full px-5 py-2 text-sm font-black uppercase tracking-wide transition ${
              tab === id ? "bg-accent text-accent-fg" : "text-muted hover:text-fg"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <ResourceTable
        columns={isItems ? itemColumns : storeColumns}
        rows={list}
        onEdit={setEditing}
        onDelete={setDeleting}
        empty={isItems ? "No equipment yet." : "No stores yet."}
      />

      <Modal open={!!editing} wide={isItems} title={`${editing === "new" ? "Add" : "Edit"} ${noun}`} onClose={() => setEditing(null)}>
        {editing && (isItems ? (
          <EquipmentForm initial={editing === "new" ? null : editing} onSave={handleSave} onCancel={() => setEditing(null)} />
        ) : (
          <StoreForm initial={editing === "new" ? null : editing} onSave={handleSave} onCancel={() => setEditing(null)} />
        ))}
      </Modal>

      <ConfirmDialog
        open={!!deleting}
        title={`Delete ${noun}?`}
        message={deleting ? `“${deleting.name}” will be removed from the site.` : ""}
        onCancel={() => setDeleting(null)}
        onConfirm={() => {
          deleteItem(collection, deleting.id);
          notify(`“${deleting.name}” deleted`);
          setDeleting(null);
        }}
      />
    </div>
  );
}

import { Link } from "react-router-dom";
import { FiActivity, FiBox, FiCalendar, FiShoppingBag } from "react-icons/fi";
import { useContent } from "../context/ContentContext";
import { Card, PageHeader } from "./ui";

const LEVELS = ["Beginner", "Intermediate", "Advanced"];
const CATEGORIES = ["Push", "Pull", "Skill"];
const QUOTA_BYTES = 5 * 1024 * 1024; // conservative localStorage budget

function Stat({ to, icon: Icon, label, value }) {
  return (
    <Link to={to} className="group rounded-3xl border border-line bg-surface p-6 transition hover:-translate-y-1 hover:border-accent/50">
      <div className="flex items-center justify-between text-subtle">
        <span className="text-xs font-bold uppercase tracking-wider">{label}</span>
        <Icon size={18} className="transition group-hover:text-accent-text" />
      </div>
      <p className="mt-4 text-5xl font-black text-accent-text">{value}</p>
    </Link>
  );
}

function Bar({ label, count, total }) {
  const pct = total ? Math.round((count / total) * 100) : 0;
  return (
    <div>
      <div className="flex justify-between text-sm">
        <span className="font-bold">{label}</span>
        <span className="text-subtle">{count}</span>
      </div>
      <div className="mt-2 h-2 overflow-hidden rounded-full bg-surface-2">
        <div className="h-full rounded-full bg-accent transition-all" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

export default function Overview() {
  const { exercises, programs, equipment, stores } = useContent();
  const usedBytes = JSON.stringify({ exercises, programs, equipment, stores }).length * 2;
  const usedPct = Math.min(100, Math.round((usedBytes / QUOTA_BYTES) * 100));

  return (
    <div className="space-y-10">
      <PageHeader
        eyebrow="Dashboard"
        title="Overview"
        subtitle="Manage everything visitors see on CaliHub: exercises, training programs, equipment and recommended stores."
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat to="/admin/exercises" icon={FiActivity} label="Exercises" value={exercises.length} />
        <Stat to="/admin/programs" icon={FiCalendar} label="Programs" value={programs.length} />
        <Stat to="/admin/equipment" icon={FiBox} label="Equipment" value={equipment.length} />
        <Stat to="/admin/equipment" icon={FiShoppingBag} label="Stores" value={stores.length} />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <h2 className="text-xl font-black uppercase">Exercises by level</h2>
          <div className="mt-6 space-y-5">
            {LEVELS.map((l) => (
              <Bar key={l} label={l} count={exercises.filter((e) => e.level === l).length} total={exercises.length} />
            ))}
          </div>
          <h2 className="mt-10 text-xl font-black uppercase">Exercises by category</h2>
          <div className="mt-6 space-y-5">
            {CATEGORIES.map((c) => (
              <Bar key={c} label={c} count={exercises.filter((e) => e.category === c).length} total={exercises.length} />
            ))}
          </div>
        </Card>

        <div className="space-y-6">
          <Card>
            <h2 className="text-xl font-black uppercase">Quick actions</h2>
            <div className="mt-5 flex flex-wrap gap-3">
              {[
                ["/admin/exercises", "Manage exercises"],
                ["/admin/programs", "Manage programs"],
                ["/admin/equipment", "Manage equipment"],
                ["/admin/settings", "Theme & data"],
              ].map(([to, label]) => (
                <Link
                  key={to}
                  to={to}
                  className="rounded-full border border-line px-5 py-2.5 text-sm font-bold text-muted transition hover:border-accent hover:text-accent-text"
                >
                  {label}
                </Link>
              ))}
            </div>
          </Card>

          <Card>
            <h2 className="text-xl font-black uppercase">Storage</h2>
            <p className="mt-3 text-sm text-muted">
              Changes are saved in <strong>this browser</strong> (there's no server database yet). Use{" "}
              <Link to="/admin/settings" className="font-bold text-accent-text hover:underline">
                Settings → Export
              </Link>{" "}
              to back up or move your content.
            </p>
            <div className="mt-5 h-2 overflow-hidden rounded-full bg-surface-2">
              <div
                className={`h-full rounded-full ${usedPct > 80 ? "bg-red-500" : "bg-accent"}`}
                style={{ width: `${Math.max(usedPct, 2)}%` }}
              />
            </div>
            <p className="mt-2 text-xs text-subtle">
              ≈ {(usedBytes / 1024).toFixed(0)} KB of ~5 MB used
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
}

import { Link, NavLink, Outlet } from "react-router-dom";
import { FiActivity, FiBox, FiCalendar, FiExternalLink, FiGrid, FiLogOut, FiSettings } from "react-icons/fi";
import { useAuth } from "../context/AuthContext";
import { useContent } from "../context/ContentContext";
import { ToastProvider } from "./toast";

const items = [
  { to: "/admin", label: "Overview", icon: FiGrid, end: true },
  { to: "/admin/exercises", label: "Exercises", icon: FiActivity },
  { to: "/admin/programs", label: "Programs", icon: FiCalendar },
  { to: "/admin/equipment", label: "Equipment", icon: FiBox },
  { to: "/admin/settings", label: "Settings", icon: FiSettings },
];

const itemClass = ({ isActive }) =>
  `flex shrink-0 items-center gap-3 rounded-2xl px-4 py-3 text-sm font-bold transition ${
    isActive ? "bg-accent text-accent-fg" : "text-muted hover:bg-surface-2 hover:text-fg"
  }`;

export default function AdminLayout() {
  const { logout } = useAuth();
  const { storageError } = useContent();

  return (
    <ToastProvider>
      <main className="min-h-screen bg-bg pt-24 text-fg">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 pb-20 pt-6 lg:flex-row">
          <aside className="lg:sticky lg:top-28 lg:w-60 lg:shrink-0 lg:self-start">
            <p className="mb-3 hidden px-4 text-xs font-bold uppercase tracking-[0.25em] text-subtle lg:block">
              Admin panel
            </p>

            <nav aria-label="Admin" className="-mx-6 flex gap-2 overflow-x-auto px-6 pb-1 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0">
              {items.map(({ to, label, icon: Icon, end }) => (
                <NavLink key={to} to={to} end={end} className={itemClass}>
                  <Icon size={17} /> {label}
                </NavLink>
              ))}
            </nav>

            <div className="mt-4 hidden flex-col gap-2 border-t border-line pt-4 lg:flex">
              <Link
                to="/"
                className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-bold text-muted transition hover:bg-surface-2 hover:text-fg"
              >
                <FiExternalLink size={17} /> View site
              </Link>
              <button
                type="button"
                onClick={logout}
                className="flex items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-bold text-muted transition hover:bg-surface-2 hover:text-danger"
              >
                <FiLogOut size={17} /> Log out
              </button>
            </div>
          </aside>

          <section className="min-w-0 flex-1">
            {storageError && (
              <div role="alert" className="mb-6 rounded-2xl border border-red-500/30 bg-red-500/10 px-5 py-4 text-sm font-bold text-danger">
                {storageError}
              </div>
            )}
            <Outlet />
          </section>
        </div>
      </main>
    </ToastProvider>
  );
}

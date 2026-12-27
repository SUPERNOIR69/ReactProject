import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { FiLock, FiLogOut, FiMenu, FiX } from "react-icons/fi";
import ThemeToggle from "../components/ThemeToggle";
import { useAuth } from "../context/AuthContext";

const links = [
  { to: "/", label: "Home", end: true },
  { to: "/exercises", label: "Exercises" },
  { to: "/programs", label: "Programs" },
  { to: "/equipment", label: "Equipment" },
  { to: "/bmi", label: "BMI" },
];

const linkClass = ({ isActive }) =>
  `transition hover:text-accent-text ${isActive ? "font-bold text-accent-text" : "text-muted"}`;

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { isAdmin, logout } = useAuth();
  const close = () => setOpen(false);

  const handleLogout = () => {
    close();
    logout();
  };

  return (
    <div>
      <nav className="fixed top-0 z-50 w-full border-b border-line bg-bg/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link to="/" onClick={close} className="text-2xl font-black tracking-wider text-fg">
            CALI<span className="text-accent-text">HUB</span>
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.end} className={linkClass}>
                {l.label}
              </NavLink>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <ThemeToggle />

            <div className="hidden items-center gap-3 md:flex">
              {isAdmin ? (
                <>
                  <Link
                    to="/admin"
                    className="flex items-center gap-2 rounded-full border border-accent px-4 py-2.5 font-bold text-accent-text transition hover:bg-accent hover:text-accent-fg"
                  >
                    <FiLock size={15} /> Admin
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    aria-label="Log out"
                    title="Log out"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-muted transition hover:border-accent hover:text-accent-text"
                  >
                    <FiLogOut size={18} />
                  </button>
                </>
              ) : (
                <Link
                  to="/login"
                  className="rounded-full bg-accent px-5 py-2.5 font-bold text-accent-fg transition hover:bg-accent-hover"
                >
                  Login
                </Link>
              )}
            </div>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-muted md:hidden"
            >
              {open ? <FiX size={20} /> : <FiMenu size={20} />}
            </button>
          </div>
        </div>

        {open && (
          <div className="border-t border-line bg-bg px-6 py-5 md:hidden">
            <div className="flex flex-col gap-4 text-lg">
              {links.map((l) => (
                <NavLink key={l.to} to={l.to} end={l.end} onClick={close} className={linkClass}>
                  {l.label}
                </NavLink>
              ))}
              <div className="mt-2 flex gap-3 border-t border-line pt-5">
                {isAdmin ? (
                  <>
                    <Link
                      to="/admin"
                      onClick={close}
                      className="flex flex-1 items-center justify-center gap-2 rounded-full border border-accent px-4 py-3 font-bold text-accent-text"
                    >
                      <FiLock size={15} /> Admin
                    </Link>
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="rounded-full border border-line px-5 py-3 font-bold text-muted"
                    >
                      Log out
                    </button>
                  </>
                ) : (
                  <Link
                    to="/login"
                    onClick={close}
                    className="flex-1 rounded-full bg-accent px-5 py-3 text-center font-bold text-accent-fg"
                  >
                    Login
                  </Link>
                )}
              </div>
            </div>
          </div>
        )}
      </nav>
    </div>
  );
};

export default Navbar;

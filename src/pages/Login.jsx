import { useEffect, useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { useAuth } from "../context/AuthContext";

const inputCls =
  "w-full rounded-2xl border border-line bg-surface-2 px-5 py-4 text-fg outline-none transition placeholder:text-subtle focus:border-accent";

function Login() {
  const { isAdmin, lockedUntil, login } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  // Countdown while locked out after too many failed attempts
  const [now, setNow] = useState(() => Date.now());
  const secondsLeft = Math.max(0, Math.ceil((lockedUntil - now) / 1000));
  useEffect(() => {
    if (lockedUntil <= Date.now()) return undefined;
    const id = window.setInterval(() => setNow(Date.now()), 500);
    return () => window.clearInterval(id);
  }, [lockedUntil]);

  const from = location.state?.from?.startsWith("/admin") ? location.state.from : "/admin";
  if (isAdmin) return <Navigate to={from} replace />;

  const handleLogin = async (e) => {
    e.preventDefault();
    if (busy || secondsLeft > 0) return;
    setBusy(true);
    setError("");
    const result = await login(username, password, remember);
    setBusy(false);
    setNow(Date.now());
    if (result.ok) {
      navigate(from, { replace: true });
    } else {
      setError(result.error);
      setPassword("");
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-bg px-6 py-20 text-fg">
      <div className="w-full max-w-md">
        {/* Logo / Brand */}
        <div className="text-center">
          <Link to="/" className="text-4xl font-black tracking-tight">
            CALI<span className="text-accent-text">HUB</span>
          </Link>

          <p className="mt-3 text-subtle">Welcome back, athlete.</p>
        </div>

        {/* Login Card */}
        <div className="mt-10 rounded-3xl border border-line bg-surface p-8 shadow-2xl shadow-black/5 sm:p-10">
          <div>
            <p className="font-bold uppercase tracking-[0.25em] text-accent-text">Account</p>

            <h1 className="mt-3 text-4xl font-black uppercase">Login</h1>

            <p className="mt-3 text-sm text-subtle">Sign in to continue your training journey.</p>
          </div>

          {/* Error */}
          {error && (
            <div role="alert" className="mt-6 rounded-2xl border border-red-500/20 bg-red-500/10 px-4 py-3">
              <p className="text-sm font-bold text-danger">
                {error}
                {secondsLeft > 0 && ` Try again in ${secondsLeft}s.`}
              </p>
            </div>
          )}

          <form onSubmit={handleLogin} className="mt-8">
            {/* Username */}
            <div>
              <label htmlFor="username" className="mb-3 block text-sm font-bold uppercase tracking-wider text-muted">
                Username
              </label>

              <input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter your username"
                autoComplete="username"
                autoCapitalize="off"
                spellCheck={false}
                className={inputCls}
              />
            </div>

            {/* Password */}
            <div className="mt-6">
              <div className="mb-3 flex items-center justify-between">
                <label htmlFor="password" className="text-sm font-bold uppercase tracking-wider text-muted">
                  Password
                </label>

                <button type="button" className="text-xs font-bold text-accent-text hover:underline">
                  Forgot password?
                </button>
              </div>

              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  className={`${inputCls} pr-14`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-subtle transition hover:text-fg"
                >
                  {showPassword ? <FiEyeOff size={20} /> : <FiEye size={20} />}
                </button>
              </div>
            </div>

            {/* Remember Me */}
            <div className="mt-6 flex items-center gap-3">
              <input
                id="remember"
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="h-4 w-4 accent-accent"
              />

              <label htmlFor="remember" className="text-sm text-subtle">
                Remember me
              </label>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              disabled={busy || secondsLeft > 0 || !username.trim() || !password}
              className="mt-8 w-full rounded-full bg-accent py-4 font-black uppercase tracking-wide text-accent-fg transition hover:scale-[1.02] hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100"
            >
              {busy ? "Checking…" : secondsLeft > 0 ? `Locked (${secondsLeft}s)` : "Login"}
            </button>
          </form>

          {/* Register */}
          <div className="mt-8 border-t border-line pt-8 text-center">
            <p className="text-sm text-subtle">Don't have an account?</p>

            <Link to="" className="mt-2 inline-block font-bold text-accent-text transition hover:underline">
              Create an account →
            </Link>
          </div>
        </div>

        {/* Back */}
        <div className="mt-8 text-center">
          <Link to="/" className="text-sm font-bold text-subtle transition hover:text-accent-text">
            ← Back to home
          </Link>
        </div>
      </div>
    </main>
  );
}

export default Login;

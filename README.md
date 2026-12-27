# CaliHub

Calisthenics site built with React 19, Vite and Tailwind CSS v4.

```bash
npm install
npm run dev
```
Username: admin
Password: GGtnUdDUmX8fxe
## Theme & dark / light mode

- Colors are **semantic tokens** defined in `src/index.css` (`bg-bg`, `bg-surface`, `text-fg`, `text-muted`, `bg-accent`, …). Never hard-code `zinc-*` / `lime-*` in components.
- Light/dark is class-based (`<html class="dark">`). The navbar toggle switches it; Admin → Settings also offers **System**. The choice is saved and applied before first paint (no flash).
- The accent color has 6 presets (`orange` default, `lime`, `sky`, `violet`, `emerald`, `rose`). To add one, add a `[data-accent="name"]` block in `src/index.css` and an entry in `src/data/accents.js`.

## Admin area

Log in at `/login` with the **admin username and password**. That account opens the admin UI at `/admin`, where you manage exercises, programs, equipment and stores, change the theme, and export / import content. Other visitors have no access.

### Admin account

Only a SHA-256 **hash** of `username:password` is stored in the project (`VITE_ADMIN_CREDENTIALS_HASH` in `.env`).

```bash
cp .env.example .env                              # first time only
npm run admin-account -- admin "your long password"
# paste the printed VITE_ADMIN_CREDENTIALS_HASH=... line into .env, then restart/rebuild
```

Changing the credentials signs every existing admin session out. When deploying, set `VITE_ADMIN_CREDENTIALS_HASH` as an environment variable in your host (`.env` is git-ignored).

### Important: this is a front-end-only gate

There is no backend, so the login check and the content store (browser `localStorage`) live in the browser. This keeps visitors out of the admin screens, but it is **not real security**: the hash ships in the bundle and edits are only visible in the browser that made them. For production, move authentication and content storage to an API. The seams are `src/context/AuthContext.jsx` (login check) and `src/context/ContentContext.jsx` (load / persist).

Use **Admin → Settings → Export** to back up content as JSON.

## Project layout (new)

```
src/context/   ThemeContext, AuthContext, ContentContext
src/data/      seed.js (default content), assets.js (bundled images), accents.js
src/admin/     AdminLayout, Overview, ExercisesAdmin, ProgramsAdmin, EquipmentAdmin, SettingsAdmin, ui
src/components Picture, ThemeToggle, RequireAdmin
src/lib/       sha256, image resize, url sanitising, slug, lines
scripts/       hash-key.mjs
```

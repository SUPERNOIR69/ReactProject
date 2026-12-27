// Usage:  npm run admin-account -- <username> "<password>"
// Prints the value to put in .env as VITE_ADMIN_CREDENTIALS_HASH.
import { createHash } from "node:crypto";

const [username, ...rest] = process.argv.slice(2);
const password = rest.join(" ");
if (!username || !password) {
  console.error('Usage: npm run admin-account -- <username> "<password>"');
  process.exit(1);
}
if (password.length < 10) {
  console.warn("Warning: short password. Use 12+ characters; the hash ships inside the app bundle.\n");
}
// Must match AuthContext: sha256("<lowercased username>:<password>")
const hash = createHash("sha256").update(`${username.trim().toLowerCase()}:${password}`).digest("hex");
console.log(`VITE_ADMIN_CREDENTIALS_HASH=${hash}`);
console.log("\nPut that line in .env (see .env.example), then restart `npm run dev` / rebuild.");

import { randomBytes, scryptSync } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const password = process.argv[2];
if (!password || password.length < 8) {
  console.error("Usage: npm run admin:set-password -- \"<password-at-least-8-characters>\"");
  process.exit(1);
}
const email = process.env.ADMIN_EMAIL || "jyrusacepampolina@gmail.com";
const dataDir = process.env.JP_DATA_DIR || join(process.cwd(), "data");
const file = join(dataDir, "admin.json");
mkdirSync(dataDir, { recursive: true });

let record = { sessionSecret: randomBytes(32).toString("hex") };
if (existsSync(file)) {
  try {
    record = JSON.parse(readFileSync(file, "utf-8"));
  } catch {}
}
const salt = randomBytes(16).toString("hex");
record.email = email;
record.salt = salt;
record.passwordHash = scryptSync(password, salt, 64).toString("hex");
record.sessionSecret = record.sessionSecret || randomBytes(32).toString("hex");
writeFileSync(file, JSON.stringify(record, null, 2));
console.log(`Admin credentials updated for ${email} (stored in data/admin.json — never commit this file).`);
if (process.env.PRINT_ENV === "1") {
  console.log("\nFor Vercel/serverless deployment, add these environment variables:");
  console.log(`ADMIN_EMAIL=${email}`);
  console.log(`ADMIN_PASSWORD_HASH=${record.passwordHash}`);
  console.log(`ADMIN_SALT=${record.salt}`);
  console.log(`ADMIN_SESSION_SECRET=${record.sessionSecret}`);
}

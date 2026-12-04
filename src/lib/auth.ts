import "server-only";
import { createHmac, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { DATA_DIR, ensureDirs } from "@/lib/db";

const ADMIN_FILE = join(DATA_DIR, "admin.json");
const SESSION_STATE_FILE = join(DATA_DIR, "session-state.json");
export const ADMIN_EMAIL = process.env.ADMIN_EMAIL || "jyrusacepampolina@gmail.com";
const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000;

type AdminRecord = {
  email: string;
  passwordHash: string;
  salt: string;
  sessionSecret: string;
};

export function getAdmin(): AdminRecord | null {
  try {
    if (existsSync(ADMIN_FILE)) {
      return JSON.parse(readFileSync(ADMIN_FILE, "utf-8")) as AdminRecord;
    }
  } catch {
    return null;
  }
  const hash = process.env.ADMIN_PASSWORD_HASH;
  const salt = process.env.ADMIN_SALT;
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (hash && salt && secret) {
    return { email: ADMIN_EMAIL, passwordHash: hash, salt, sessionSecret: secret };
  }
  return null;
}

export function setAdminPassword(email: string, password: string): AdminRecord {
  const existing = getAdmin();
  const salt = randomBytes(16).toString("hex");
  const record: AdminRecord = {
    email: email || existing?.email || ADMIN_EMAIL,
    passwordHash: scryptSync(password, salt, 64).toString("hex"),
    salt,
    sessionSecret: existing?.sessionSecret || randomBytes(32).toString("hex"),
  };
  writeFileSync(ADMIN_FILE, JSON.stringify(record, null, 2), "utf-8");
  return record;
}

export function verifyCredentials(email: string, password: string): boolean {
  const admin = getAdmin();
  if (!admin) return false;
  if (email.trim().toLowerCase() !== admin.email.toLowerCase()) return false;
  const candidate = scryptSync(password, admin.salt, 64);
  const stored = Buffer.from(admin.passwordHash, "hex");
  if (candidate.length !== stored.length) return false;
  return timingSafeEqual(candidate, stored);
}

function sign(payload: string, secret: string): string {
  return createHmac("sha256", secret).update(payload).digest("base64url");
}

export function createSessionToken(): string {
  const admin = getAdmin();
  if (!admin) throw new Error("Admin account is not initialized");
  const payload = Buffer.from(
    JSON.stringify({ exp: Date.now() + SESSION_TTL_MS, v: readSessionVersion() })
  ).toString("base64url");
  return `${payload}.${sign(payload, admin.sessionSecret)}`;
}

function readSessionVersion(): number {
  try {
    if (existsSync(SESSION_STATE_FILE)) {
      const state = JSON.parse(readFileSync(SESSION_STATE_FILE, "utf-8")) as {
        version?: number;
      };
      if (typeof state.version === "number") return state.version;
    }
  } catch {
    return 0;
  }
  return 0;
}

export function bumpSessionVersion(): number {
  const version = readSessionVersion() + 1;
  ensureDirs();
  writeFileSync(SESSION_STATE_FILE, JSON.stringify({ version }), "utf-8");
  return version;
}

export function verifySessionToken(token: string | undefined): boolean {
  if (!token) return false;
  const admin = getAdmin();
  if (!admin) return false;
  const [payload, signature] = token.split(".");
  if (!payload || !signature) return false;
  const expected = sign(payload, admin.sessionSecret);
  const a = Buffer.from(signature);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return false;
  try {
    const data = JSON.parse(Buffer.from(payload, "base64url").toString()) as {
      exp: number;
      v?: number;
    };
    if (typeof data.exp !== "number" || data.exp <= Date.now()) return false;
    return (data.v ?? 0) === readSessionVersion();
  } catch {
    return false;
  }
}

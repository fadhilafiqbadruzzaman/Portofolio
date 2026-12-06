import crypto from "crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE_NAME = "awrs_admin_session";
export const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 7; // 7 days

const globalForAuth = globalThis as unknown as {
  __ephemeralSessionSecret?: string;
};

function getSecret(): string {
  const envSecret = process.env.ADMIN_SESSION_SECRET?.trim();
  if (envSecret && envSecret.length >= 16) return envSecret;

  if (!globalForAuth.__ephemeralSessionSecret) {
    globalForAuth.__ephemeralSessionSecret = crypto.randomBytes(32).toString("hex");
  }
  return globalForAuth.__ephemeralSessionSecret;
}

export function getAdminPassword(): string {
  return process.env.ADMIN_PASSWORD?.trim() || "";
}

/** Constant-time password comparison via SHA-256 digests to prevent timing side-channels. */
export function verifyAdminPassword(candidate: string): boolean {
  const expected = getAdminPassword();
  if (!expected || !candidate) return false;

  const a = crypto.createHash("sha256").update(candidate, "utf8").digest();
  const b = crypto.createHash("sha256").update(expected, "utf8").digest();
  return crypto.timingSafeEqual(a, b);
}

export function signSessionToken(): string {
  const now = Date.now();
  const exp = now + SESSION_TTL_MS;
  const nonce = crypto.randomBytes(12).toString("hex");
  const payload = `admin:${now}:${exp}:${nonce}`;
  const sig = crypto.createHmac("sha256", getSecret()).update(payload).digest("hex");
  return `${payload}.${sig}`;
}

export function verifySessionToken(token: string | undefined): boolean {
  if (!token) return false;
  const dotIdx = token.lastIndexOf(".");
  if (dotIdx <= 0) return false;

  const payload = token.slice(0, dotIdx);
  const sig = token.slice(dotIdx + 1);
  if (!/^[0-9a-f]{64}$/i.test(sig)) return false;

  const parts = payload.split(":");
  if (parts.length !== 4 || parts[0] !== "admin") return false;
  const exp = Number(parts[2]);
  if (!Number.isFinite(exp) || Date.now() > exp) return false;

  const expected = crypto.createHmac("sha256", getSecret()).update(payload).digest("hex");
  try {
    const a = Buffer.from(sig, "hex");
    const b = Buffer.from(expected, "hex");
    if (a.length !== b.length) return false;
    return crypto.timingSafeEqual(a, b);
  } catch {
    return false;
  }
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const store = await cookies();
  const token = store.get(ADMIN_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}

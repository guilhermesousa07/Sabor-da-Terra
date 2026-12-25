import "server-only";
import { cookies } from "next/headers";
import { createHmac, timingSafeEqual } from "node:crypto";
const COOKIE = "sabor_admin";
function secret() {
  const value = process.env.SESSION_SECRET;
  if (!value || value.length < 32) throw new Error("SESSION_SECRET precisa ter ao menos 32 caracteres.");
  return value;
}
function sign(value: string) { return createHmac("sha256", secret()).update(value).digest("hex"); }
export function verifyPassword(candidate: string) {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected || expected.startsWith("TROQUE-")) throw new Error("Configure ADMIN_PASSWORD no .env antes de entrar.");
  const a = Buffer.from(candidate); const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}
export async function createAdminSession() {
  const expires = Date.now() + 1000 * 60 * 60 * 12;
  const value = String(expires);
  const jar = await cookies();
  jar.set(COOKIE, `${value}.${sign(value)}`, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", expires: new Date(expires) });
}
export async function isAdmin() {
  const jar = await cookies(); const raw = jar.get(COOKIE)?.value;
  if (!raw) return false;
  const [expires, signature] = raw.split(".");
  if (!expires || !signature || Number(expires) < Date.now()) return false;
  const expected = sign(expires);
  const a = Buffer.from(signature); const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}
export async function destroyAdminSession() { (await cookies()).delete(COOKIE); }

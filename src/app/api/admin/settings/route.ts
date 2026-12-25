import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const ALLOWED = ["priceP", "priceM", "priceG", "restaurantAddress", "restaurantHours"] as const;
export async function GET() {
  if (!await isAdmin()) return NextResponse.json({ error: "Não autorizado" }, { status: 401 });
  const rows = await prisma.siteSetting.findMany({ where: { key: { in: [...ALLOWED] } } });
  return NextResponse.json(Object.fromEntries(rows.map((row) => [row.key, row.value])));
}
export async function PUT(req: Request) {
  if (!await isAdmin()) return NextResponse.json({ error: "Não autorizado" }, { status: 401 });
  const body = await req.json();
  const values: Record<string, string> = {};
  for (const key of ALLOWED) {
    if (key in body) {
      const value = String(body[key] ?? "").trim();
      if (key.startsWith("price")) {
        const price = Number(value.replace(",", "."));
        if (!Number.isFinite(price) || price <= 0 || price > 10000) return NextResponse.json({ error: `Preço inválido: ${key}` }, { status: 400 });
        values[key] = price.toFixed(2);
      } else values[key] = value.slice(0, 500);
    }
  }
  await prisma.$transaction(Object.entries(values).map(([key, value]) => prisma.siteSetting.upsert({ where: { key }, create: { key, value }, update: { value } })));
  return NextResponse.json({ ok: true, ...values });
}

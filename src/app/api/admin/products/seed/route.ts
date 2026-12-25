import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { DEFAULT_MENU_PRODUCTS } from "@/lib/menu-data";
export async function POST() {
  if (!await isAdmin()) return NextResponse.json({ error: "Não autorizado" }, { status: 401 });
  const existing = await prisma.product.findMany({ select: { name: true, category: true } });
  const keys = new Set(existing.map((x) => `${x.category}::${x.name}`));
  const missing = DEFAULT_MENU_PRODUCTS.filter((x) => !keys.has(`${x.category}::${x.name}`));
  if (missing.length) await prisma.product.createMany({ data: missing.map((x) => ({ ...x, price: 0, available: true })) });
  const items = await prisma.product.findMany({ orderBy: [{ category: "asc" }, { name: "asc" }] });
  return NextResponse.json({ added: missing.length, products: items.map((x) => ({ ...x, price: Number(x.price) })) });
}

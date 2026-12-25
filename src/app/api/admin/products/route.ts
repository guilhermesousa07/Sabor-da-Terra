import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
const checked = (value: unknown) => value === true || value === "true" || value === "on";
export async function GET() {
  if (!await isAdmin()) return NextResponse.json({ error: "Não autorizado" }, { status: 401 });
  const items = await prisma.product.findMany({ orderBy: [{ category: "asc" }, { name: "asc" }] });
  return NextResponse.json(items.map((x) => ({ ...x, price: Number(x.price) })));
}
export async function POST(req: Request) {
  if (!await isAdmin()) return NextResponse.json({ error: "Não autorizado" }, { status: 401 });
  const b = await req.json();
  const name = String(b.name ?? "").trim();
  const category = String(b.category ?? "").trim();
  if (!name || !category) return NextResponse.json({ error: "Informe o nome e a categoria do alimento." }, { status: 400 });
  const item = await prisma.product.create({ data: { name: name.slice(0, 120), description: String(b.description ?? "").slice(0, 2000) || null, price: 0, category: category.slice(0, 80), image: String(b.image ?? "").slice(0, 500) || null, available: b.available === undefined ? true : checked(b.available), featured: checked(b.featured) } });
  return NextResponse.json({ ...item, price: Number(item.price) });
}

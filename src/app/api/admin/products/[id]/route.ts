import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
const checked = (value: unknown) => value === true || value === "true" || value === "on";
export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!await isAdmin()) return NextResponse.json({ error: "Não autorizado" }, { status: 401 });
  const { id } = await params; const productId = Number(id);
  if (!Number.isInteger(productId) || productId <= 0) return NextResponse.json({ error: "Item inválido." }, { status: 400 });
  const b = await req.json(); const data: any = {};
  for (const key of ["name", "description", "category", "image"]) if (key in b) data[key] = b[key] || null;
  for (const key of ["available", "featured"]) if (key in b) data[key] = checked(b[key]);
  const item = await prisma.product.update({ where: { id: productId }, data });
  return NextResponse.json({ ...item, price: Number(item.price) });
}
export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!await isAdmin()) return NextResponse.json({ error: "Não autorizado" }, { status: 401 });
  const { id } = await params; const productId = Number(id);
  if (!Number.isInteger(productId) || productId <= 0) return NextResponse.json({ error: "Item inválido." }, { status: 400 });
  await prisma.product.delete({ where: { id: productId } }); return NextResponse.json({ ok: true });
}

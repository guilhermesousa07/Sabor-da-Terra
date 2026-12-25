import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
export async function GET() { const ok = await isAdmin(); return NextResponse.json({ ok }, { status: ok ? 200 : 401 }); }

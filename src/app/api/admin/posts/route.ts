import { NextResponse } from "next/server"; import { isAdmin } from "@/lib/auth"; import { prisma } from "@/lib/prisma";
export async function GET(){if(!await isAdmin())return NextResponse.json({error:"Não autorizado"},{status:401});const items=await prisma.post.findMany({orderBy:{createdAt:"desc"}});return NextResponse.json(items.map(x=>({...x,price:x.price===null?null:Number(x.price)})));}
export async function POST(req:Request){if(!await isAdmin())return NextResponse.json({error:"Não autorizado"},{status:401});const b=await req.json();if(!b.title||!b.type)return NextResponse.json({error:"Título e tipo são obrigatórios."},{status:400});const validTypes = ["DAILY_DISH", "PROMOTION", "ANNOUNCEMENT"];
if (!validTypes.includes(String(b.type))) return NextResponse.json({ error: "Tipo de publicação inválido." }, { status: 400 });
const status = b.status === "DRAFT" ? "DRAFT" : "PUBLISHED";
const price = b.price === "" || b.price === null || b.price === undefined ? null : Number(b.price);
if (price !== null && (!Number.isFinite(price) || price < 0)) return NextResponse.json({ error: "Preço inválido." }, { status: 400 });
const item=await prisma.post.create({data:{title:String(b.title).trim().slice(0,140),description:String(b.description||"").slice(0,5000)||null,type:b.type,status,image:String(b.image||"").slice(0,500)||null,price,featured:b.featured===true||b.featured==="true"||b.featured==="on",startsAt:b.startsAt?new Date(b.startsAt):null,endsAt:b.endsAt?new Date(b.endsAt):null}});return NextResponse.json({...item,price:item.price===null?null:Number(item.price)});}

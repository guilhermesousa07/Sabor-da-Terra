import { NextResponse } from "next/server";
import { createAdminSession, verifyPassword } from "@/lib/auth";
export async function POST(req:Request){try{const {password}=await req.json();if(typeof password!=="string"||!verifyPassword(password))return NextResponse.json({error:"Senha incorreta."},{status:401});await createAdminSession();return NextResponse.json({ok:true});}catch(e){return NextResponse.json({error:e instanceof Error?e.message:"Falha no login."},{status:500});}}

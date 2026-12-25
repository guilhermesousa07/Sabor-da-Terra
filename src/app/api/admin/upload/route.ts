import { NextResponse } from "next/server";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { isAdmin } from "@/lib/auth";

export const runtime = "nodejs";

const MAX_SIZE = 5 * 1024 * 1024;

const imageTypes: Record<string, { extension: string; signature: (bytes: Uint8Array) => boolean }> = {
  "image/jpeg": { extension: "jpg", signature: (b) => b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff },
  "image/png": { extension: "png", signature: (b) => b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47 },
  "image/webp": { extension: "webp", signature: (b) => String.fromCharCode(...b.slice(8, 12)) === "WEBP" },
  "image/gif": { extension: "gif", signature: (b) => String.fromCharCode(...b.slice(0, 3)) === "GIF" },
};

export async function POST(request: Request) {
  if (!await isAdmin()) {
    return NextResponse.json({ error: "Não autorizado." }, { status: 401 });
  }

  try {
    const form = await request.formData();
    const file = form.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "Selecione uma imagem." }, { status: 400 });
    }
    if (file.size === 0 || file.size > MAX_SIZE) {
      return NextResponse.json({ error: "A imagem deve ter até 5 MB." }, { status: 400 });
    }

    const type = imageTypes[file.type];
    if (!type) {
      return NextResponse.json({ error: "Formato não permitido. Use JPG, PNG, WEBP ou GIF." }, { status: 400 });
    }

    const bytes = new Uint8Array(await file.arrayBuffer());
    if (!type.signature(bytes)) {
      return NextResponse.json({ error: "O arquivo enviado não corresponde a uma imagem válida." }, { status: 400 });
    }

    const filename = `${randomUUID()}.${type.extension}`;
    const uploadDirectory = path.join(process.cwd(), "public", "uploads");
    await mkdir(uploadDirectory, { recursive: true });
    await writeFile(path.join(uploadDirectory, filename), bytes, { flag: "wx" });

    return NextResponse.json({ url: `/uploads/${filename}` });
  } catch {
    return NextResponse.json({ error: "Não foi possível salvar a imagem." }, { status: 500 });
  }
}

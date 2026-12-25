import Link from "next/link";
import { prisma } from "@/lib/prisma";
import MenuBuilder from "./MenuBuilder";
import { DEFAULT_MARMITA_PRICES } from "@/lib/menu-data";

export const dynamic = "force-dynamic";

export default async function Cardapio() {
  const [products, settings] = await Promise.all([
    prisma.product.findMany({
      where: { available: true },
      orderBy: [{ category: "asc" }, { name: "asc" }],
      // Envia ao Client Component apenas campos simples que ele realmente utiliza.
      select: {
        id: true,
        name: true,
        category: true,
        available: true,
        description: true,
      },
    }),
    prisma.siteSetting.findMany({
      where: { key: { in: ["priceP", "priceM", "priceG"] } },
    }),
  ]);

  const values: Record<string, number> = Object.fromEntries(
    settings.map((setting) => [setting.key, Number(setting.value)]),
  );

  const prices = {
    P: Number.isFinite(values.priceP) && values.priceP > 0
      ? values.priceP
      : DEFAULT_MARMITA_PRICES.P,
    M: Number.isFinite(values.priceM) && values.priceM > 0
      ? values.priceM
      : DEFAULT_MARMITA_PRICES.M,
    G: Number.isFinite(values.priceG) && values.priceG > 0
      ? values.priceG
      : DEFAULT_MARMITA_PRICES.G,
  };

  return (
    <main className="container section menu-page">
      <div className="row" style={{ justifyContent: "space-between" }}>
        <Link href="/" className="muted">← Voltar ao início</Link>
        <Link className="btn" href="/carrinho">Ver carrinho</Link>
      </div>

      <div className="menu-intro">
        <span className="eyebrow">Sabor da Terra · Araçuaí</span>
        <h1 className="serif">Monte sua marmita</h1>
        <p>
          Comida caseira, do jeitinho que você gosta. Escolha o tamanho e
          selecione seus alimentos favoritos.
        </p>
      </div>

      <MenuBuilder products={products} prices={prices} />
    </main>
  );
}

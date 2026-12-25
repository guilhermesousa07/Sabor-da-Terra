import Image from "next/image";
import Link from "next/link";

import { prisma } from "@/lib/prisma";
import {
  DEFAULT_MARMITA_PRICES,
  MENU_CATEGORIES,
} from "@/lib/menu-data";

/* =========================================================
   CONFIGURAÇÕES DA PÁGINA
========================================================= */

export const dynamic = "force-dynamic";

type MarmitaSize = keyof typeof DEFAULT_MARMITA_PRICES;

const RESTAURANT = {
  city: "Araçuaí · Minas Gerais",
  tagline: "Comida caseira feita com carinho",
  brand: "SABOR DA TERRA",
  heroEyebrow: "O tempero de casa, pertinho de você",
  heroTitle: "Um sabor que",
  heroHighlight: "abraça.",
  heroDescription:
    "Comida caseira, ingredientes selecionados e aquele carinho mineiro em cada preparo. Monte sua marmita e peça sem complicação.",
  addressFallback: "Araçuaí - MG",
  hoursFallback: "Consulte nossos horários pelo WhatsApp",
};

const MARMITA_DESCRIPTIONS: Record<MarmitaSize, string> = {
  P: "Uma refeição prática e saborosa.",
  M: "Na medida para matar a fome.",
  G: "Para quem quer aproveitar bastante.",
};

/* =========================================================
   FUNÇÕES AUXILIARES
========================================================= */

function formatMoney(value: number): string {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

function getPostTypeLabel(type: string): string {
  switch (type) {
    case "DAILY_DISH":
      return "Prato do dia";
    case "PROMOTION":
      return "Promoção";
    default:
      return "Comunicado";
  }
}

function getWhatsAppLink(phoneNumber: string): string {
  const normalizedNumber = phoneNumber.replace(/\D/g, "");
  return normalizedNumber
    ? `https://wa.me/${normalizedNumber}`
    : "#contato";
}

function getConfiguredPrice(
  config: Record<string, string>,
  size: MarmitaSize,
): number {
  const configuredPrice = Number(config[`price${size}`]);

  if (Number.isFinite(configuredPrice) && configuredPrice > 0) {
    return configuredPrice;
  }

  return DEFAULT_MARMITA_PRICES[size];
}

/* =========================================================
   PÁGINA INICIAL
========================================================= */

export default async function Home() {
  const now = new Date();

  const [posts, settings] = await Promise.all([
    prisma.post.findMany({
      where: {
        status: "PUBLISHED",
        AND: [
          {
            OR: [{ startsAt: null }, { startsAt: { lte: now } }],
          },
          {
            OR: [{ endsAt: null }, { endsAt: { gte: now } }],
          },
        ],
      },
      orderBy: [{ featured: "desc" }, { createdAt: "desc" }],
      take: 4,
    }),

    prisma.siteSetting.findMany({
      where: {
        key: {
          in: [
            "priceP",
            "priceM",
            "priceG",
            "restaurantAddress",
            "restaurantHours",
          ],
        },
      },
    }),
  ]);

  const config: Record<string, string> = Object.fromEntries(
    settings.map((setting) => [setting.key, setting.value]),
  );

  const prices: Record<MarmitaSize, number> = {
    P: getConfiguredPrice(config, "P"),
    M: getConfiguredPrice(config, "M"),
    G: getConfiguredPrice(config, "G"),
  };

  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "";
  const whatsappLink = getWhatsAppLink(whatsappNumber);

  const restaurantAddress =
    config.restaurantAddress ||
    process.env.NEXT_PUBLIC_RESTAURANT_ADDRESS ||
    RESTAURANT.addressFallback;

  const restaurantHours =
    config.restaurantHours ||
    process.env.NEXT_PUBLIC_RESTAURANT_HOURS ||
    RESTAURANT.hoursFallback;

  return (
    <>
      {/* BARRA SUPERIOR */}
      <div className="topbar">
        <div className="container topbar-inner">
          <span>{RESTAURANT.city}</span>
          <span>{RESTAURANT.tagline}</span>
        </div>
      </div>

      {/* CABEÇALHO / NAVEGAÇÃO */}
      <header className="container nav site-nav">
        <Link
          href="/"
          className="brand"
          aria-label="Página inicial Sabor da Terra"
        >
          <Image
            src="/images/logo_preta.png"
            alt="Logomarca Sabor da Terra"
            width={300}
            height={150}
            sizes="(max-width: 768px) 180px, 150px"
            quality={100}
            priority
            className="nav-logo"
          />
        </Link>

        <nav className="navlinks" aria-label="Navegação principal">
          <a href="#marmitas">Marmitas</a>
          <a href="#cardapio">Cardápio</a>
          <a href="#novidades">Novidades</a>
          <a href="#contato">Contato</a>
        </nav>

        <Link className="btn nav-cta" href="/cardapio">
          Montar pedido <span>↗</span>
        </Link>
      </header>

      <main>
        {/* DESTAQUE / HERO */}
        <section className="hero hero-home">
          <div className="container hero-inner">
            <div className="hero-copy">
              <span className="eyebrow">{RESTAURANT.heroEyebrow}</span>

              <h1 className="serif">
                {RESTAURANT.heroTitle}
                <br />
                <em>{RESTAURANT.heroHighlight}</em>
              </h1>

              <p>{RESTAURANT.heroDescription}</p>

              <div className="row hero-actions">
                <Link href="/cardapio" className="btn gold">
                  Monte sua marmita <span>→</span>
                </Link>

                <a
                  href={whatsappLink}
                  target={whatsappNumber ? "_blank" : undefined}
                  rel={whatsappNumber ? "noopener noreferrer" : undefined}
                  className="hero-text-link"
                >
                  Fale com a gente ↗
                </a>
              </div>

              <div className="hero-note">
                <span className="hero-note-dot" />
                Pedido fácil pelo WhatsApp
              </div>
            </div>

            {/* LOGO PRINCIPAL QUADRADA */}
            <div className="hero-art hero-art-no-logo" aria-hidden="true">
              <Image
                src="/images/logo.png"
                alt="Logomarca Sabor da Terra"
                width={500}
                height={500}
                sizes="(max-width: 768px) 100vw, 500px"
                quality={100}
                priority
                className="hero-logo"
              />

              <div className="hero-stamp">
                <span>FEITO COM</span>
                <b>carinho</b>
                <span>EM MINAS</span>
              </div>
            </div>
          </div>

          <div className="hero-bottom-line" />
        </section>

        {/* TAMANHOS E PREÇOS DAS MARMITAS */}
        <section className="section container" id="marmitas">
          <div className="section-head centered-head">
            <span className="eyebrow">Seu almoço, do seu jeito</span>

            <h2 className="serif">
              Escolha o tamanho.
              <br />
              A gente cuida do sabor.
            </h2>

            <p className="muted">
              Monte sua combinação com as opções fresquinhas do nosso cardápio.
            </p>
          </div>

          <div className="price-cards">
            {(["P", "M", "G"] as const).map((size) => (
              <article
                className={`price-card ${
                  size === "M" ? "price-card-featured" : ""
                }`}
                key={size}
              >
                <span className="price-size">MARMITA</span>
                <h3 className="serif">{size}</h3>
                <strong>{formatMoney(prices[size])}</strong>
                <p>{MARMITA_DESCRIPTIONS[size]}</p>

                <Link href={`/cardapio?tamanho=${size}`}>
                  Escolher esta opção <span>→</span>
                </Link>
              </article>
            ))}
          </div>

          <div className="center-action">
            <Link href="/cardapio" className="btn">
              Montar minha marmita
            </Link>
          </div>
        </section>

        {/* PRÉVIA DAS CATEGORIAS DO CARDÁPIO */}
        <section className="section menu-preview" id="cardapio">
          <div className="container">
            <div className="section-head">
              <div>
                <span className="eyebrow">
                  Feito com cuidado todos os dias
                </span>

                <h2 className="serif">
                  Um pouquinho do
                  <br />
                  nosso cardápio.
                </h2>
              </div>

              <p className="muted">
                Opções caseiras para deixar sua refeição completa e cheia de
                sabor.
              </p>
            </div>

            <div className="category-preview">
              {MENU_CATEGORIES.map((category, index) => (
                <article
                  className="category-preview-card"
                  key={category.name}
                >
                  <span className="category-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div>
                    <h3>{category.name}</h3>
                    <p>
                      {category.items.slice(0, 3).join(" · ")}
                      {category.items.length > 3 ? " · e mais" : ""}
                    </p>
                  </div>

                  <span className="category-arrow">↗</span>
                </article>
              ))}
            </div>

            <div className="center-action">
              <Link href="/cardapio" className="btn">
                Ver cardápio completo
              </Link>
            </div>
          </div>
        </section>

        {/* NOVIDADES / PUBLICAÇÕES DO PAINEL */}
        <section className="section container" id="novidades">
          <div className="section-head">
            <div>
              <span className="eyebrow">Acontece por aqui</span>
              <h2 className="serif">Novidades do Sabor.</h2>
              <p className="muted">
                Pratos especiais, promoções e comunicados.
              </p>
            </div>
          </div>

          {posts.length > 0 ? (
            <div className="cards post-cards">
              {posts.map((post) => (
                <article className="post-card" key={post.id}>
                  {post.image ? (
                    <img
                      src={post.image}
                      alt={post.title}
                      loading="lazy"
                    />
                  ) : (
                    <div className="post-placeholder">
                      <span>SABOR DA TERRA</span>
                    </div>
                  )}

                  <div className="post-body">
                    <span className="pill">
                      {getPostTypeLabel(post.type)}
                    </span>

                    <h3>{post.title}</h3>

                    {post.description && <p>{post.description}</p>}

                    {post.price !== null && (
                      <strong className="price">
                        {formatMoney(Number(post.price))}
                      </strong>
                    )}
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-posts">
              As novidades e pratos especiais serão publicados aqui. Acompanhe!
            </div>
          )}
        </section>

        {/* CONTATO E PEDIDOS */}
        <section className="contact-section" id="contato">
          <div className="container contact-inner">
            <div>
              <span className="eyebrow">
                Vai ser um prazer receber seu pedido
              </span>

              <h2 className="serif">
                O sabor de casa
                <br />
                está a uma mensagem.
              </h2>

              <p>
                Escolha suas combinações e finalize seu pedido diretamente pelo
                WhatsApp.
              </p>
            </div>

            <div className="contact-card">
              <span>FAÇA SEU PEDIDO</span>

              <Link href="/cardapio" className="btn gold">
                Montar minha marmita ↗
              </Link>

              <a
                href={whatsappLink}
                target={whatsappNumber ? "_blank" : undefined}
                rel={whatsappNumber ? "noopener noreferrer" : undefined}
              >
                Conversar pelo WhatsApp
              </a>

              <div className="contact-details">
                <b>{restaurantAddress}</b>
                <span>{restaurantHours}</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* RODAPÉ */}
      <footer className="footer">
        <div className="container footer-grid">
          <div>
            <b className="footer-brand">{RESTAURANT.brand}</b>
            <p>Comida de verdade, feita com carinho.</p>
          </div>

          <div>
            <span>{RESTAURANT.city}</span>
            <Link href="/admin">Acesso administrativo</Link>
          </div>
        </div>

        <div className="container footer-bottom">
          © {new Date().getFullYear()} {RESTAURANT.brand}. Feito com carinho.
        </div>
      </footer>

      {/* BOTÃO FLUTUANTE DO WHATSAPP */}
      {whatsappNumber && (
        <a
          className="whatsapp-float"
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Conversar com o Sabor da Terra pelo WhatsApp"
        >
          WhatsApp ↗
        </a>
      )}
    </>
  );
}

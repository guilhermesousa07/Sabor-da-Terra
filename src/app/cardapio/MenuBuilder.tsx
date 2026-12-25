"use client";
import { useState } from "react";
import { MENU_CATEGORIES, DEFAULT_MARMITA_PRICES } from "@/lib/menu-data";

type Product = { id: number; name: string; category: string; available: boolean; description?: string | null };
type Size = "P" | "M" | "G";
type CartLine = { id: string; size: Size; price: number; items: string[]; quantity: number };

const money = (n: number) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export default function MenuBuilder({ products, prices }: { products: Product[]; prices: Record<Size, number> }) {
  const [size, setSize] = useState<Size>("M");
  const [selected, setSelected] = useState<string[]>([]);
  const [feedback, setFeedback] = useState("");

  function toggle(name: string) {
    setSelected((current) => current.includes(name) ? current.filter((x) => x !== name) : [...current, name]);
  }

  function addToCart() {
    if (!selected.length) { setFeedback("Escolha pelo menos um alimento para montar sua marmita."); return; }
    const key = "sabor-cart-v2";
    let cart: CartLine[] = [];
    try { cart = JSON.parse(localStorage.getItem(key) || "[]"); } catch { cart = []; }
    cart.push({ id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`, size, price: prices[size] ?? DEFAULT_MARMITA_PRICES[size], items: selected, quantity: 1 });
    localStorage.setItem(key, JSON.stringify(cart));
    window.dispatchEvent(new Event("sabor-cart-updated"));
    setSelected([]);
    setFeedback(`Marmita ${size} adicionada ao carrinho!`);
  }

  return <div className="menu-builder">
    <section className="size-panel">
      <div><span className="eyebrow">Monte do seu jeito</span><h2 className="serif">Escolha o tamanho</h2><p className="muted">Selecione o tamanho da sua marmita e depois escolha os alimentos.</p></div>
      <div className="size-options">
        {(["P", "M", "G"] as Size[]).map((s) => <button type="button" key={s} className={`size-option ${size === s ? "selected" : ""}`} onClick={() => setSize(s)}><b>{s}</b><span>{money(prices[s] ?? DEFAULT_MARMITA_PRICES[s])}</span></button>)}
      </div>
    </section>

    {products.length === 0 && <div className="notice" style={{marginBottom:22}}>Cardápio padrão exibido. A equipe pode cadastrar e controlar os alimentos pelo painel administrativo.</div>}
    <div className="menu-categories">
      {MENU_CATEGORIES.map((category) => {
        const configured = products.filter((p) => p.category === category.name);
        const availableNames = products.length === 0 ? [...category.items] : configured.filter((p) => p.available).map((p) => p.name);
        if (!availableNames.length) return null;
        return <section className="menu-category" key={category.name}>
          <div className="menu-category-heading"><span className="category-mark"/><h2>{category.name}</h2><span>{availableNames.length} opções</span></div>
          <div className="ingredient-grid">{availableNames.map((name) => <label className={`ingredient-option ${selected.includes(name) ? "chosen" : ""}`} key={name}><input type="checkbox" checked={selected.includes(name)} onChange={() => toggle(name)}/><span className="ingredient-check">{selected.includes(name) ? "✓" : "+"}</span><span>{name}</span></label>)}</div>
        </section>;
      })}
    </div>
    <div className="builder-summary"><div><b>{selected.length} alimento(s) selecionado(s)</b><span>Marmita {size} · {money(prices[size] ?? DEFAULT_MARMITA_PRICES[size])}</span></div><button className="btn gold" type="button" onClick={addToCart}>Adicionar marmita ao carrinho</button></div>
    {feedback && <p className="notice" role="status">{feedback}</p>}
  </div>;
}

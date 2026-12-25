"use client";
import { useEffect, useMemo, useState } from "react";

type Size = "P" | "M" | "G";
type Item = { id: string; size: Size; price: number; items: string[]; quantity: number };
const money = (n: number) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export default function CartClient({ whatsapp }: { whatsapp: string }) {
  const [items, setItems] = useState<Item[]>([]);
  const [name, setName] = useState(""); const [phone, setPhone] = useState("");
  const [mode, setMode] = useState("Entrega"); const [address, setAddress] = useState(""); const [notes, setNotes] = useState(""); const [ready, setReady] = useState(false);
  function load() { try { setItems(JSON.parse(localStorage.getItem("sabor-cart-v2") || "[]")); } catch { setItems([]); } setReady(true); }
  useEffect(() => { load(); window.addEventListener("sabor-cart-updated", load); return () => window.removeEventListener("sabor-cart-updated", load); }, []);
  const total = useMemo(() => items.reduce((sum, x) => sum + x.price * x.quantity, 0), [items]);
  function save(next: Item[]) { setItems(next); localStorage.setItem("sabor-cart-v2", JSON.stringify(next)); window.dispatchEvent(new Event("sabor-cart-updated")); }
  function finish() {
    if (!whatsapp) { alert("O WhatsApp do restaurante ainda não foi configurado."); return; }
    if (!name.trim() || !phone.trim() || (mode === "Entrega" && !address.trim())) { alert("Preencha nome, telefone e endereço para entrega."); return; }
    if (!items.length) return;
    const lines = items.map((x, i) => `Marmita ${i + 1} · ${x.size} · ${money(x.price)} x${x.quantity}\n${x.items.map((food) => `  - ${food}`).join("\n")}`).join("\n\n");
    const msg = `Olá! Quero fazer um pedido no Sabor da Terra.\n\n${lines}\n\nTotal: ${money(total)}\n\nNome: ${name}\nTelefone: ${phone}\nModalidade: ${mode}${mode === "Entrega" ? `\nEndereço: ${address}` : ""}\nObservações: ${notes || "Nenhuma"}\n\nAguardo confirmação. A taxa de entrega, se houver, pode ser confirmada pela equipe.`;
    window.open(`https://wa.me/${whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
  }
  if (!ready) return <p>Carregando carrinho...</p>;
  return <div className="container section cart-page"><a href="/cardapio" className="muted">← Voltar ao cardápio</a><div className="menu-intro"><span className="eyebrow">Seu pedido</span><h1 className="serif">Carrinho</h1><p>Confira suas marmitas e informe como deseja receber.</p></div>
    {!items.length ? <div className="notice">Seu carrinho está vazio. <a href="/cardapio"><b>Montar minha marmita</b></a></div> : <div className="cart-layout"><section className="admin-panel"><h2 className="serif">Suas marmitas</h2>{items.map((x, index) => <article className="cart-line" key={x.id}><div className="cart-line-head"><div><span className="pill">MARMITA {x.size}</span><h3>{money(x.price)} <small>cada</small></h3></div><button className="text-danger" onClick={() => save(items.filter((y) => y.id !== x.id))}>Remover</button></div><p className="muted">{x.items.join(" · ")}</p><div className="row" style={{justifyContent:"flex-end"}}><button className="quantity-btn" onClick={() => save(items.map((y) => y.id === x.id ? {...y, quantity: Math.max(1, y.quantity - 1)} : y))}>−</button><b>{x.quantity}</b><button className="quantity-btn" onClick={() => save(items.map((y) => y.id === x.id ? {...y, quantity: y.quantity + 1} : y))}>+</button></div></article>)}<div className="cart-total"><span>Total do pedido</span><strong>{money(total)}</strong></div></section>
      <section className="admin-panel"><h2 className="serif">Como deseja receber?</h2><div className="field"><label>Seu nome</label><input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name"/></div><div className="field"><label>Telefone para contato</label><input value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel"/></div><div className="field"><label>Modalidade</label><select value={mode} onChange={(e) => setMode(e.target.value)}><option>Entrega</option><option>Retirada no restaurante</option></select></div>{mode === "Entrega" && <div className="field"><label>Endereço completo</label><textarea value={address} onChange={(e) => setAddress(e.target.value)} rows={3}/></div>}<div className="field"><label>Observações</label><textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={2}/></div><button className="btn checkout-btn" onClick={finish}>Finalizar pelo WhatsApp</button><p className="muted" style={{fontSize:12}}>O pedido será confirmado pela equipe na conversa do WhatsApp. Não há pagamento online nesta etapa.</p></section></div>}
  </div>;
}

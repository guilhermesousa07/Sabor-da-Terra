export const MENU_CATEGORIES = [
  { name: "CLÁSSICOS", items: ["Arroz branco", "Feijão caldo", "Feijão tropeiro", "Macarrão"] },
  { name: "GUARNIÇÕES", items: ["Batata frita", "Purê de batata"] },
  { name: "VERDURAS", items: ["Quiabo com carne moída"] },
  { name: "CARNES", items: ["Peito frango ao molho", "Bife porco", "Coxinha de frango assado", "Linguiça assada"] },
  { name: "SALADAS", items: ["Beterraba", "Vinagrete", "Mix de legumes", "Couve-flor", "Alface"] },
  { name: "FRUTAS", items: ["Abacaxi"] },
] as const;

export const DEFAULT_MARMITA_PRICES = { P: 20, M: 25, G: 30 } as const;
export const DEFAULT_MENU_PRODUCTS = MENU_CATEGORIES.flatMap((category) =>
  category.items.map((name) => ({ name, category: category.name }))
);

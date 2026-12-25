import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "Sabor da Terra | Restaurante em Araçuaí",
  description: "Comida caseira feita com carinho. Confira os pratos do dia, novidades e cardápio do Sabor da Terra.",
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}

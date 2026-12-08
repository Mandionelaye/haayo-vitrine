import type { ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "./sections-c";

/** Gabarit commun à toutes les pages : en-tête, contenu, pied de page. */
export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <Header />
      <main>{children}</main>
      <Footer />
    </div>
  );
}

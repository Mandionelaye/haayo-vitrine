import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "@/assets/images/haayo-logo.png";
import logoLight from "@/assets/images/haayo-logo-light.png";
import { navLinks } from "@/lib/site-config";
import { cn } from "@/lib/utils";

/** Hauteur de la barre (h-18 = 4.5rem = 72px). */
const HEADER_HEIGHT = 72;

/**
 * Barre de navigation fixe : transparente au-dessus de la première section
 * (le Hero, sur fond navy), blanche dès qu'on l'a dépassée.
 */
export function Header() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const update = () => {
      const hero = document.querySelector("main > section");
      const bottom = hero ? hero.getBoundingClientRect().bottom : 0;
      setSolid(bottom <= HEADER_HEIGHT);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  // Menu mobile ouvert : barre blanche pour que le menu reste lisible.
  const light = solid || open;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-300",
        light
          ? "border-border/60 bg-background/90 shadow-[0_1px_12px_rgba(0,23,59,0.06)] backdrop-blur-lg"
          : "border-transparent bg-transparent",
      )}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-5 py-3 lg:px-8">
        <a href="/" className="relative shrink-0" aria-label="Haayo, accueil">
          <img
            src={logo}
            alt="Haayo"
            width={652}
            height={215}
            className={cn("h-9 w-auto transition-opacity duration-300", light ? "opacity-100" : "opacity-0")}
          />
          <img
            src={logoLight}
            alt=""
            aria-hidden="true"
            width={652}
            height={215}
            className={cn(
              "absolute inset-0 h-9 w-auto transition-opacity duration-300",
              light ? "opacity-0" : "opacity-100",
            )}
          />
        </a>
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Navigation principale">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={cn(
                "text-sm font-medium transition-colors duration-200 hover:text-brand-red",
                light ? "text-navy/80" : "text-navy-foreground/85",
              )}
            >
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a
            href="/#telecharger"
            className="press hidden rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm hover:brightness-110 sm:inline-flex"
          >
            Télécharger Haayo
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className={cn(
              "inline-flex size-11 items-center justify-center rounded-full lg:hidden",
              light ? "text-navy hover:bg-accent" : "text-navy-foreground hover:bg-navy-foreground/10",
            )}
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={open}
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>
      {open && (
        <nav
          className="max-h-[calc(100svh-4.5rem)] overflow-y-auto border-t border-border bg-background px-5 pb-6 pt-2 lg:hidden"
          aria-label="Navigation mobile"
        >
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block border-b border-border/60 py-4 text-lg font-semibold text-navy"
            >
              {l.label}
            </a>
          ))}
          <a
            href="/#telecharger"
            onClick={() => setOpen(false)}
            className="mt-5 flex justify-center rounded-full bg-primary px-5 py-3.5 font-semibold text-primary-foreground"
          >
            Télécharger Haayo
          </a>
        </nav>
      )}
    </header>
  );
}

import { useState } from "react";
import { Button } from "@/components/ui/button";

const NAV_LINKS = [
  { label: "Home", href: "#top" },
  { label: "Essays", href: "#essays" },
  { label: "About", href: "#about" },
  { label: "Reach Us", href: "#contact" },
] as const;

/** Glassmorphic top navigation bar matching the Khothengai editorial context. */
export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="relative z-10 w-full max-w-7xl mx-auto px-8 py-6">
      <nav className="flex flex-row items-center justify-between">
        <a
          href="#top"
          className="text-3xl tracking-tight text-foreground"
          style={{ fontFamily: "'Instrument Serif', serif" }}
        >
          Khothengai
        </a>

        <ul className="hidden md:flex gap-8 text-sm">
          {NAV_LINKS.map((link, index) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={
                  index === 0
                    ? "text-foreground transition-colors hover:text-foreground"
                    : "text-muted-foreground transition-colors hover:text-foreground"
                }
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <Button
          asChild
          variant="glass"
          className="hidden md:inline-flex liquid-glass rounded-full px-6 py-2.5 text-sm text-foreground hover:scale-[1.03]"
        >
          <a href="#essays">Begin Journey</a>
        </Button>

        <button
          type="button"
          className="text-sm text-foreground md:hidden"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
      </nav>

      {menuOpen && (
        <ul className="liquid-glass mt-4 space-y-4 rounded-3xl p-6 text-sm md:hidden">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="block text-foreground transition-colors hover:text-muted-foreground"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}

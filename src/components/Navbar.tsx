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
    <header className="relative z-10 mx-auto w-full max-w-7xl px-5 py-5 sm:px-8 sm:py-6">
      <nav className="flex flex-row items-center justify-between gap-4">
        <a
          href="#top"
          className="text-[26px] leading-none tracking-tight text-foreground sm:text-3xl"
          style={{ fontFamily: "'Instrument Serif', serif" }}
        >
          Khothengai
        </a>

        <ul className="hidden gap-8 text-sm md:flex">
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
          className="liquid-glass inline-flex items-center justify-center rounded-full px-4 py-1.5 text-xs font-medium tracking-wide text-foreground md:hidden"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
      </nav>

      {menuOpen && (
        <div className="liquid-glass mt-4 rounded-3xl p-6 text-sm md:hidden">
          <ul className="space-y-4">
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
          <Button
            asChild
            variant="glass"
            className="mt-5 flex w-full justify-center rounded-full py-2.5 text-sm text-foreground"
          >
            <a href="#essays" onClick={() => setMenuOpen(false)}>
              Begin Journey
            </a>
          </Button>
        </div>
      )}
    </header>
  );
}

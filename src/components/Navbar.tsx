import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { KhothengaiMark } from "@/components/KhothengaiLogo";

const NAV_LINKS = [
  { id: "top", label: "Home", href: "#top" },
  { id: "essays", label: "Essays", href: "#essays" },
  { id: "about", label: "About", href: "#about" },
  { id: "contact", label: "Reach Us", href: "#contact" },
] as const;

type NavSectionId = (typeof NAV_LINKS)[number]["id"];

interface NavbarProps {
  activeSection?: NavSectionId;
}

/** Glassmorphic top navigation bar matching the Khothengai editorial context. */
export function Navbar({ activeSection = "top" }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header className="relative z-30 mx-auto w-full max-w-7xl px-5 py-5 sm:px-8 sm:py-6">
      <nav
        aria-label="Primary navigation"
        className="flex flex-row items-center justify-between gap-4 md:grid md:grid-cols-[1fr_auto_1fr]"
      >
        <a
          href="#top"
          className="group inline-flex items-center gap-2.5 justify-self-start text-foreground transition-opacity hover:opacity-90"
        >
          <KhothengaiMark className="h-7 w-7 shrink-0 transition-transform duration-300 group-hover:scale-105 sm:h-8 sm:w-8" />
          <span className="font-brand text-[25px] font-semibold leading-none tracking-[0.02em] sm:text-[29px]">
            Khothengai
          </span>
        </a>

        <ul className="hidden gap-8 text-sm md:flex md:justify-self-center">
          {NAV_LINKS.map((link) => {
            const isActive = link.id === activeSection;
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={
                    isActive
                      ? "text-foreground transition-colors hover:text-foreground"
                      : "text-[#c4bfb4] transition-colors hover:text-foreground"
                  }
                >
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="hidden justify-self-end md:block">
          <Button asChild variant="glass" className="bg-[#071624]/35 px-6 py-2.5 text-sm">
            <a href="#essays">Begin Journey</a>
          </Button>
        </div>

        <button
          type="button"
          className="liquid-glass inline-flex items-center justify-center rounded-full bg-[#071624]/45 px-4 py-1.5 text-xs font-medium tracking-wide text-foreground md:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-drawer"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
      </nav>

      {menuOpen && (
        <div className="absolute inset-x-5 top-full z-40 mt-1 sm:inset-x-8 md:hidden">
          <div
            id="mobile-nav-drawer"
            className="liquid-glass rounded-3xl bg-[#0b1620]/90 p-6 text-sm shadow-[0_24px_60px_rgba(0,0,0,0.65)] backdrop-blur-xl"
          >
            <ul className="space-y-4">
              {NAV_LINKS.map((link) => {
                const isActive = link.id === activeSection;
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      aria-current={isActive ? "page" : undefined}
                      className={
                        isActive
                          ? "block font-medium text-foreground transition-colors hover:text-muted-foreground"
                          : "block text-[#c4bfb4] transition-colors hover:text-foreground"
                      }
                      onClick={() => setMenuOpen(false)}
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>
            <Button
              asChild
              variant="glass"
              className="mt-5 flex w-full justify-center py-2.5 text-sm"
            >
              <a href="#essays" onClick={() => setMenuOpen(false)}>
                Begin Journey
              </a>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}

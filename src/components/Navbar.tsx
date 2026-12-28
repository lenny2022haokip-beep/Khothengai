import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { KhothengaiMark } from "@/components/KhothengaiLogo";

const NAV_LINKS = [
  { id: "top", label: "Home", href: "#top" },
  { id: "essays", label: "Essays", href: "#essays" },
  { id: "about", label: "About", href: "#about" },
  { id: "contact", label: "Reach Us", href: "#contact" },
] as const;

const SOCIAL_LINKS = [
  {
    name: "Facebook",
    href: "https://facebook.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
        <path d="M13.5 22v-8.2h2.75l.41-3.2H13.5V8.55c0-.93.26-1.56 1.59-1.56h1.7V4.12a22.7 22.7 0 0 0-2.48-.13c-2.46 0-4.14 1.5-4.14 4.26v2.35H7.4v3.2h2.77V22h3.33Z" />
      </svg>
    ),
  },
  {
    name: "WhatsApp",
    href: "https://whatsapp.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
        <path d="M12.04 2a9.92 9.92 0 0 0-8.46 15.11L2.2 22l5.04-1.32A9.93 9.93 0 1 0 12.04 2Zm0 18.14a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-2.99.78.8-2.91-.2-.31a8.22 8.22 0 1 1 6.87 3.77Zm4.51-6.15c-.25-.12-1.46-.72-1.69-.8-.22-.08-.39-.12-.55.12-.17.25-.64.8-.79.97-.14.16-.29.18-.53.06a6.72 6.72 0 0 1-1.98-1.22 7.45 7.45 0 0 1-1.37-1.71c-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.15.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.13-.55-1.34-.76-1.83-.2-.48-.4-.41-.55-.42h-.47a.9.9 0 0 0-.66.31c-.22.24-.86.84-.86 2.05s.88 2.38 1 2.54c.13.17 1.73 2.64 4.19 3.7.59.25 1.04.4 1.4.51.59.19 1.12.16 1.54.1.47-.07 1.46-.6 1.66-1.18.21-.57.21-1.06.15-1.17-.06-.1-.23-.16-.47-.29Z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "https://instagram.com",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-4 w-4"
        aria-hidden="true"
      >
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: "X",
    href: "https://x.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-[15px] w-[15px]" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.451-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
      </svg>
    ),
  },
] as const;

type NavSectionId = (typeof NAV_LINKS)[number]["id"];

interface NavbarProps {
  activeSection?: NavSectionId;
}

/** Fixed glassmorphic top navigation bar matching the Khothengai editorial context. */
export function Navbar({ activeSection = "top" }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-[background-color,border-color,backdrop-filter] duration-300 ${
        scrolled || menuOpen
          ? "border-b border-white/10 bg-[#0b1620]/80 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="relative mx-auto w-full max-w-7xl px-5 py-4 sm:px-8 sm:py-4">
        <nav
          aria-label="Primary navigation"
          className="flex flex-row items-center justify-between gap-4 lg:grid lg:grid-cols-[1fr_auto_1fr]"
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

          <ul className="hidden gap-7 text-sm lg:flex lg:justify-self-center lg:gap-8">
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

          <div className="hidden items-center gap-4 justify-self-end lg:flex">
            <div className="flex items-center gap-1" aria-label="Social links">
              {SOCIAL_LINKS.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.name}
                  title={item.name}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#c4bfb4] transition-colors hover:bg-white/10 hover:text-foreground"
                >
                  {item.icon}
                </a>
              ))}
            </div>

            <Button asChild variant="glass" className="bg-[#071624]/35 px-5 py-2 text-sm">
              <a href="#essays">Begin Journey</a>
            </Button>
          </div>

          <button
            type="button"
            className="liquid-glass inline-flex items-center justify-center rounded-full bg-[#071624]/45 px-4 py-1.5 text-xs font-medium tracking-wide text-foreground lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
        </nav>

        {menuOpen && (
          <div className="absolute inset-x-5 top-full z-40 mt-2 sm:inset-x-8 lg:hidden">
            <div
              id="mobile-nav-drawer"
              className="liquid-glass rounded-3xl bg-[#0b1620]/95 p-6 text-sm shadow-[0_24px_60px_rgba(0,0,0,0.65)] backdrop-blur-xl"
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

              <div className="mt-5 flex items-center justify-center gap-3 border-t border-white/10 pt-5" aria-label="Social links">
                {SOCIAL_LINKS.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.name}
                    title={item.name}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-[#d7d2c8] transition-colors hover:border-white/35 hover:text-foreground"
                  >
                    {item.icon}
                  </a>
                ))}
              </div>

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
      </div>
    </header>
  );
}

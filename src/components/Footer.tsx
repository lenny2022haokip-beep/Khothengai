import { useState, type FormEvent } from "react";
import { KhothengaiMark } from "@/components/KhothengaiLogo";

/** Editorial letterpress dispatch band and Khothengai colophon footer. */
export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer
      id="contact"
      className="border-t border-[#e3dac9]/15 bg-[#08111a] text-[#ede5d5]"
    >
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-24">
        {/* Letterpress Dispatch Frame with subtle registration corners */}
        <div className="relative border border-[#e3dac9]/20 bg-[#0b1620] p-6 sm:p-12 md:p-14">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -left-px -top-px h-3 w-3 border-l-2 border-t-2 border-[#d4453a]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-px -top-px h-3 w-3 border-r-2 border-t-2 border-[#d4453a]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-px -left-px h-3 w-3 border-b-2 border-l-2 border-[#d4453a]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-px -right-px h-3 w-3 border-b-2 border-r-2 border-[#d4453a]"
          />

          <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-14">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-3">
                <span className="rounded-[2px] border border-[#e05a4f]/65 px-2.5 py-0.5 text-[10px] uppercase tracking-[0.24em] text-[#e05a4f]">
                  Dispatch
                </span>
                <span className="text-[10px] uppercase tracking-[0.24em] text-[#9d9689]">
                  By Letter Only
                </span>
              </div>

              <h2 className="mt-5 font-display text-4xl font-light leading-[1.05] tracking-tight text-[#ede5d5] sm:text-5xl md:text-6xl">
                Get new essays by email.
              </h2>

              <p className="mt-4 max-w-md text-sm leading-relaxed text-[#9d9689]">
                Occasional letters when a finished piece leaves the desk. No
                schedule, no tracking, no noise.
              </p>
            </div>

            <div className="lg:col-span-6">
              {subscribed ? (
                <div className="rounded-[3px] border border-[#e3dac9]/40 bg-[#e3dac9] px-6 py-5 text-[#191613]">
                  <div className="flex items-center justify-between gap-4">
                    <p className="text-[10px] uppercase tracking-[0.22em] text-[#9e231b]">
                      Dispatch Recorded (Preview)
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubscribed(false)}
                      className="text-[10px] uppercase tracking-[0.18em] text-[#191613]/70 underline underline-offset-4 transition-colors hover:text-[#9e231b]"
                    >
                      Change
                    </button>
                  </div>
                  <p className="mt-1 font-display text-2xl font-normal">
                    You&apos;re on the list—we&apos;ll write when the next essay
                    is ready.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-4 sm:flex-row sm:items-end"
                >
                  <div className="flex-1">
                    <label
                      htmlFor="dispatch-email"
                      className="block text-[10px] uppercase tracking-[0.24em] text-[#9d9689]"
                    >
                      Reader Address
                    </label>
                    <input
                      id="dispatch-email"
                      type="email"
                      required
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      placeholder="you@example.com"
                      className="mt-2 w-full border-b border-[#e3dac9]/30 bg-transparent py-3 text-base text-[#ede5d5] placeholder:text-[#9d9689]/60 transition-colors focus:border-[#e05a4f] focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex w-full shrink-0 cursor-pointer items-center justify-center rounded-[3px] border border-[#b82d23] bg-[#a6241b] px-7 py-3.5 text-[11px] uppercase tracking-[0.22em] text-[#f5efe6] transition-colors duration-300 hover:bg-[#8a1d16] sm:w-auto"
                  >
                    Send Dispatch
                  </button>
                </form>
              )}

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-xs text-[#9d9689]">
                <span>Local preview · no emails are stored yet.</span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#9d9689]/75">
                  Unsubscribe anytime
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Minimal Literary Press Colophon */}
        <div className="mt-12 flex flex-col gap-5 border-t border-[#e3dac9]/15 pt-8 text-xs text-[#9d9689] sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2.5">
            <a
              href="#top"
              className="group inline-flex items-center gap-2.5 text-[#ede5d5] transition-opacity hover:opacity-90"
            >
              <KhothengaiMark className="h-6 w-6 shrink-0 transition-transform duration-300 group-hover:scale-105" />
              <span className="font-brand text-2xl font-semibold leading-none tracking-[0.02em]">
                Khothengai
              </span>
            </a>
            <span className="text-[10px] uppercase tracking-[0.22em] text-[#e05a4f]">
              Press
            </span>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap gap-7 text-[11px] uppercase tracking-[0.2em]"
          >
            <a href="#top" className="transition-colors hover:text-[#ede5d5]">
              Top
            </a>
            <a href="#essays" className="transition-colors hover:text-[#ede5d5]">
              Shelf
            </a>
            <a href="#about" className="transition-colors hover:text-[#ede5d5]">
              Khothengai
            </a>
            <a href="#contact" className="transition-colors hover:text-[#ede5d5]">
              Dispatch
            </a>
          </nav>

          <span className="text-[11px] tracking-wide text-[#9d9689]/80">
            Exploring Ideas. Questioning Assumptions. Pursuing Wisdom.
          </span>
        </div>
      </div>
    </footer>
  );
}

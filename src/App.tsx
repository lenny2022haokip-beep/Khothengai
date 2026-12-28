import { useEffect, useState } from "react";
import { ESSAYS } from "@/data/essays";
import { Hero } from "@/components/Hero";
import { BookShelfSection } from "@/components/BookShelfSection";
import { AboutSection } from "@/components/AboutSection";
import { EssayReader } from "@/components/EssayReader";
import { Footer } from "@/components/Footer";

/** Root Khothengai application handling hash-based essay reading and section navigation. */
export function App() {
  const [hash, setHash] = useState(() => window.location.hash);

  useEffect(() => {
    const onHashChange = () => setHash(window.location.hash);
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const activeEssay = ESSAYS.find((essay) => hash === `#read-${essay.slug}`);

  useEffect(() => {
    if (activeEssay) {
      document.title = `${activeEssay.title} — Khothengai`;
      window.scrollTo({ top: 0, behavior: "instant" });
    } else {
      document.title = "Khothengai: essays for unhurried minds";
      if (hash === "#top" || !hash) {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        document.getElementById(hash.slice(1))?.scrollIntoView();
      }
    }
  }, [hash, activeEssay]);

  return (
    <>
      {activeEssay ? (
        <EssayReader essay={activeEssay} />
      ) : (
        <>
          <Hero />
          <BookShelfSection />
          <AboutSection />
        </>
      )}
      <Footer />
    </>
  );
}

export default App;

"use client";

import { MotionConfig } from "framer-motion";
import { Services, Pricing, FAQ } from "./sections/Commerce";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MagicCursor } from "@/components/effects/MagicCursor";
import { FloatingTechIcons } from "@/components/effects/FloatingTechIcons";
import { Hero } from "@/components/sections/Hero";
import { StatsBar } from "@/components/sections/StatsBar";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Trajectory } from "@/components/sections/Trajectory";
import { Projects } from "@/components/sections/Projects";
// import { Research } from "@/components/sections/Research";
import { Certificates } from "@/components/sections/Certificates";
import { Testimonials } from "@/components/sections/Testimonials";
import { Contact } from "@/components/sections/Contact";

import { useSyncExternalStore } from "react";
const query = "(prefers-reduced-motion: reduce)";
function listen(update: () => void) {
  const pref = matchMedia(query);
  pref.addEventListener("change", update);
  return () => pref.removeEventListener("change", update);
}
export function HomePage({ enabled }: { enabled: boolean }) {
  const reduced = useSyncExternalStore(
    listen,
    () => matchMedia(query).matches,
    () => true,
  );
  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="skip">
        Skip to content
      </a>
      {!reduced && (
        <>
          <MagicCursor />
          <FloatingTechIcons density="page" />
        </>
      )}
      <div className="relative z-[2]">
        <Navbar />
        <main id="main">
          <Hero reduced={reduced} />
          <StatsBar />
          <About />
          <Services />
          <Projects />
          <Trajectory />
          <Skills />
          <Certificates />
          <Pricing />
          <Testimonials />
          <FAQ />
          <Contact enabled={enabled} />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}

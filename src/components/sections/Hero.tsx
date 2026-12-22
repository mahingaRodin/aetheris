"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/data";
import { HeroShader } from "@/components/effects/HeroShader";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { BrandLogo } from "@/components/ui/BrandLogo";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.055, delayChildren: 0 },
  },
};

const item = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function Hero({ reduced }: { reduced: boolean }) {
  return (
    <header
      id="home"
      className="relative flex min-h-svh pt-20 pb-9 md:pt-24 md:pb-12 flex-col items-center justify-center overflow-hidden"
    >
      {!reduced && <HeroShader />}

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background/40 via-transparent to-background" />

      <motion.div
        variants={container}
        initial={false}
        animate="show"
        className="relative z-10 mx-auto max-w-6xl px-4 text-center md:px-16"
      >
        <motion.div
          variants={item}
          className="mb-4 md:mb-6 flex justify-center"
        >
          <BrandLogo size={72} animated priority />
        </motion.div>

        <motion.div variants={item} className="mb-4 md:mb-6">
          <span className="inline-block border border-primary/40 bg-primary/5 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-primary">
            {siteConfig.name} · {siteConfig.role}
          </span>
        </motion.div>

        <motion.h1
          variants={item}
          className="mb-5 md:mb-8 font-display text-[clamp(1.85rem,8.6vw,3rem)] text-balance font-extrabold leading-[1.1] tracking-tight md:text-6xl lg:text-[4rem]"
        >
          {siteConfig.headline
            .split(/(build|deploy|maintain)/i)
            .map((word, i) =>
              i % 2 ? (
                <span key={i} className="text-gold-gradient">
                  {word}
                </span>
              ) : (
                word
              ),
            )}
        </motion.h1>
        <motion.p
          variants={item}
          className="mx-auto mb-4 md:mb-6 max-w-2xl font-sans text-base leading-relaxed text-muted md:text-lg"
        >
          {siteConfig.subheadline}
        </motion.p>

        <motion.div
          variants={item}
          className="mb-5 md:mb-8 text-sm leading-6 text-muted"
        >
          {siteConfig.availability && (
            <p className="text-secondary">
              <span aria-hidden>● </span>
              {siteConfig.availability}
            </p>
          )}
          {siteConfig.location} · {siteConfig.timezone} · Available worldwide
        </motion.div>
        <motion.div
          variants={item}
          className="flex flex-wrap flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6"
        >
          <MagneticButton href={siteConfig.ctaPrimary.href}>
            {siteConfig.ctaPrimary.label}
          </MagneticButton>
          <MagneticButton
            href={siteConfig.ctaSecondary.href}
            variant="secondary"
          >
            {siteConfig.ctaSecondary.label}
          </MagneticButton>
          {siteConfig.cv && (
            <a download href={siteConfig.cv} className="action">
              Download CV ↓
            </a>
          )}
        </motion.div>
        <motion.a
          variants={item}
          className="inline-block mt-7 text-sm text-muted hover:text-primary"
          href="#trajectory"
        >
          Hiring an engineer? View my experience →
        </motion.a>
      </motion.div>
    </header>
  );
}

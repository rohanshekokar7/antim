"use client";

import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useRef } from "react";
import HoverAnimationButton from "@/components/ui/HoverAnimationButton";
import Image from "next/image";
import Link from "next/link";
import { siteContent } from "@/content/site";

export default function HeroNextConfo() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const smoothY = useSpring(imgY, { stiffness: 400, damping: 40 });
  const smoothScale = useSpring(imgScale, { stiffness: 400, damping: 40 });

  return (
    <div ref={ref} data-hero>
      {/* ─── IMAGE SECTION ─── */}
      <section data-dark-section className="relative h-hero-image overflow-hidden bg-[#0a0a0f]">
        <motion.div
          className="absolute inset-0 will-change-transform"
          style={{
            y: smoothY,
            scale: smoothScale,
            backfaceVisibility: "hidden",
          }}
        >
          <Image
            src={siteContent.hero.image}
            alt={siteContent.hero.imageAlt}
            fill
            className="object-cover object-[center_66%] scale-[1.1] grayscale brightness-[0.45] contrast-110"
            priority
            sizes="100vw"
          />
        </motion.div>
        {/* Fade from image into blue — sits at the very bottom of the image section */}
        <div
          className="absolute bottom-0 left-0 right-0 h-hero-gradient pointer-events-none"
          style={{ background: "linear-gradient(to bottom, transparent 0%, #2563eb 100%)" }}
          aria-hidden
        />
      </section>

      {/* ─── BLUE SECTION ─── */}
      <section data-hero-end data-dark-section className="relative bg-[#2563eb] pb-10 lg:pb-14">
        <div className="mx-auto max-w-[1400px] px-6 pt-6 lg:px-10 lg:pt-10">
          {/* Headline: GLOBAL ENTREPRENEURSHIP left, SUMMIT 2027 right-aligned below */}
          <h1>
            <span className="mb-2 block font-extrabold italic tracking-[-0.03em] [word-spacing:0.25em] text-white text-[1.9rem] sm:text-[3rem] md:text-[4rem] lg:text-[4.75rem] xl:text-[5.5rem] leading-[0.95] uppercase">
              {siteContent.hero.headlineLine1}
            </span>
            <span className="block text-right font-extrabold italic tracking-[-0.04em] text-white text-[2.5rem] sm:text-[4rem] md:text-[5.25rem] lg:text-[6.5rem] xl:text-[7.5rem] leading-[0.95] uppercase">
              {siteContent.hero.headlineLine2}
            </span>
          </h1>

          {/* Bottom bar: CTA left, location + date right */}
          <div className="mt-20 lg:mt-28 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 lg:gap-12">
            {/* Left: tagline + description + button */}
            <div className="max-w-lg">
              <p className="text-2xl sm:text-3xl font-bold text-white uppercase tracking-wide">
                {siteContent.hero.tagline}
              </p>
              <p className="mt-2.5 text-lg sm:text-lg leading-relaxed text-white/90">
                {siteContent.hero.description}
              </p>
              <HoverAnimationButton
                href={siteContent.hero.ctaHref}
                className="btn-hover-anim-hero mt-12 !py-4 !px-10 text-[17px] tracking-widest"
              >
                {siteContent.hero.ctaLabel}
              </HoverAnimationButton>
            </div>

            {/* Right: location + date boxes */}
            <div className="flex flex-wrap items-center gap-4 lg:gap-5">
              <div className="flex items-center gap-3 bg-[#1d4ed8] px-6 py-4 text-white">
                <svg className="h-5 w-5 shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 010-5 2.5 2.5 0 010 5z" />
                </svg>
                <span className="text-base font-medium uppercase tracking-widest">{siteContent.hero.locationLabel}</span>
              </div>
              <div className="flex items-center gap-3 bg-[#1d4ed8] px-6 py-4 text-white">
                <svg className="h-5 w-5 shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.1 0-2 .9-2 2v14a2 2 0 002 2h14a2 2 0 002-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11z" />
                </svg>
                <span className="text-base font-medium uppercase tracking-widest">{siteContent.hero.dateLabel}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Crossed Diagonal Marquee Ribbons */}
      <div className="relative z-30 -mt-6 -mb-6 overflow-hidden py-10 select-none">
        {/* Back dark ribbon tilted down */}
        <div className="relative z-10 -mx-12 rotate-[1.8deg] bg-[#0f172a] border-y border-white/15 py-2.5 shadow-lg">
          <div className="flex w-max animate-marquee-right-left items-center gap-8 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.25em] text-white/85">
            {Array.from({ length: 6 }).map((_, i) => (
              <span key={i} className="flex items-center gap-8 shrink-0">
                <span>15,000+ ATTENDEES</span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#bae6fd]" />
                <span>IIT KHARAGPUR</span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#bae6fd]" />
                <span>45+ SPEAKERS</span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#bae6fd]" />
                <span>24+ SESSIONS</span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#bae6fd]" />
              </span>
            ))}
          </div>
        </div>

        {/* Front high-contrast ribbon tilted up */}
        <div className="relative z-20 -mx-12 -mt-6 -rotate-[1.8deg] bg-[#bae6fd] py-3.5 sm:py-4 shadow-[0_14px_40px_rgba(0,0,0,0.45)]">
          <div className="flex w-max animate-marquee-slow items-center gap-10 font-space-grotesk text-base sm:text-xl font-extrabold uppercase tracking-wider text-[#0f172a]">
            {Array.from({ length: 6 }).map((_, i) => (
              <span key={i} className="flex items-center gap-10 shrink-0">
                <Link href="/submission" className="hover:text-[#2563eb] transition-colors">
                  ABSTRACT SUBMISSION: 15 DEC 2026
                </Link>
                <span className="text-[#2563eb]">✳</span>
                <Link href="/register/conference" className="hover:text-[#2563eb] transition-colors">
                  EARLY BIRD: 10 JAN 2027
                </Link>
                <span className="text-[#2563eb]">✳</span>
                <Link href="/register/ges" className="hover:text-[#2563eb] transition-colors">
                  GES SUMMIT 2027
                </Link>
                <span className="text-[#2563eb]">✳</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

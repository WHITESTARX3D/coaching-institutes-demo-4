import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

const EASE = [0.16, 1, 0.3, 1] as const;

/* ── Ink settling into paper ─────────────────────────────── */
export function Reveal({
  children,
  delay = 0,
  y = 22,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? { opacity: 0 } : { opacity: 0, y, filter: "blur(7px)" }}
      whileInView={reduced ? { opacity: 1 } : { opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.8, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

export function RuleDraw({
  className = "",
  delay = 0,
  height = 3,
}: {
  className?: string;
  delay?: number;
  height?: number;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.span
      aria-hidden
      style={{ height, transformOrigin: "left center" }}
      className={`block w-full bg-vermilion ${className}`}
      initial={reduced ? { opacity: 0 } : { scaleX: 0, opacity: 1 }}
      whileInView={reduced ? { opacity: 1 } : { scaleX: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 1.05, delay, ease: EASE }}
    />
  );
}

/* ── Section marginalia heading (hangs into the left margin) ─ */
export function SectionHead({
  num,
  eyebrow,
  title,
  sub,
  onDark = false,
  className = "",
}: {
  num: string;
  eyebrow: string;
  title: string;
  sub?: string;
  onDark?: boolean;
  className?: string;
}) {
  return (
    <div className={className}>
      <Reveal>
        <div className="flex items-center gap-3">
          <span
            className={`font-display tnum text-[13px] font-medium tracking-widest ${
              onDark ? "text-gold-soft" : "text-vermilion"
            }`}
          >
            {num}
          </span>
          <span className={`h-px w-8 ${onDark ? "bg-gold-soft/70" : "bg-vermilion/45"}`} />
          <span
            className={`font-ui text-[10px] font-medium uppercase tracking-[0.3em] ${
              onDark ? "text-gold-soft" : "text-gold"
            }`}
          >
            {eyebrow}
          </span>
        </div>
      </Reveal>
      <Reveal delay={0.07}>
        <h2
          className={`font-bengali balance mt-4 text-[2rem] leading-[1.18] font-bold sm:text-[2.6rem] lg:text-[3rem] ${
            onDark ? "text-cream" : "text-inkdeep"
          }`}
        >
          {title}
        </h2>
      </Reveal>
      <div className="mt-5 max-w-[13rem]">
        <RuleDraw delay={0.18} />
      </div>
      {sub && (
        <Reveal delay={0.2}>
          <p
            className={`font-display mt-5 max-w-md text-[1.05rem] italic leading-relaxed ${
              onDark ? "text-cream/75" : "text-terracotta"
            }`}
          >
            {sub}
          </p>
        </Reveal>
      )}
    </div>
  );
}

/* ── Terracotta moulding divider (temple plaque band) ─────── */
export function Divider({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`flex items-center gap-4 px-6 ${className}`}>
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-terracotta/45 to-terracotta/45" />
      <svg width="86" height="18" viewBox="0 0 86 18" className="shrink-0">
        <path
          d="M43 1.5 48.5 9 43 16.5 37.5 9Z"
          fill="none"
          stroke="#9D4936"
          strokeWidth="1.1"
          opacity="0.75"
        />
        <path d="M43 5.5 45.7 9 43 12.5 40.3 9Z" fill="#B83232" opacity="0.85" />
        <circle cx="27" cy="9" r="2.4" fill="none" stroke="#C49A50" strokeWidth="1.1" />
        <circle cx="59" cy="9" r="2.4" fill="none" stroke="#C49A50" strokeWidth="1.1" />
        <circle cx="15" cy="9" r="1.3" fill="#C49A50" opacity="0.8" />
        <circle cx="71" cy="9" r="1.3" fill="#C49A50" opacity="0.8" />
        <path d="M0 9h9M77 9h9" stroke="#9D4936" strokeWidth="1" opacity="0.5" />
      </svg>
      <span className="h-px flex-1 bg-gradient-to-l from-transparent via-terracotta/45 to-terracotta/45" />
    </div>
  );
}

/* ── Alpana corner ornament, drawn in, low opacity ───────── */
export function AlpanaCorner({
  className = "",
  stroke = "#B83232",
  opacity = 0.16,
  size = 220,
}: {
  className?: string;
  stroke?: string;
  opacity?: number;
  size?: number;
}) {
  const reduced = useReducedMotion();
  return (
    <svg
      aria-hidden
      viewBox="0 0 220 220"
      width={size}
      height={size}
      className={className}
      fill="none"
      stroke={stroke}
      strokeWidth="1.4"
      strokeLinecap="round"
      style={{ opacity }}
    >
      <motion.g
        initial={reduced ? { opacity: 1 } : { opacity: 0, scale: 0.9, rotate: -7 }}
        whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformOrigin: "0px 0px" }}
      >
        <path d="M8 8h90M8 8v90" strokeWidth="2" />
        <path d="M18 18h72M18 18v72" opacity="0.6" />
        <path d="M96 30c-26 6-44 26-48 54 26-6 44-26 48-54Z" opacity="0.75" />
        <path d="M96 30c-14 18-24 34-30 52" opacity="0.55" />
        <path d="M30 96c6-26 26-44 54-48-6 26-26 44-54 48Z" opacity="0.75" />
        <path d="M30 96c18-14 34-24 52-30" opacity="0.55" />
        <circle cx="96" cy="30" r="4" />
        <circle cx="30" cy="96" r="4" />
        <circle cx="72" cy="72" r="14" opacity="0.7" />
        <circle cx="72" cy="72" r="24" strokeDasharray="1 7" opacity="0.8" />
        <path d="M110 8c8 6 8 14 0 20M8 110c6 8 14 8 20 0" opacity="0.6" />
        <circle cx="122" cy="8" r="2.5" />
        <circle cx="8" cy="122" r="2.5" />
      </motion.g>
    </svg>
  );
}

/* ── The mark: open book + pen + alpana ring ─────────────── */
export function Logo({
  size = 52,
  className = "",
  bookColor = "#B83232",
  penColor = "#244B3A",
  ringColor = "#B83232",
}: {
  size?: number;
  className?: string;
  bookColor?: string;
  penColor?: string;
  ringColor?: string;
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      className={className}
      role="img"
      aria-label="সাহিত্য পাঠশালা logo"
    >
      <circle
        cx="32"
        cy="32"
        r="29"
        fill="none"
        stroke={ringColor}
        strokeWidth="2.2"
        strokeDasharray="0.5 4.6"
        strokeLinecap="round"
        opacity="0.9"
      />
      <circle cx="32" cy="2.6" r="2.4" fill={ringColor} />
      <circle cx="32" cy="61.4" r="2.4" fill={ringColor} />
      <circle cx="2.6" cy="32" r="2.4" fill={ringColor} />
      <circle cx="61.4" cy="32" r="2.4" fill={ringColor} />
      <path
        d="M32 25.4c-4.7-3.7-11.3-5-17.9-3.7v16.6c6.6-1.3 13.2 0 17.9 3.7 4.7-3.7 11.3-5 17.9-3.7V21.7c-6.6-1.3-13.2 0-17.9 3.7Z"
        fill={bookColor}
      />
      <path d="M32 25.4v16.6" stroke="#FFF5E6" strokeWidth="1.6" strokeLinecap="round" />
      <path
        d="M46.4 12.6l5 5-14.6 14.6-6.6 1.6 1.6-6.6L46.4 12.6Z"
        fill={penColor}
        stroke={penColor}
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <path d="M44.4 14.6l5 5" stroke="#FFF5E6" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M30.2 34.4l3.6 3.6" stroke="#FFF5E6" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

/* ── Rotating admission seal on a circular text path ─────── */
export function Seal({ size = 168 }: { size?: number }) {
  const text = "২০২৭ শিক্ষাবর্ষে ভর্তি চলছে · Sahitya Pathshala · ";
  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg viewBox="0 0 200 200" width={size} height={size} className="seal-spin">
        <defs>
          <path
            id="seal-circle"
            d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0"
            fill="none"
          />
        </defs>
        <circle cx="100" cy="100" r="88" fill="none" stroke="#B83232" strokeWidth="1.2" opacity="0.55" />
        <circle
          cx="100"
          cy="100"
          r="62"
          fill="none"
          stroke="#B83232"
          strokeWidth="1.6"
          strokeDasharray="1 6"
          strokeLinecap="round"
          opacity="0.7"
        />
        <text
          fill="#B83232"
          style={{ fontFamily: "var(--font-bengali)", fontSize: "15.5px", fontWeight: 600, letterSpacing: "0.5px" }}
        >
          <textPath href="#seal-circle" startOffset="0%">
            {text}
          </textPath>
        </text>
      </svg>
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="font-display tnum text-[2rem] leading-none font-bold text-inkdeep">2027</span>
        <span className="font-ui mt-1 text-[9px] font-medium tracking-[0.28em] text-vermilion uppercase">
          Admission
        </span>
        <span className="mt-2 block h-px w-8 bg-gold" />
        <span className="font-bengali mt-1.5 text-[12px] font-semibold text-terracotta">ভর্তি চলছে</span>
      </div>
    </div>
  );
}

/* ── Small floating literary sketches ────────────────────── */
export function SketchBook({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 84" className={className} fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M60 20c-11-8-26-11-42-8v52c16-3 31 0 42 8 11-8 26-11 42-8V12c-16-3-31 0-42 8Z" />
      <path d="M60 20v52" />
      <path d="M26 30c6-1 12 0 17 3M26 42c6-1 12 0 17 3M26 54c6-1 12 0 17 3" opacity="0.65" />
      <path d="M94 30c-6-1-12 0-17 3M94 42c-6-1-12 0-17 3M94 54c-6-1-12 0-17 3" opacity="0.65" />
    </svg>
  );
}

export function SketchQuill({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 90 110" className={className} fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M74 10C46 18 26 40 20 68c14 6 32 2 44-10 10-10 14-26 10-48Z" />
      <path d="M66 22C50 34 38 48 30 66" opacity="0.7" />
      <path d="M20 68 8 100l34-24" />
      <path d="M20 68l14 8" opacity="0.7" />
    </svg>
  );
}

import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowDown } from "lucide-react";
import { Reveal, Seal, SketchBook, SketchQuill } from "../lib/ui";

const EASE = [0.16, 1, 0.3, 1] as const;

export default function Hero({ onAdmission, ready }: { onAdmission: () => void; ready: boolean }) {
  const reduced = useReducedMotion();
  const still = reduced || !ready;

  const line = (text: string, i: number, accent = false) => (
    <motion.span
      className="block overflow-hidden"
      initial={reduced ? { opacity: 0 } : { y: "110%" }}
      animate={still && !ready ? (reduced ? { opacity: 0 } : { y: "110%" }) : { y: "0%", opacity: 1 }}
      transition={{ duration: 1, delay: 0.18 + i * 0.11, ease: EASE }}
    >
      <span className={`block ${accent ? "text-vermilion" : ""}`}>{text}</span>
    </motion.span>
  );

  const rise = (delay: number) => ({
    initial: reduced ? { opacity: 0 } : { opacity: 0, y: 14 },
    animate: ready ? { opacity: 1, y: 0 } : reduced ? { opacity: 0 } : { opacity: 0, y: 14 },
    transition: { duration: 0.8, delay, ease: EASE },
  });

  return (
    <section id="top" className="relative isolate overflow-hidden bg-cream">
      {/* ── content plane ───────────────────────────────── */}
      <div
        className="relative z-10 flex min-h-[calc(100svh_-_71px)] flex-col justify-center border-b-2 border-vermilion bg-cream px-5 pt-24 pb-14 sm:px-8 lg:min-h-[100svh] lg:w-[58%] lg:border-r-2 lg:border-b-0 lg:pt-32 lg:pr-14 lg:pb-24 lg:pl-14"
        style={{
          backgroundImage: "url(images/paper-texture.jpg)",
          backgroundSize: "420px",
          backgroundBlendMode: "multiply",
        }}
      >
        <div className="mx-auto w-full max-w-[46rem] lg:mx-0">
          {/* eyebrow */}
          <motion.div
            className="flex flex-wrap items-center gap-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: ready ? 1 : 0 }}
            transition={{ duration: 0.7, delay: 0.05 }}
          >
            <span className="inline-block h-2 w-2 rotate-45 bg-vermilion" />
            <span className="font-ui text-[10px] font-medium tracking-[0.3em] text-gold uppercase">
              Est. 2022 · Haroa, North 24 Parganas
            </span>
            <span className="hidden h-px w-16 bg-terracotta/40 sm:block" />
          </motion.div>

          {/* mobile admission pill */}
          <motion.div
            className="mt-5 inline-flex items-center gap-2.5 border border-vermilion/40 bg-vermilion/10 px-4 py-2 lg:hidden"
            initial={{ opacity: 0, y: 8 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
            transition={{ duration: 0.6, delay: 0.25 }}
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-vermilion opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-vermilion" />
            </span>
            <span className="font-bengali text-[14px] font-semibold text-vermilion">
              ২০২৭ শিক্ষাবর্ষে ভর্তি চলছে
            </span>
          </motion.div>

          {/* headline */}
          <h1 className="font-bengali mt-6 text-[clamp(2.15rem,7.4vw,4.9rem)] leading-[1.26] font-bold text-inkdeep">
            {line("শিক্ষার আলোয়", 0)}
            {line("আলোকিত হোক", 1)}
            {line("আগামী প্রজন্ম", 2, true)}
          </h1>

          <motion.div
            className="mt-6 h-[3px] w-full max-w-[26rem] bg-vermilion"
            style={{ transformOrigin: "left" }}
            initial={reduced ? { opacity: 0 } : { scaleX: 0 }}
            animate={reduced ? { opacity: ready ? 1 : 0 } : { scaleX: ready ? 1 : 0 }}
            transition={{ duration: 1.1, delay: 0.6, ease: EASE }}
          />

          <motion.p
            className="font-display mt-6 text-[clamp(1.15rem,2.6vw,1.75rem)] leading-snug text-terracotta italic"
            {...rise(0.68)}
          >
            Preserving Knowledge. Building Futures.
          </motion.p>

          <motion.p
            className="font-bengali mt-5 max-w-xl text-[clamp(1rem,1.6vw,1.15rem)] leading-[1.9] text-ink"
            {...rise(0.8)}
          >
            সাহিত্য, সংস্কৃতি ও শিক্ষার সমন্বয়ে শিক্ষার্থীদের সঠিক শিক্ষাগত দিশা প্রদানই আমাদের লক্ষ্য।
          </motion.p>

          <motion.div
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
            {...rise(0.92)}
          >
            <button
              onClick={onAdmission}
              className="font-bengali group inline-flex items-center justify-center gap-3 bg-vermilion px-7 py-4 text-[16px] font-semibold text-cream transition-colors duration-300 hover:bg-vermilion-deep"
            >
              ভর্তি সংক্রান্ত তথ্য
              <ArrowRight size={17} strokeWidth={2} className="transition-transform duration-300 group-hover:translate-x-1.5" />
            </button>
            <Link
              to="/programs"
              className="font-bengali group inline-flex items-center justify-center gap-3 border border-inkdeep/30 px-7 py-4 text-[16px] font-semibold text-inkdeep transition-colors duration-300 hover:border-vermilion hover:text-vermilion"
            >
              আমাদের কোর্স দেখুন
              <ArrowDown size={17} strokeWidth={2} className="transition-transform duration-300 group-hover:translate-y-1" />
            </Link>
          </motion.div>
        </div>

        {/* meta strip */}
        <motion.dl
          className="mx-auto mt-12 grid w-full max-w-[46rem] grid-cols-2 gap-x-6 gap-y-5 border-t border-terracotta/30 pt-6 lg:mx-0 lg:grid-cols-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: ready ? 1 : 0 }}
          transition={{ duration: 0.9, delay: 1.1 }}
        >
          {[
            ["স্থাপিত", "২০২২"],
            ["শিক্ষাক্রম", "মাধ্যমিক · উচ্চমাধ্যমিক"],
            ["শিক্ষাবর্ষ", "২০২৭"],
          ].map(([k, v]) => (
            <div key={k} className={k === "শিক্ষাক্রম" ? "col-span-2 lg:col-span-1" : ""}>
              <dt className="font-ui text-[9.5px] font-medium tracking-[0.26em] text-gold uppercase">{k}</dt>
              <dd className="font-bengali tnum mt-1.5 text-[15px] font-semibold text-inkdeep">{v}</dd>
            </div>
          ))}
        </motion.dl>
      </div>

      {/* ── image plane ─────────────────────────────────── */}
      <div className="relative h-[46vh] overflow-hidden border-t border-terracotta/30 sm:h-[52vh] lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[50%] lg:border-t-0 lg:border-l lg:border-vermilion/70">
        <motion.img
          src="images/hero-terracotta.jpg"
          alt="বাংলার প্রাচীন টেরাকোটা মন্দিরের খোদাই"
          className="h-full w-full object-cover object-[68%_center]"
          loading="eager"
          initial={reduced ? { opacity: 0 } : { scale: 1.12, opacity: 0 }}
          animate={ready ? { scale: 1, opacity: 1 } : reduced ? { opacity: 0 } : { scale: 1.12, opacity: 0 }}
          transition={{ duration: 1.7, delay: 0.05, ease: EASE }}
        />
        <div className="absolute inset-0 bg-terracotta/25 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-cream/95 via-transparent to-transparent lg:bg-gradient-to-r lg:from-cream lg:via-cream/5 lg:to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-cream/70 to-transparent lg:hidden" />
        <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-inkdeep/10" />
        <SketchBook className="float-slow pointer-events-none absolute top-10 right-8 hidden h-16 text-cream/45 lg:block" />
        <SketchQuill className="float-slower pointer-events-none absolute right-10 bottom-10 hidden h-20 text-gold-soft/75 lg:block" />
      </div>

      {/* ── rotating admission seal straddling the edge ─── */}
      <div className="absolute bottom-14 left-[calc(58%_-_84px)] z-20 hidden lg:block">
        <motion.div
          initial={{ opacity: 0, scale: 0.82 }}
          animate={ready ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.82 }}
          transition={{ duration: 0.9, delay: 1.15, ease: EASE }}
          className="rounded-full bg-cream/95 p-1 shadow-[0_14px_40px_rgba(46,38,32,0.22)] backdrop-blur-sm"
        >
          <Seal size={168} />
        </motion.div>
      </div>

      <Reveal delay={0.2} className="absolute bottom-5 left-5 z-20 hidden lg:left-14 lg:block">
        <span className="font-ui flex items-center gap-2 text-[10px] tracking-[0.3em] text-ink/70 uppercase">
          Scroll
          <motion.span
            className="block h-px w-10 bg-vermilion"
            animate={reduced ? {} : { scaleX: [0.3, 1, 0.3] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "left" }}
          />
        </span>
      </Reveal>
    </section>
  );
}

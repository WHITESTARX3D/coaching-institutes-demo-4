import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { NavLink, Link } from "react-router-dom";
import { Menu, X, Phone } from "lucide-react";
import { Logo } from "../lib/ui";

export const NAV_LINKS = [
  { path: "/", bn: "হোম", en: "Home", num: "01" },
  { path: "/programs", bn: "শিক্ষাক্রম", en: "Programs", num: "03" },
  { path: "/teacher", bn: "শিক্ষক", en: "Teacher", num: "04" },
  { path: "/admission", bn: "ভর্তি", en: "Admission", num: "05" },
  { path: "/contact", bn: "যোগাযোগ", en: "Contact", num: "07" },
];

const PHONE = "8536833765";
const WA = "918536833765";

const PAPER = {
  backgroundImage: "url(images/paper-texture.jpg)",
  backgroundSize: "420px",
  backgroundBlendMode: "multiply" as const,
};

const SWING = [0.76, 0, 0.24, 1] as const;

/* ── Loading: the booklet opens ──────────────────────────── */
export function Loader() {
  const reduced = useReducedMotion();

  const content = {
    initial: { opacity: 0 },
    show: { opacity: 1, transition: { duration: 0.35, when: "beforeChildren" } },
    exit: {
      opacity: 0,
      scale: 0.965,
      transition: { duration: 0.3, ease: "easeIn" as const },
    },
  };

  return (
    <motion.div
      className="fixed inset-0 z-[100] overflow-hidden"
      variants={{ initial: {}, show: {}, exit: {} }}
      initial="initial"
      animate="show"
      exit="exit"
    >
      {/* left cover */}
      <motion.div
        className="absolute inset-y-0 left-0 w-1/2 bg-cream"
        style={{ ...PAPER, transformOrigin: "left center" }}
        variants={{
          exit: {
            x: "-104%",
            rotate: reduced ? 0 : -4.5,
            transition: { duration: reduced ? 0.35 : 1, ease: SWING },
          },
        }}
      >
        {/* the spine shows only above and below the centred mark */}
        <span className="absolute top-0 right-0 h-[24%] w-[2px] bg-vermilion/70" />
        <span className="absolute right-0 bottom-0 h-[24%] w-[2px] bg-vermilion/70" />
      </motion.div>

      {/* right cover */}
      <motion.div
        className="absolute inset-y-0 right-0 w-1/2 bg-cream"
        style={{ ...PAPER, transformOrigin: "right center" }}
        variants={{
          exit: {
            x: "104%",
            rotate: reduced ? 0 : 4.5,
            transition: { duration: reduced ? 0.35 : 1, ease: SWING },
          },
        }}
      />

      {/* centred mark, riding the spine */}
      <motion.div
        className="absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center"
        variants={content}
      >
        <div className="relative h-24 w-24">
          <svg viewBox="0 0 96 96" width={96} height={96} className="absolute inset-0" fill="none" aria-hidden>
            <motion.circle
              cx="48"
              cy="48"
              r="44"
              stroke="#B83232"
              strokeWidth="1.3"
              strokeLinecap="round"
              initial={{ pathLength: reduced ? 1 : 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: reduced ? 0.2 : 1.15, delay: 0.1, ease: [0.65, 0, 0.35, 1] }}
              style={{ transformOrigin: "48px 48px" }}
            />
            <motion.circle
              cx="48"
              cy="4"
              r="2.6"
              fill="#B83232"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: reduced ? 0.1 : 1.1, duration: 0.35 }}
              style={{ transformOrigin: "48px 4px" }}
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: reduced ? 0 : 0.55, ease: [0.16, 1, 0.3, 1] }}
            >
              <Logo size={62} />
            </motion.div>
          </div>
        </div>

        <motion.h1
          className="font-bengali mt-6 text-2xl font-bold tracking-wide text-inkdeep"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: reduced ? 0 : 0.75, ease: [0.16, 1, 0.3, 1] }}
        >
          সাহিত্য পাঠশালা
        </motion.h1>

        <motion.p
          className="font-display mt-2 text-[11px] tracking-[0.42em] text-terracotta uppercase"
          initial={{ opacity: 0, letterSpacing: "0.7em" }}
          animate={{ opacity: 1, letterSpacing: "0.42em" }}
          transition={{ duration: 0.9, delay: reduced ? 0 : 0.9 }}
        >
          Sahitya Pathshala
        </motion.p>

        <div className="mt-7 h-[2px] w-56 overflow-hidden bg-vermilion/15">
          <motion.div
            className="h-full w-full bg-vermilion"
            style={{ transformOrigin: "left" }}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{
              duration: reduced ? 0.3 : 1.15,
              delay: reduced ? 0 : 0.5,
              ease: [0.4, 0, 0.2, 1],
            }}
          />
        </div>

        <motion.p
          className="font-bengali mt-5 text-[13.5px] tracking-[0.18em] text-ink/85"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0.35, 1, 0.35] }}
          transition={{
            duration: reduced ? 0.3 : 1.8,
            delay: reduced ? 0 : 0.7,
            repeat: reduced ? 0 : Infinity,
            ease: "easeInOut",
          }}
        >
          পাতা খোলা হচ্ছে…
        </motion.p>
      </motion.div>
    </motion.div>
  );
}

/* ── The bound spine of the booklet ──────────────────────── */
export function Spine({ num }: { num: string }) {
  return (
    <div className="fixed inset-y-0 left-0 z-50 hidden w-16 flex-col items-center justify-between border-r border-terracotta/25 bg-ivory lg:flex">
      <div className="h-[3px] w-full bg-vermilion" />
      <div className="flex flex-1 flex-col items-center justify-center gap-6">
        <span className="vertical-rl font-bengali text-[15px] font-semibold tracking-[0.22em] text-inkdeep select-none">
          সাহিত্য পাঠশালা
        </span>
        <span className="h-10 w-px bg-terracotta/35" />
        <span className="vertical-rl font-ui text-[9px] tracking-[0.3em] text-gold uppercase select-none">
          Haroa · N 24 Pgs
        </span>
      </div>
      <div className="flex flex-col items-center gap-3 pb-5">
        <span className="font-display tnum text-[13px] font-bold text-vermilion">{num}</span>
        <span className="font-ui text-[9px] tracking-widest text-ink/60">/ 07</span>
        <span className="h-8 w-px bg-terracotta/35" />
      </div>
    </div>
  );
}

/* ── Top navigation ──────────────────────────────────────── */
export function Nav({ onAdmission }: { onAdmission: () => void }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `relative px-3 py-2 font-bengali text-[15px] transition-colors duration-300 ${
      isActive ? "text-vermilion" : "text-inkdeep/85 hover:text-vermilion"
    }`;

  return (
    <>
      <header
        className={`fixed top-0 right-0 left-0 z-40 transition-all duration-500 lg:left-16 ${
          scrolled
            ? "bg-cream/95 shadow-[0_1px_0_rgba(157,73,54,0.28)] backdrop-blur-md"
            : "bg-cream/80 backdrop-blur-sm"
        }`}
      >
        <div className="h-[3px] w-full bg-vermilion" />
        <div className="mx-auto flex h-[68px] max-w-[1400px] items-center justify-between gap-6 px-5 sm:px-8">
          <Link to="/" className="group flex items-center gap-3" onClick={() => setOpen(false)}>
            <Logo size={38} className="transition-transform duration-500 group-hover:-rotate-6" />
            <span className="flex flex-col leading-none">
              <span className="font-bengali text-[17px] font-bold text-inkdeep">সাহিত্য পাঠশালা</span>
              <span className="font-ui mt-1 text-[8.5px] font-medium tracking-[0.28em] text-terracotta uppercase">
                Sahitya Pathshala
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 xl:flex">
            {NAV_LINKS.map((l) => (
              <NavLink key={l.path} to={l.path} className={linkClass} end={l.path === "/"}>
                {({ isActive }) => (
                  <>
                    {l.bn}
                    <span
                      className={`absolute bottom-0.5 left-3 right-3 h-px bg-vermilion transition-transform duration-400 ${
                        isActive ? "scale-x-100" : "scale-x-0"
                      }`}
                      style={{ transformOrigin: "left" }}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={`tel:+91${PHONE}`}
              className="font-ui hidden items-center gap-2 border border-terracotta/35 px-4 py-2.5 text-[13px] font-medium text-inkdeep transition-colors duration-300 hover:border-vermilion hover:text-vermilion sm:flex"
            >
              <Phone size={14} strokeWidth={1.8} />
              <span className="tnum">+91 {PHONE}</span>
            </a>
            <button
              onClick={onAdmission}
              className="font-bengali hidden bg-vermilion px-5 py-3 text-[15px] font-semibold text-cream transition-colors duration-300 hover:bg-vermilion-deep md:block"
            >
              ভর্তি ফর্ম
            </button>
            <button
              onClick={() => setOpen(true)}
              aria-label="মেনু খুলুন"
              className="flex h-11 w-11 items-center justify-center border border-terracotta/35 text-inkdeep transition-colors hover:border-vermilion hover:text-vermilion xl:hidden"
            >
              <Menu size={20} strokeWidth={1.6} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[70] overflow-y-auto overscroll-contain bg-cream"
            style={PAPER}
            initial={{ opacity: 0, y: -18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="h-[3px] w-full bg-vermilion" />
            <div className="flex h-[68px] items-center justify-between px-5 sm:px-8">
              <span className="font-bengali text-[17px] font-bold text-inkdeep">সাহিত্য পাঠশালা</span>
              <button
                onClick={() => setOpen(false)}
                aria-label="মেনু বন্ধ করুন"
                className="flex h-11 w-11 items-center justify-center border border-terracotta/35 text-inkdeep"
              >
                <X size={20} strokeWidth={1.6} />
              </button>
            </div>
            <nav className="flex flex-col px-5 pt-4 sm:px-8">
              {NAV_LINKS.map((l, i) => (
                <motion.div
                  key={l.path}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 * i + 0.08, duration: 0.45 }}
                >
                  <NavLink
                    to={l.path}
                    end={l.path === "/"}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline justify-between border-b border-terracotta/25 py-4"
                  >
                    {({ isActive }) => (
                      <>
                        <span
                          className={`font-bengali text-2xl font-semibold ${
                            isActive ? "text-vermilion" : "text-inkdeep"
                          }`}
                        >
                          {l.bn}
                        </span>
                        <span className="font-ui text-[10px] tracking-[0.28em] text-gold uppercase">
                          {l.en}
                        </span>
                      </>
                    )}
                  </NavLink>
                </motion.div>
              ))}
            </nav>
            <div className="mt-8 flex flex-col gap-3 px-5 pb-10 sm:px-8">
              <button
                onClick={() => {
                  setOpen(false);
                  onAdmission();
                }}
                className="font-bengali w-full bg-vermilion px-6 py-4 text-center text-[17px] font-semibold text-cream"
              >
                ভর্তি সংক্রান্ত তথ্য
              </button>
              <a
                href={`https://wa.me/${WA}`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bengali w-full border border-forest px-6 py-4 text-center text-[17px] font-semibold text-forest"
              >
                WhatsApp-এ কথা বলুন
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/* ── Floating WhatsApp enquiry ───────────────────────────── */
export function WhatsAppFloat() {
  return (
    <a
      href={`https://wa.me/${WA}?text=${encodeURIComponent(
        "আমি সাহিত্য পাঠশালায় ভর্তি সংক্রান্ত তথ্য জানতে চাই।"
      )}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp-এ ভর্তি সংক্রান্ত তথ্য নিন"
      className="group fixed right-4 bottom-4 z-40 flex items-center gap-0 overflow-hidden rounded-full bg-forest pl-4 pr-4 text-cream shadow-[0_10px_30px_rgba(36,75,58,0.35)] transition-all duration-400 hover:bg-forest-deep sm:right-6 sm:bottom-6"
    >
      <span className="flex h-14 items-center">
        <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden>
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
        </svg>
      </span>
      <span className="font-bengali max-w-0 overflow-hidden whitespace-nowrap text-[15px] font-medium transition-all duration-400 group-hover:ml-3 group-hover:max-w-[220px]">
        ভর্তি সংক্রান্ত জিজ্ঞাসা
      </span>
    </a>
  );
}

/* ── Page → spine numeral ────────────────────────────────── */
export function spineNumber(pathname: string) {
  const clean = pathname.replace(/\/$/, "") || "/";
  const hit = NAV_LINKS.find((l) => l.path === clean);
  return hit ? hit.num : "—";
}

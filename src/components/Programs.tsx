import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { Reveal, SectionHead } from "../lib/ui";

const SUBJECTS = [
  "বাংলা",
  "ইতিহাস",
  "ভূগোল",
  "রাষ্ট্রবিজ্ঞান",
  "দর্শন",
  "অন্যান্য প্রাসঙ্গিক বিষয়",
];

const DIVISIONS = [
  {
    bn: "মাধ্যমিক বিভাগ",
    en: "Secondary Division",
    classes: "Class V – X",
    note: "ভিত্তি নির্মাণ ও পাঠ্যসূচির পূর্ণ আয়ত্ত",
    roman: "৫ – ১০",
  },
  {
    bn: "উচ্চমাধ্যমিক বিভাগ",
    en: "Higher Secondary Division",
    classes: "Class XI – XII",
    note: "বিষয়ভিত্তিক গভীর আলোচনা ও পরীক্ষার প্রস্তুতি",
    roman: "১১ – ১২",
  },
];

function BookCover({
  d,
  index,
}: {
  d: (typeof DIVISIONS)[number];
  index: number;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.article
      initial={reduced ? { opacity: 0 } : { opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.8, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
      className="group relative bg-cream p-1.5 shadow-[0_20px_60px_rgba(10,25,18,0.35)] transition-transform duration-500 hover:-translate-y-2"
    >
      {/* double rule, like a letterpress cover */}
      <div className="pointer-events-none absolute inset-1.5 border border-vermilion/45" aria-hidden />
      <div className="relative px-6 py-9 sm:px-9 sm:py-11">
        {/* centred alpana ornament */}
        <div className="flex justify-center">
          <svg width="72" height="30" viewBox="0 0 72 30" fill="none" aria-hidden>
            <path
              d="M36 3c5 5 8 9.5 8 12.5S41 21 36 24c-5-3-8-5.5-8-8.5S31 8 36 3Z"
              stroke="#B83232"
              strokeWidth="1.2"
            />
            <path d="M36 9c2.4 2.4 3.6 4.4 3.6 6.5S38.4 19.6 36 22c-2.4-2.4-3.6-4.4-3.6-6.5S33.6 11.4 36 9Z" fill="#B83232" opacity=".8" />
            <circle cx="18" cy="15.5" r="3" stroke="#C49A50" strokeWidth="1.1" />
            <circle cx="54" cy="15.5" r="3" stroke="#C49A50" strokeWidth="1.1" />
            <path d="M0 15.5h12M60 15.5h12" stroke="#9D4936" strokeWidth="1" opacity=".6" />
            <circle cx="8" cy="15.5" r="1.4" fill="#C49A50" />
            <circle cx="64" cy="15.5" r="1.4" fill="#C49A50" />
          </svg>
        </div>

        <p className="font-ui mt-5 text-center text-[9.5px] font-medium tracking-[0.3em] text-gold uppercase">
          {d.en}
        </p>
        <h3 className="font-bengali mt-2.5 text-center text-[clamp(1.5rem,3.4vw,2rem)] leading-tight font-bold text-inkdeep">
          {d.bn}
        </h3>

        <div className="mt-5 flex items-center justify-center gap-3">
          <span className="h-px w-8 bg-terracotta/45" />
          <span className="font-display tnum text-[15px] font-semibold tracking-wide text-vermilion">
            {d.classes}
          </span>
          <span className="h-px w-8 bg-terracotta/45" />
        </div>
        <p className="font-bengali mt-2 text-center text-[13.5px] text-ink">{d.note}</p>

        <div className="my-7 h-px w-full bg-gradient-to-r from-transparent via-terracotta/45 to-transparent" />

        <p className="font-ui text-[9.5px] font-medium tracking-[0.28em] text-gold uppercase">
          Subjects · বিষয়সমূহ
        </p>
        <ul className="mt-4 space-y-3">
          {SUBJECTS.map((s, i) => (
            <li key={s} className="flex items-baseline">
              <span className="font-bengali shrink-0 text-[16.5px] font-medium text-inkdeep">{s}</span>
              <span
                className="mx-3 h-px flex-1 border-b border-dotted border-terracotta/55"
                aria-hidden
              />
              <span className="font-display tnum shrink-0 text-[12px] text-terracotta/80">
                {String(i + 1).padStart(2, "0")}
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex items-center justify-between border-t border-vermilion/30 pt-5">
          <span className="font-bengali tnum text-[14px] font-semibold text-terracotta">
            শ্রেণি {d.roman}
          </span>
          <Link
            to="/admission"
            className="font-bengali text-[14.5px] font-semibold text-vermilion underline-offset-4 transition-all duration-300 hover:underline"
          >
            ভর্তি হোন →
          </Link>
        </div>
      </div>
    </motion.article>
  );
}

export default function Programs() {
  return (
    <section id="programs" className="relative isolate overflow-hidden bg-forest py-20 lg:py-28">
      <img
        src="images/foliage.jpg"
        alt=""
        aria-hidden
        className="absolute inset-0 h-full w-full object-cover object-center opacity-55"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-forest-deep/80" />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(135deg, rgba(196,154,80,.5) 0 1px, transparent 1px 14px)",
        }}
        aria-hidden
      />

      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHead
              num="03"
              eyebrow="Academic Programmes"
              title="আমাদের শিক্ষাক্রম"
              sub="Two divisions, one standard — clarity first, then depth."
              onDark
            />
          </div>
          <div className="flex items-end lg:col-span-6 lg:col-start-7">
            <Reveal delay={0.15}>
              <p className="font-bengali max-w-lg text-[16.5px] leading-[1.95] text-cream/85">
                প্রতিটি শিক্ষার্থীর জন্য পাঠ্যসূচি ভাগ করা হয় শ্রেণি ও বিভাগ অনুযায়ী। মাধ্যমিক
                বিভাগে ভিত্তি তৈরি, উচ্চমাধ্যমিক বিভাগে বিষয়গত গভীরতা — উভয় ক্ষেত্রেই নিয়মিত
                অনুশীলন ও মূল্যায়ন চলতে থাকে।
              </p>
            </Reveal>
          </div>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-2 lg:gap-10">
          {DIVISIONS.map((d, i) => (
            <BookCover key={d.bn} d={d} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

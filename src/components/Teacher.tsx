import { GraduationCap, BookOpen, Landmark } from "lucide-react";
import { Link } from "react-router-dom";
import { AlpanaCorner, Reveal, SectionHead } from "../lib/ui";

const CREDENTIALS = [
  {
    icon: GraduationCap,
    label: "স্নাতক (সম্মান)",
    value: "B.A. (Hons.) in Political Science, First Class",
    place: "West Bengal State University (WBSU)",
  },
  {
    icon: BookOpen,
    label: "স্নাতকোত্তর",
    value: "M.A. in Political Science",
    place: "Rabindra Bharati University (RBU)",
  },
  {
    icon: Landmark,
    label: "বর্তমান শিক্ষকতা",
    value: "Teacher at Al Noor Model School",
    place: "",
  },
];

export default function Teacher() {
  return (
    <section id="teacher" className="relative overflow-hidden bg-cream py-20 lg:py-28">
      <AlpanaCorner
        className="pointer-events-none absolute -bottom-10 -left-12 -rotate-90"
        stroke="#244B3A"
        opacity={0.13}
        size={250}
      />

      <div className="mx-auto grid max-w-[1400px] gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* portrait plate */}
        <div className="lg:col-span-5">
          <Reveal>
            <figure className="relative">
              <div className="absolute -top-4 -left-4 h-full w-full border-2 border-vermilion/55" aria-hidden />
              <div className="absolute -top-4 -left-4 h-16 w-16 border-t-[3px] border-l-[3px] border-vermilion" aria-hidden />
              <img
                src="images/teacher.jpg"
                alt="সাহিনুর স্যার — সাহিত্য পাঠশালার শিক্ষক"
                className="relative aspect-[4/5] w-full object-cover object-top shadow-[0_24px_60px_rgba(46,38,32,0.22)]"
                loading="lazy"
              />
              <figcaption className="relative mt-4 flex items-baseline justify-between gap-4 bg-forest px-5 py-4">
                <span className="font-bengali text-[19px] font-bold text-cream">সাহিনুর স্যার</span>
                <span className="font-ui text-[9.5px] tracking-[0.26em] text-gold-soft uppercase">
                  Sahinur Sir
                </span>
              </figcaption>
            </figure>
          </Reveal>
        </div>

        {/* credentials */}
        <div className="lg:col-span-6 lg:col-start-7">
          <SectionHead
            num="04"
            eyebrow="Our Teacher"
            title="আমাদের শিক্ষক"
            sub="One teacher, a full academic record — stated plainly."
          />

          <Reveal delay={0.12}>
            <p className="font-bengali mt-8 text-[clamp(1.6rem,3vw,2.2rem)] leading-tight font-bold text-vermilion">
              সাহিনুর স্যার
            </p>
            <p className="font-display mt-1 text-[15px] tracking-[0.18em] text-terracotta uppercase">
              Sahinur Sir · Political Science
            </p>
          </Reveal>

          <Reveal delay={0.18}>
            <p className="font-bengali mt-6 max-w-xl text-[16.5px] leading-[1.95] text-ink">
              রাষ্ট্রবিজ্ঞান ও দর্শনের মতো বিষয়গুলোকে ভয়ের নয়, বোঝার বিষয় হিসেবে উপস্থাপন করাই
              সাহিনুর স্যারের কাজ। তিনি বিশ্বাস করেন — প্রতিটি শিক্ষার্থী নিজের গতিতে শিখতে পারে,
              তাই ক্লাসে প্রতিটি প্রশ্নকে সমান গুরুত্ব দেওয়া হয় এবং বোঝা না গেলে আবার শুরু করা হয়।
            </p>
          </Reveal>

          <div className="mt-9 border-t border-terracotta/30">
            {CREDENTIALS.map((c, i) => (
              <Reveal key={c.value} delay={0.06 * i}>
                <div className="flex items-start gap-4 border-b border-terracotta/30 py-5">
                  <c.icon
                    size={20}
                    strokeWidth={1.5}
                    className="mt-1 shrink-0 text-vermilion"
                    aria-hidden
                  />
                  <div className="min-w-0">
                    <p className="font-ui text-[9.5px] font-medium tracking-[0.26em] text-gold uppercase">
                      {c.label}
                    </p>
                    <p className="font-display mt-1 text-[17px] leading-snug font-medium text-inkdeep">
                      {c.value}
                    </p>
                    {c.place && (
                      <p className="font-ui mt-1 text-[13.5px] text-ink">{c.place}</p>
                    )}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.24}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="tel:+918536833765"
                className="font-bengali bg-vermilion px-6 py-3.5 text-[15.5px] font-semibold text-cream transition-colors duration-300 hover:bg-vermilion-deep"
              >
                শিক্ষকের সঙ্গে কথা বলুন
              </a>
              <Link
                to="/admission"
                className="font-bengali border border-inkdeep/30 px-6 py-3.5 text-[15.5px] font-semibold text-inkdeep transition-colors duration-300 hover:border-vermilion hover:text-vermilion"
              >
                ভর্তির তথ্য নিন
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "../lib/ui";

const ENTRIES = [
  { num: "03", bn: "আমাদের শিক্ষাক্রম", en: "Academic Programmes", note: "মাধ্যমিক ও উচ্চমাধ্যমিক বিভাগ", to: "/programs" },
  { num: "04", bn: "আমাদের শিক্ষক", en: "Our Teacher", note: "সাহিনুর স্যার · রাষ্ট্রবিজ্ঞান", to: "/teacher" },
  { num: "05", bn: "ভর্তি ২০২৭", en: "Admission", note: "ভর্তি ফর্ম, সাধারণ তথ্য ও সচরাচর জিজ্ঞাসা", to: "/admission" },
  { num: "07", bn: "যোগাযোগ করুন", en: "Contact", note: "ঠিকানা, ফোন, WhatsApp ও মানচিত্র", to: "/contact" },
];

export default function Contents() {
  return (
    <section className="border-y-2 border-vermilion bg-cream py-14 lg:py-16">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <Reveal>
          <div className="flex items-baseline justify-between gap-4 border-b border-terracotta/40 pb-4">
            <h2 className="font-bengali text-[1.6rem] font-bold text-inkdeep sm:text-[2rem]">সূচিপত্র</h2>
            <span className="font-ui text-[10px] font-medium tracking-[0.3em] text-gold uppercase">
              Contents
            </span>
          </div>
        </Reveal>

        <ul>
          {ENTRIES.map((e, i) => (
            <Reveal key={e.to} delay={0.05 * i}>
              <li>
                <Link
                  to={e.to}
                  className="group grid grid-cols-[auto_1fr_auto] items-center gap-x-5 border-b border-terracotta/30 py-5 transition-colors duration-300 hover:bg-vermilion/5 sm:gap-x-8"
                >
                  <span className="font-display tnum text-[13px] font-medium text-vermilion">{e.num}</span>
                  <span className="min-w-0">
                    <span className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                      <span className="font-bengali text-[clamp(1.15rem,2.4vw,1.5rem)] font-semibold text-inkdeep transition-colors duration-300 group-hover:text-vermilion">
                        {e.bn}
                      </span>
                      <span className="font-ui text-[9.5px] tracking-[0.26em] text-gold uppercase">
                        {e.en}
                      </span>
                    </span>
                    <span className="font-bengali mt-1 block text-[15px] text-ink">{e.note}</span>
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center border border-terracotta/40 text-terracotta transition-all duration-400 group-hover:border-vermilion group-hover:bg-vermilion group-hover:text-cream sm:h-10 sm:w-10">
                    <ArrowUpRight size={16} strokeWidth={2} />
                  </span>
                </Link>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

import { ClipboardCheck, PenLine, FileCheck2, UserCheck, Compass, HeartHandshake } from "lucide-react";
import { AlpanaCorner, Reveal, SectionHead } from "../lib/ui";

const REASONS = [
  {
    icon: ClipboardCheck,
    bn: "নিয়মিত পড়াশোনার মূল্যায়ন",
    en: "Regular assessment",
    text: "প্রতিটি সপ্তাহের পড়া নিয়মিত যাচাই করা হয়, যাতে দুর্বলতা সময়মতো ধরা পড়ে।",
  },
  {
    icon: PenLine,
    bn: "MCQ ও SAQ অনুশীলন",
    en: "MCQ & SAQ practice",
    text: "বহুনির্বাচনী ও সংক্ষিপ্ত প্রশ্নের নিয়মিত অনুশীলন, উত্তর লেখার ধরন শেখানো হয়।",
  },
  {
    icon: FileCheck2,
    bn: "পরীক্ষার প্রস্তুতি",
    en: "Exam preparation",
    text: "পাঠ্যসূচি শেষ হওয়ার সঙ্গে সঙ্গে সংশোধন ও পরীক্ষামূলক প্রশ্নের প্রস্তুতি।",
  },
  {
    icon: UserCheck,
    bn: "শিক্ষার্থীদের প্রতি ব্যক্তিগত মনোযোগ",
    en: "Personal attention",
    text: "প্রতিটি শিক্ষার্থীর নিজস্ব প্রশ্ন ও গতি অনুযায়ী আলাদা করে সময় দেওয়া হয়।",
  },
  {
    icon: Compass,
    bn: "নিয়মিত শিক্ষাগত নির্দেশনা",
    en: "Academic guidance",
    text: "কোন বিষয়ে কীভাবে পড়তে হয় — প্রতিটি ধাপে পরিষ্কার দিকনির্দেশনা।",
  },
  {
    icon: HeartHandshake,
    bn: "সুন্দর ও সহযোগিতামূলক পরিবেশ",
    en: "Supportive environment",
    text: "ভয়হীন পরিবেশ, যেখানে ভুল করলেও শেখার সুযোগ থাকে এবং সহপাঠীরা একে অন্যকে সাহায্য করে।",
  },
];

export default function WhyUs() {
  return (
    <section id="why" className="relative overflow-hidden bg-ivory py-20 lg:py-28">
      <AlpanaCorner
        className="pointer-events-none absolute top-1/2 -right-16 hidden -translate-y-1/2 lg:block"
        stroke="#B83232"
        opacity={0.12}
        size={330}
      />

      <div className="mx-auto grid max-w-[1400px] gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <SectionHead
              num="02"
              eyebrow="Why Sahitya Pathshala"
              title="কেন সাহিত্য পাঠশালা?"
              sub="Six commitments we keep, every single week."
            />
            <Reveal delay={0.25}>
              <div className="mt-8 border border-terracotta/35 bg-cream p-6">
                <p className="font-bengali text-[16px] leading-[1.9] text-ink">
                  বড় প্রতিশ্রুতি নয় — ছোট ছোট নিয়মগুলোই প্রতিদিন পালন করা হয়। সেটাই সাহিত্য
                  পাঠশালার পার্থক্য।
                </p>
                <div className="mt-4 flex items-center gap-3">
                  <span className="h-px w-8 bg-vermilion" />
                  <span className="font-ui text-[9.5px] tracking-[0.26em] text-gold uppercase">
                    Our method
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="lg:col-span-7 lg:col-start-6">
          <div className="border-t border-terracotta/35">
            {REASONS.map((r, i) => (
              <Reveal key={r.bn} delay={0.04 * i}>
                <div className="group grid grid-cols-[auto_1fr] items-start gap-x-5 border-b border-terracotta/35 py-6 transition-colors duration-400 hover:bg-vermilion/5">
                  <span className="font-display tnum pt-1 text-[13px] font-medium text-vermilion">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                      <r.icon
                        size={22}
                        strokeWidth={1.4}
                        className="shrink-0 text-forest transition-transform duration-500 group-hover:-translate-y-0.5"
                        aria-hidden
                      />
                      <h3 className="font-bengali text-[clamp(1.1rem,2.2vw,1.35rem)] leading-snug font-bold text-inkdeep">
                        {r.bn}
                      </h3>
                      <span className="font-ui text-[9.5px] tracking-[0.24em] text-gold uppercase">
                        {r.en}
                      </span>
                    </div>
                    <p className="font-bengali mt-2.5 max-w-2xl text-[16px] leading-[1.9] text-ink">
                      {r.text}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

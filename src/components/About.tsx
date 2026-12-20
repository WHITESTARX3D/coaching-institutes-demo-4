import { AlpanaCorner, Divider, Reveal, SectionHead } from "../lib/ui";

const PILLARS = [
  { n: "01", bn: "জ্ঞান", en: "Knowledge", text: "পাঠ্যবই ও পাঠ্যসূচির গভীর আয়ত্ত — তথ্য নয়, বোধগম্য জ্ঞান।" },
  { n: "02", bn: "শৃঙ্খলা", en: "Discipline", text: "নিয়মিত অনুশীলন, পরিকল্পিত প্রস্তুতি ও সঠিক সময়বিন্যাস।" },
  { n: "03", bn: "সাহিত্য", en: "Literature", text: "ভাষা ও সাহিত্যের সঙ্গে যুক্ত হয়ে শেখার আনন্দ।" },
  { n: "04", bn: "দিশা", en: "Direction", text: "প্রতিটি শিক্ষার্থীর শিক্ষাগত ভবিষ্যৎ নির্ধারণে সহায়তা।" },
];

export default function About() {
  return (
    <>
      <section id="about" className="relative overflow-hidden bg-ivory py-20 lg:py-28">
        <AlpanaCorner
          className="pointer-events-none absolute -top-8 -right-10 rotate-90"
          stroke="#9D4936"
          opacity={0.13}
          size={260}
        />

        <div className="mx-auto grid max-w-[1400px] gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <SectionHead
                num="01"
                eyebrow="About the Pathshala"
                title="আমাদের কথা"
                sub="Knowledge, discipline and literature — held together in one room."
              />
              <Reveal delay={0.28}>
                <p className="font-display tnum mt-8 border-l-2 border-vermilion pl-4 text-[15px] leading-relaxed text-ink">
                  স্থাপিত <span className="font-bold text-inkdeep">২০২২</span> · হড়োয়া, উত্তর ২৪ পরগণা,
                  পশ্চিমবঙ্গ — <span className="tnum">৭৪৩৪২৫</span>
                </p>
              </Reveal>
            </div>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <Reveal>
              <p className="font-bengali text-[clamp(1.15rem,2vw,1.45rem)] leading-[1.95] font-medium text-inkdeep">
                সাহিত্য পাঠশালা একটি এমন শিক্ষাপ্রতিষ্ঠান, যেখানে পরীক্ষার প্রস্তুতির পাশাপাশি জ্ঞান,
                শৃঙ্খলা ও সাহিত্যের প্রতি সমান শ্রদ্ধা প্রদান করা হয়।
              </p>
            </Reveal>

            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <Reveal delay={0.06}>
                <p className="font-bengali text-[16.5px] leading-[1.95] text-ink">
                  ২০২২ সালে প্রতিষ্ঠার পর থেকে আমাদের লক্ষ্য স্পষ্ট — শিক্ষার্থীকে শুধু পাঠ্যবইয়ের
                  বাইরেও চিন্তা করতে শেখানো। ইতিহাস, ভূগোল, রাষ্ট্রবিজ্ঞান ও দর্শনের মতো বিষয়গুলিকে
                  বাস্তব জীবন ও বঙ্গসংস্কৃতির সঙ্গে যুক্ত করে উপস্থাপন করা হয়, যাতে শেখা কেবল মুখস্থ নয়,
                  বোঝার বিষয় হয়ে ওঠে।
                </p>
              </Reveal>
              <Reveal delay={0.12}>
                <p className="font-bengali text-[16.5px] leading-[1.95] text-ink">
                  আমাদের শিক্ষাদর্শ সহজ — প্রতিটি শিক্ষার্থীর নিজস্ব গতি, নিজস্ব প্রশ্ন আছে। তাই ক্লাসে
                  প্রতিটি সংশয়ের উত্তর দেওয়া হয়, নিয়মিত মূল্যায়নের মাধ্যমে দুর্বলতা খুঁজে বের করা হয়
                  এবং অভিভাবকের সঙ্গে যোগাযোগ রক্ষা করা হয়। শিক্ষার্থীর শিক্ষাগত উন্নতিই আমাদের
                  প্রতিশ্রুতি।
                </p>
              </Reveal>
            </div>

            {/* pillars — hanging numerals, hairline separated */}
            <div className="mt-12 border-t border-terracotta/30">
              {PILLARS.map((p, i) => (
                <Reveal key={p.bn} delay={0.05 * i}>
                  <div className="group grid grid-cols-[auto_1fr] items-baseline gap-x-5 border-b border-terracotta/30 py-5 transition-colors duration-300 hover:bg-vermilion/5 sm:grid-cols-[auto_10rem_1fr]">
                    <span className="font-display tnum text-[13px] font-medium text-vermilion">{p.n}</span>
                    <span className="font-bengali text-[19px] font-semibold text-inkdeep">
                      {p.bn}
                      <span className="font-ui ml-2 text-[9.5px] tracking-[0.24em] text-gold uppercase">
                        {p.en}
                      </span>
                    </span>
                    <span className="font-bengali col-span-2 text-[15.5px] leading-relaxed text-ink sm:col-span-1">
                      {p.text}
                    </span>
                  </div>
                </Reveal>
              ))}
            </div>

            {/* manuscript plate */}
            <Reveal delay={0.1}>
              <figure className="relative mt-12">
                <div className="absolute -top-3 -left-3 h-24 w-24 border-t-2 border-l-2 border-vermilion" aria-hidden />
                <img
                  src="images/manuscript.jpg"
                  alt="হাতে লেখা বাংলা পাণ্ডুলিপি, কলম ও কালির পাত্র"
                  className="relative aspect-[16/9] w-full object-cover shadow-[0_18px_50px_rgba(46,38,32,0.18)]"
                  loading="lazy"
                />
                <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-inkdeep/15" />
                <figcaption className="font-display mt-4 flex items-center gap-3 text-[14px] text-terracotta italic">
                  <span className="h-px w-8 bg-terracotta/60" />
                  লেখা, পড়া ও প্রশ্নের মধ্য দিয়েই শেখার যাত্রা
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── atmospheric quote band ───────────────────────── */}
      <section className="relative isolate overflow-hidden">
        <img
          src="images/veranda.jpg"
          alt=""
          aria-hidden
          className="absolute inset-0 h-full w-full object-cover object-center"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-terracotta-deep/85 mix-blend-multiply" />
        <div className="absolute inset-0 bg-inkdeep/45" />
        <div className="relative mx-auto max-w-[1400px] px-5 py-20 sm:px-8 lg:py-24">
          <Reveal>
            <blockquote className="max-w-3xl">
              <p className="font-display text-[clamp(1.4rem,3.4vw,2.5rem)] leading-[1.35] text-cream italic">
                “Where the mind is without fear and the head is held high; where knowledge is free.”
              </p>
              <footer className="mt-6 flex items-center gap-3">
                <span className="h-px w-12 bg-gold-soft" />
                <span className="font-ui text-[11px] tracking-[0.28em] text-gold-soft uppercase">
                  Rabindranath Tagore · Gitanjali
                </span>
              </footer>
            </blockquote>
          </Reveal>
        </div>
      </section>

      <Divider className="bg-ivory py-6" />
    </>
  );
}

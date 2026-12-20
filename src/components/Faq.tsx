import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { Reveal, SectionHead } from "../lib/ui";

const FAQS = [
  {
    q: "কোন কোন শ্রেণিতে ভর্তি চলছে?",
    a: "মাধ্যমিক বিভাগে পঞ্চম থেকে দশম শ্রেণি এবং উচ্চমাধ্যমিক বিভাগে একাদশ ও দ্বাদশ শ্রেণি — দুই বিভাগেই ২০২৭ শিক্ষাবর্ষে ভর্তি চলছে।",
  },
  {
    q: "কোন কোন বিষয় পড়ানো হয়?",
    a: "বাংলা, ইতিহাস, ভূগোল, রাষ্ট্রবিজ্ঞান, দর্শন এবং অন্যান্য প্রাসঙ্গিক বিষয়। আপনার সন্তান কোন কোন বিষয় নিয়ে পড়বে, তা ভর্তি ফর্মে উল্লেখ করলে আমরা সেই অনুযায়ী পরামর্শ দেব।",
  },
  {
    q: "ভর্তির জন্য কী করতে হবে?",
    a: "এই পাতার ভর্তি ফর্মটি পূরণ করুন। ফর্মটি আপনার WhatsApp-এ একটি প্রস্তুত বার্তা তৈরি করবে — সেটি পাঠিয়ে দিলেই কথোপকথন শুরু হবে। চাইলে সরাসরি ফোন করতেও পারেন।",
  },
  {
    q: "পড়াশোনা কীভাবে মূল্যায়ন করা হয়?",
    a: "নিয়মিত পড়াশোনার মূল্যায়ন চলতে থাকে — MCQ ও SAQ অনুশীলন, পাঠ্যসূচি শেষ হওয়ার পর সংশোধনমূলক ও পরীক্ষামূলক প্রশ্ন এবং প্রতিটি শিক্ষার্থীর দুর্বলতা ও অগ্রগতি সম্পর্কে পৃথক নির্দেশনা।",
  },
  {
    q: "শ্রেণি কবে থেকে শুরু হবে এবং কোথায় যোগাযোগ করব?",
    a: "২০২৭ শিক্ষাবর্ষের শ্রেণিকার্যক্রম ও সময়সূচি সম্পর্কে সর্বশেষ তথ্য জানতে আমাদের সঙ্গে সরাসরি যোগাযোগ করুন — হড়োয়া, উত্তর ২৪ পরগণা, পশ্চিমবঙ্গ ৭৪৩৪২৫। মোবাইল: ৮৫৩৬৮৩৩৭৬৫।",
  },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative overflow-hidden bg-cream py-20 lg:py-28">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <SectionHead
            num="06"
            eyebrow="Questions"
            title="সচরাচর জিজ্ঞাসা"
            sub="The things guardians ask us first."
          />
        </div>

        <div className="lg:col-span-7 lg:col-start-6">
          <div className="border-t border-terracotta/35">
            {FAQS.map((f, i) => {
              const isOpen = open === i;
              return (
                <Reveal key={f.q} delay={0.04 * i}>
                  <div className="border-b border-terracotta/35">
                    <button
                      onClick={() => setOpen(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      className="group flex w-full items-start justify-between gap-5 py-5 text-left"
                    >
                      <span className="flex items-start gap-4">
                        <span className="font-display tnum pt-1 text-[13px] font-medium text-vermilion">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span
                          className={`font-bengali text-[clamp(1.05rem,2vw,1.25rem)] leading-snug font-semibold transition-colors duration-300 ${
                            isOpen ? "text-vermilion" : "text-inkdeep group-hover:text-vermilion"
                          }`}
                        >
                          {f.q}
                        </span>
                      </span>
                      <span
                        className={`mt-1 flex h-8 w-8 shrink-0 items-center justify-center border transition-all duration-400 ${
                          isOpen
                            ? "rotate-45 border-vermilion bg-vermilion text-cream"
                            : "border-terracotta/45 text-terracotta group-hover:border-vermilion group-hover:text-vermilion"
                        }`}
                      >
                        <Plus size={16} strokeWidth={2} />
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="font-bengali max-w-2xl pr-10 pb-6 pl-9 text-[16px] leading-[1.95] text-ink">
                            {f.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

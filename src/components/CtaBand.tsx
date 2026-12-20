import { Link } from "react-router-dom";
import { ArrowRight, MessageCircle } from "lucide-react";
import { Reveal } from "../lib/ui";

export default function CtaBand({
  title = "২০২৭ শিক্ষাবর্ষে ভর্তি চলছে",
  text = "নতুন শিক্ষাবর্ষে আপনার সন্তানের শিক্ষাযাত্রা শুরু হোক সঠিক দিশায়। ভর্তি ফর্ম পূরণ করুন, অথবা সরাসরি আমাদের সঙ্গে যোগাযোগ করুন।",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="bg-ivory py-16 lg:py-20">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <Reveal>
          <div className="relative border border-terracotta/40 bg-cream p-2">
            <div className="relative border border-vermilion/35 px-6 py-12 text-center sm:px-12">
              <span
                className="absolute -top-[9px] left-1/2 h-4 w-4 -translate-x-1/2 rotate-45 border-t border-l border-vermilion/60 bg-cream"
                aria-hidden
              />
              <div className="flex justify-center">
                <svg width="76" height="24" viewBox="0 0 76 24" fill="none" aria-hidden>
                  <path
                    d="M38 2c4 4 6.5 7.5 6.5 10S42 16.5 38 20c-4-3.5-6.5-6-6.5-8S34 6 38 2Z"
                    stroke="#B83232"
                    strokeWidth="1.1"
                  />
                  <path d="M38 7c1.9 1.9 2.9 3.5 2.9 5S39.9 15.1 38 17c-1.9-1.9-2.9-3.5-2.9-5S36.1 8.9 38 7Z" fill="#B83232" opacity=".8" />
                  <circle cx="24" cy="12" r="2.6" stroke="#8A6224" strokeWidth="1" />
                  <circle cx="52" cy="12" r="2.6" stroke="#8A6224" strokeWidth="1" />
                  <path d="M0 12h18M58 12h18" stroke="#9D4936" strokeWidth="1" opacity=".55" />
                </svg>
              </div>

              <p className="font-ui mt-5 text-[10px] font-medium tracking-[0.3em] text-gold uppercase">
                Admission Open · Session 2027
              </p>
              <h2 className="font-bengali balance mx-auto mt-3 max-w-3xl text-[clamp(1.6rem,3.8vw,2.6rem)] leading-[1.25] font-bold text-inkdeep">
                {title}
              </h2>
              <p className="font-bengali mx-auto mt-4 max-w-xl text-[16px] leading-[1.9] text-ink">{text}</p>

              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <Link
                  to="/admission"
                  className="font-bengali group inline-flex items-center justify-center gap-3 bg-vermilion px-7 py-4 text-[16px] font-semibold text-cream transition-colors duration-300 hover:bg-vermilion-deep"
                >
                  ভর্তি ফর্ম পূরণ করুন
                  <ArrowRight size={17} strokeWidth={2} className="transition-transform duration-300 group-hover:translate-x-1.5" />
                </Link>
                <Link
                  to="/contact"
                  className="font-bengali inline-flex items-center justify-center gap-3 border border-forest px-7 py-4 text-[16px] font-semibold text-forest transition-colors duration-300 hover:bg-forest hover:text-cream"
                >
                  <MessageCircle size={17} strokeWidth={2} />
                  যোগাযোগ করুন
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { AlpanaCorner, Logo } from "../lib/ui";

export default function NotFound() {
  return (
    <div className="relative overflow-hidden bg-cream pt-[71px]">
      <AlpanaCorner
        className="pointer-events-none absolute -top-10 -right-10 rotate-90"
        stroke="#B83232"
        opacity={0.16}
        size={300}
      />
      <div className="mx-auto flex min-h-[70vh] max-w-[900px] flex-col items-center justify-center px-5 py-20 text-center">
        <Logo size={64} />
        <p className="font-display tnum mt-8 text-[clamp(3rem,10vw,6rem)] leading-none font-bold text-vermilion">
          404
        </p>
        <h1 className="font-bengali mt-4 text-[clamp(1.5rem,4vw,2.4rem)] font-bold text-inkdeep">
          এই পাতাটি খুঁজে পাওয়া যায়নি
        </h1>
        <p className="font-bengali mt-4 max-w-md text-[16.5px] leading-[1.9] text-ink">
          সম্ভবত ঠিকানাটি ভুল টাইপ হয়েছে। নিচের লিংক থেকে আবার শুরু করুন।
        </p>
        <Link
          to="/"
          className="font-bengali group mt-8 inline-flex items-center gap-3 bg-vermilion px-7 py-4 text-[16px] font-semibold text-cream transition-colors duration-300 hover:bg-vermilion-deep"
        >
          <ArrowLeft size={17} strokeWidth={2} className="transition-transform duration-300 group-hover:-translate-x-1.5" />
          হোমে ফিরে যান
        </Link>
      </div>
    </div>
  );
}

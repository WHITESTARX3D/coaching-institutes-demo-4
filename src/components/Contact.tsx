import { useState } from "react";
import type { FormEvent } from "react";
import { Link } from "react-router-dom";
import { MapPin, Phone, MessageCircle, Send, CheckCircle2, ArrowUpRight } from "lucide-react";
import { Logo, Reveal, SectionHead } from "../lib/ui";
import { ADDRESS_LINES, MAP_EMBED, MAP_LINK, PHONE, PHONE_INTL, waLink } from "../lib/site";
import { NAV_LINKS } from "./Chrome";

function ContactForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");
  const [done, setDone] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) return setErr("আপনার নাম লিখুন");
    if (!/^[6-9]\d{9}$/.test(phone.replace(/\s|-/g, ""))) return setErr("১০ সংখ্যার সঠিক মোবাইল নম্বর দিন");
    setErr("");
    window.open(
      waLink(
        ["*সাহিত্য পাঠশালা — যোগাযোগ*", `নাম: ${name}`, `মোবাইল: ${phone}`, `বার্তা: ${msg || "—"}`].join("\n")
      ),
      "_blank",
      "noopener,noreferrer"
    );
    setDone(true);
  };

  const field =
    "font-bengali w-full border-b border-terracotta/40 bg-transparent px-0 py-3 text-[16px] text-inkdeep placeholder:text-ink/50 focus:border-vermilion focus:outline-none transition-colors duration-300";

  if (done) {
    return (
      <div className="border border-forest/40 bg-ivory p-7 text-center">
        <CheckCircle2 size={34} strokeWidth={1.4} className="mx-auto text-forest" />
        <p className="font-bengali mt-3 text-[17px] font-semibold text-inkdeep">ধন্যবাদ, {name}!</p>
        <p className="font-bengali mt-2 text-[15.5px] leading-[1.9] text-ink">
          আপনার বার্তা WhatsApp-এ প্রস্তুত হয়েছে। পাঠিয়ে দিলে আমরা দ্রুত উত্তর দেব।
        </p>
        <button
          onClick={() => {
            setDone(false);
            setName("");
            setPhone("");
            setMsg("");
          }}
          className="font-bengali mt-5 border border-inkdeep/30 px-5 py-3 text-[15px] font-semibold text-inkdeep transition-colors hover:border-vermilion hover:text-vermilion"
        >
          আরেকটি বার্তা পাঠান
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      <div>
        <label htmlFor="c-name" className="font-ui mb-1 block text-[9.5px] font-medium tracking-[0.26em] text-gold uppercase">
          Your Name
        </label>
        <input id="c-name" className={field} placeholder="আপনার নাম" value={name} onChange={(e) => setName(e.target.value)} />
      </div>
      <div>
        <label htmlFor="c-phone" className="font-ui mb-1 block text-[9.5px] font-medium tracking-[0.26em] text-gold uppercase">
          Mobile Number
        </label>
        <input
          id="c-phone"
          className={`${field} tnum`}
          placeholder="মোবাইল নম্বর"
          inputMode="numeric"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
      </div>
      <div>
        <label htmlFor="c-msg" className="font-ui mb-1 block text-[9.5px] font-medium tracking-[0.26em] text-gold uppercase">
          Message
        </label>
        <textarea
          id="c-msg"
          rows={3}
          className={`${field} resize-none`}
          placeholder="আপনার প্রশ্ন বা বার্তা"
          value={msg}
          onChange={(e) => setMsg(e.target.value)}
        />
      </div>
      {err && <p className="font-bengali text-[13.5px] text-vermilion">{err}</p>}
      <button
        type="submit"
        className="font-bengali group inline-flex items-center gap-3 bg-forest px-7 py-4 text-[16px] font-semibold text-cream transition-colors duration-300 hover:bg-forest-deep"
      >
        বার্তা পাঠান
        <Send size={16} strokeWidth={2} className="transition-transform duration-300 group-hover:translate-x-1" />
      </button>
    </form>
  );
}

export function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden bg-ivory py-20 lg:py-28">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <SectionHead num="07" eyebrow="Get in touch" title="যোগাযোগ করুন" sub="Call, message, or write to us." />

          <div className="mt-9 space-y-6">
            <Reveal delay={0.06}>
              <div className="flex gap-4 border-t border-terracotta/30 pt-5">
                <MapPin size={20} strokeWidth={1.5} className="mt-1 shrink-0 text-vermilion" aria-hidden />
                <address className="font-bengali not-italic text-[16.5px] leading-[1.9] text-inkdeep">
                  {ADDRESS_LINES.map((l) => (
                    <span key={l} className="block">
                      {l}
                    </span>
                  ))}
                </address>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="flex gap-4 border-t border-terracotta/30 pt-5">
                <Phone size={20} strokeWidth={1.5} className="mt-1 shrink-0 text-vermilion" aria-hidden />
                <div>
                  <p className="font-ui text-[9.5px] font-medium tracking-[0.26em] text-gold uppercase">Mobile</p>
                  <a
                    href={`tel:${PHONE_INTL}`}
                    className="font-display tnum mt-1 block text-[1.5rem] leading-none font-bold text-inkdeep transition-colors hover:text-vermilion"
                  >
                    {PHONE}
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="flex flex-wrap gap-3 border-t border-terracotta/30 pt-5">
                <a
                  href={`tel:${PHONE_INTL}`}
                  className="font-bengali inline-flex items-center gap-2 bg-vermilion px-5 py-3.5 text-[15.5px] font-semibold text-cream transition-colors hover:bg-vermilion-deep"
                >
                  <Phone size={16} strokeWidth={2} />
                  কল করুন
                </a>
                <a
                  href={waLink("সাহিত্য পাঠশালা সম্পর্কে তথ্য জানতে চাই।")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bengali inline-flex items-center gap-2 border border-forest px-5 py-3.5 text-[15.5px] font-semibold text-forest transition-colors hover:bg-forest hover:text-cream"
                >
                  <MessageCircle size={16} strokeWidth={2} />
                  WhatsApp
                  <ArrowUpRight size={14} strokeWidth={2} />
                </a>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="lg:col-span-7 lg:col-start-6">
          <Reveal>
            <div className="relative border border-terracotta/35 bg-cream p-1.5">
              <iframe
                title="সাহিত্য পাঠশালা — হড়োয়া, উত্তর ২৪ পরগণা মানচিত্র"
                src={MAP_EMBED}
                className="relative h-[300px] w-full border-0 grayscale-[0.25] sm:h-[340px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-terracotta/30 px-3 py-3">
                <span className="font-bengali text-[14.5px] text-ink">
                  হড়োয়া, উত্তর ২৪ পরগণা — <span className="tnum">৭৪৩৪২৫</span>
                </span>
                <a
                  href={MAP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-ui inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.2em] text-vermilion uppercase hover:underline"
                >
                  Google Maps
                  <ArrowUpRight size={13} strokeWidth={2} />
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-8 bg-cream p-6 sm:p-8">
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-8 bg-vermilion" />
                <span className="font-ui text-[9.5px] font-medium tracking-[0.28em] text-gold uppercase">
                  Send a message
                </span>
              </div>
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-forest-deep pt-16 pb-8 text-cream/80">
      <div className="h-[3px] w-full bg-vermilion" />
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <Logo size={46} bookColor="#FFF5E6" penColor="#E2C48F" ringColor="#E2C48F" />
              <span className="flex flex-col leading-none">
                <span className="font-bengali text-[20px] font-bold text-cream">সাহিত্য পাঠশালা</span>
                <span className="font-ui mt-1.5 text-[9px] tracking-[0.3em] text-gold-soft uppercase">
                  Sahitya Pathshala
                </span>
              </span>
            </div>
            <p className="font-display mt-5 max-w-sm text-[17px] leading-snug text-cream/75 italic">
              Preserving Knowledge. Building Futures.
            </p>
            <p className="font-bengali mt-4 max-w-md text-[15.5px] leading-[1.9] text-cream/65">
              সাহিত্য, সংস্কৃতি ও শিক্ষার সমন্বয়ে শিক্ষার্থীদের সঠিক শিক্ষাগত দিশা প্রদানই আমাদের লক্ষ্য।
            </p>
          </div>

          <nav className="lg:col-span-3 lg:col-start-7">
            <p className="font-ui text-[9.5px] font-medium tracking-[0.28em] text-gold-soft uppercase">Sections</p>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((l) => (
                <li key={l.path}>
                  <Link
                    to={l.path}
                    className="font-bengali text-[16px] text-cream/75 transition-colors duration-300 hover:text-gold-soft"
                  >
                    {l.bn}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <p className="font-ui text-[9.5px] font-medium tracking-[0.28em] text-gold-soft uppercase">Contact</p>
            <address className="font-bengali mt-4 space-y-1 not-italic text-[15.5px] leading-[1.9] text-cream/75">
              <span className="block">Haroa, North 24 Parganas</span>
              <span className="block">West Bengal – 743425</span>
            </address>
            <a
              href={`tel:${PHONE_INTL}`}
              className="font-display tnum mt-3 block text-[1.35rem] font-bold text-cream transition-colors hover:text-gold-soft"
            >
              {PHONE}
            </a>
            <a
              href={waLink("সাহিত্য পাঠশালা সম্পর্কে তথ্য জানতে চাই।")}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bengali mt-4 inline-flex items-center gap-2 border border-cream/35 px-4 py-2.5 text-[15px] text-cream transition-colors hover:border-gold-soft hover:text-gold-soft"
            >
              <MessageCircle size={15} strokeWidth={2} />
              WhatsApp
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-cream/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-ui text-[12.5px] text-cream/55">
            © {new Date().getFullYear()} সাহিত্য পাঠশালা · Sahitya Pathshala, Haroa.
          </p>
          <p className="font-ui tnum text-[12.5px] text-cream/55">
            Est. 2022 · Academic Session 2027
          </p>
        </div>
      </div>
    </footer>
  );
}

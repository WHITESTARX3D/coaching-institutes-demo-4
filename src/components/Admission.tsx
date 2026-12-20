import { useEffect, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Send, CheckCircle2, MessageCircle, ArrowUpRight } from "lucide-react";
import { AlpanaCorner, Reveal } from "../lib/ui";
import { CLASSES, PHONE, PHONE_INTL, SUBJECT_OPTIONS, waLink } from "../lib/site";

type FormState = {
  student: string;
  guardian: string;
  cls: string;
  phone: string;
  subject: string;
};

const EMPTY: FormState = { student: "", guardian: "", cls: "", phone: "", subject: "" };

const fieldBase =
  "font-bengali w-full border-b border-terracotta/40 bg-transparent px-0 py-3 text-[16px] text-inkdeep placeholder:text-ink/50 transition-colors duration-300 focus:border-vermilion focus:outline-none";

function Label({ children }: { children: ReactNode }) {
  return <span className="font-ui mb-1 block text-[9.5px] font-medium tracking-[0.26em] text-gold uppercase">{children}</span>;
}

export function AdmissionForm({ compact = false }: { compact?: boolean }) {
  const [form, setForm] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [sent, setSent] = useState(false);

  const set = (k: keyof FormState, v: string) => {
    setForm((f) => ({ ...f, [k]: v }));
    setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const validate = () => {
    const e: Partial<Record<keyof FormState, string>> = {};
    if (form.student.trim().length < 2) e.student = "শিক্ষার্থীর নাম লিখুন";
    if (form.guardian.trim().length < 2) e.guardian = "অভিভাবকের নাম লিখুন";
    if (!form.cls) e.cls = "শ্রেণি নির্বাচন করুন";
    if (!/^[6-9]\d{9}$/.test(form.phone.replace(/\s|-/g, ""))) e.phone = "১০ সংখ্যার সঠিক মোবাইল নম্বর দিন";
    if (!form.subject) e.subject = "বিষয় নির্বাচন করুন";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = (ev: FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    const message = [
      "*সাহিত্য পাঠশালা — ভর্তির আগ্রহ* (২০২৭ শিক্ষাবর্ষ)",
      `শিক্ষার্থীর নাম: ${form.student}`,
      `অভিভাবকের নাম: ${form.guardian}`,
      `শ্রেণি: ${form.cls}`,
      `মোবাইল নম্বর: ${form.phone}`,
      `বিষয়: ${form.subject}`,
    ].join("\n");
    window.open(waLink(message), "_blank", "noopener,noreferrer");
    setSent(true);
  };

  if (sent) {
    return (
      <div className="border-2 border-vermilion/60 bg-ivory p-8 text-center">
        <CheckCircle2 size={40} strokeWidth={1.4} className="mx-auto text-forest" />
        <h3 className="font-bengali mt-4 text-[1.4rem] font-bold text-inkdeep">
          আপনার তথ্য প্রস্তুত করা হয়েছে
        </h3>
        <p className="font-bengali mx-auto mt-3 max-w-md text-[15.5px] leading-[1.9] text-ink">
          WhatsApp-এ আপনার বার্তাটি খুলে দেওয়া হয়েছে। সেখানে <b className="text-inkdeep">Send</b> চাপলেই
          আমাদের কাছে পৌঁছে যাবে। প্রয়োজনে সরাসরি কল করতে পারেন।
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <a
            href={`tel:${PHONE_INTL}`}
            className="font-bengali bg-vermilion px-6 py-3.5 text-[15.5px] font-semibold text-cream transition-colors hover:bg-vermilion-deep"
          >
            কল করুন — {PHONE}
          </a>
          <button
            onClick={() => {
              setForm(EMPTY);
              setSent(false);
            }}
            className="font-bengali border border-inkdeep/30 px-6 py-3.5 text-[15.5px] font-semibold text-inkdeep transition-colors hover:border-vermilion hover:text-vermilion"
          >
            আরেকটি তথ্য পাঠান
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className={compact ? "space-y-5" : "space-y-6"}>
      <div className="grid gap-x-6 gap-y-5 sm:grid-cols-2">
        <div>
          <Label>Student Name</Label>
          <input
            className={fieldBase}
            placeholder="শিক্ষার্থীর নাম"
            value={form.student}
            onChange={(e) => set("student", e.target.value)}
            autoComplete="name"
          />
          {errors.student && <p className="font-bengali mt-1.5 text-[13px] text-vermilion">{errors.student}</p>}
        </div>
        <div>
          <Label>Guardian Name</Label>
          <input
            className={fieldBase}
            placeholder="অভিভাবকের নাম"
            value={form.guardian}
            onChange={(e) => set("guardian", e.target.value)}
          />
          {errors.guardian && <p className="font-bengali mt-1.5 text-[13px] text-vermilion">{errors.guardian}</p>}
        </div>
        <div>
          <Label>Class</Label>
          <select className={fieldBase} value={form.cls} onChange={(e) => set("cls", e.target.value)}>
            <option value="">— শ্রেণি নির্বাচন —</option>
            {CLASSES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          {errors.cls && <p className="font-bengali mt-1.5 text-[13px] text-vermilion">{errors.cls}</p>}
        </div>
        <div>
          <Label>Mobile Number</Label>
          <input
            className={`${fieldBase} tnum`}
            placeholder="১০ সংখ্যার মোবাইল নম্বর"
            inputMode="numeric"
            value={form.phone}
            onChange={(e) => set("phone", e.target.value)}
          />
          {errors.phone && <p className="font-bengali mt-1.5 text-[13px] text-vermilion">{errors.phone}</p>}
        </div>
        <div className="sm:col-span-2">
          <Label>Subject</Label>
          <select className={fieldBase} value={form.subject} onChange={(e) => set("subject", e.target.value)}>
            <option value="">— বিষয় নির্বাচন —</option>
            {SUBJECT_OPTIONS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
            <option value="একাধিক বিষয়">একাধিক বিষয়</option>
          </select>
          {errors.subject && <p className="font-bengali mt-1.5 text-[13px] text-vermilion">{errors.subject}</p>}
        </div>
      </div>

      <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
        <button
          type="submit"
          className="font-bengali group inline-flex items-center justify-center gap-3 bg-vermilion px-7 py-4 text-[16px] font-semibold text-cream transition-colors duration-300 hover:bg-vermilion-deep"
        >
          WhatsApp-এ তথ্য পাঠান
          <Send size={16} strokeWidth={2} className="transition-transform duration-300 group-hover:translate-x-1" />
        </button>
        <a
          href={`tel:${PHONE_INTL}`}
          className="font-bengali inline-flex items-center justify-center gap-2 border border-inkdeep/30 px-6 py-4 text-[15.5px] font-semibold text-inkdeep transition-colors duration-300 hover:border-vermilion hover:text-vermilion"
        >
          সরাসরি কল করুন
        </a>
      </div>
      <p className="font-ui text-[12.5px] leading-relaxed text-ink/80">
        ফর্মটি পূরণ করলে আপনার WhatsApp-এ একটি প্রস্তুত বার্তা খুলবে — সেটি পাঠিয়ে দিলেই ভর্তি
        সংক্রান্ত কথোপকথন শুরু হবে। আপনার তথ্য কোনো তৃতীয় পক্ষের কাছে পাঠানো হয় না।
      </p>
    </form>
  );
}

export function AdmissionModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    if (open) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKey);
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-start justify-center overflow-y-auto p-4 py-10 sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
          role="dialog"
          aria-modal="true"
          aria-label="ভর্তি সংক্রান্ত তথ্য"
        >
          <div className="fixed inset-0 bg-inkdeep/75 backdrop-blur-sm" onClick={onClose} />
          <motion.div
            className="relative w-full max-w-2xl bg-cream shadow-[0_30px_80px_rgba(20,15,10,0.45)]"
            initial={{ opacity: 0, y: 26, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="h-[3px] w-full bg-vermilion" />
            <div className="flex items-start justify-between gap-4 border-b border-terracotta/30 px-6 py-5 sm:px-8">
              <div>
                <p className="font-ui text-[9.5px] font-medium tracking-[0.28em] text-gold uppercase">
                  Admission 2027
                </p>
                <h2 className="font-bengali mt-1.5 text-[1.5rem] leading-tight font-bold text-inkdeep">
                  ভর্তি সংক্রান্ত তথ্য
                </h2>
              </div>
              <button
                onClick={onClose}
                aria-label="বন্ধ করুন"
                className="flex h-10 w-10 shrink-0 items-center justify-center border border-terracotta/35 text-inkdeep transition-colors hover:border-vermilion hover:text-vermilion"
              >
                <X size={18} strokeWidth={1.7} />
              </button>
            </div>
            <div className="px-6 py-6 sm:px-8">
              <p className="font-bengali mb-6 text-[16px] leading-[1.9] text-ink">
                ২০২৭ শিক্ষাবর্ষে ভর্তি চলছে। নিচের তথ্যগুলো পূরণ করলে আপনার জন্য একটি প্রস্তুত
                WhatsApp বার্তা তৈরি হবে।
              </p>
              <AdmissionForm compact />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function Admission() {
  return (
    <section id="admission" className="relative isolate overflow-hidden bg-terracotta py-20 lg:py-28">
      <div
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, rgba(255,245,230,.35) 0 1px, transparent 1px 26px)",
        }}
        aria-hidden
      />
      <AlpanaCorner className="pointer-events-none absolute -top-10 -left-10" stroke="#FFF5E6" opacity={0.2} size={280} />

      <div className="relative mx-auto grid max-w-[1400px] gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="font-display tnum text-[13px] font-medium text-cream">05</span>
              <span className="h-px w-8 bg-cream/55" />
              <span className="font-ui text-[10px] font-medium tracking-[0.3em] text-cream/85 uppercase">
                Admission Open
              </span>
            </div>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 className="font-bengali balance mt-4 text-[clamp(1.9rem,4.4vw,3.1rem)] leading-[1.2] font-bold text-cream">
              নতুন শিক্ষাবর্ষে তোমার শিক্ষাযাত্রা শুরু হোক আমাদের সঙ্গে
            </h2>
          </Reveal>
          <div className="mt-5 max-w-[13rem]">
            <Reveal delay={0.12}>
              <span className="block h-[3px] w-full bg-cream" />
            </Reveal>
          </div>
          <Reveal delay={0.16}>
            <p className="font-display mt-5 text-[clamp(1.15rem,2.2vw,1.5rem)] text-cream/95 italic">
              ২০২৭ শিক্ষাবর্ষে ভর্তি চলছে।
            </p>
          </Reveal>
          <Reveal delay={0.22}>
            <p className="font-bengali mt-5 max-w-md text-[16.5px] leading-[1.95] text-cream/85">
              ভর্তি সংক্রান্ত যেকোনো প্রশ্ন — কোন শ্রেণি, কোন বিষয়, কীভাবে শুরু করবেন — সবকিছু
              এখান থেকেই জানুন। আমরা উত্তর দিই সহজ বাংলায়।
            </p>
          </Reveal>
          <Reveal delay={0.28}>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={`tel:${PHONE_INTL}`}
                className="font-bengali inline-flex items-center gap-2 border border-cream/60 px-5 py-3.5 text-[15.5px] font-semibold text-cream transition-colors duration-300 hover:bg-cream hover:text-terracotta"
              >
                কল করুন · <span className="tnum">{PHONE}</span>
              </a>
              <a
                href={waLink("আমি সাহিত্য পাঠশালায় ভর্তি সংক্রান্ত তথ্য জানতে চাই।")}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bengali inline-flex items-center gap-2 bg-cream px-5 py-3.5 text-[15.5px] font-semibold text-terracotta transition-colors duration-300 hover:bg-vermilion hover:text-cream"
              >
                <MessageCircle size={17} strokeWidth={1.9} />
                WhatsApp
                <ArrowUpRight size={15} strokeWidth={2} />
              </a>
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <Reveal delay={0.1}>
            <div className="relative bg-cream p-1.5 shadow-[0_26px_70px_rgba(60,25,15,0.35)]">
              <div className="pointer-events-none absolute inset-1.5 border border-vermilion/40" aria-hidden />
              <div className="relative px-6 py-8 sm:px-9 sm:py-10">
                <div className="mb-6 flex items-center justify-between gap-4 border-b border-terracotta/30 pb-4">
                  <span className="font-bengali text-[18px] font-bold text-inkdeep">ভর্তি ফর্ম</span>
                  <span className="font-ui text-[9.5px] tracking-[0.26em] text-gold uppercase">
                    Session 2027
                  </span>
                </div>
                <AdmissionForm />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

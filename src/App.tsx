import { useEffect, useState } from "react";
import { HashRouter, Route, Routes, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { Loader, Nav, Spine, WhatsAppFloat, spineNumber } from "./components/Chrome";
import { AdmissionModal } from "./components/Admission";
import { Footer } from "./components/Contact";
import Home from "./pages/Home";
import ProgramsPage from "./pages/ProgramsPage";
import TeacherPage from "./pages/TeacherPage";
import AdmissionPage from "./pages/AdmissionPage";
import ContactPage from "./pages/ContactPage";
import NotFound from "./pages/NotFound";

const TITLES: Record<string, string> = {
  "/": "সাহিত্য পাঠশালা | Sahitya Pathshala — হড়োয়া, উত্তর ২৪ পরগণা",
  "/programs": "আমাদের শিক্ষাক্রম | সাহিত্য পাঠশালা",
  "/teacher": "আমাদের শিক্ষক | সাহিত্য পাঠশালা",
  "/admission": "ভর্তি ২০২৭ | সাহিত্য পাঠশালা",
  "/contact": "যোগাযোগ করুন | সাহিত্য পাঠশালা",
};

function ScrollManager() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    document.title = TITLES[pathname] ?? "সাহিত্য পাঠশালা | Sahitya Pathshala — 404";
  }, [pathname]);

  return null;
}

function Pages({ ready, onAdmission }: { ready: boolean; onAdmission: () => void }) {
  const location = useLocation();
  const reduced = useReducedMotion();
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: reduced ? 0 : 14 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: reduced ? 0 : -8 }}
        transition={{ duration: reduced ? 0.2 : 0.38, ease: [0.16, 1, 0.3, 1] }}
      >
        <Routes location={location}>
          <Route path="/" element={<Home ready={ready} onAdmission={onAdmission} />} />
          <Route path="/programs" element={<ProgramsPage />} />
          <Route path="/teacher" element={<TeacherPage />} />
          <Route path="/admission" element={<AdmissionPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

function Site() {
  const { pathname } = useLocation();
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  useEffect(() => {
    const t = window.setTimeout(() => setLoading(false), 2100);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    document.body.style.overflow = loading ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [loading]);

  const openAdmission = () => setModal(true);

  return (
    <>
      <AnimatePresence>{loading && <Loader key="loader" />}</AnimatePresence>

      <Spine num={spineNumber(pathname)} />

      <motion.div
        className="fixed top-0 right-0 left-0 z-[45] h-[3px] origin-left bg-gold-soft lg:left-16"
        style={{ scaleX: progress }}
        aria-hidden
      />

      <Nav onAdmission={openAdmission} />

      <div className="lg:pl-16">
        <main>
          <Pages ready={!loading} onAdmission={openAdmission} />
        </main>
        <Footer />
      </div>

      <WhatsAppFloat />
      <AdmissionModal open={modal} onClose={() => setModal(false)} />
    </>
  );
}

export default function App() {
  return (
    <HashRouter>
      <ScrollManager />
      <Site />
    </HashRouter>
  );
}

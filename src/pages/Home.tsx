import Hero from "../components/Hero";
import About from "../components/About";
import WhyUs from "../components/WhyUs";
import Contents from "../components/Contents";
import CtaBand from "../components/CtaBand";

export default function Home({ ready, onAdmission }: { ready: boolean; onAdmission: () => void }) {
  return (
    <>
      <Hero onAdmission={onAdmission} ready={ready} />
      <About />
      <WhyUs />
      <Contents />
      <CtaBand />
    </>
  );
}

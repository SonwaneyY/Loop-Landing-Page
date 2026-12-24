import { useState } from "react";
import { MotionConfig } from "motion/react";
import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { Cost } from "./components/Cost";
import { Voices } from "./components/Voices";
import { HowItWorks } from "./components/HowItWorks";
import { Handoff } from "./components/Handoff";
import { Principles } from "./components/Principles";
import { Pricing } from "./components/Pricing";
import { Waitlist } from "./components/Waitlist";
import { Footer } from "./components/Footer";

export default function App() {
  // Choosing a plan in the pricing fold pre-fills the waitlist form.
  const [plan, setPlan] = useState("");

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#waitlist"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
      >
        Skip to the waitlist
      </a>
      <Nav />
      <main>
        <Hero />
        <Cost />
        <Voices />
        <HowItWorks />
        <Handoff />
        <Principles />
        <Pricing onChoose={setPlan} />
        <Waitlist plan={plan} onPlanChange={setPlan} />
      </main>
      <Footer />
    </MotionConfig>
  );
}

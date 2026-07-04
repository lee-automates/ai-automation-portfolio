import { useLayoutEffect } from "react";
import { motion, useReducedMotion } from "motion/react";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Projects from "./components/Projects";
import Reveal from "./components/Reveal";
import Services from "./components/Services";
import Tools from "./components/Tools";

function App() {
  const prefersReducedMotion = useReducedMotion();

  useLayoutEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, []);

  return (
    <motion.main
      initial={prefersReducedMotion ? false : { opacity: 0 }}
      animate={prefersReducedMotion ? undefined : { opacity: 1 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="min-h-screen text-slate-950 transition-colors duration-300 dark:text-white"
    >
      <Navbar />
      <Reveal>
        <Hero />
      </Reveal>
      <Reveal>
        <About />
      </Reveal>
      <Reveal>
        <Services />
      </Reveal>
      <Reveal>
        <Projects />
      </Reveal>
      <Reveal>
        <Tools />
      </Reveal>
      <Reveal>
        <Contact />
      </Reveal>
      <Reveal>
        <Footer />
      </Reveal>
    </motion.main>
  );
}

export default App;

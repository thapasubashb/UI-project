import React, { useEffect } from "react";
import Section1 from "./components/section1/Section1";
import Section2 from "./components/section2/Section2";
import Section3 from "./components/section3/Section3";
import Section4 from "./components/section4/Section4";
import Section5 from "./components/section5/Section5";
import StoryNavigation from "./components/navigation/StoryNavigation";

const App = () => {
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll(".site-flow > section"));
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!reducedMotion) {
      sections.forEach((section) => section.classList.add("is-ready"));

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-in-view");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
      );

      sections.forEach((section) => observer.observe(section));

      let frame;
      const updateScroll = () => {
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(() => {
          const progress = Math.min(window.scrollY / Math.max(document.body.scrollHeight - window.innerHeight, 1), 1);
          document.documentElement.style.setProperty("--page-scroll-progress", progress.toFixed(4));
          document.documentElement.style.setProperty("--page-scroll-x", `${((progress - 0.5) * -12).toFixed(2)}px`);
          document.documentElement.style.setProperty("--page-scroll-y", `${(progress * 18).toFixed(2)}px`);
        });
      };

      window.addEventListener("scroll", updateScroll, { passive: true });
      updateScroll();

      return () => {
        observer.disconnect();
        window.removeEventListener("scroll", updateScroll);
        cancelAnimationFrame(frame);
      };
    }
  }, []);

  return (
    <main className="site-flow">
      <div className="site-flow__ambient" aria-hidden="true" />
      <StoryNavigation />
      <Section1 />
      <Section2 />
      <Section3 />
      <Section4 />
      <Section5 />
    </main>
  );
};

export default App;

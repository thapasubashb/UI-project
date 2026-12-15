import { useEffect, useState } from "react";
import "./StoryNavigation.css";

const chapters = [
  { id: "top", label: "Beginning", number: "01" },
  { id: "nightfall", label: "Nightfall", number: "02" },
  { id: "city-signals", label: "The Pulse", number: "03" },
  { id: "the-leap", label: "The Leap", number: "04" },
  { id: "the-promise", label: "The Promise", number: "05" },
];

const StoryNavigation = () => {
  const [activeChapter, setActiveChapter] = useState(chapters[0].id);

  useEffect(() => {
    const sections = chapters
      .map((chapter) => document.getElementById(chapter.id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible) {
          setActiveChapter(visible.target.id);
        }
      },
      { rootMargin: "-20% 0px -55% 0px", threshold: [0.1, 0.25, 0.5] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <nav className="story-navigation" aria-label="Story chapters">
      {chapters.map((chapter) => (
        <a
          key={chapter.id}
          className={`story-navigation__link${activeChapter === chapter.id ? " is-active" : ""}`}
          href={`#${chapter.id}`}
          aria-current={activeChapter === chapter.id ? "location" : undefined}
          onClick={(event) => {
            event.preventDefault();
            document.getElementById(chapter.id)?.scrollIntoView({
              behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
              block: "start",
            });
            window.history.replaceState(null, "", `#${chapter.id}`);
          }}
        >
          <span className="story-navigation__number">{chapter.number}</span>
          <span className="story-navigation__label">{chapter.label}</span>
        </a>
      ))}
    </nav>
  );
};

export default StoryNavigation;

"use client";
import { useRef, useState, useEffect } from "react";

export default function Skills() {
  const groups = [
    {
      title: "Languages",
      skills: ["Python", "C++", "SQL", "JavaScript"]
    },
    {
      title: "Web Technologies",
      skills: ["HTML", "CSS", "JavaScript"]
    },
    {
      title: "AI / ML",
      skills: ["Machine Learning", "OpenCV", "Data Analysis"]
    },
    {
      title: "Tools",
      skills: ["Power BI", "MySQL", "VS Code"]
    }
  ];

  const scrollRef = useRef(null);
  const [activeDot, setActiveDot] = useState(0);

  const scrollToIndex = (index) => {
    const el = scrollRef.current;
    const cardWidth = el.firstChild.offsetWidth + 24;
    el.scrollTo({
      left: index * cardWidth,
      behavior: "smooth"
    });
    setActiveDot(index);
  };

  useEffect(() => {
    const el = scrollRef.current;

    const handleScroll = () => {
      const cardWidth = el.firstChild.offsetWidth + 24;
      const index = Math.round(el.scrollLeft / cardWidth);
      setActiveDot(index);
    };

    el.addEventListener("scroll", handleScroll);
    return () => el.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section id="skills" className="section">
      <h2>Skills</h2>

      <div className="skills-scroll no-scrollbar" ref={scrollRef}>
        {groups.map((group, i) => (
          <div key={i} className="fancy-card no-icon skill-group">
            <h3>{group.title}</h3>
            <div className="skill-list">
              {group.skills.map((skill, j) => (
                <span key={j} className="skill-pill">{skill}</span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="dots">
        {groups.map((_, i) => (
          <span
            key={i}
            className={`dot ${i === activeDot ? "active" : ""}`}
            onClick={() => scrollToIndex(i)}
          />
        ))}
      </div>
    </section>
  );
}

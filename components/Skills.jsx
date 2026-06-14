"use client";
import { useRef, useState, useEffect } from "react";

export default function Skills() {
  const groups = [
  {
    title: "Programming",
    skills: ["Python", "C++", "SQL", "JavaScript"]
  },
  {
    title: "AI / ML",
    skills: [
      "Machine Learning",
      "NLP",
      "RAG",
      "Vector Embeddings",
      "OCR"
    ]
  },
  {
    title: "Frameworks",
    skills: [
      "FastAPI",
      "Next.js",
      "React"
    ]
  },
  {
    title: "Libraries",
    skills: [
      "Scikit-learn",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "ChromaDB",
      "Ollama",
      "Tesseract OCR"
    ]
  },
  {
    title: "Databases",
    skills: [
      "SQLite",
      "MySQL"
    ]
  },
  {
    title: "Tools",
    skills: [
      "Git",
      "GitHub",
      "Docker",
      "Power BI",
      "Streamlit",
      "VS Code",
      "Jupyter Notebook"
    ]
  }
];
  const scrollRef = useRef(null);
  const [activeDot, setActiveDot] = useState(0);

const scrollToIndex = (index) => {
  const el = scrollRef.current;
  const card = el.children[index];

  if (card) {
    card.scrollIntoView({
      behavior: "smooth",
      inline: "start"
    });
  }

  setActiveDot(index);
};

useEffect(() => {
  const el = scrollRef.current;

  const handleScroll = () => {
    const cards = Array.from(el.children);
    const containerCenter = el.scrollLeft + el.clientWidth / 2;

    let closestIndex = 0;
    let closestDistance = Infinity;

    cards.forEach((card, i) => {
      const cardCenter =
        card.offsetLeft + card.offsetWidth / 2;

      const distance = Math.abs(containerCenter - cardCenter);

      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = i;
      }
    });

    setActiveDot(closestIndex);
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

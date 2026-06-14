export default function Experience() {
  const experiences = [
    {
      role: "AI/ML Intern",
      company: "Vivid Infotech",
      period: "May 2026 – Jun 2026",
      description:
        "Enhanced an AI Receptionist SaaS platform using FastAPI, Next.js, ChromaDB, and Ollama. Implemented Retrieval-Augmented Generation (RAG), OCR-based document ingestion, WhatsApp integration, conversation analytics, and export functionality."
    },
    {
      role: "Data Analytics Intern",
      company: "Kaashiv Infotech",
      period: "Nov 2025 – Dec 2025",
      description:
        "Performed data cleaning, visualization, exploratory analysis, and insight generation using real-world datasets to support business decision-making."
    }
  ];

  return (
    <section id="experience" className="section">
      <h2>Experience</h2>

      <div className="experience-timeline">
        {experiences.map((exp, index) => (
          <div key={index} className="experience-item">
            <div className="experience-line"></div>

            <div className="experience-card">
              <h3>{exp.role}</h3>
              <p className="org">{exp.company}</p>
              <span className="time">{exp.period}</span>
              <p className="desc">{exp.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
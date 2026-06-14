export default function Projects() {
  const projects = [
    {
      title: "AI Receptionist & Customer Interaction SaaS",
      description:
        "Developed a RAG-powered customer support platform using FastAPI, Next.js, ChromaDB, and Ollama with website and PDF knowledge ingestion.",
      tech:
        "FastAPI • Next.js • ChromaDB • Ollama • RAG"
    },
    {
      title: "NLP-Based Document Intelligence System",
      description:
        "Built an AI-powered document intelligence platform using FastAPI, spaCy, and Tesseract OCR to extract structured information from scanned documents using Named Entity Recognition.",
      tech:
        "FastAPI • NLP • spaCy • OCR • Docker"
    },
    {
      title: "NASA Predictive Maintenance System",
      description:
        "Developed an end-to-end predictive maintenance system using XGBoost on NASA CMAPSS dataset to estimate aircraft engine Remaining Useful Life (RUL) with probabilistic risk scoring.",
      tech:
        "Python • XGBoost • Streamlit • Docker"
    }
  ];

  return (
    <section id="projects" className="section">
      <h2>Projects</h2>

      <div className="fancy-grid">
        {projects.map((project, index) => (
          <div key={index} className="fancy-card no-icon">
            <h3>{project.title}</h3>

            <p>{project.description}</p>

            <span className="badge">
              {project.tech}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
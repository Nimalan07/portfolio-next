export default function Hero() {
  return (
    <section id="hero" className="section hero">
      <div className="hero-content">
        <h1>
          Hi, I'm <span>Nimalan Mani</span>
        </h1>

        <h2>
          AI/ML Engineer • Full Stack Developer • Problem Solver
        </h2>

        <p>
          AI/ML undergraduate focused on building end-to-end data-driven
          solutions using Machine Learning, NLP, RAG systems, and modern web
          technologies. Passionate about developing intelligent applications
          that solve real-world problems.
        </p>

        <div className="buttons">
          <a href="#projects" className="btn">
            View Projects
          </a>

          <a href="/resume.pdf" download className="btn outline">
            Download Resume
          </a>
        </div>
      </div>
    </section>
  );
  
}
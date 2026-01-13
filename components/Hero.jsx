export default function Hero() {
  return (
    <section id="hero" className="section hero">
      <div className="hero-content">
        <h1>
          Hi, I’m <span>Nimalan Mani M</span>
        </h1>

        <h2>
          CSE (AI-ML) Student & Aspiring Software Engineer
        </h2>

        <p>
          I build modern, data-driven applications with a strong focus on
          problem-solving, clean code, and real-world impact.
        </p>

        <div className="buttons">
          <a href="#projects" className="btn">View Projects</a>
          <a href="/resume.pdf" download className="btn outline">
            Download Resume
          </a>
        </div>
      </div>
    </section>
  );
}

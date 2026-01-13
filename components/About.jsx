export default function About() {
  return (
    <section id="about" className="section">
      <h2>About Me</h2>

      <div className="fancy-grid">
        <div className="fancy-card no-icon">
          <h3>Who I Am</h3>
          <p>
            BE CSE (AI-ML) student at Chennai Institute of Technology with a strong
            interest in software engineering, artificial intelligence, and
            data-driven problem solving. I enjoy building scalable solutions and
            continuously improving my technical skills.
          </p>
        </div>

        <div className="fancy-card no-icon">
          <h3>Education</h3>
          <p>Chennai Institute of Technology</p>
          <p>BE – Computer Science & Engineering (AI-ML)</p>
          <p>2024 – 2028</p>
          <span className="badge">CGPA: 7.98</span>
        </div>
      </div>
    </section>
  );
}

export default function About() {
  return (
    <section id="about" className="section">
      <h2>About Me</h2>

      <div className="fancy-grid">
        <div className="fancy-card no-icon">
          <h3>Who I Am</h3>
          <p>
  I am an AI/ML undergraduate at Chennai Institute of Technology
  passionate about developing intelligent systems using machine learning,
  data analytics, and predictive modeling.
</p>

<p>
  I have experience building end-to-end ML projects involving
  XGBoost, Logistic Regression, Power BI, Streamlit, and real-world datasets,
  with a strong focus on problem solving and scalable solutions.
</p>

<p>
  I've also solved 600+ LeetCode problems, strengthening my
  understanding of algorithms and software engineering fundamentals.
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

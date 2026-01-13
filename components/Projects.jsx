export default function Projects() {
  const projects = [
    {
      title: "Face Recognition System",
      desc: "Python • OpenCV • Haar Cascade"
    },
    {
      title: "Student Performance Prediction",
      desc: "Python • Scikit-learn • Streamlit"
    },
    {
      title: "Customer Churn Prediction",
      desc: "Python • Machine Learning • Power BI"
    }
  ];

  return (
    <section id="projects" className="section">
      <h2>Projects</h2>

      <div className="fancy-grid">
        {projects.map((p, i) => (
          <div key={i} className="fancy-card no-icon">
            <h3>{p.title}</h3>
            <p>{p.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

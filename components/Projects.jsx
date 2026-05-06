export default function Projects() {
  const projects = [
    {
      title: "NASA Predictive Maintenance System",
      desc: "Built an end-to-end predictive maintenance system using XGBoost on NASA CMAPSS dataset to estimate aircraft engine Remaining Useful Life (RUL) with probabilistic risk scoring.",
      tech: "Python • XGBoost • Streamlit • Docker"
    },
    {
      title: "AI Powered Student Performance Prediction",
      desc: "Developed a Logistic Regression model achieving 91.67% accuracy with real-time prediction and interactive Streamlit deployment.",
      tech: "Python • Scikit-learn • Streamlit"
    },
    {
      title: "Customer Churn Prediction",
      desc: "Built an end-to-end churn prediction pipeline achieving 85.37% accuracy and ROC-AUC of 0.93 with business analytics dashboards.",
      tech: "Python • Machine Learning • Power BI"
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

            <span className="badge">{p.tech}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
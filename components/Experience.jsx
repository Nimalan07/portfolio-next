export default function Experience() {
  const experiences = [
    {
      role: "AI-ML Virtual Internship",
      org: "Eduskills (Google for Developers)",
      time: "Apr 2025 – Jun 2025",
      desc: "Worked on machine learning fundamentals and computer vision projects with hands-on exposure to industry tools."
    },
    {
      role: "Data Science Master Virtual Internship",
      org: "Eduskills (Altair)",
      time: "Jul 2025 – Sep 2025",
      desc: "Applied end-to-end data science workflows including data analysis, model building, and visualization."
    }
  ];

  return (
    <section id="experience" className="section">
      <h2>Experience</h2>

      <div className="experience-timeline">
        {experiences.map((e, i) => (
          <div key={i} className="experience-item">
            <div className="experience-line" />
            <div className="experience-card">
              <h3>{e.role}</h3>
              <p className="org">{e.org}</p>
              <span className="time">{e.time}</span>
              <p className="desc">{e.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

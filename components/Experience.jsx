export default function Experience() {
  const experiences = [
    {
      role: "AI-ML Virtual Internship",
      org: "Eduskills (Google for Developers)",
      time: "Apr 2025 – Jun 2025",
      desc: "Completed AI/ML internship under Google for Developers via Eduskills,working with machine learning concepts and real-world datasets"
    },
    {
      role: "Data Analytics Internship",
      org: "Kaashiv Infotech",
      time: "Nov 2025 – Dec 2025",
      desc: "Performed data cleaning, visualization, and insight generation during Data Analytics internship at Kaashiv Infotech."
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

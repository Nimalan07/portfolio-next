export default function Certifications() {
  const certifications = [
    "AWS Cloud Practitioner Essentials",
    "Programming Essentials in Python - Cisco",
    "Introduction to Data Science - Cisco"
  ];

  return (
    <section id="certifications" className="section">
      <h2>Certifications</h2>

      <div className="fancy-grid">
        {certifications.map((cert, index) => (
          <div key={index} className="fancy-card no-icon">
            <h3>{cert}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}
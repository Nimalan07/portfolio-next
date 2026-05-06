export default function Certifications() {
  const certs = [
    "Programming Essentials using Python – Cisco",
    "Introduction to Data Science – Cisco",
    "AWS Cloud Practitioner Essentials – AWS"
  ];

  return (
       <section id="certifications" className="section">

      <h2>Certifications</h2>

      <div className="fancy-grid">
        {certs.map((c, i) => (
          <div key={i} className="fancy-card no-icon">
            <p>{c}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

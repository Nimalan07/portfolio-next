export default function Achievements() {
  const achievements = [
    {
      title: "Shaastra Programming Contest Finalist",
      subtitle: "IIT Madras",
      year: "2026"
    },
    {
      title: "Reverse Coding X Finalist",
      subtitle: "Competitive Programming",
      year: "2026"
    },
    {
      title: "Solved 700+ LeetCode Problems",
      subtitle: "Data Structures & Algorithms",
      year: "Ongoing"
    }
  ];

  return (
    <section id="achievements" className="section">
      <h2>Achievements</h2>

      <div className="fancy-grid">
        {achievements.map((a, i) => (
          <div key={i} className="fancy-card no-icon">
            <h3>{a.title}</h3>
            <p>{a.subtitle}</p>
            <span className="badge">{a.year}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
export default function Achievements() {
  const achievements = [
    {
      icon: "🏆",
      title: "Reverse Coding X Finalist",
      subtitle: "Competitive Programming",
      year: "2026"
    },
    {
      icon: "🚀",
      title: "Shaastra Programming Contest Finalist",
      subtitle: "IIT Madras",
      year: "2026"
    },
    {
      icon: "💻",
      title: "Solved 500+ LeetCode Problems",
      subtitle: "DSA & Consistency",
      year: "Ongoing"
    }
  ];

  return (
    <section id="achievements" className="section">

      <h2>Achievements</h2>

      <div className="fancy-grid">
        {achievements.map((a, i) => (
          <div key={i} className="fancy-card">
            <div className="icon">{a.icon}</div>
            <h3>{a.title}</h3>
            <p>{a.subtitle}</p>
            <span className="badge">{a.year}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

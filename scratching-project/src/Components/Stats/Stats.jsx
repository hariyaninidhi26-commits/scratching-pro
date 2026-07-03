import "./Stats.css";

function Stats() {
  const stats = [
    {
      number: "120M+",
      title: "Projects Shared",
    },
    {
      number: "100M+",
      title: "Users",
    },
    {
      number: "200+",
      title: "Countries",
    },
    {
      number: "70+",
      title: "Languages",
    },
  ];

  return (
    <section className="stats">

      <h4 className="section-title">OUR COMMUNITY</h4>

      <h2 className="section-heading">
        Scratch Around the World
      </h2>

      <div className="stats-container">

        {stats.map((item, index) => (
          <div className="stat-card" key={index}>
            <h1>{item.number}</h1>
            <p>{item.title}</p>
          </div>
        ))}

      </div>

    </section>
  );
}

export default Stats;
import "./Community.css";

const projects = [
  {
    id: 1,
    title: "Space Adventure",
    image:
      "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=700",
  },
  {
    id: 2,
    title: "Ocean Explorer",
    image:
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?w=700",
  },
  {
    id: 3,
    title: "Maze Runner",
    image:
      "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=700",
  },
];

function Community() {
  return (
    <section className="community" id="community">

      <h4 className="section-title">COMMUNITY</h4>

      <h2 className="section-heading">
        Featured Projects
      </h2>

      <div className="community-grid">

        {projects.map((project) => (
          <div className="community-card" key={project.id}>
            <img src={project.image} alt={project.title} />

            <div className="community-content">
              <h3>{project.title}</h3>

              <button>Open Project</button>
            </div>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Community;
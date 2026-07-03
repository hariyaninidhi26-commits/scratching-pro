import "./Topics.css";

const topics = [
  {
    id: 1,
    title: "Games",
    image:
      "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=600",
  },
  {
    id: 2,
    title: "Animation",
    image:
      "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=600",
  },
  {
    id: 3,
    title: "Stories",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600",
  },
  {
    id: 4,
    title: "Music",
    image:
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600",
  },
  {
    id: 5,
    title: "Art",
    image:
      "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=600",
  },
  {
    id: 6,
    title: "Education",
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600",
  },
];

function Topics() {
  return (
    <section className="topics" id="topics">

      <h4 className="section-title">POPULAR TOPICS</h4>

      <h2 className="section-heading">
        Explore Amazing Categories
      </h2>

      <div className="topics-container">

        {topics.map((topic) => (
          <div className="topic-card" key={topic.id}>

            <img src={topic.image} alt={topic.title} />

            <div className="topic-content">
              <h3>{topic.title}</h3>
              <button>View Projects</button>
            </div>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Topics;
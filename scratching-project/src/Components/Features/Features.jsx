import "./Features.css";

const featureData = [
  {
    id: 1,
    title: "Games",
    image:
      "https://cdn-icons-png.flaticon.com/512/686/686589.png",
    description:
      "Create fun and interactive games using simple drag-and-drop coding blocks."
  },
  {
    id: 2,
    title: "Animation",
    image:
      "https://cdn-icons-png.flaticon.com/512/2917/2917995.png",
    description:
      "Bring your ideas to life with colorful animations and moving characters."
  },
  {
    id: 3,
    title: "Stories",
    image:
      "https://cdn-icons-png.flaticon.com/512/3145/3145765.png",
    description:
      "Design interactive stories with your own characters, sounds and scenes."
  },
  {
    id: 4,
    title: "Music",
    image:
      "https://cdn-icons-png.flaticon.com/512/3659/3659784.png",
    description:
      "Compose music and create fun rhythm projects while learning programming."
  }
];

function Features() {
  return (
    <section className="features" id="features">

      <h4 className="section-title">WHAT YOU CAN CREATE</h4>

      <h2 className="section-heading">
        Learn Coding Through Creativity
      </h2>

      <div className="feature-container">

        {featureData.map((item) => (
          <div className="feature-card" key={item.id}>

            <img src={item.image} alt={item.title} />

            <h3>{item.title}</h3>

            <p>{item.description}</p>

            <button>Explore</button>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Features;
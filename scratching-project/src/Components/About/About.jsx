import "./About.css";

function About() {
  return (
    <section className="about" id="about">
      <div className="about-container">

        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1516321497487-e288fb19713f?w=700"
            alt="About Scratch"
          />
        </div>

        <div className="about-content">
          <h2>About Scratch</h2>

          <p>
            Scratch is a free programming language and online community where
            you can create your own interactive stories, games and animations.
          </p>

          <p>
            It helps children learn coding through simple drag-and-drop blocks.
            Millions of people around the world use Scratch to build creative
            projects and share them with others.
          </p>

          <button>Read More</button>
        </div>

      </div>
    </section>
  );
}

export default About;
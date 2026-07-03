import "./Hero.css";

function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero-content">

        <div className="hero-text">
          <h1>
            Create, Learn <br />
            and Explore <br />
            with Scratch
          </h1>

          <p>
            Scratch is the world's largest coding community for kids.
            Create interactive stories, games and animations while learning
            programming in a fun way.
          </p>

          <div className="hero-buttons">
            <button className="start-btn">Start Creating</button>
            <button className="learn-btn">Learn More</button>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=700"
            alt="Kids Coding"
          />
        </div>

      </div>
    </section>
  );
}

export default Hero;
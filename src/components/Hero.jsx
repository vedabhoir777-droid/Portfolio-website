import profile from "../profile.jpeg";

function Hero() {
  return (
    <section className="vb-hero" id="home">
      <div className="vb-hero-content">
        <p className="vb-tag">
          <span className="vb-dot"></span>
          ASPIRING AI & WEB DEVELOPER
        </p>

        <p className="vb-intro">Hello, I'm</p>

        <h1>
          Vedanti <span>Bhoir.</span>
        </h1>

        <h2>
          Diploma Student in
          <br />
          <span>Artificial Intelligence & Machine Learning</span>
        </h2>

        <p className="vb-description">
          I'm a technology enthusiast who enjoys exploring ideas
          and turning them into practical projects. I'm currently
          developing my knowledge of web development, Python and
          Artificial Intelligence through hands-on learning.
        </p>

        <div className="vb-buttons">
          <a href="#projects" className="vb-primary">
            Explore My Work <span aria-hidden="true">↗</span>
          </a>

          <a href="#contact" className="vb-secondary">
            Let's Connect
          </a>
        </div>

        <p className="vb-note">
          01 &nbsp; LEARNING · BUILDING · GROWING
        </p>
      </div>

      <div className="vb-photo">
        <img src={profile} alt="Portrait of Vedanti Bhoir" />
      </div>
    </section>
  );
}

export default Hero;

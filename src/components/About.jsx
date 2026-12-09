function About() {
  return (
    <section className="about-section" id="about">
      <div className="section-heading">
        <p className="section-label">GET TO KNOW ME</p>
        <h2>
          About <span>Me</span>
        </h2>
      </div>

      <div className="about-grid">
        <div className="about-main">
          <h3>
            A curious mind with a passion for technology.
          </h3>

          <p>
            I'm Vedanti Bhoir, a Diploma student in Artificial
            Intelligence and Machine Learning. I enjoy exploring
            technology, learning new concepts and creating projects
            that help me develop practical skills.
          </p>

          <p>
            My interests include web development, Python and
            Artificial Intelligence. I believe in learning by
            experimenting, building and improving with every project.
          </p>
        </div>

        <div className="training-card">
          <span className="card-number">INDUSTRIAL TRAINING</span>

          <h3>Elite Forums</h3>

          <p>
            My industrial training gave me introductory exposure
            to React, JavaScript and Python, along with AI-assisted
            tools and no-code project creation.
          </p>

          <span className="training-tag">
            Learning Experience
          </span>
        </div>
      </div>
    </section>
  );
}

export default About;

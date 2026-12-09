const projects = [
  {
    number: "01",
    category: "WEB DEVELOPMENT",
    title: "TechVerse Store",
    description:
      "An e-commerce website featuring product browsing, user authentication and shopping functionality.",
    technologies: ["React", "Supabase", "E-Commerce"],
    github:
      "https://github.com/vedabhoir777-droid/Techverse-store",
    demo: "https://techverse-store.vercel.app/",
  },
  {
    number: "02",
    category: "ARTIFICIAL INTELLIGENCE",
    title: "AI Resume Analyzer",
    description:
      "A resume analysis project designed to evaluate resumes, provide AI-assisted feedback and help users identify areas for improvement.",
    technologies: ["AI", "Resume Analysis", "Web Development"],
    github:
      "https://github.com/vedabhoir777-droid/careerai-resume-analyzer",
    demo:
      "https://careerai-resume-analyzer-seven.vercel.app/",
  },
  {
    number: "03",
    category: "MOBILE APP DEVELOPMENT",
    title: "TechVerse Store – React Native",
    description:
      "A mobile e-commerce application featuring product browsing, category filtering and wishlist functionality.",
    technologies: ["React Native", "Expo", "Supabase"],
    github:
      "https://github.com/vedabhoir777-droid/TechVerseStore-ReactNative",
    demo: null,
  },
  {
    number: "04",
    category: "AI-ASSISTED / NO-CODE",
    title: "AI Contract & Legal Document Analyzer",
    description:
      "A prompt-based project created with AI tools to explore the analysis of contracts and legal documents without traditional coding.",
    technologies: ["AI Tools", "Prompt-Based Development", "No-Code"],
    github: "https://github.com/vedabhoir777-droid/ai",
    demo: "https://ai-itr6.vercel.app/",
  },
];

function Projects() {
  return (
    <section className="projects-section" id="projects">
      <div className="section-heading">
        <p className="section-label">MY WORK</p>

        <h2>Projects I've Built & Explored</h2>

        <p className="section-subtitle">
          From web and mobile development to AI-assisted ideas,
          these projects reflect my learning and practical exploration
          of technology.
        </p>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.number}>
            <div className="project-top">
              <span className="project-category">
                {project.category}
              </span>

              <span className="card-number">
                {project.number}
              </span>
            </div>

            <h3>{project.title}</h3>

            <p className="project-description">
              {project.description}
            </p>

            <div className="project-technologies">
              {project.technologies.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>

            <div className="project-actions">
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link project-demo"
                >
                  Live Demo ↗
                </a>
              )}

              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="project-link project-github"
              >
                GitHub ↗
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;
function Skills() {
  const skillGroups = [
    {
      title: "Web Development",
      number: "01",
      skills: ["HTML", "CSS", "JavaScript", "React"],
    },
    {
      title: "Programming",
      number: "02",
      skills: ["Python"],
    },
    {
      title: "Areas of Interest",
      number: "03",
      skills: [
        "Artificial Intelligence",
        "Machine Learning",
        "AI-assisted Tools",
      ],
    },
  ];

  return (
    <section className="skills-section" id="skills">
      <div className="section-heading">
        <p className="section-label">MY TECHNICAL TOOLKIT</p>

        <h2>
          Skills & <span>Interests</span>
        </h2>

        <p className="section-subtitle">
          Technologies and concepts I'm learning and exploring
          through practice and projects.
        </p>
      </div>

      <div className="skills-grid">
        {skillGroups.map((group) => (
          <div className="skill-card" key={group.number}>
            <span className="skill-number">{group.number}</span>

            <h3>{group.title}</h3>

            <div className="skill-tags">
              {group.skills.map((skill) => (
                <span className="skill-tag" key={skill}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
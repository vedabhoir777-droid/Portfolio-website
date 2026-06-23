function Projects() {
  const projects = [
    {
      title: "E-Commerce Website",
      desc: "Created an e-commerce website using React and Supabase with a focus on responsive design and smooth user experience.",
    },
    {
      title: "Portfolio Website",
      desc: "Built a personal portfolio website using React to showcase my skills, projects, and educational background.",
    },
  ];

  return (
    <section
      id="projects"
      style={{
        padding: "70px 10%",
        textAlign: "center",
      }}
    >
      <h2
        style={{
          fontSize: "40px",
          color: "#111827",
          marginBottom: "40px",
        }}
      >
        Projects
      </h2>

      <div
        style={{
          display: "flex",
          gap: "25px",
          justifyContent: "center",
          flexWrap: "wrap",
        }}
      >
        {projects.map((p, i) => (
          <div
            key={i}
            style={{
              width: "320px",
              backgroundColor: "#ffffff",
              padding: "30px",
              borderRadius: "16px",
              border: "1px solid #cbd5e1",
              boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
              transition: "all 0.3s ease",
              cursor: "pointer",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-8px)";
              e.currentTarget.style.boxShadow =
                "0 15px 30px rgba(0,0,0,0.12)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow =
                "0 8px 20px rgba(0,0,0,0.08)";
            }}
          >
            <h3
              style={{
                color: "#2563eb",
                fontSize: "24px",
                marginBottom: "12px",
              }}
            >
              {p.title}
            </h3>

            <p
              style={{
                color: "#4b5563",
                lineHeight: "1.7",
                fontSize: "16px",
              }}
            >
              {p.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
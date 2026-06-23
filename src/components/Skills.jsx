function Skills() {
  const skills = ["HTML","CSS","JavaScript","React","GitHub","Supabase",];

  return (
    <section
      id="skills"
      style={{
        padding: "20px",
        backgroundColor: "transparent",
        textAlign: "center",
      }}
    >
      {/* TITLE */}
      <h2
        style={{
          fontSize: "40px",
          marginBottom: "40px",
          color: "#0f172a",
        }}
      >
        Skills
      </h2>

      {/* SKILL BOXES */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "20px",
        }}
      >
        {skills.map((skill, index) => (
          <div
            key={index}
            style={{
              background: "rgba(37, 99, 235, 0.08)", // soft blue tint
              color: "#1e293b",
              padding: "15px 25px",
              borderRadius: "12px",
              border: "1px solid rgba(37, 99, 235, 0.2)",
              fontWeight: "600",
              cursor: "pointer",
              boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
              transition: "all 0.3s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-6px)";
              e.currentTarget.style.boxShadow =
                "0 10px 25px rgba(0,0,0,0.12)";
              e.currentTarget.style.borderColor = "#2563eb";
              e.currentTarget.style.background =
                "rgba(37, 99, 235, 0.15)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow =
                "0 2px 8px rgba(0,0,0,0.05)";
              e.currentTarget.style.borderColor =
                "rgba(37, 99, 235, 0.2)";
              e.currentTarget.style.background =
                "rgba(37, 99, 235, 0.08)";
            }}
          >
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
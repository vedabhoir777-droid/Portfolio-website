import profile from "../profile.jpeg";
function Hero() {
  return (
    <section
      id="home"
      style={{
        minHeight: "90vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-around",
        padding: "60px 10%",
        backgroundColor: "transparent",
        flexWrap: "wrap",
      }}
    >
      {/* PROFILE IMAGE */}
      <img
        src={profile}
        alt="Profile"
        style={{
          width: "300px",
          height: "300px",
          borderRadius: "50%",
          objectFit: "cover",
          border: "6px solid #2563eb",
          boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
        }}
      />

      {/* TEXT */}
      <div style={{ maxWidth: "650px" }}>
        {/* HELLO I’M (NOT TOO LIGHT, NOT TOO DARK) */}
        <h3
          style={{
            color: "#1d4ed8",
            fontSize: "25px",
            marginBottom: "9px", // 👈 medium space
            fontWeight: "500",   // 👈 not thin anymore
          }}
        >
          Hello, I'm
        </h3>

        {/* NAME (BOLD BUT CONTROLLED) */}
        <h1
          style={{
            fontSize: "50px",
            marginTop: "0",
            marginBottom: "10px", // 👈 medium space (not big gap)
            color: "#111827",
            fontWeight: "600",    // 👈 balanced bold (IMPORTANT FIX)
            lineHeight: "1.15",
          }}
        >
          Vedanti Bhoir
        </h1>

        {/* DIPLOMA TITLE */}
        <h2
          style={{
            fontSize: "25px",
            color: "#2563eb",
            marginTop: "0",
            marginBottom: "18px", // 👈 controlled spacing
            fontWeight: "500",    // 👈 not thin, not bold
          }}
        >
          Diploma in AIML Student
        </h2>

        {/* DESCRIPTION */}
        <p
          style={{
            fontSize: "18px",
            color: "#4b5563",
            lineHeight: "1.8",
            marginBottom: "25px",
          }}
        >
          I am a Diploma student in Artificial Intelligence and Machine Learning.
          I have completed my Second Year and I am currently in Third Year.
          I am learning JavaScript, React, Python, and building real-world projects.
        </p>

        {/* BUTTON */}
        <button
          onClick={() =>
            document.getElementById("projects").scrollIntoView({ behavior: "smooth" })
          }
          style={{
            padding: "14px 32px",
            backgroundColor: "#2563eb",
            color: "white",
            border: "none",
            borderRadius: "10px",
            cursor: "pointer",
            fontSize: "16px",
            fontWeight: "600",
            boxShadow: "0 6px 15px rgba(37,99,235,0.3)",
          }}
        >
          View Projects
        </button>
      </div>
    </section>
  );
}

export default Hero;
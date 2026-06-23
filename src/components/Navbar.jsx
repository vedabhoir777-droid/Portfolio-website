function Navbar() {
  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "18px 50px",
        backgroundColor: "transparent",
        backdropFilter: "blur(10px)",
        position: "sticky",
        top: 0,
        zIndex: 1000,
        borderBottom: "1px solid #cbd5e1",
      }}
    >
      <h2 style={{ color: "#111827", margin: 0 }}>
        Vedanti Bhoir
      </h2>

      <div style={{ display: "flex", gap: "25px" }}>
        {["home", "about", "education", "skills", "projects", "contact"].map((item) => (
          <a
            key={item}
            href={`#${item}`}
            style={{
              textDecoration: "none",
              color: "#374151",
              fontWeight: "500",
            }}
            onMouseEnter={(e) => (e.target.style.color = "#2563eb")}
            onMouseLeave={(e) => (e.target.style.color = "#374151")}
          >
            {item.toUpperCase()}
          </a>
        ))}
      </div>
    </nav>
  );
}

export default Navbar;
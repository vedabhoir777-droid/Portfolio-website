import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    ["Home", "#home"],
    ["About", "#about"],
    ["Education", "#education"],
    ["Skills", "#skills"],
    ["Projects", "#projects"],
    ["Contact", "#contact"],
  ];

  return (
    <nav className="main-nav">
      <a
        href="#home"
        className="nav-logo"
        onClick={() => setMenuOpen(false)}
      >
        V<span>.</span>B
      </a>

      <button
        className="nav-menu-btn"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={menuOpen}
        aria-controls="nav-links"
      >
        {menuOpen ? "CLOSE" : "MENU"}
      </button>

      <div
        className={`nav-items ${menuOpen ? "nav-open" : ""}`}
        id="nav-links"
      >
        {links.map(([name, url]) => (
          <a
            key={name}
            href={url}
            onClick={() => setMenuOpen(false)}
          >
            {name}
          </a>
        ))}
      </div>

      <a
        href="#contact"
        className="nav-contact"
        onClick={() => setMenuOpen(false)}
      >
        Let's Talk ↗
      </a>
    </nav>
  );
}

export default Navbar;
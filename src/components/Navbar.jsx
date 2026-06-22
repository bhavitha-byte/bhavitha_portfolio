import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "20px 40px",
        position: "sticky",
        top: 0,
        zIndex: 1000,
        background: "rgba(15, 15, 15, 0.8)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid rgba(184,85,154,0.15)"
      }}
    >
      <h3
        style={{
          color: "#b8559a",
          fontWeight: "700",
          letterSpacing: "1px",
          margin: 0
        }}
      >
        Portfolio
      </h3>

      <div
        style={{
          display: "flex",
          gap: "24px",
          alignItems: "center"
        }}
      >
        <a
          href="#about"
          style={{
            textDecoration: "none",
            color: "#fff",
            fontWeight: "500"
          }}
        >
          About
        </a>

        <a
          href="#skills"
          style={{
            textDecoration: "none",
            color: "#fff",
            fontWeight: "500"
          }}
        >
          Skills
        </a>

        <a
          href="#certifications"
          style={{
            textDecoration: "none",
            color: "#fff",
            fontWeight: "500"
          }}
        >
          Certifications
        </a>

        <a
          href="#projects"
          style={{
            textDecoration: "none",
            color: "#fff",
            fontWeight: "500"
          }}
        >
          Projects
        </a>

        <a
          href="#contact"
          style={{
            textDecoration: "none",
            color: "#fff",
            fontWeight: "500"
          }}
        >
          Contact
        </a>
      </div>
    </motion.nav>
  );
}
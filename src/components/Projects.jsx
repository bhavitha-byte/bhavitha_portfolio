import { motion } from "framer-motion";

const projects = [
  {
    title: "Lost & Found Campus Portal",
    desc: "A collaborative full-stack web application developed as a team project to help students report, search, and recover lost or found items within a campus environment.",
    tech: ["Node.js", "Express", "MongoDB", "JavaScript"],
    github: "https://github.com/bhavitha-byte/campus-lost-found-portal"
  },
  {
    title: "Event RAG Bot",
    desc: "An AI-powered chatbot that uses Retrieval-Augmented Generation (RAG) to answer event-related queries with contextual and accurate responses.",
    tech: ["Python", "LLM", "RAG", "Vector DB"],
    github: "https://github.com/bhavitha-byte/event-rag-bot"
  }
];

export default function Projects() {
  return (
    <section id="projects">
      <h2
        style={{
          textAlign: "center",
          color: "#b8559a",
          marginBottom: "40px"
        }}
      >
        Featured Projects
      </h2>

      <div style={{ display: "grid", gap: "20px", marginTop: "30px" }}>
        {projects.map((p, i) => (
          <motion.div
            key={i}
            whileHover={{
              scale: 1.03,
              y: -8
            }}
            style={{
            background: "rgba(255, 255, 255, 0.05)",
            padding: "20px",
            borderRadius: "14px",
            border: "1px solid rgba(184, 85, 154, 0.25)",
            backdropFilter: "blur(12px)",
            transition: "0.3s"
            }}
          >
            <h3 style={{ color: "#b8559a" }}>{p.title}</h3>
            <p>{p.desc}</p>

            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
              {p.tech.map((t, idx) => (
                <span
                  key={idx}
                  style={{
                    fontSize: "12px",
                    padding: "5px 8px",
                    background: "#0f0f0f",
                    border: "1px solid #333",
                    borderRadius: "5px"
                  }}
                >
                  {t}
                </span>
              ))}
            </div>

            <a
              href={p.github}
              target="_blank"
              rel="noreferrer"
              style={{
                display: "inline-block",
                marginTop: "15px",
                padding: "10px 18px",
                color: "#f479cf",
                textDecoration: "none",
                fontWeight: "600",
                border: "1px solid rgba(244,121,207,0.25)",
                borderRadius: "10px",
                background: "rgba(244,121,207,0.05)",
                transition: "0.3s ease"
              }}
            >
               GitHub ↗
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

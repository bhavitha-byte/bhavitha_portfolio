const skills = [
  "Python",
  "HTML",
  "CSS",
  "Data Analytics",
  "Artificial Intelligence",
  "GitHub",
  "VS Code",
  "Jupyter Notebook"
];

export default function Skills() {
  return (
    <section id="skills">
      <h2
        style={{
          textAlign: "center",
          color: "#b8559a",
          marginBottom: "40px"
        }}
      >
        Skills
      </h2>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "15px"
        }}
      >
        {skills.map((skill, index) => (
          <div
            key={index}
            style={{
              padding: "10px 18px",
              borderRadius: "999px",
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(184,85,154,0.25)",
              backdropFilter: "blur(10px)"
            }}
          >
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}
export default function Contact() {
  return (
    <section
      id="contact"
      style={{
        textAlign: "center"
      }}
    >
      <h2
        style={{
          color: "#b8559a",
          marginBottom: "30px"
        }}
      >
        Contact
      </h2>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "30px",
          flexWrap: "wrap"
        }}
      >
        <a
          href="mailto:bhavithagogulamatapu@gmail.com"
          style={{ color: "#fff", textDecoration: "none" }}
        >
          📧 Email
        </a>

        <a
          href="https://github.com/bhavitha-byte"
          target="_blank"
          rel="noreferrer"
          style={{ color: "#fff", textDecoration: "none" }}
        >
          🐙 GitHub
        </a>

        <a
          href="https://www.linkedin.com/in/gogulamatapu-bhavitha-140353384/"
          target="_blank"
          rel="noreferrer"
          style={{ color: "#fff", textDecoration: "none" }}
        >
          💼 LinkedIn
        </a>
      </div>
    </section>
  );
}
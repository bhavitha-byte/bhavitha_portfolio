const certifications = [
  {
    name: "Data Science Using Python",
    issuer: "NPTEL",
    link: "/certificates/NPTEL 3-1 certificate.pdf"
  },
  {
    name: "Python (Basic)",
    issuer: "HackerRank",
    link: "/certificates/python_basic certificate(HR).pdf"
  },
  {
    name: "AI Fluency: Framework and Foundations",
    issuer: "Anthropic",
    link: "/certificates/AI frameworks(anthropic).pdf"
  },
  {
    name: "Cloud Computing",
    issuer: "Infosys Springboard",
    link: "/certificates/cloud computing certificate(infosys).pdf"
  },
  {
    name: "Big Data",
    issuer: "Infosys Springboard",
    link: "/certificates/Big data certificate(infosys).pdf"
  }
];

export default function Certifications() {
  return (
    <section
      id="certifications"
      style={{
        maxWidth: "900px",
        margin: "0 auto",
        padding: "60px 20px"
      }}
    >
      <h2
        style={{
          textAlign: "center",
          color: "#b8559a",
          marginBottom: "40px"
        }}
      >
        Certifications
      </h2>

      <div
        style={{
          display: "grid",
          gap: "18px"
        }}
      >
        {certifications.map((cert, index) => (
          <div
            key={index}
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(184,85,154,0.15)",
              borderRadius: "16px",
              padding: "22px",
              backdropFilter: "blur(10px)"
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "20px"
              }}
            >
              <div>
                <h3
                  style={{
                    margin: 0,
                    fontSize: "1.05rem",
                    fontWeight: "600"
                  }}
                >
                  {cert.name}
                </h3>

                <p
                  style={{
                    margin: "6px 0 0 0",
                    color: "#9ca3af",
                    fontSize: "0.9rem"
                  }}
                >
                  Issued by {cert.issuer}
                </p>
              </div>

              <a
                href={cert.link}
                target="_blank"
                rel="noreferrer"
                style={{
                  color: "#f479cf",
                  textDecoration: "none",
                  fontWeight: "600",
                  padding: "8px 14px",
                  border: "1px solid rgba(244,121,207,0.25)",
                  borderRadius: "10px",
                  background: "rgba(244,121,207,0.05)",
                  whiteSpace: "nowrap"
                }}
              >
                ✓ Verify
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";

export default function Hero() {
  return (
    <section
      style={{
        textAlign: "center",
        paddingTop: "120px",
        paddingBottom: "80px",
      }}
    >
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        style={{
          fontSize: "clamp(2.5rem, 5vw, 4.5rem)",
          fontWeight: "700",
        }}
      >
        Hi, I'm{" "}
  <span
    style={{
      color: "#f479cf",
      fontWeight: "700"
    }}
  >
    Bhavitha Gogulamatapu
  </span>
      </motion.h1>

      {/* TYPEWRITER EFFECT */}
      <h2
        style={{
            color: "#bd90ac",
            fontWeight: "600"
        }}
    >
        <Typewriter
          words={[
            "Data Science Student",
            "AI Enthusiast",
            "Machine Learning Explorer",
            "Problem Solver"
          ]}
          loop={true}
          cursor
          cursorStyle="|"
          typeSpeed={70}
          deleteSpeed={50}
          delaySpeed={1200}
        />
      </h2>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        style={{
          maxWidth: "650px",
          margin: "20px auto",
          color: "#cfcfcf",
          fontSize: "16px",
          lineHeight: "1.6",
        }}
      >
        A Computer Science student specializing in Data Science with a CGPA of 9.09/10.
        Passionate about AI, Machine Learning, and building real-world solutions through code.
      </motion.p>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        style={{
          marginTop: "25px",
          display: "flex",
          justifyContent: "center",
          gap: "15px"
        }}
      >
        <a href="#projects">
          <button>View Projects</button>
        </a>

        <a href="/Bhavitha_Resume.pdf" download>
          <button>Download Resume</button>
        </a>

        <a href="#contact">
          <button>Contact Me</button>
        </a>
      </motion.div>
    </section>
  );
}
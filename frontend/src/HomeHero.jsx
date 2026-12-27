import { Link } from "react-router";
import { FaEnvelope, FaWhatsapp, FaInstagram } from "react-icons/fa";

const tags = [["Machine Learning", "#60a5fa"], ["Deep Learning", "#4ade80"], ["Generative AI", "#c4b5fd"]];

export default function HomeHero() {
  return (
    <section className="hero">
      <div className="wrap split">
        <div>
          <p style={{ color: "#67e8f9", fontSize: "1.2rem" }}>HELLO, I’M</p>
          <h1>Prince Adu Opoku</h1>
          <h2 style={{ fontSize: "clamp(1.6rem, 3.5vw, 2.6rem)", lineHeight: 1.25, marginBottom: "1rem" }}>
            Building Intelligent Solutions with Artificial Intelligence.
          </h2>
          <p>I am an Information Technology student at KNUST and an aspiring AI Engineer passionate about Machine Learning, Deep Learning, and Generative AI. I develop intelligent models using Python and explore how data and algorithms can solve real-world problems.</p>

          <div className="row">
            {tags.map(([text, color]) => (
              <span key={text} style={{ color, background: "#0b1220cc", borderRadius: 99, padding: ".25rem .9rem" }}>{text}</span>
            ))}
          </div>

          <div className="row">
            <Link className="button" style={{ background: "#14b8c4" }} to="/projects">Explore Projects →</Link>
            <Link className="button" style={{ background: "transparent", border: "1px solid #22d3ee" }} to="/contact">Contact Me</Link>
          </div>

          <div className="row">
            <a className="button" href="mailto:pokuflex11@outlook.com" aria-label="Email"><FaEnvelope size={22} /></a>
            <a className="button" href="https://wa.me/233500841177" target="_blank" rel="noreferrer" aria-label="WhatsApp"><FaWhatsapp size={22} /></a>
            <a className="button" href="https://www.instagram.com/mr_adubless100" target="_blank" rel="noreferrer" aria-label="Instagram"><FaInstagram size={22} /></a>
          </div>
        </div>
      </div>
    </section>
  );
}
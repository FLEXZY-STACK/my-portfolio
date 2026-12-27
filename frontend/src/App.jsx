import ContactForm from "./ContactForm";
import StackPage from "./StackPage";
import HomeHero from "./HomeHero";
import { FaEnvelope, FaWhatsapp, FaInstagram } from "react-icons/fa";
import AboutStory from "./AboutStory";
import Resume from "./Resume";
import AddAchievement from "./AddAchievement";
import { useEffect, useState } from "react";
import { Routes, Route, Link, NavLink } from "react-router";

const name = "Adu Prince Opoku";
const intro = "I turn data into working machine learning models. As an Information Technology student at KNUST, I train and evaluate models with Python and scikit-learn, and I’m now studying how generative AI and large language models work. I’m looking for internships where I can build useful things.";
const cert = (title, by, date, id) => ({ title, by, date, link: `https://coursera.org/verify/${id}` });
const certificates = [
  cert("Gen AI Foundational Models for NLP & Language Understanding", "IBM", "Dec 2026", "IFVCYJAATMLZ"),
  cert("Generative AI and LLMs: Architecture and Data Preparation", "IBM", "Nov 2026", "KYQZY54I0VDK"),
  cert("Introduction to Deep Learning & Neural Networks with Keras", "IBM", "Nov 2026", "J93BVNC6TXO3"),
  cert("Machine Learning with Python: Build Real-World ML Models", "IBM", "Nov 2026", "OCUB326YKKE3"),
  cert("Unsupervised Learning, Recommenders, Reinforcement Learning", "DeepLearning.AI and Stanford Online", "Feb 2026", "XEYEU77N5J4K"),
  cert("Supervised Machine Learning: Regression and Classification", "DeepLearning.AI and Stanford Online", "Nov 2025", "DKEH9YNF8OJ1"),
];
const projects = [
  { title: "RAG Question Answering", image: "/rag.jpg", text: "Planned: answer questions from documents." },
  { title: "Text Classification", image: "/nlp.jpg", text: "Planned: sort text into categories." },
  { title: "Defect Detection", text: "Planned: find faults in product images." },
];
const stack = {
  "Machine learning": ["Python", "scikit-learn", "NumPy", "Model evaluation"],
  "Deep learning": ["Keras", "TensorFlow", "CNNs", "RNNs"],
  "Currently studying": ["Generative AI", "Large language models", "NLP"],
};

function Home() {
  return (
    <section className="hero">
      <div className="wrap split">
        <div>
          <h1>Engineering AI systems: from machine learning to LLMs</h1>
          <p>{intro}</p>
          <div className="row">
            <Link className="button" to="/projects">Explore projects</Link>
            <Link className="button" to="/contact">Contact me</Link></div><div className="row"><a className="button" href="mailto:pokuflex11@outlook.com" aria-label="Email" title="Email"><FaEnvelope size={22} /></a><a className="button" href="https://wa.me/233500841177" target="_blank" rel="noreferrer" aria-label="WhatsApp" title="WhatsApp"><FaWhatsapp size={22} /></a><a className="button" href="https://www.instagram.com/mr_adubless100" target="_blank" rel="noreferrer" aria-label="Instagram" title="Instagram"><FaInstagram size={22} /></a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Cards({ title, items }) {
  return (
    <section className="wrap">
      <h1>{title}</h1>
      <div className="grid">{items}</div>
    </section>
  );
}


function About() {
  const [uploads, setUploads] = useState([]);
  useEffect(() => {
    fetch("/achievements.json").then((r) => r.json()).then(setUploads).catch(() => {});
  }, []);

  return (
    <>
      <section className="wrap">
        <div>
          <h1>About me</h1>
          <AboutStory />
        </div>
        
      </section>
      <section className="wrap">
        <h2>Achievements and certificates</h2>
        {import.meta.env.DEV && <AddAchievement />}
        <div className="grid">
          {[...uploads, ...certificates].map((c) => (
            <article className="card" key={c.link}>
              <h3>{c.title}</h3>
              <p>{[c.by, c.date].filter(Boolean).join(", ")}</p>
              <a className="view" href={c.link} target="_blank" rel="noreferrer">View certificate</a>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

const links = [["/", "Home"], ["/about", "About me"], ["/projects", "Projects"], ["/stack", "Tech stack"], ["/contact", "Contact"], ["/resume", "Resume"]];

export default function App() {
  return (
    <>
      <header>
        <nav className="wrap">
          <strong>{name}</strong>
          <div className="row">{links.map(([to, t]) => <NavLink key={to} to={to}>{t}</NavLink>)}</div>
        </nav>
      </header>
      <Routes>
        <Route path="/resume" element={<Resume />} /> <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Cards title="Projects" items={projects.map((p) => (
          <a className="card" key={p.title} href={p.github || "https://github.com/FLEXZY-STACK?tab=repositories"} target="_blank" rel="noreferrer">
            {p.image && <img src={p.image} alt="" />}
            <h2>{p.title}</h2>
            <p>{p.text}</p>
          </a>
        ))} />} />
        <Route path="/stack" element={<StackPage />} />
        <Route path="/contact" element={<section className="wrap"><ContactForm /></section>} />
        <Route path="*" element={<HomeHero />} />
      </Routes>
    </>
  );
}













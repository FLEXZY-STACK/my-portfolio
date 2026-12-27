import { useState } from "react";

const projects = [
  { title: "RAG Question Answering", group: "LLMs", image: "/attention.jpg",
    text: "Planned: answer questions from documents using retrieval and a language model.", tags: ["LLMs", "RAG", "Python"] },
  { title: "Transformer Text Classification", group: "NLP", image: "/nlp.jpg",
    text: "Planned: sort text into categories using a transformer.", tags: ["NLP", "Transformers", "Keras"] },
  { title: "Keras CNN: Defect Detection", group: "Computer vision", image: "/defect.jpg", zoom: true,
    text: "Planned: find faults in product images using a neural network.", tags: ["CNNs", "Keras", "Deep learning"] },
];
const filters = ["All projects", "LLMs", "NLP", "Computer vision"];
const box = { border: "1px solid #334155", borderRadius: 99, padding: ".35rem 1rem", color: "#fff", cursor: "pointer", font: "inherit" };

export default function StackPage() {
  const [filter, setFilter] = useState(filters[0]);
  const shown = projects.filter((p) => filter === filters[0] || p.group === filter);

  return (
    <div style={{ background: "#0f1628", color: "#fff", minHeight: "100vh" }}>
      <section className="wrap">
        <p style={{ color: "#22d3ee" }}>Featured work</p>
        <h1>Systems &amp; Deployments</h1>
        <p style={{ color: "#94a3b8" }}>Machine learning, computer vision, transformers and LLMs.</p>

        <div className="row" style={{ marginTop: "1.5rem" }}>
          {filters.map((f) => (
            <button key={f} aria-pressed={f === filter} onClick={() => setFilter(f)}
              style={{ ...box, background: f === filter ? "#06b6d4" : "transparent" }}>{f}</button>
          ))}
        </div>

        <div className="grid">
          {shown.map((p) => (
            <a className="card" key={p.title} href={p.github || "https://github.com/FLEXZY-STACK?tab=repositories"} target="_blank" rel="noreferrer" style={{ background: "#172036", borderColor: "#334155" }}>
              <div style={{ overflow: "hidden", borderRadius: 8, marginBottom: "1rem" }}>
                <img src={p.image} alt="" style={{ display: "block", transform: p.zoom ? "scale(1.4)" : "none", transformOrigin: "100% 100%" }} />
              </div>
              <h2 style={{ fontSize: "1.1rem" }}>{p.title}</h2>
              <p style={{ color: "#c4b5fd" }}>{p.group}</p>
              <p style={{ color: "#cbd5e1" }}>{p.text}</p>
              <div className="row" style={{ marginTop: "1rem", gap: ".5rem" }}>
                {p.tags.map((t) => <span key={t} style={{ border: "1px solid #334155", borderRadius: 6, padding: "0 .5rem", fontSize: ".8rem" }}>{t}</span>)}
              </div>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}


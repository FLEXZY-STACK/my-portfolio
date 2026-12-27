import "./resume.css";

const tags = ["Python", "scikit-learn", "Keras", "TensorFlow", "Deep Learning", "CNNs", "NumPy"];
const certificates = [
  "Gen AI Foundational Models for NLP & Language Understanding (IBM, Dec 2026)",
  "Generative AI and LLMs: Architecture and Data Preparation (IBM, Nov 2026)",
  "Introduction to Deep Learning & Neural Networks with Keras (IBM, Nov 2026)",
  "Machine Learning with Python (IBM, Nov 2026)",
  "Unsupervised Learning, Recommenders, Reinforcement Learning (DeepLearning.AI and Stanford Online, Feb 2026)",
  "Supervised Machine Learning: Regression and Classification (DeepLearning.AI and Stanford Online, Nov 2025)",
];

export default function Resume() {
  return (
    <section className="wrap resume">
      <div className="resume-top">
        <div>
          <p className="badge-open">&#9679; Open to internships</p>
          <h1>Adu Prince Opoku: Machine Learning and AI</h1>
          <p>Information Technology student at KNUST. I train and evaluate models with Python and scikit-learn, and I’m studying generative AI and large language models.</p>
          <div className="row">
            <a className="button" href="/cv.pdf" download="Adu-Prince-Opoku-CV.pdf">Download CV</a>
          </div>
          <ul>{tags.map((t) => <li key={t}>{t}</li>)}</ul>
        </div>
        <img src="/attention.jpg" alt="Diagram of multi-head self-attention" />
      </div>

      <h2>Education</h2>
      <p><strong>Kwame Nkrumah University of Science and Technology (KNUST)</strong></p>
      <p>Bachelor’s degree in Information Technology, 2025 to present</p>

      <h2>Certificates</h2>
      <div className="grid">
        {certificates.map((c) => <p className="card" key={c}>{c}</p>)}
      </div>
    </section>
  );
}
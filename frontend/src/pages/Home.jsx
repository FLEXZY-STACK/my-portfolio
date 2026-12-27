import { Link } from "react-router";
import { profile } from "../data/profile";

// Put your GitHub profile address between the quotes
const github = "";

export default function Home() {
  return (
    <section className="hero">
      <div>
        <p className="badge">● Open to junior AI roles</p>
        <h1>Engineering AI Systems: From ML to LLMs</h1>
        <p className="intro">{profile.intro}</p>
        <div className="actions">
          <Link to="/projects" className="button">Explore Projects →</Link>
          {github && (
            <a href={github} className="button outline" target="_blank" rel="noreferrer">
              View GitHub
            </a>
          )}
          <Link to="/contact" className="button outline">Contact me</Link>
        </div>
        <h2>Tech Stack</h2>
        <ul className="skills">
          {profile.skills.map((skill) => <li key={skill}>{skill}</li>)}
        </ul>
      </div>
      <img src="/profile.jpg" alt={profile.name} className="photo" />
    </section>
  );
}
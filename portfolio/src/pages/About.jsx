import { Link } from 'react-router-dom';
import headshot from '../assets/headshot.jpg';
import Tags from '../components/Tags';
import usePageTitle from '../hooks/usePageTitle';
import { labStats, profile, skills } from '../data/content';

export default function About() {
  usePageTitle();
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <p className="eyebrow">{profile.location}</p>
            <h1>{profile.name}</h1>
            <p className="role">{profile.title}</p>
            <p className="lead">{profile.summary}</p>
            <div className="actions">
              <Link className="btn primary" to="/homelab">See the homelab</Link>
              <Link className="btn" to="/contact">Get in touch</Link>
            </div>
          </div>
          <img className="headshot" src={headshot} alt="Portrait of Keegan Hinton" width="200" height="240" />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <p className="eyebrow">At a glance</p>
          <h2>A homelab run like production</h2>
          <p className="lead">
            Self-directed and documented end to end: every change reviewed, every incident written up.
          </p>
          <div className="stats">
            {labStats.map((s) => (
              <div className="stat" key={s.label}>
                <div className="value">{s.value}</div>
                <div className="label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <p className="eyebrow">Skills</p>
          <h2>What I work with</h2>
          <div className="skills">
            {skills.map((g) => (
              <div className="card" key={g.group}>
                <h3>{g.group}</h3>
                <Tags items={g.items} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <p className="eyebrow">Looking for</p>
          <h2>What I’m aiming for</h2>
          <p className="lead">{profile.lookingFor}</p>
        </div>
      </section>
    </>
  );
}

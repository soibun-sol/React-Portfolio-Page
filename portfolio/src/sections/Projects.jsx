import { devProjects, skills } from '../data/content';

export default function Projects() {
  return (
    <section id="projects" className="section wrap">
      <div className="reveal">
        <p className="kicker">{'// 04 projects & skills'}</p>
        <h2>Development background.</h2>
        <p className="lead">
          These are from the UCF Coding Bootcamp. Knowing how apps are built helps when I’m the one deploying and
          troubleshooting them.
        </p>
      </div>
      <div className="grid-2">
        {devProjects.map((p) => (
          <article className="card reveal" key={p.title}>
            <p className="tagline">{p.tags.join(' · ').toLowerCase()}</p>
            <h3>{p.title}</h3>
            <p>{p.body}</p>
            <div className="links">
              {p.links.map((l) => (
                <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer">
                  {l.label} →
                </a>
              ))}
            </div>
          </article>
        ))}
      </div>
      <div className="grid-2">
        {skills.map((g) => (
          <div className="card reveal" key={g.group}>
            <p className="tagline">{g.group.toLowerCase()}</p>
            <p>{g.items.join(' · ')}</p>
          </div>
        ))}
        <div className="card reveal">
          <p className="tagline">how this site ships</p>
          <p>
            The site is built with React and Vite, and the source is on GitHub. A push to <code>main</code> triggers a Netlify build; config, SPA routing and
            security headers live in <code>netlify.toml</code>. Fonts are self-hosted, and the contact form runs on Netlify
            Forms, so there’s no server to patch.
          </p>
        </div>
      </div>
    </section>
  );
}

import Tags from '../components/Tags';
import usePageTitle from '../hooks/usePageTitle';
import { devProjects } from '../data/content';

export default function Projects() {
  usePageTitle('Projects');
  return (
    <>
      <section className="hero">
        <div className="container">
          <p className="eyebrow">Development background</p>
          <h1>Projects</h1>
          <p className="lead" style={{ marginTop: 16 }}>
            Work from the UCF Coding Bootcamp. Knowing how applications are built helps when I’m the one
            deploying, monitoring and troubleshooting them.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid-2" style={{ marginTop: 0 }}>
            {devProjects.map((p) => (
              <article className="card" key={p.title}>
                <h3>{p.title}</h3>
                <Tags items={p.tags} />
                <p>{p.body}</p>
                <div className="links">
                  {p.links.map((l) => (
                    <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer">
                      {l.label} &rarr;
                    </a>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <p className="eyebrow">About this site</p>
          <h2>How it’s built and deployed</h2>
          <p className="lead">
            React and Vite, with the source on GitHub. Every push to <code>main</code> triggers a Netlify build that
            runs <code>npm run build</code> and publishes the static output, with config kept in the repo
            (<code>netlify.toml</code>). Security headers are set at the edge, and the contact form runs on Netlify
            Forms, so there’s no server to maintain.
          </p>
        </div>
      </section>
    </>
  );
}

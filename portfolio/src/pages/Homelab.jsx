import grafana from '../assets/grafana-host-dashboard.jpg';
import Tags from '../components/Tags';
import usePageTitle from '../hooks/usePageTitle';
import { labProjects, labStats, stories } from '../data/content';

export default function Homelab() {
  usePageTitle('Homelab');
  return (
    <>
      <section className="hero">
        <div className="container">
          <p className="eyebrow">Homelab · 2026 – present</p>
          <h1>Infrastructure I built, broke and fixed</h1>
          <p className="lead" style={{ marginTop: 16 }}>
            A self-directed lab built to learn sysadmin work the way it’s done on the job: a segmented network,
            virtualization, monitoring, centralized identity and configuration as code. The home WiFi VLAN also
            carries our security cameras, so changes there follow a real change process. All of it is documented
            in a Git-versioned knowledge base.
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
          <p className="eyebrow">What’s running</p>
          <h2>The build</h2>
          <div className="grid-2">
            {labProjects.map((p) => (
              <article className={`card${p.image ? ' project-wide' : ''}`} key={p.title}>
                <h3>{p.title}</h3>
                <Tags items={p.tags} />
                <p>{p.body}</p>
                <ul>
                  {p.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
                {p.image && (
                  <figure className="figure">
                    <img
                      src={grafana}
                      alt="Grafana dashboard showing CPU, memory, network and disk metrics for a Proxmox host over 24 hours"
                      loading="lazy"
                      width="1600"
                      height="855"
                    />
                    <figcaption>Host dashboard built on node_exporter metrics: 24 hours of CPU, memory, network and disk.</figcaption>
                  </figure>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <p className="eyebrow">Incident write-ups</p>
          <h2>How I troubleshoot</h2>
          <p className="lead">
            Four of the 38 issues I’ve logged, each told as problem, diagnosis, fix and what changed afterward.
          </p>
          {stories.map((s) => (
            <article className="card story" key={s.title}>
              <p className="eyebrow" style={{ marginBottom: 4 }}>{s.skill}</p>
              <h3>{s.title}</h3>
              <dl>
                <dt>Problem</dt>
                <dd>{s.problem}</dd>
                <dt>Diagnosis</dt>
                <dd>{s.diagnosis}</dd>
                <dt>Fix</dt>
                <dd>{s.fix}</dd>
                <dt>Outcome</dt>
                <dd>{s.lesson}</dd>
              </dl>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

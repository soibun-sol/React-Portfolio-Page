import grafana from '../assets/grafana-host-dashboard.jpg';
import { labProjects } from '../data/content';

export default function Homelab() {
  return (
    <div className="band">
      <section id="homelab" className="section wrap">
        <div className="split">
          <div className="split-intro reveal">
            <p className="kicker">{'// 01 homelab'}</p>
            <h2>A homelab with a change process.</h2>
            <p className="lead">
              Built to learn sysadmin work the way it’s done on the job. The home WiFi VLAN carries our security
              cameras, so every change gets a diff review and an automatic rollback timer. All of it lives in a
              Git-versioned knowledge base.
            </p>
          </div>
          <div className="stack">
            {labProjects.map((p) => (
              <article className="card reveal" key={p.title}>
                <p className="tagline">{p.tags.join(' · ').toLowerCase()}</p>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
                <ul>
                  {p.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
        <figure className="figure reveal">
          <img
            src={grafana}
            alt="Grafana dashboard showing 24 hours of CPU, memory, network and disk metrics for a Proxmox host"
            loading="lazy"
            width="1600"
            height="855"
          />
          <figcaption>
            <span>grafana › node exporter full › hypervisor host</span>
            <span className="ok">last 24h</span>
          </figcaption>
        </figure>
      </section>
    </div>
  );
}

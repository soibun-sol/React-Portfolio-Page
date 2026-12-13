import Terminal from '../components/Terminal';
import { panels } from '../data/content';

function Panel({ p }) {
  return (
    <div className="panel">
      <div className="panel-head">
        <span>{p.label}</span>
        <span className="dot" aria-hidden="true" />
      </div>
      {p.value && <div className="value">{p.value}</div>}
      {p.word && <div className="word">{p.word}</div>}
      {p.spark && (
        <svg className="spark" viewBox="0 0 200 60" aria-hidden="true">
          <polyline
            points="0,44 20,40 40,46 60,30 80,36 100,22 120,28 140,14 160,24 180,10 200,16"
            fill="none"
            stroke="#ffb547"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        </svg>
      )}
      <div className="sub">{p.sub}</div>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="top" className="wrap">
      <div className="hero">
        <div>
          <p className="eyebrow rise">IT SPECIALIST · LINUX SYSADMIN · NOC</p>
          <h1 className="rise" style={{ animationDelay: '0.1s' }}>
            On call by nature. <span>Documented by habit.</span>
          </h1>
          <p className="lead rise" style={{ animationDelay: '0.25s' }}>
            I spent four years as a lead field service technician, the one they called when a job went wrong. Now I
            run a homelab the way I’d run production: a segmented network, a Proxmox cluster, monitoring, FreeIPA and
            Ansible, and I write up every incident.
          </p>
          <div className="actions rise" style={{ animationDelay: '0.4s' }}>
            <a className="btn primary" href="#homelab">See the homelab</a>
            <a className="btn" href="#contact">Get in touch</a>
          </div>
        </div>
        <Terminal />
      </div>
      <div className="panels reveal">
        {panels.map((p) => (
          <Panel key={p.label} p={p} />
        ))}
      </div>
    </section>
  );
}

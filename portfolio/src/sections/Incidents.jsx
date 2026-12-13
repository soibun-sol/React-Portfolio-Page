import { stories } from '../data/content';

export default function Incidents() {
  return (
    <section id="incidents" className="section wrap">
      <div className="reveal">
        <p className="kicker">{'// 02 incidents'}</p>
        <h2>Things that broke, and how I fixed them.</h2>
        <p className="lead">
          These are four of the 38 issues I’ve logged. Each one covers the problem, how I diagnosed it, the fix, and
          what I changed afterward.
        </p>
      </div>
      <div className="grid-2">
        {stories.map((s) => (
          <article className="inc reveal" key={s.title}>
            <div className="inc-head">
              <span className="warn">{s.skill.toUpperCase()}</span>
              <span className="ok">{s.status}</span>
            </div>
            <div className="inc-body">
              <h3>{s.title}</h3>
              <dl>
                <div>
                  <dt>PROBLEM</dt>
                  <dd>{s.problem}</dd>
                </div>
                <div>
                  <dt>DIAGNOSIS</dt>
                  <dd>{s.diagnosis}</dd>
                </div>
                <div>
                  <dt>FIX</dt>
                  <dd>{s.fix}</dd>
                </div>
                <div>
                  <dt>OUTCOME</dt>
                  <dd>{s.lesson}</dd>
                </div>
              </dl>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

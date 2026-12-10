import usePageTitle from '../hooks/usePageTitle';
import { education, experience, translation } from '../data/content';

export default function Experience() {
  usePageTitle('Experience');
  return (
    <>
      <section className="hero">
        <div className="container">
          <p className="eyebrow">Experience</p>
          <h1>Field troubleshooting, now in IT</h1>
          <p className="lead" style={{ marginTop: 16 }}>
            Years as the technician called in when a job went sideways: diagnosing on site, leading crews,
            training new techs and keeping my manager informed while problems were still unfolding.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>Work history</h2>
          {experience.map((j) => (
            <div className="job" key={j.org}>
              <div className="job-head">
                <h3>{j.role}</h3>
                <span className="dates">{j.dates}</span>
              </div>
              <p className="org">{j.org}</p>
              <ul>
                {j.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>How it carries over</h2>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th scope="col">In the field</th>
                  <th scope="col">In IT</th>
                </tr>
              </thead>
              <tbody>
                {translation.map(([a, b]) => (
                  <tr key={a}>
                    <td>{a}</td>
                    <td>{b}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>Education &amp; certification</h2>
          {education.map((e) => (
            <div className="job" key={e.name}>
              <div className="job-head">
                <h3>{e.name}</h3>
                <span className="dates">{e.dates}</span>
              </div>
              <p className="muted">{e.note}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

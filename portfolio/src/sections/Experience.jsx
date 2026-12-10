import { education, experience, translation } from '../data/content';

export default function Experience() {
  return (
    <section id="experience" className="section wrap">
      <div className="reveal">
        <p className="kicker">{'// 03 experience'}</p>
        <h2>The escalation point, years before IT.</h2>
        <p className="lead">
          Diagnosing on site, leading crews, training new techs and keeping my manager informed while problems were
          still unfolding.
        </p>
      </div>
      <div className="jobs">
        {experience.map((j) => (
          <div className="job reveal" key={j.org}>
            <div>
              <h3>{j.role}</h3>
              <p className="org">{j.org}</p>
              <p className="dates">{j.dates}</p>
            </div>
            <ul>
              {j.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="table-wrap reveal">
        <table>
          <thead>
            <tr>
              <th scope="col">IN THE FIELD</th>
              <th scope="col">IN IT</th>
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
      <div className="edu">
        {education.map((e) => (
          <div className="card reveal" key={e.name}>
            <p className="tagline">{e.dates.toLowerCase()}</p>
            <h3>{e.name}</h3>
            <p>{e.note}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

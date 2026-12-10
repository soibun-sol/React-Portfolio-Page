import { useState } from 'react';
import headshot from '../assets/headshot.jpg';
import { profile } from '../data/content';

const empty = { name: '', email: '', message: '', 'bot-field': '' };
const encode = (data) =>
  Object.keys(data)
    .map((k) => `${encodeURIComponent(k)}=${encodeURIComponent(data[k])}`)
    .join('&');

export default function Contact() {
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState({ state: 'idle', msg: '' });
  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus({ state: 'err', msg: 'Please fill in all three fields.' });
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      setStatus({ state: 'err', msg: 'Please enter a valid email address.' });
      return;
    }
    setStatus({ state: 'sending', msg: '' });
    try {
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encode({ 'form-name': 'contact', ...form }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setForm(empty);
      setStatus({ state: 'ok', msg: 'Message sent. I’ll get back to you soon.' });
    } catch {
      setStatus({ state: 'err', msg: `That didn’t go through. You can email me directly at ${profile.email}.` });
    }
  };

  return (
    <section id="contact" className="contact wrap">
      <div className="contact-top reveal">
        <div>
          <p className="kicker">$ ./contact --hiring</p>
          <h2>Need someone who answers the page?</h2>
        </div>
        <div className="actions">
          <a className="btn primary" href={`mailto:${profile.email}`}>Email me</a>
          <a className="btn" href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
        </div>
      </div>

      <div className="contact-grid">
        <div className="reveal">
          <div className="me">
            <img src={headshot} alt="Portrait of Keegan Hinton" width="96" height="120" loading="lazy" />
            <div>
              <h3 style={{ fontSize: 24 }}>{profile.name}</h3>
              <p className="mono" style={{ color: 'var(--amber)', fontSize: 13, marginTop: 4 }}>
                {profile.title}
              </p>
            </div>
          </div>
          <p className="lead" style={{ marginTop: 24 }}>{profile.lookingFor}</p>
          <ul className="contact-list">
            <li>
              <span>EMAIL</span>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </li>
            <li>
              <span>GITHUB</span>
              <a href={profile.github} target="_blank" rel="noopener noreferrer">github.com/soibun-sol</a>
            </li>
            <li>
              <span>LOCATION</span>
              <span style={{ color: 'var(--text)', fontFamily: 'var(--sans)', fontSize: 16, letterSpacing: 0 }}>
                {profile.location}
              </span>
            </li>
          </ul>
        </div>

        <form className="reveal" name="contact" method="POST" onSubmit={onSubmit} noValidate>
          <input type="hidden" name="form-name" value="contact" />
          <p className="hp" aria-hidden="true">
            <label>
              Leave empty
              <input name="bot-field" tabIndex={-1} autoComplete="off" value={form['bot-field']} onChange={onChange} />
            </label>
          </p>
          <div className="field">
            <label htmlFor="name"><span className="p">$</span> name</label>
            <input id="name" name="name" type="text" autoComplete="name" value={form.name} onChange={onChange} required />
          </div>
          <div className="field">
            <label htmlFor="email"><span className="p">$</span> email</label>
            <input id="email" name="email" type="email" autoComplete="email" value={form.email} onChange={onChange} required />
          </div>
          <div className="field">
            <label htmlFor="message"><span className="p">$</span> message</label>
            <textarea id="message" name="message" value={form.message} onChange={onChange} required />
          </div>
          <button className="btn primary" type="submit" disabled={status.state === 'sending'}>
            {status.state === 'sending' ? 'Sending…' : 'Send message'}
          </button>
          <div aria-live="polite">
            {status.state === 'ok' && <p className="notice ok-msg">{status.msg}</p>}
            {status.state === 'err' && <p className="notice err">{status.msg}</p>}
          </div>
        </form>
      </div>
    </section>
  );
}

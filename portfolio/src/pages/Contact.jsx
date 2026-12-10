import { useState } from 'react';
import { FaGithub } from 'react-icons/fa';
import usePageTitle from '../hooks/usePageTitle';
import { profile } from '../data/content';

const encode = (data) =>
  Object.keys(data)
    .map((k) => `${encodeURIComponent(k)}=${encodeURIComponent(data[k])}`)
    .join('&');

export default function Contact() {
  usePageTitle('Contact');
  const [form, setForm] = useState({ name: '', email: '', message: '', 'bot-field': '' });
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
      if (!res.ok) throw new Error(res.status);
      setForm({ name: '', email: '', message: '', 'bot-field': '' });
      setStatus({ state: 'ok', msg: "Thanks, your message was sent. I’ll get back to you soon." });
    } catch {
      setStatus({
        state: 'err',
        msg: `Something went wrong sending that. You can email me directly at ${profile.email}.`,
      });
    }
  };

  return (
    <section className="hero">
      <div className="container">
        <p className="eyebrow">Contact</p>
        <h1>Let’s talk</h1>
        <div className="contact-grid">
          <div>
            <p className="lead" style={{ marginTop: 16 }}>
              Hiring for an IT Specialist, Linux sysadmin or NOC role? I’d like to hear about it.
            </p>
            <ul className="contact-list">
              <li>
                <span>Email</span>
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </li>
              <li>
                <span>GitHub</span>
                <a href={profile.github} target="_blank" rel="noopener noreferrer">
                  <FaGithub aria-hidden="true" style={{ verticalAlign: '-2px' }} /> soibun-sol
                </a>
              </li>
              <li>
                <span>Location</span>
                {profile.location}
              </li>
            </ul>
          </div>

          <form name="contact" method="POST" onSubmit={onSubmit} noValidate>
            <input type="hidden" name="form-name" value="contact" />
            <p className="hidden-field" aria-hidden="true">
              <label>
                Leave this empty <input name="bot-field" tabIndex={-1} autoComplete="off" value={form['bot-field']} onChange={onChange} />
              </label>
            </p>
            <div className="field">
              <label htmlFor="name">Name</label>
              <input id="name" name="name" type="text" autoComplete="name" value={form.name} onChange={onChange} required />
            </div>
            <div className="field">
              <label htmlFor="email">Email</label>
              <input id="email" name="email" type="email" autoComplete="email" value={form.email} onChange={onChange} required />
            </div>
            <div className="field">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" value={form.message} onChange={onChange} required />
            </div>
            <button className="btn primary" type="submit" disabled={status.state === 'sending'}>
              {status.state === 'sending' ? 'Sending…' : 'Send message'}
            </button>
            <div aria-live="polite">
              {status.state === 'ok' && <p className="notice ok">{status.msg}</p>}
              {status.state === 'err' && <p className="notice err">{status.msg}</p>}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

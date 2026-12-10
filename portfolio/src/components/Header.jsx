import { useState } from 'react';

const links = [
  { href: '#homelab', label: './homelab' },
  { href: '#incidents', label: './incidents' },
  { href: '#experience', label: './experience' },
  { href: '#projects', label: './projects' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="header">
      <div className="wrap">
        <a href="#top" className="brand" onClick={close}>
          <span className="dot" aria-hidden="true" />
          <span>
            <span className="ok">keegan@lab</span>:~$
          </span>
        </a>
        <button
          className="menu-btn"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? 'close' : 'menu'}
        </button>
        <nav aria-label="Main">
          <ul id="site-nav" className={`nav${open ? ' open' : ''}`}>
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={close}>
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a href="#contact" className="cta" onClick={close}>
                ./contact
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

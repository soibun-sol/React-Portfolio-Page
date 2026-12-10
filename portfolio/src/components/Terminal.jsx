import { useEffect, useState } from 'react';
import { terminal } from '../data/content';

const reduced =
  typeof window !== 'undefined' &&
  window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Types each command a character at a time, then prints its output lines.
export default function Terminal() {
  const [step, setStep] = useState(reduced ? terminal.length : 0);
  const [chars, setChars] = useState(0);

  useEffect(() => {
    if (step >= terminal.length) return undefined;
    const line = terminal[step];
    let t;
    if (line.cmd && chars < line.cmd.length) {
      t = setTimeout(() => setChars((c) => c + 1), step === 0 && chars === 0 ? 700 : 55);
    } else {
      t = setTimeout(
        () => {
          setStep((s) => s + 1);
          setChars(0);
        },
        line.cmd ? 320 : 180,
      );
    }
    return () => clearTimeout(t);
  }, [step, chars]);

  const shown = terminal.slice(0, Math.min(step + 1, terminal.length));
  const done = step >= terminal.length;

  return (
    <div className="term rise" style={{ animationDelay: '0.3s' }}>
      <div className="term-bar">
        <span className="lights" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
        <span>ssh admin-workstation</span>
      </div>
      <div className="term-body" aria-label="Terminal showing whoami and homelab status" role="img">
        {shown.map((line, i) => {
          const active = i === step;
          if (line.cmd) {
            const text = active ? line.cmd.slice(0, chars) : line.cmd;
            return (
              <div key={i}>
                <span className="p">$</span> {text}
                {active && <span className="cursor" />}
              </div>
            );
          }
          if (line.status) {
            return (
              <div key={i}>
                <span className="p">●</span> {line.status} <span className="p">{line.state}</span>
              </div>
            );
          }
          return (
            <div key={i} className={line.bright ? 'bright' : 'out'}>
              {line.out}
            </div>
          );
        })}
        {done && (
          <div>
            <span className="p">$</span> <span className="cursor" />
          </div>
        )}
      </div>
    </div>
  );
}

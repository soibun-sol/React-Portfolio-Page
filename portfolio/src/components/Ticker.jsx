import { ticker } from '../data/content';

export default function Ticker() {
  const items = [...ticker, ...ticker];
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker-track">
        {items.map(([name, value, tone], i) => (
          <span key={i}>
            ● {name} <span className={tone === 'good' ? 'ok' : 'warn'}>{value}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

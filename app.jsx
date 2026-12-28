
import React from 'react';
import { createRoot } from 'react-dom/client';
import { reserveLabel } from './shared.js';
import '@fontsource-variable/dm-sans';
import '@fontsource-variable/newsreader';
import './card.css';
import design from './design.json';

function NightBloom() {
  return <svg viewBox="0 0 300 300" aria-hidden="true">
    <circle cx="150" cy="150" r="140" fill="none" stroke="currentColor" opacity=".38"/>
    {Array.from({ length: 12 }, (_, i) =>
      <g key={i} transform={'rotate(' + (i * 30) + ' 150 150)'}>
        <circle cx="150" cy="20" r="2" fill="currentColor"/>
        <path d="M150 150 Q99 80 150 32 Q201 80 150 150" fill="currentColor"/>
        <path d="M150 150 Q125 81 150 40 Q175 81 150 150 M150 40V150" stroke="var(--accent)" fill="none"/>
      </g>)}
    <circle cx="150" cy="150" r="28" fill="var(--accent)"/>
    <circle cx="150" cy="150" r="22" fill="#edd487"/>
  </svg>;
}
function Reservation({ title, details, button, accent, layout, spacing }) {
  const [reserved, setReserved] = React.useState(false);
  return <article className={[accent, layout, spacing].join(' ')}>
    <div className="poster"><NightBloom /></div>
    <section>
      <small>Greenhouse walks</small>
      <h1>{title}</h1>
      <p>{details}</p>
      <aside>Friday 18 June <span>·</span> 7 pm</aside>
      <button aria-pressed={reserved} onClick={() => setReserved(!reserved)}>{reserved ? reserveLabel() : button}</button>
    </section>
  </article>;
}
createRoot(document.getElementById('app')).render(<Reservation {...design} />);

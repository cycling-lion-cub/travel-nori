import { hero } from '@/content/landing';
import { button, headline } from '@/styles/shared.css';
import * as s from './Hero.css';

const bubbles = [
  { emoji: '🪷', size: 120, color: '#fecaca', top: '14%', left: '8%', delay: '0s' },
  { emoji: '🎆', size: 96, color: '#c7d2fe', top: '20%', right: '10%', delay: '1s' },
  { emoji: '🥁', size: 84, color: '#fde68a', bottom: '18%', left: '14%', delay: '2s' },
  { emoji: '🪁', size: 140, color: '#bbf7d0', bottom: '10%', right: '8%', delay: '0.5s' },
  { emoji: '🌸', size: 64, color: '#fbcfe8', top: '8%', left: '46%', delay: '1.5s' },
];

export function Hero() {
  return (
    <section id="top" className={s.wrap}>
      <div className={s.card}>
        {bubbles.map(({ emoji, size, color, delay, ...pos }) => (
          <span
            key={emoji}
            aria-hidden
            className={s.bubble}
            style={{
              ...pos,
              width: size,
              height: size,
              fontSize: size * 0.45,
              background: color,
              animationDelay: delay,
            }}
          >
            {emoji}
          </span>
        ))}
        <div className={s.content}>
          <h1 className={headline}>
            {hero.lines[0]}
            <br />
            {hero.lines[1]}
          </h1>
          <a href="#start" className={button()}>
            {hero.cta}
          </a>
        </div>
      </div>
    </section>
  );
}

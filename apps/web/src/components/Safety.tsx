import { safety } from '@/content/landing';
import { headline, section, sectionInner } from '@/styles/shared.css';
import * as s from './Safety.css';

export function Safety() {
  return (
    <section id="safety" className={`${section} ${s.wrap}`}>
      <div className={sectionInner}>
        <span className={s.shield} aria-hidden>
          🛡️
        </span>
        <h2 className={headline}>
          {safety.lines[0]}
          <br />
          {safety.lines[1]}
        </h2>
        <div className={s.grid}>
          {safety.items.map((item) => (
            <article key={item.title} className={s.card}>
              <span className={s.icon} aria-hidden>
                {item.emoji}
              </span>
              <p className={s.cardLabel}>{item.title}</p>
              <p className={s.cardText}>
                {item.lines[0]}
                <br />
                {item.lines[1]}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

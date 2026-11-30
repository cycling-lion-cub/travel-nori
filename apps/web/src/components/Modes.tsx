import { modes } from '@/content/landing';
import { section, sectionInner } from '@/styles/shared.css';
import * as s from './Modes.css';

export function Modes() {
  return (
    <section id="modes" className={section}>
      <div className={sectionInner}>
        <div className={s.grid}>
          {modes.map((mode, i) => (
            <article key={mode.title} className={`${s.card} ${i === 0 ? s.solo : s.together}`}>
              <span className={s.emoji} aria-hidden>
                {mode.emoji}
              </span>
              <h3 className={s.title}>{mode.title}</h3>
              <p className={s.desc}>
                {mode.lines[0]}
                <br />
                {mode.lines[1]}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

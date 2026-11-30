import { chips, intro } from '@/content/landing';
import { headline, label, section, sectionInner } from '@/styles/shared.css';
import * as s from './Intro.css';

export function Intro() {
  const loop = [...chips, ...chips];

  return (
    <section className={section}>
      <div className={sectionInner}>
        <p className={label}>{intro.label}</p>
        <h2 className={headline}>
          {intro.lines[0]}
          <br />
          {intro.lines[1]}
        </h2>
        <p className={s.note}>{intro.note}</p>
      </div>
      {/* 칩 띠는 피클처럼 화면 전체 넓이로 흐릅니다 */}
      <div className={s.marquee}>
        <ul className={s.track}>
          {loop.map((chip, i) => (
            <li key={i} className={s.chip} aria-hidden={i >= chips.length}>
              <span>{chip.emoji}</span>
              {chip.text}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

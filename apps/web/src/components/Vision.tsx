import { vision } from '@/content/landing';
import { headline, section, sectionInner } from '@/styles/shared.css';
import * as s from './Vision.css';

export function Vision() {
  return (
    <section className={section}>
      <div className={sectionInner}>
        <h2 className={headline}>
          {vision.lines[0]}
          <br />
          {vision.lines[1]}
        </h2>
        <p className={s.sub}>{vision.sub}</p>
      </div>
    </section>
  );
}

import { vision } from '@/content/landing';
import { headline, section } from '@/styles/shared.css';
import * as s from './Vision.css';

export function Vision() {
  return (
    <section className={section}>
      <h2 className={headline}>
        {vision.lines[0]}
        <br />
        {vision.lines[1]}
      </h2>
      <p className={s.sub}>{vision.sub}</p>
    </section>
  );
}

import { finale } from '@/content/landing';
import { button, headline, section, sectionInner } from '@/styles/shared.css';
import * as s from './Finale.css';

export function Finale() {
  return (
    <>
      <section id="start" className={`${section} ${s.card}`}>
        <div className={sectionInner}>
          <h2 className={headline}>
            {finale.lines[0]}
            <br />
            {finale.lines[1]}
          </h2>
          <a href="#top" className={button()}>
            {finale.cta}
          </a>
        </div>
      </section>
      <footer className={s.footer}>© 2026 Nori · 코드잇 풀스택 15기 팀 프로젝트</footer>
    </>
  );
}

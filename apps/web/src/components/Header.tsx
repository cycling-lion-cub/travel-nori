import { button } from '@/styles/shared.css';
import * as s from './Header.css';

export function Header() {
  return (
    <header className={s.header}>
      <a href="#top" className={s.logo}>
        🎪 Nori
      </a>
      <nav className={s.nav}>
        <a href="#modes" className={s.navLink}>
          둘러보기
        </a>
        <a href="#safety" className={s.navLink}>
          안전
        </a>
        <a href="#start" className={button({ size: 'sm' })}>
          시작하기
        </a>
      </nav>
    </header>
  );
}

import { button } from '@/styles/shared.css';
import * as s from './Header.css';
import { HeaderShell } from './HeaderShell';

// 서버 컴포넌트: 내용은 HTML로 미리 만들고, 숨김/보임 동작만 HeaderShell이 붙입니다
export function Header() {
  return (
    <HeaderShell>
      <div className={s.bar}>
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
      </div>
    </HeaderShell>
  );
}

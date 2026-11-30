import { hero } from '@/content/landing';
import { button, headline } from '@/styles/shared.css';
import * as s from './Hero.css';
import { HeroScroll } from './HeroScroll';

// 임시 영상입니다. 노리 영상이 완성되면 public/videos 안의 파일만 바꾸면 됩니다.
const VIDEO = {
  webm: '/videos/hero-placeholder.webm',
  mp4: '/videos/hero-placeholder.mp4',
  poster: '/videos/hero-poster.jpg',
};

// 서버 컴포넌트: 내용은 빌드할 때 HTML로 만들어지고, 스크롤 효과만 HeroScroll이 붙입니다
export function Hero() {
  return (
    <HeroScroll>
      {/* 배경 레이어: 스크롤하면 보이는 영역만 넓어집니다 */}
      <div className={s.backdrop} aria-hidden>
        <video
          className={s.video}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={VIDEO.poster}
          aria-hidden
        >
          <source src={VIDEO.webm} type="video/webm" />
          <source src={VIDEO.mp4} type="video/mp4" />
        </video>
      </div>
      {/* 글자 레이어: 화면에 머물다가 스크롤하면 서서히 사라집니다 */}
      <div className={s.textLayer} data-hero-text>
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
    </HeroScroll>
  );
}

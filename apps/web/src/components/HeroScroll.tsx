'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { heroLayout, heroScroll, media } from '@/styles/layout';
import * as s from './Hero.css';

// createVar()는 "var(--이름)" 형태라서 GSAP에는 "--이름"만 넘깁니다
const progressName = s.progress.slice(4, -1);

/**
 * 스크롤 효과만 담당하는 얇은 클라이언트 껍데기입니다.
 * 안의 내용(children)은 서버에서 만든 HTML 그대로 들어옵니다.
 */
export function HeroScroll({ children }: { children: ReactNode }) {
  const wrapRef = useRef<HTMLElement>(null);

  // 영상의 첫 프레임이 실제로 화면에 그려진 뒤에 영상을 보여줍니다 (Hero.css.ts의 video 참고).
  // 동작 줄이기 설정과 상관없이 항상 실행합니다.
  useEffect(() => {
    const wrap = wrapRef.current;
    const video = wrap?.querySelector('video');
    if (!wrap || !video) return;

    const show = () => {
      wrap.dataset.video = 'ready';
    };

    // 지원하는 브라우저: 프레임이 화면에 그려지는 순간을 정확히 알려 줍니다
    // (타입 정의상 항상 있는 메서드라 `in` 대신 typeof로 실제 지원 여부를 확인합니다)
    if (typeof video.requestVideoFrameCallback === 'function') {
      const id = video.requestVideoFrameCallback(show);
      return () => video.cancelVideoFrameCallback(id);
    }

    // 그 밖의 브라우저: 재생이 시작되면 보여줍니다
    if (!video.paused && video.readyState >= 3) {
      show();
      return;
    }
    video.addEventListener('playing', show, { once: true });
    return () => video.removeEventListener('playing', show);
  }, []);

  useEffect(() => {
    // 정리(cleanup)에서도 같은 요소를 쓰도록 처음에 변수로 잡아 둡니다
    const wrap = wrapRef.current;
    if (!wrap) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let cancelled = false;
    let ctx: { revert: () => void } | undefined;

    // GSAP는 첫 화면이 뜬 뒤에 불러와서 초기 로딩을 막지 않습니다
    (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import('gsap'),
        import('gsap/ScrollTrigger'),
      ]);
      if (cancelled) return;

      gsap.registerPlugin(ScrollTrigger);
      const text = wrap.querySelector<HTMLElement>('[data-hero-text]');

      // 1svh가 몇 px인지: 히어로는 CSS에서 svh로 높이를 잡았으므로 실제 높이에서 거꾸로 계산합니다.
      // (모바일은 주소창 때문에 window.innerHeight와 svh가 다를 수 있어서 이렇게 구합니다)
      const svh = () => {
        const heroSvh = window.matchMedia(media.desktop).matches
          ? heroLayout.desktopHeight
          : heroLayout.mobileHeight;
        return wrap.offsetHeight / heroSvh;
      };

      // 효과를 켜면 글자 레이어가 화면에 고정됩니다 (Hero.css.ts 참고)
      wrap.dataset.fx = 'on';

      ctx = gsap.context(() => {
        // 1) 영상 카드: 화면을 꽉 채우도록 넓어집니다
        gsap.to(wrap, {
          [progressName]: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: wrap,
            start: 'top top',
            end: () => `+=${svh() * heroScroll.fill}`, // fill(svh)만큼 스크롤하는 동안 꽉 차오릅니다
            invalidateOnRefresh: true,
            scrub: true, // 딜레이 없이 스크롤에 딱 붙어서 움직입니다
            // pin은 쓰지 않습니다: 페이지는 그대로 내려가면서 카드만 커집니다
          },
        });

        // 2) 헤드라인: 카드가 꽉 찬 뒤에도 조금 더 머물다가, 그다음 서서히 사라집니다.
        //    다시 올리면 거꾸로 나타납니다.
        if (text) {
          // 글자 레이어는 화면에 고정돼 있어서, 이 값은 화면 기준 위치(px)입니다
          const textBottom = () => (text.firstElementChild ?? text).getBoundingClientRect().bottom;

          // 영상 아래 끝이 글자 아래 끝에 닿는 스크롤 위치. 이보다 늦게 사라지면
          // 흐린 글자가 흰 배경 위에 남으므로, 사라지기는 반드시 이 전에 끝냅니다.
          const limit = () => wrap.offsetTop + wrap.offsetHeight - textBottom();

          // 시작: 카드가 꽉 차고(fill) hold만큼 더 지난 뒤.
          // 단, 사라지는 구간(fade)이 limit 안에 다 들어가도록 늦어도 limit - fade에는 시작합니다.
          // 모바일처럼 히어로가 짧아 그 값이 너무 이르면 limit의 40% 지점에서 시작합니다.
          const fadeStart = () => {
            const wanted = wrap.offsetTop + svh() * (heroScroll.fill + heroScroll.hold);
            const latest = Math.max(limit() - svh() * heroScroll.fade, limit() * 0.4);
            return Math.min(wanted, latest);
          };
          // 끝: 시작에서 fade만큼 뒤 (단, limit을 넘지 않게)
          const fadeEnd = () => Math.min(fadeStart() + svh() * heroScroll.fade, limit());

          gsap.to(text, {
            autoAlpha: 0, // opacity 0이 되면 visibility: hidden까지 처리해 클릭도 막습니다
            ease: 'none',
            scrollTrigger: {
              trigger: wrap,
              start: fadeStart, // 숫자를 돌려주는 함수 = 스크롤 위치(px)
              end: fadeEnd,
              invalidateOnRefresh: true, // 화면 크기가 바뀌면 다시 계산합니다
              // 딜레이 없이 스크롤에 딱 붙어서 움직입니다.
              // (scrub: 1이면 빠르게 스크롤할 때 흐린 글자가 흰 배경 위에 잠깐 남습니다)
              scrub: true,
            },
          });
        }
      }, wrap);
    })();

    return () => {
      cancelled = true;
      ctx?.revert();
      delete wrap.dataset.fx;
    };
  }, []);

  return (
    <section id="top" ref={wrapRef} className={s.wrap}>
      {children}
    </section>
  );
}

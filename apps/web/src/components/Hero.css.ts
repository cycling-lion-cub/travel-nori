import { createVar, globalStyle, style } from '@vanilla-extract/css';
import { container } from '@/styles/shared.css';
import { heroLayout, media } from '@/styles/layout';
import { vars } from '@/styles/theme.css';

// 스크롤 진행도 (0 = 둥근 카드, 1 = 화면 꽉 참)
// 값은 HeroScroll.tsx에서 GSAP가 바꿔 주고, 모양은 여기서만 정합니다.
export const progress = createVar();

const shrink = `(1 - ${progress})`;

// 바깥 영역: 진행도 변수를 들고 있고, 높이는 화면 크기별로 정해 둔 값(styles/layout.ts)입니다.
// 크기와 배치는 스크롤해도 절대 바뀌지 않습니다 (레이아웃 쉬프트 방지).
export const wrap = style({
  vars: { [progress]: '0' },
  position: 'relative',
  // 모바일 80svh(아래 내용이 살짝 보이게), 데스크톱 120svh(영상이 화면보다 길게)
  height: [`${heroLayout.mobileHeight}vh`, `${heroLayout.mobileHeight}svh`],
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  '@media': {
    [media.desktop]: {
      height: [`${heroLayout.desktopHeight}vh`, `${heroLayout.desktopHeight}svh`],
    },
  },
});

// 데스크톱의 양옆 여백(%): 넓이 95%면 양쪽에 2.5%씩
const desktopSidePercent = Math.round(((1 - heroLayout.desktopWidthRatio) / 2) * 100 * 1000) / 1000;

const radius = `calc(${vars.radius.hero} * ${shrink})`;
const bottom = `calc(${heroLayout.bottomGap}px * ${shrink})`;

// clip-path: inset(위 오른쪽 아래 왼쪽 round 모서리)
// 영상 레이어의 "보이는 영역"만 잘라내는 방식이라, 요소의 크기는 그대로이고
// 글자 줄바꿈이나 위치가 바뀌지 않습니다.
const clip = (side: string) => `inset(0 ${side} ${bottom} ${side} round 0 0 ${radius} ${radius})`;

// 배경 레이어(그라데이션 + 영상): 항상 화면 전체 크기, 보이는 영역만 progress로 넓어집니다
export const backdrop = style({
  position: 'absolute',
  inset: 0,
  overflow: 'hidden',
  // 영상이 준비되기 전에는 포스터 이미지(영상 첫 장면)가, 그것도 없으면 같은 색감의 그라데이션이 보입니다.
  // 포스터 경로는 Hero.tsx의 VIDEO.poster와 같습니다.
  background: [
    'linear-gradient(180deg, #dbeafe 0%, #fdf2e9 55%, #f5e6d3 100%)',
    "url('/videos/hero-poster.jpg') center / cover no-repeat, linear-gradient(180deg, #dbeafe 0%, #fdf2e9 55%, #f5e6d3 100%)",
  ],
  // 데스크톱보다 작은 화면: 고정 여백
  clipPath: clip(`calc(${heroLayout.mobileSideGap}px * ${shrink})`),
  willChange: 'clip-path',
  '@media': {
    // 데스크톱: 화면 넓이 비율로 여백 (카드 넓이 95%)
    [media.desktop]: {
      clipPath: clip(`calc(${desktopSidePercent}% * ${shrink})`),
    },
  },
});

export const video = style({
  position: 'absolute',
  inset: 0,
  width: '100%',
  height: '100%',
  objectFit: 'cover',
  pointerEvents: 'none',
  // 첫 프레임이 실제로 그려지기 전에는 숨겨 둡니다.
  // (맥 크롬에서 디코딩이 덜 된 프레임이 녹색으로 잠깐 보이는 문제 방지)
  opacity: 0,
  transition: 'opacity 0.6s ease',
});

// HeroScroll이 첫 프레임을 확인하면(data-video="ready") 영상이 스르륵 나타납니다
globalStyle(`${wrap}[data-video="ready"] ${video}`, {
  opacity: 1,
});

// 글자 레이어 바깥: 화면 가운데에 글자를 놓는 틀입니다.
// 기본은 히어로 안에 붙어 있고(absolute), 스크롤 효과가 켜지면 화면에 고정(fixed)됩니다.
export const textLayer = style({
  position: 'absolute',
  // 히어로 전체(150svh/80svh)가 아니라 "화면 하나" 높이에 맞춰 둡니다.
  // 그래야 JS가 켜지기 전(absolute)과 켜진 뒤(fixed)의 글자 위치가 같아서
  // 새로고침할 때 글자가 가운데로 튀는 레이아웃 쉬프트가 생기지 않습니다.
  top: 0,
  left: 0,
  right: 0,
  height: ['100vh', '100svh'],
  zIndex: 1,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  pointerEvents: 'none', // 빈 영역은 클릭이 뒤로 통과하게
});

// HeroScroll이 효과를 켜면(data-fx="on") 글자는 화면에 머물고, 영상만 위로 올라갑니다.
// JS가 없거나 동작 줄이기 설정이면 고정되지 않아서 글자가 다른 섹션을 가리지 않습니다.
globalStyle(`${wrap}[data-fx="on"] ${textLayer}`, {
  position: 'fixed',
});

// 글자 레이어: progress와 무관하게 항상 같은 넓이, 같은 위치
export const content = style([
  container,
  {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 32,
    pointerEvents: 'auto', // 버튼은 클릭되게
  },
]);

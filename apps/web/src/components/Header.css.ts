import { style } from '@vanilla-extract/css';
import { vars } from '@/styles/theme.css';
import { container } from '@/styles/shared.css';

// 배경은 화면 전체 넓이. 피클처럼 거의 투명한 유리 느낌(뒤를 흐리게)으로 둡니다
export const header = style({
  position: 'fixed',
  top: 0,
  left: 0,
  right: 0,
  zIndex: 10,
  background: 'rgba(255, 255, 255, 0)',
  backdropFilter: 'blur(14px)',
  WebkitBackdropFilter: 'blur(14px)', // 사파리
  transition: 'transform 0.7s cubic-bezier(0.32, 0.72, 0, 1)',
  selectors: {
    // 아래로 스크롤하면 위로 올라가며 사라집니다
    '&[data-hidden="true"]': { transform: 'translateY(-100%)' },
  },
  '@media': {
    '(prefers-reduced-motion: reduce)': { transition: 'none' },
  },
});

// 로고와 메뉴는 container 넓이 안
export const bar = style([
  container,
  {
    height: 64,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
]);

export const logo = style({ fontSize: 20, fontWeight: 800, letterSpacing: '-0.02em' });

export const nav = style({
  display: 'flex',
  alignItems: 'center',
  gap: 24,
  fontSize: 14,
  fontWeight: 600,
});

export const navLink = style({
  color: vars.color.text,
  '@media': { 'screen and (max-width: 640px)': { display: 'none' } },
});

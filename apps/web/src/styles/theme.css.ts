import { createGlobalTheme } from '@vanilla-extract/css';

// 피클 페이지의 느낌: 흰 바탕, 검정 글자, 파란 포인트, 크게 둥근 모서리
export const vars = createGlobalTheme(':root', {
  color: {
    bg: '#ffffff',
    text: '#111111',
    sub: '#6b6b6b',
    point: '#3b82f6',
    chip: '#f4f4f5',
    dark: '#000000',
    darkCard: '#1c1c1e',
    darkSub: '#9a9a9a',
  },
  font: {
    body: "'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif",
  },
  radius: {
    pill: '999px',
    card: '32px',
    hero: '40px',
  },
  width: {
    content: '1120px',
  },
});

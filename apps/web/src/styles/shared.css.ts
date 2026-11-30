import { style } from '@vanilla-extract/css';
import { recipe } from '@vanilla-extract/recipes';
import { vars } from './theme.css';

// 두 줄로 끊는 큰 헤드라인 (카피 문체 규칙 1번)
export const headline = style({
  fontSize: 'clamp(30px, 5vw, 52px)',
  fontWeight: 800,
  lineHeight: 1.3,
  letterSpacing: '-0.03em',
  textAlign: 'center',
});

export const section = style({
  padding: '96px 24px',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: 20,
});

export const label = style({
  color: vars.color.point,
  fontSize: 15,
  fontWeight: 600,
});

// 알약 모양 버튼
export const button = recipe({
  base: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: vars.radius.pill,
    fontWeight: 700,
    border: '1px solid transparent',
    cursor: 'pointer',
    transition: 'transform 0.15s ease, opacity 0.15s ease',
    selectors: {
      '&:hover': { transform: 'translateY(-1px)', opacity: 0.9 },
    },
  },
  variants: {
    tone: {
      dark: { background: vars.color.dark, color: '#fff' },
      light: { background: '#fff', color: vars.color.text },
      outline: { background: 'transparent', color: '#fff', borderColor: 'rgba(255,255,255,0.6)' },
    },
    size: {
      sm: { height: 40, padding: '0 18px', fontSize: 14 },
      lg: { height: 56, padding: '0 32px', fontSize: 17 },
    },
  },
  defaultVariants: { tone: 'dark', size: 'lg' },
});

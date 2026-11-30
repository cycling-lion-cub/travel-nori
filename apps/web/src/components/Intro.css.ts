import { keyframes, style } from '@vanilla-extract/css';
import { vars } from '@/styles/theme.css';

export const note = style({ color: vars.color.sub, fontSize: 15 });

export const marquee = style({
  width: '100%',
  overflow: 'hidden',
  marginTop: 40,
  maskImage: 'linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent)',
});

const slide = keyframes({
  from: { transform: 'translateX(0)' },
  to: { transform: 'translateX(-50%)' },
});

// 칩 목록을 두 번 이어 붙이고 절반만큼 밀어서 끊김 없이 흐르게 합니다
export const track = style({
  display: 'flex',
  gap: 12,
  width: 'max-content',
  animation: `${slide} 30s linear infinite`,
  '@media': { '(prefers-reduced-motion: reduce)': { animation: 'none' } },
});

export const chip = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: 8,
  height: 52,
  padding: '0 22px',
  borderRadius: vars.radius.pill,
  background: vars.color.chip,
  fontSize: 16,
  fontWeight: 600,
  whiteSpace: 'nowrap',
});

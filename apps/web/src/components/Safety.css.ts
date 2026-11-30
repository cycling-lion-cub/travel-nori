import { style } from '@vanilla-extract/css';
import { vars } from '@/styles/theme.css';

// 검은 배경으로 분위기를 바꾸는 안전 섹션
export const wrap = style({
  background: vars.color.dark,
  color: '#fff',
});

export const shield = style({ fontSize: 48 });

export const grid = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(3, 1fr)',
  gap: 20,
  width: '100%',
  maxWidth: vars.width.content,
  marginTop: 40,
  '@media': { 'screen and (max-width: 860px)': { gridTemplateColumns: '1fr' } },
});

export const card = style({
  background: vars.color.darkCard,
  borderRadius: vars.radius.card,
  padding: '40px 32px',
  display: 'flex',
  flexDirection: 'column',
  gap: 12,
});

export const icon = style({
  width: 96,
  height: 96,
  borderRadius: 28,
  background: 'linear-gradient(145deg, #3a3a3c, #232325)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: 44,
  marginBottom: 24,
});

export const cardLabel = style({ color: vars.color.darkSub, fontSize: 15, fontWeight: 600 });
export const cardText = style({ fontSize: 22, fontWeight: 700, lineHeight: 1.45 });

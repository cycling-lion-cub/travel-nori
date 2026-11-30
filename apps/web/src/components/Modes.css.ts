import { style } from '@vanilla-extract/css';
import { vars } from '@/styles/theme.css';

export const grid = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(2, 1fr)',
  gap: 20,
  width: '100%',
  maxWidth: 880,
  '@media': { 'screen and (max-width: 720px)': { gridTemplateColumns: '1fr' } },
});

export const card = style({
  borderRadius: vars.radius.card,
  padding: '48px 36px',
  display: 'flex',
  flexDirection: 'column',
  gap: 14,
});

export const solo = style({ background: '#eef4ff' });
export const together = style({ background: '#fff4e8' });

export const emoji = style({ fontSize: 48 });
export const title = style({ fontSize: 26, fontWeight: 800, letterSpacing: '-0.02em' });
export const desc = style({ color: vars.color.sub, fontSize: 18, lineHeight: 1.6 });

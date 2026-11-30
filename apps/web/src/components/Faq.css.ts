import { globalStyle, style } from '@vanilla-extract/css';
import { vars } from '@/styles/theme.css';

export const title = style({ fontSize: 32, fontWeight: 800, letterSpacing: '-0.02em' });

export const list = style({ width: '100%', maxWidth: 760, display: 'flex', flexDirection: 'column', gap: 12 });

export const item = style({
  background: vars.color.chip,
  borderRadius: 24,
  padding: '24px 28px',
});

export const question = style({
  fontSize: 18,
  fontWeight: 700,
  cursor: 'pointer',
  listStyle: 'none',
  display: 'flex',
  justifyContent: 'space-between',
  gap: 16,
  selectors: {
    '&::-webkit-details-marker': { display: 'none' },
    '&::after': { content: "'+'", color: vars.color.sub, fontWeight: 400 },
  },
});

globalStyle(`${item}[open] ${question}::after`, { content: "'−'" });

export const answer = style({ marginTop: 14, color: vars.color.sub, fontSize: 16, lineHeight: 1.7 });

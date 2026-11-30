import { style } from '@vanilla-extract/css';
import { vars } from '@/styles/theme.css';

export const card = style({
  margin: '0 16px 16px',
  borderRadius: vars.radius.hero,
  background: 'linear-gradient(180deg, #f5e6d3 0%, #dbeafe 100%)',
});

export const footer = style({
  padding: '32px 24px 48px',
  textAlign: 'center',
  color: vars.color.sub,
  fontSize: 13,
});

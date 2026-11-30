import { style } from '@vanilla-extract/css';
import { vars } from '@/styles/theme.css';

export const header = style({
  position: 'fixed',
  top: 0,
  left: 0,
  right: 0,
  zIndex: 10,
  height: 64,
  padding: '0 32px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  background: 'rgba(255,255,255,0.75)',
  backdropFilter: 'blur(16px)',
});

export const logo = style({ fontSize: 20, fontWeight: 800, letterSpacing: '-0.02em' });

export const nav = style({ display: 'flex', alignItems: 'center', gap: 24, fontSize: 14, fontWeight: 600 });

export const navLink = style({
  color: vars.color.text,
  '@media': { 'screen and (max-width: 640px)': { display: 'none' } },
});

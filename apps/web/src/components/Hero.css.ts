import { keyframes, style } from '@vanilla-extract/css';
import { vars } from '@/styles/theme.css';

export const wrap = style({ padding: '80px 16px 0' });

// 화면을 거의 채우는 큰 둥근 카드 + 따뜻한 파스텔 배경
export const card = style({
  position: 'relative',
  overflow: 'hidden',
  minHeight: 'calc(100vh - 96px)',
  borderRadius: vars.radius.hero,
  background: 'linear-gradient(180deg, #dbeafe 0%, #fdf2e9 55%, #f5e6d3 100%)',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 32,
  padding: 24,
});

export const content = style({
  position: 'relative',
  zIndex: 1,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: 32,
});

const float = keyframes({
  '0%, 100%': { transform: 'translateY(0)' },
  '50%': { transform: 'translateY(-16px)' },
});

// 피클의 캐릭터 대신 쓰는 우리만의 축제 이모지 방울
export const bubble = style({
  position: 'absolute',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: '50%',
  boxShadow: '0 20px 40px rgba(0,0,0,0.08), inset 0 -8px 16px rgba(0,0,0,0.06)',
  animation: `${float} 5s ease-in-out infinite`,
  '@media': {
    'screen and (max-width: 640px)': { opacity: 0.5 },
    '(prefers-reduced-motion: reduce)': { animation: 'none' },
  },
});

'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import * as s from './Header.css';

const SHOW_TOP = 80; // 맨 위 근처에서는 항상 보입니다
const THRESHOLD = 6; // 이만큼 이상 움직였을 때만 반응해서 손떨림 스크롤에 흔들리지 않게 합니다

/**
 * 스크롤 방향에 따라 헤더를 숨기고 보여주는 얇은 클라이언트 껍데기입니다.
 * 아래로 내리면 숨겨서 읽는 공간을 넓히고, 위로 올리면 다시 보여줍니다.
 */
export function HeaderShell({ children }: { children: ReactNode }) {
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);
  const ticking = useRef(false);

  useEffect(() => {
    lastY.current = window.scrollY;

    const update = () => {
      const y = window.scrollY;
      const delta = y - lastY.current;

      if (y < SHOW_TOP) setHidden(false);
      else if (delta > THRESHOLD) setHidden(true);
      else if (delta < -THRESHOLD) setHidden(false);

      if (Math.abs(delta) > THRESHOLD) lastY.current = y;
      ticking.current = false;
    };

    const onScroll = () => {
      if (ticking.current) return;
      ticking.current = true;
      requestAnimationFrame(update); // 한 프레임에 한 번만 계산합니다
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={s.header} data-hidden={hidden}>
      {children}
    </header>
  );
}

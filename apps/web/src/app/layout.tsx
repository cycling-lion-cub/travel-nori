import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import 'pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css';
import '@/styles/global.css';

export const metadata: Metadata = {
  title: '노리 — 혼자여도, 함께여도 한국 여행을 기억에 남는 시간으로',
  description: '오늘 열리는 한국 축제를 내 언어로 알려주는 여행 친구, 노리',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}

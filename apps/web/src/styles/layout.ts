// 미디어 쿼리처럼 CSS 변수를 쓸 수 없는 곳에서 쓰는 레이아웃 숫자입니다.
// 여기 숫자만 바꾸면 관련된 스타일이 함께 바뀝니다.

export const breakpoint = {
  desktop: 1024, // 이 넓이(px) 이상을 데스크톱으로 봅니다
};

export const media = {
  desktop: `screen and (min-width: ${breakpoint.desktop}px)`,
};

// 히어로 스크롤 연출 구간 (단위: svh). 히어로 높이와 같은 단위라서 어떤 화면에서도 같은 비율로 움직입니다.
// 데스크톱 150svh 기준 흐름: 0~26 카드가 꽉 참 → 26~39 헤드라인 머묾 → 39~70 헤드라인 사라짐
// (fill + hold + fade = 헤드라인이 다 사라지는 지점)
export const heroScroll = {
  fill: 26, // 이만큼 스크롤하면 영상 카드가 꽉 찹니다
  hold: 13, // 꽉 찬 뒤 헤드라인이 또렷하게 더 머무는 길이
  fade: 31, // 헤드라인이 사라지는 데 걸리는 길이
};

export const heroLayout = {
  desktopWidthRatio: 0.975, // 데스크톱: 첫 화면 카드 넓이 = 화면 넓이의 97.5%
  mobileSideGap: 16, // 데스크톱보다 작은 화면: 양옆 여백(px)
  bottomGap: 32, // 카드 아래 여백(px)
  mobileHeight: 80, // 데스크톱보다 작은 화면: 히어로 높이(svh)
  desktopHeight: 150, // 데스크톱: 히어로 높이(svh). 화면보다 길어서 영상 속으로 들어가는 느낌이 납니다
};

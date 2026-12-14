import React from 'react';

// 비공식 학습 도구임을 밝히는 안내. 홈 맨 아래와 문제 화면 가운데 칸 맨 아래에 둔다
export const SiteNotice: React.FC = () => (
  <p className="site-notice">
    AlgoMotion은 개인이 만든 비공식 학습 도구로, 프로그래머스(그렙)·백준 온라인 저지(데이원컴퍼니)와 관계가 없어요. 문제 원문과
    저작권은 각 출제처에 있고, 원문은 문제 제목 옆 ‘원문 보기’ 링크로 볼 수 있어요.
  </p>
);

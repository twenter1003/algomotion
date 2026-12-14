import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import React, { useEffect, useLayoutEffect, useState, useSyncExternalStore } from 'react';
import { findProblem } from './catalog';
import { FeedbackButton } from './components/FeedbackButton';
import { HomePage } from './components/HomePage';
import { ProblemPage } from './components/ProblemPage';
import { analyticsPage, parseHash } from './route';

// 뒤로 가기에서 브라우저가 스크롤을 제멋대로 되돌려 놓지 않게 한다. 되돌리는 때가 아래 맨 위 이동보다 앞인지 뒤인지에 따라
// 홈이 맨 위에서 열리기도 하고 전에 보던 자리에서 열리기도 했다
history.scrollRestoration = 'manual';

// 주소(해시)를 구독한다. 홈은 #/, 문제는 #/p/<문제 id>. 뒤로 가기와 링크 공유가 그대로 된다
const watchHash = (onChange: () => void) => {
  window.addEventListener('hashchange', onChange);
  return () => window.removeEventListener('hashchange', onChange);
};
const readHash = () => window.location.hash;

// Vercel Web Analytics·Speed Insights는 Vercel 주소(*.vercel.app)에서만 켠다. 다른 곳(GitHub Pages)에는 /_vercel/* 스크립트가 없어 404만 난다.
// 방문 수는 Umami가 두 주소 모두에서 세고, 이쪽은 Vercel 대시보드에서 따로 보는 용도
const ON_VERCEL = window.location.hostname.endsWith('.vercel.app');

export const App: React.FC = () => {
  const hash = useSyncExternalStore(watchHash, readHash);
  const route = parseHash(hash);
  const [tools, setTools] = useState<HTMLDivElement | null>(null); // 화면마다 머리줄에 다는 도구 자리(문제 화면의 목록 버튼, 경로, 이전/다음)
  const title = route.page === 'problem' ? findProblem(route.id)?.meta.title : undefined;
  const page = analyticsPage(route);

  useEffect(() => {
    document.title = title ? `${title} · AlgoMotion` : 'AlgoMotion';
  }, [title]);

  // 다른 화면으로 가면 맨 위부터 보인다(홈과 900px 미만의 문제 화면은 창 전체가 스크롤한다). 새 화면이 그려지기 전에 올린다
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [hash]);

  return (
    <div className={`app is-${route.page}`}>
      <header className="app-bar">
        <a className="app-brand" href="#/">
          <svg className="brand-mark" width="28" height="28" viewBox="0 0 28 28" aria-hidden="true">
            <rect className="brand-bg" width="28" height="28" rx="7" />
            <rect className="brand-bar" x="7" y="15" width="3.5" height="6" rx="1" />
            <rect className="brand-bar" x="12.25" y="11" width="3.5" height="10" rx="1" />
            <rect className="brand-hl" x="17.5" y="7" width="3.5" height="14" rx="1" />
          </svg>
          AlgoMotion
        </a>
        <div className="app-tools" ref={setTools} />
        {/* 문제 화면은 의견 보내기를 머리줄 도구(이전/다음 문제 옆)에 단다 */}
        {route.page === 'home' && <FeedbackButton />}
      </header>
      {/* 문제 화면은 문제가 바뀌어도 그대로 두어 옆 메뉴의 검색, 펼침, 스크롤이 남는다(본문은 ProblemPage 안에서 새로 시작) */}
      {route.page === 'home' ? <HomePage /> : <ProblemPage id={route.id} tools={tools} />}
      {/* route를 넘기면 자동 수집 대신 화면이 바뀔 때마다 이 경로로 페이지뷰를 보낸다(해시 주소라 자동 수집으로는 구분이 안 됨) */}
      {ON_VERCEL && <Analytics route={page.route} path={page.path} />}
      {/* 실제 방문자 기기에서 잰 로딩·반응 속도(Core Web Vitals). 홈('/')과 문제 화면('/p/[id]')으로 나눠 모은다 */}
      {ON_VERCEL && <SpeedInsights route={page.route} />}
    </div>
  );
};

export default App;

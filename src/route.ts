// 해시 주소: 홈은 #/, 문제는 #/p/<문제 id>(설계서 5-3). 모르는 주소는 홈으로 본다
export type Route = { page: 'home' } | { page: 'problem'; id: string };

export function parseHash(hash: string): Route {
  const raw = /^#\/p\/([^/?#]+)$/.exec(hash)?.[1];
  if (!raw) return { page: 'home' };
  try {
    return { page: 'problem', id: decodeURIComponent(raw) };
  } catch {
    return { page: 'problem', id: raw }; // 깨진 인코딩은 없는 문제로 안내된다
  }
}

export const problemHref = (id: string) => `#/p/${encodeURIComponent(id)}`;

// Vercel Web Analytics에 알릴 화면. 해시 주소는 서버가 보는 경로에 안 드러나 모든 화면이 '/'로만 잡히므로,
// 문제 화면은 /p/<문제 id> 경로로 바꿔 문제별로 나눠 보이게 하고 route로는 '문제 화면'끼리 묶는다
export const analyticsPage = (route: Route): { route: string; path: string } =>
  route.page === 'problem' ? { route: '/p/[id]', path: `/p/${encodeURIComponent(route.id)}` } : { route: '/', path: '/' };

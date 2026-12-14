import type { Problem } from '../../engine/model.ts';

// 이 유형의 문제 id → 문제 파일. 이 유형을 맡은 작업자만 고친다.
export const loaders: Record<string, () => Promise<Problem>> = {
  immigration: () => import('./immigration.ts').then((m) => m.default),
  'stepping-stones': () => import('./stepping-stones.ts').then((m) => m.default),
  'rank-search': () => import('./rank-search.ts').then((m) => m.default),
  'puzzle-challenge': () => import('./puzzle-challenge.ts').then((m) => m.default),
  'gold-silver': () => import('./gold-silver.ts').then((m) => m.default),
  'fifo-scheduling': () => import('./fifo-scheduling.ts').then((m) => m.default),
  'tree-cutting': () => import('./tree-cutting.ts').then((m) => m.default),
  'router-install': () => import('./router-install.ts').then((m) => m.default),
};

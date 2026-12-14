import assert from 'node:assert/strict';
import { test } from 'node:test';
import { analyticsPage, parseHash, problemHref } from '../src/route.ts';

// Review Focus 4
test('parseHash', () => {
  for (const h of ['', '#', '#/', '#/p/', '#/x', '#/p']) assert.deepEqual(parseHash(h), { page: 'home' }, h);
  assert.deepEqual(parseHash('#/p/game-map'), { page: 'problem', id: 'game-map' });
  assert.deepEqual(parseHash('#/p/%EA%B0%80'), { page: 'problem', id: '가' });
  assert.equal(problemHref('game-map'), '#/p/game-map');
});
test('깨진 퍼센트 인코딩은 그대로 문제 id로 둠(없는 문제로 안내)', () => {
  assert.deepEqual(parseHash('#/p/%E0%A4%A'), { page: 'problem', id: '%E0%A4%A' });
});
test('analyticsPage: 홈은 /, 문제 화면은 /p/<id>로 묶어 알림', () => {
  assert.deepEqual(analyticsPage(parseHash('#/')), { route: '/', path: '/' });
  assert.deepEqual(analyticsPage(parseHash('#/p/target-number')), { route: '/p/[id]', path: '/p/target-number' });
  assert.deepEqual(analyticsPage(parseHash('#/p/%EA%B0%80')), { route: '/p/[id]', path: '/p/%EA%B0%80' });
});

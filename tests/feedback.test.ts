import assert from 'node:assert/strict';
import { test } from 'node:test';
import { deviceText, hiddenFields, stepText } from '../src/feedback.ts';
import { createReactions } from '../src/reactions.ts';

const memory = () => { const m = new Map<string, string>(); return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v) }; };

test('의견에 붙는 숨은 필드: 문제, 보던 단계, 보낸 곳, 기기', () => {
  const fields = hiddenFields({ problem: '타겟 넘버 (target-number)', step: stepText('정석 · DFS', 2, 12) }, 'thumbs-down', deviceText(390, 844, 'UA'));
  assert.deepEqual(fields, { problem: '타겟 넘버 (target-number)', step: '정석 · DFS · 3/12단계', source: '아쉬워요 다음', device: '390×844 · UA' });
});
test('홈에서 보내면 문제와 단계는 빈 값, 재생 전 단계는 시작 전', () => {
  assert.deepEqual(hiddenFields({}, 'header', 'd'), { problem: '', step: '', source: '상단 버튼', device: 'd' });
  assert.equal(stepText('대안 · 정렬', -1, 5), '대안 · 정렬 · 시작 전');
});
test('반응은 문제마다 하나씩 저장하고 읽음', () => {
  const r = createReactions(memory());
  assert.equal(r.get('game-map'), null);
  r.set('game-map', 'up'); r.set('immigration', 'down');
  assert.equal(r.get('game-map'), 'up');
  assert.equal(r.get('immigration'), 'down');
  assert.equal(r.get('toString'), null);
});
test('반응 저장소가 막히거나 값이 깨져도 아직 안 누름으로 읽음', () => {
  const blocked = createReactions({ getItem: () => { throw new Error('blocked'); }, setItem: () => { throw new Error('blocked'); } });
  assert.doesNotThrow(() => blocked.set('a', 'up'));
  assert.equal(blocked.get('a'), null);
  assert.equal(createReactions(null).get('a'), null);
  const bad = memory(); bad.setItem('algomotion:reactions', '{깨짐');
  assert.equal(createReactions(bad).get('a'), null);
  const odd = memory(); odd.setItem('algomotion:reactions', '{"a":"up","b":"maybe","c":1}');
  assert.equal(createReactions(odd).get('a'), 'up');
  assert.equal(createReactions(odd).get('b'), null);
});

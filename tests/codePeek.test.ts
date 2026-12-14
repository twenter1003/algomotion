import assert from 'node:assert/strict';
import { test } from 'node:test';
import { peekLines } from '../src/codePeek.ts';

const code = [
  'def solution(numbers, target):',
  '    count = 0',
  '',
  '    def dfs(i, total):',
  '        nonlocal count',
  '        if i == len(numbers):',
  '            if total == target:',
  '                count += 1',
  '            return',
].join('\n');

test('묶음의 마지막 두 줄을 골라 공통 들여쓰기를 걷음', () => {
  assert.deepEqual(peekLines(code, [6, 7, 8]), {
    lines: [
      { no: 7, text: 'if total == target:' },
      { no: 8, text: '    count += 1' },
    ],
    hidden: 1,
  });
});
test('한 줄이면 그 줄만, 하이라이트가 없으면 빈 목록', () => {
  assert.deepEqual(peekLines(code, [2]), { lines: [{ no: 2, text: 'count = 0' }], hidden: 0 });
  assert.deepEqual(peekLines(code, []), { lines: [], hidden: 0 });
});
test('순서가 섞이거나 겹치거나 범위 밖인 줄 번호도 견딤', () => {
  assert.deepEqual(peekLines(code, [8, 6, 8, 99, 0]).lines.map((l) => l.no), [6, 8]);
});
test('빈 줄은 들여쓰기 계산에서 빼고, 줄 끝 공백은 지움', () => {
  assert.deepEqual(peekLines('  a  \n\n    b', [1, 2, 3], 3).lines, [
    { no: 1, text: 'a' },
    { no: 2, text: '' },
    { no: 3, text: '  b' },
  ]);
});

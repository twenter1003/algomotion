// 구간 합 구하기 4(백준 11659): 정석 누적 합 한 줄 만들어 빼기, 대안 블록 합(제곱근 분할), 함정 질문마다 칸을 처음부터 더하기를 같은 장면에서 움직인다.
// 장면은 위 줄에 수, 풀이마다 다른 가운데 줄(prefix / 블록 합 / 없음), 질문 줄, 답 줄, 맨 아래 계산 글이다.
import type { Action, Item, ItemPatch, Language, Problem, Scene, Tone, Visualization } from '../../engine/model.ts';
import { StepRecorder } from '../../engine/recorder.ts';
import { KEYFRAME_TAIL, PHASE_GAP, STEP_TAIL, planStep } from '../../engine/timeline.ts';
import { josa, lines, sum, together } from '../shared.ts';

type Query = [number, number]; // [i, j]: i번째부터 j번째 수까지(1부터 센 번호)

// 시각화 입력: 수 8개와 질문 4개. 원문 예제의 세 질문 모양에, 수 전체를 묻는 질문을 더했다
const NUMS = [5, 4, 3, 2, 1, 6, 2, 4];
const QUERIES: Query[] = [[1, 3], [2, 4], [5, 5], [1, 8]];
const N = NUMS.length;
const M = QUERIES.length;
const PREFIX_OF = NUMS.reduce((acc, x) => [...acc, acc[acc.length - 1] + x], [0]);
const ANSWERS = QUERIES.map(([i, j]) => PREFIX_OF[j] - PREFIX_OF[i - 1]);
const SIZE = Math.max(1, Math.floor(Math.sqrt(N))); // 블록 하나의 칸 수(대안)
const BLOCKS = Array.from({ length: Math.ceil(N / SIZE) }, (_, t) => sum(NUMS.slice(t * SIZE, (t + 1) * SIZE)));
const listText = (xs: number[]) => `[${xs.join(', ')}]`;

/* ------------------------------------------------------------------ */
/* 풀이 코드와 마디마다 비출 줄                                          */
/* ------------------------------------------------------------------ */

const PREFIX = {
  python: `def solution(nums, queries):
    prefix = [0]  # prefix[k] = 앞의 k개 수의 합
    for x in nums:
        prefix.append(prefix[-1] + x)

    result = []
    for i, j in queries:
        # i번째부터 j번째까지의 합 = 앞의 j개의 합 - 앞의 i-1개의 합
        result.append(prefix[j] - prefix[i - 1])
    return result`,
  javascript: `function solution(nums, queries) {
  const prefix = [0]; // prefix[k] = 앞의 k개 수의 합
  for (const x of nums) {
    prefix.push(prefix[prefix.length - 1] + x);
  }

  const result = [];
  for (const [i, j] of queries) {
    // i번째부터 j번째까지의 합 = 앞의 j개의 합 - 앞의 i-1개의 합
    result.push(prefix[j] - prefix[i - 1]);
  }
  return result;
}`,
};
const PREFIX_AT = {
  start: lines(PREFIX, ['prefix = [0]'], ['const prefix = [0]']),
  build: lines(PREFIX, ['for x in nums', 'prefix.append(prefix[-1] + x)'], ['for (const x of nums)', 'prefix.push(prefix[prefix.length - 1] + x)']),
  ask: lines(PREFIX, ['for i, j in queries'], ['for (const [i, j] of queries)']),
  sub: lines(PREFIX, ['result.append(prefix[j] - prefix[i - 1])'], ['result.push(prefix[j] - prefix[i - 1])']),
  done: lines(PREFIX, ['return result'], ['return result']),
};

const BLOCK = {
  python: `def solution(nums, queries):
    size = max(1, int(len(nums) ** 0.5))  # 블록 하나의 칸 수
    blocks = [sum(nums[s:s + size]) for s in range(0, len(nums), size)]  # 블록 합

    result = []
    for i, j in queries:
        lo, hi = i - 1, j  # nums[lo:hi]가 질문의 구간
        first = -(-lo // size)  # 통째로 들어가는 첫 블록
        last = hi // size  # 통째로 들어가는 마지막 블록의 다음
        if first >= last:
            total = sum(nums[lo:hi])  # 통째 블록이 없으면 칸을 직접 더함
        else:
            total = (sum(nums[lo:first * size])  # 왼쪽 자투리
                     + sum(blocks[first:last])  # 가운데 통째 블록
                     + sum(nums[last * size:hi]))  # 오른쪽 자투리
        result.append(total)
    return result`,
  javascript: `function solution(nums, queries) {
  const size = Math.max(1, Math.floor(Math.sqrt(nums.length))); // 블록 하나의 칸 수
  const blocks = [];
  for (let s = 0; s < nums.length; s += size) {
    let part = 0;
    for (let k = s; k < Math.min(s + size, nums.length); k++) part += nums[k];
    blocks.push(part); // 블록 합
  }

  const result = [];
  for (const [i, j] of queries) {
    const lo = i - 1, hi = j; // nums[lo..hi)가 질문의 구간
    const first = Math.ceil(lo / size); // 통째로 들어가는 첫 블록
    const last = Math.floor(hi / size); // 통째로 들어가는 마지막 블록의 다음
    let total = 0;
    if (first >= last) {
      for (let k = lo; k < hi; k++) total += nums[k]; // 통째 블록이 없으면 칸을 직접 더함
    } else {
      for (let k = lo; k < first * size; k++) total += nums[k]; // 왼쪽 자투리
      for (let b = first; b < last; b++) total += blocks[b]; // 가운데 통째 블록
      for (let k = last * size; k < hi; k++) total += nums[k]; // 오른쪽 자투리
    }
    result.push(total);
  }
  return result;
}`,
};
const BLOCK_AT = {
  size: lines(BLOCK, ['size = max(1'], ['const size = Math.max(1']),
  build: lines(BLOCK, ['blocks = [sum(nums[s:s + size])'], ['for (let s = 0', 'blocks.push(part)']),
  ask: lines(BLOCK, ['for i, j in queries', 'lo, hi = i - 1, j'], ['for (const [i, j] of queries)', 'const lo = i - 1']),
  split: lines(BLOCK, ['first = -(-lo // size)', 'last = hi // size'], ['const first = Math.ceil', 'const last = Math.floor']),
  direct: lines(BLOCK, ['if first >= last', 'total = sum(nums[lo:hi])'], ['if (first >= last)', 'for (let k = lo; k < hi; k++)']),
  parts: lines(BLOCK, ['total = (sum(nums[lo:first * size])', '+ sum(blocks[first:last])', '+ sum(nums[last * size:hi]))'], ['for (let k = lo; k < first * size', 'for (let b = first; b < last', 'for (let k = last * size']),
  put: lines(BLOCK, ['result.append(total)'], ['result.push(total)']),
  done: lines(BLOCK, ['return result'], ['return result']),
};

const SLOW = {
  python: `# 주의: 질문마다 칸을 처음부터 더하면 N, M이 100,000일 때 100억 번이라 끝나지 않습니다
def solution(nums, queries):
    result = []
    for i, j in queries:
        total = 0
        for k in range(i - 1, j):  # i번째부터 j번째 수까지 하나씩
            total += nums[k]
        result.append(total)
    return result`,
  javascript: `// 주의: 질문마다 칸을 처음부터 더하면 N, M이 100,000일 때 100억 번이라 끝나지 않습니다
function solution(nums, queries) {
  const result = [];
  for (const [i, j] of queries) {
    let total = 0;
    for (let k = i - 1; k < j; k++) { // i번째부터 j번째 수까지 하나씩
      total += nums[k];
    }
    result.push(total);
  }
  return result;
}`,
};
const SLOW_AT = {
  start: lines(SLOW, ['result = []'], ['const result = []']),
  ask: lines(SLOW, ['for i, j in queries', 'total = 0'], ['for (const [i, j] of queries)', 'let total = 0']),
  add: lines(SLOW, ['for k in range(i - 1, j)', 'total += nums[k]'], ['for (let k = i - 1', 'total += nums[k]']),
  put: lines(SLOW, ['result.append(total)'], ['result.push(total)']),
  done: lines(SLOW, ['return result'], ['return result']),
};

/* ------------------------------------------------------------------ */
/* 장면과 자주 쓰는 동작                                                 */
/* ------------------------------------------------------------------ */

// 이름표는 맨 왼쪽 0~56, 칸은 x 62부터. 줄 사이 22px(판정 표시 11px이 윗줄과 겹치지 않는다).
const X0 = 62;
const PITCH = 62;
const CELL = 54;
const ROW = CELL + 22;
const A_Y = 24;
const aId = (i: number) => `a:${i}`;
const bId = (k: number) => `b:${k}`;
const qId = (k: number) => `q:${k}`;
const rId = (k: number) => `r:${k}`;
const wait = (ms: number): Action => ({ type: 'wait', ms });
const clear = (): Action[] => together([{ type: 'clearMarks' }, { type: 'unfocus' }]);
const calcTo = (text: string): Action => ({ type: 'set', id: 'calc', patch: { text } });
const setItem = (id: string, patch: ItemPatch, pop = false): Action => ({ type: 'set', id, patch, ...(pop ? { pop } : {}) });
const paint = (id: string, tone: Tone) => setItem(id, { tone });
const focus = (...ids: string[]): Action => ({ type: 'focus', ids });
const look = (from: string, to: string, label: string): Action => ({ type: 'arrow', from, to, verdict: 'good', label });
const idsFrom = (from: number, to: number, id: (i: number) => string) => Array.from({ length: Math.max(0, to - from) }, (_, d) => id(from + d));
const paintAll = (ids: string[], tone: Tone) => ids.map((id) => paint(id, tone));

// 자막이 글자당 20ms 이상 보이도록(마디가 끝난 뒤 다음 자막이 뜰 때까지 포함), 한 단계가 2초 이상 가도록 마디 끝에 기다림을 더한다
const MS_PER_CHAR = 20;
const MIN_STEP = 2000;
const busy = (p: { start: number; actions: { start: number; duration: number }[] }) =>
  Math.max(0, ...p.actions.map((a) => a.start + a.duration - p.start));
const paced = (viz: Visualization): Visualization => {
  for (const step of viz.steps) {
    const { phases } = planStep(step);
    phases.forEach((p, i) => {
      const tail = i < phases.length - 1 ? PHASE_GAP : step.isKeyframe ? KEYFRAME_TAIL : STEP_TAIL;
      const want = [...step.phases[i].caption].length * MS_PER_CHAR - tail;
      if (p.end - p.start < want) step.phases[i].actions.push(wait(Math.ceil(want - busy(p))));
    });
    const plan = planStep(step);
    const last = plan.phases.at(-1)!;
    const short = MIN_STEP - plan.total;
    if (short > 0) step.phases.at(-1)!.actions.push(wait(last.end - last.start + short - busy(last)));
  }
  return viz;
};

type Mid = 'prefix' | 'block' | 'none';
// 세 풀이가 같이 쓰는 장면: 수 줄, 가운데 줄(prefix는 수 줄보다 한 칸 길고, 블록은 수 칸을 묶어 덮는다), 질문 줄, 답 줄, 계산 글
function board(mid: Mid): Scene {
  const shift = mid === 'prefix' ? 1 : 0;
  const width = X0 + (N + shift) * PITCH;
  const bY = A_Y + ROW;
  const qY = mid === 'none' ? bY : bY + ROW;
  const rY = qY + ROW;
  const calcY = rY + CELL + 18;
  const label = (id: string, y: number, text: string): Item => ({ id, kind: 'text', rect: { x: 0, y, w: 56, h: CELL }, tone: 'muted', text });
  const items: Item[] = [label('label:a', A_Y, '수')];
  for (let i = 0; i < N; i++) items.push({ id: aId(i), kind: 'cell', rect: { x: X0 + (i + shift) * PITCH, y: A_Y, w: CELL, h: CELL }, tone: 'plain', text: String(NUMS[i]), sub: String(i + 1) });
  if (mid === 'prefix') {
    items.push(label('label:b', bY, 'prefix'));
    for (let k = 0; k <= N; k++) items.push({ id: bId(k), kind: 'cell', rect: { x: X0 + k * PITCH, y: bY, w: CELL, h: CELL }, tone: 'plain', text: '', sub: String(k) });
  }
  if (mid === 'block') {
    items.push(label('label:b', bY, '블록 합'));
    for (let t = 0; t < BLOCKS.length; t++) {
      const from = t * SIZE;
      const len = Math.min(SIZE, N - from);
      items.push({ id: bId(t), kind: 'cell', rect: { x: X0 + from * PITCH, y: bY, w: len * PITCH - 8, h: CELL }, tone: 'plain', text: '', sub: `${t + 1}번 블록` });
    }
  }
  items.push(label('label:q', qY, '질문'), label('label:r', rY, '답'));
  QUERIES.forEach(([i, j], k) => {
    items.push({ id: qId(k), kind: 'cell', rect: { x: X0 + k * PITCH, y: qY, w: CELL, h: CELL }, tone: 'plain', text: `${i}~${j}` });
    items.push({ id: rId(k), kind: 'cell', rect: { x: X0 + k * PITCH, y: rY, w: CELL, h: CELL }, tone: 'plain', text: '' });
  });
  items.push({ id: 'calc', kind: 'text', rect: { x: 0, y: calcY, w: width, h: 28 }, text: '' });
  return { width, height: calcY + 28, items };
}

type Meta = () => { work: number; variables: Record<string, string | number> };
const SHARED_START = `수 ${N}개와 질문 ${M}개가 있습니다. 질문마다 i번째부터 j번째 수까지의 합을 구합니다.`;
const askText = ([i, j]: Query) => `${i}번째부터 ${j}번째까지`;

// 질문 하나가 끝난 뒤 칸 색 정리: 짚었던 수 칸은 원래대로, 질문 칸은 끝남, 답 칸은 정답 색
const settle = (k: number, query: Query): Action[] =>
  together([...paintAll(idsFrom(query[0] - 1, query[1], aId), 'plain'), paint(qId(k), 'visited'), paint(rId(k), 'path')], true);

const finish = (rec: StepRecorder, at: Record<Language, number[]>, meta: Meta, caption: string) => {
  rec.step({ title: `답: ${listText(ANSWERS)}`, codeHighlights: at, ...meta(), answer: ANSWERS, isKeyframe: true });
  rec.phase('답', caption);
  rec.do(calcTo(`답 = ${ANSWERS.join(', ')}`));
};

/* ------------------------------------------------------------------ */
/* 정석 누적 합: 더하기 → 칸 채우기, 질문은 두 칸 짚기 → 빼기                 */
/* ------------------------------------------------------------------ */

function prefixSum(): Visualization {
  const rec = new StepRecorder(board('prefix'));
  let work = 0;
  const now = { x: '-' as number | string, last: 0 as number | string, i: '-' as number | string, j: '-' as number | string };
  const done: number[] = [];
  const meta: Meta = () => ({ work, variables: { x: now.x, 'prefix[-1]': now.last, i: now.i, j: now.j, result: listText(done) } });

  rec.step({ title: 'prefix = [0]으로 시작', codeHighlights: PREFIX_AT.start, ...meta() });
  rec.phase('시작', `${SHARED_START} 질문마다 칸을 더하면 느리니, 앞에서부터의 합을 한 번만 만들어 둡니다.`);
  rec.do(calcTo('prefix[k] = 앞의 k개 수의 합'));
  rec.phase('prefix[0]', 'prefix는 0 하나로 시작합니다. 앞의 0개의 합은 0입니다.', PREFIX_AT.start);
  rec.do(setItem(bId(0), { text: '0', tone: 'current' }, true));

  let lit = bId(0);
  for (let k = 1; k <= N; k++) {
    const x = NUMS[k - 1];
    const prev = PREFIX_OF[k - 1];
    const value = PREFIX_OF[k];
    work++;
    now.x = x;
    now.last = value;
    rec.step({ title: `prefix[${k}] = ${prev} + ${x} = ${value}`, codeHighlights: PREFIX_AT.build, ...meta() });
    rec.phase('더하기', `앞의 ${k - 1}개의 합 ${prev}에 ${k}번째 수 ${josa(x, '을', '를')} 더합니다.`);
    rec.do(...together([paint(lit, 'visited'), paint(bId(k), 'current'), focus(bId(k), bId(k - 1), aId(k - 1)), calcTo(`${prev} + ${x}`)]));
    rec.do(look(bId(k), aId(k - 1), String(x)), look(bId(k), bId(k - 1), String(prev)));
    rec.phase('칸 채우기', `prefix[${k}] = ${prev} + ${x} = ${value}입니다.`);
    rec.do(...together([setItem(bId(k), { text: String(value) }, true), calcTo(`prefix[${k}] = ${value}`)]), ...clear());
    lit = bId(k);
  }

  QUERIES.forEach((query, k) => {
    const [i, j] = query;
    const pj = PREFIX_OF[j];
    const pi = PREFIX_OF[i - 1];
    work++;
    now.i = i;
    now.j = j;
    rec.step({ title: `질문 ${i}~${j}: prefix[${j}] − prefix[${i - 1}] = ${pj} − ${pi} = ${ANSWERS[k]}`, codeHighlights: PREFIX_AT.sub, ...meta() });
    rec.phase('두 칸 짚기', `${askText(query)}의 합은 prefix[${j}] − prefix[${i - 1}]입니다. ${josa(`prefix[${j}]`, '은', '는')} ${pj}, ${josa(`prefix[${i - 1}]`, '은', '는')} ${pi}입니다.`, PREFIX_AT.ask);
    rec.do(...together([paint(qId(k), 'current'), ...paintAll(idsFrom(i - 1, j, aId), 'queued'), focus(qId(k), bId(j), bId(i - 1), ...idsFrom(i - 1, j, aId)), calcTo(`prefix[${j}] − prefix[${i - 1}]`)]));
    rec.do(look(qId(k), bId(j), String(pj)), look(qId(k), bId(i - 1), String(pi)));
    rec.phase('빼기', `${pj} − ${pi} = ${ANSWERS[k]}입니다. 답 칸에 적습니다.`, PREFIX_AT.sub);
    done.push(ANSWERS[k]);
    rec.do(...together([setItem(rId(k), { text: String(ANSWERS[k]) }, true), calcTo(`${pj} − ${pi} = ${ANSWERS[k]}`)]), wait(300), ...clear(), ...settle(k, query));
  });

  finish(rec, PREFIX_AT.done, meta, `prefix를 ${N}번 더해 한 번 만들고, 질문마다 빼기 한 번이라 모두 ${work}번의 계산으로 끝났습니다.`);
  return paced(rec.finish());
}

/* ------------------------------------------------------------------ */
/* 대안 블록 합: 블록 합 만들기, 질문은 범위 나누기 → 더하기                  */
/* ------------------------------------------------------------------ */

function blockSum(): Visualization {
  const rec = new StepRecorder(board('block'));
  let work = 0;
  const now = { size: '-' as number | string, first: '-' as number | string, last: '-' as number | string, total: '-' as number | string };
  const done: number[] = [];
  const meta: Meta = () => ({ work, variables: { size: now.size, first: now.first, last: now.last, total: now.total, result: listText(done) } });

  rec.step({ title: `블록 크기 size = ${SIZE}`, codeHighlights: BLOCK_AT.size, ...meta() });
  rec.phase('시작', `${SHARED_START} 수를 몇 칸씩 묶어 블록 합을 미리 구해 둡니다.`);
  rec.do(calcTo('블록 합 + 자투리 칸'));
  now.size = SIZE;
  rec.phase('블록 크기', `수가 ${N}개이니 √${N}의 정수 부분인 ${SIZE}칸씩 묶습니다. 블록은 ${BLOCKS.length}개입니다.`, BLOCK_AT.size);
  rec.do(calcTo(`${SIZE}칸씩 블록 ${BLOCKS.length}개`));

  BLOCKS.forEach((value, t) => {
    const from = t * SIZE;
    const to = Math.min(N, from + SIZE);
    const cells = idsFrom(from, to, aId);
    work += cells.length;
    rec.step({ title: `${t + 1}번 블록 합 = ${NUMS.slice(from, to).join(' + ')} = ${value}`, codeHighlights: BLOCK_AT.build, ...meta() });
    rec.phase('칸 더하기', `${from + 1}번째부터 ${to}번째까지 ${cells.length}칸을 더합니다.`);
    rec.do(...together([...paintAll(cells, 'current'), paint(bId(t), 'current'), focus(...cells, bId(t)), calcTo(NUMS.slice(from, to).join(' + '))]));
    rec.phase('블록 합 적기', `${t + 1}번 블록의 합은 ${value}입니다.`);
    rec.do(...together([setItem(bId(t), { text: String(value), tone: 'visited' }, true), ...paintAll(cells, 'plain'), calcTo(`${t + 1}번 블록 = ${value}`)]), ...clear());
  });

  QUERIES.forEach((query, k) => {
    const [i, j] = query;
    const lo = i - 1;
    const hi = j;
    const first = Math.ceil(lo / SIZE);
    const last = Math.floor(hi / SIZE);
    now.first = first;
    now.last = last;
    now.total = ANSWERS[k];
    let leftCells: string[] = [];
    let midBlocks: string[] = [];
    let rightCells: string[] = [];
    let left = 0;
    let mid = 0;
    let right = 0;
    let splitText: string;
    let sumText = '';
    if (first >= last) {
      leftCells = idsFrom(lo, hi, aId);
      left = sum(NUMS.slice(lo, hi));
      splitText = `${askText(query)}에는 통째로 들어가는 블록이 없습니다. 칸을 ${leftCells.length}개 직접 더합니다.`;
    } else {
      leftCells = idsFrom(lo, first * SIZE, aId);
      midBlocks = idsFrom(first, last, bId);
      rightCells = idsFrom(last * SIZE, hi, aId);
      left = sum(NUMS.slice(lo, first * SIZE));
      mid = sum(BLOCKS.slice(first, last));
      right = sum(NUMS.slice(last * SIZE, hi));
      splitText = `${askText(query)}에는 ${midBlocks.length === 1 ? `${last}번 블록 1개가` : `${first + 1}번부터 ${last}번까지 블록 ${midBlocks.length}개가`} 통째로 들어갑니다. 왼쪽 자투리 ${leftCells.length}칸, 오른쪽 자투리 ${rightCells.length}칸은 따로 더합니다.`;
      sumText = `왼쪽 ${left} + 블록 ${mid} + 오른쪽 ${right}`;
    }
    const cells = [...leftCells, ...rightCells];
    work += cells.length + midBlocks.length;

    rec.step({ title: `질문 ${i}~${j}: ${first >= last ? `칸 ${leftCells.length}개를 직접 더해 ${left}` : `${sumText} = ${ANSWERS[k]}`}`, codeHighlights: BLOCK_AT.put, ...meta() });
    rec.phase('범위 나누기', splitText, BLOCK_AT.split);
    rec.do(...together([paint(qId(k), 'current'), ...paintAll(cells, 'current'), ...paintAll(midBlocks, 'current'), focus(qId(k), ...cells, ...midBlocks), calcTo(first >= last ? `nums[${lo}:${hi}]` : `자투리 + 블록 + 자투리`)]));
    rec.phase('더하기', first >= last
      ? `칸 ${leftCells.length}개를 더하면 ${left}입니다. 답 칸에 적습니다.`
      : `왼쪽 ${left} + 블록 ${mid} + 오른쪽 ${right} = ${ANSWERS[k]}입니다. 답 칸에 적습니다.`, first >= last ? BLOCK_AT.direct : BLOCK_AT.parts);
    done.push(ANSWERS[k]);
    rec.do(...together([setItem(rId(k), { text: String(ANSWERS[k]) }, true), calcTo(first >= last ? `직접 더하기 = ${left}` : `${sumText} = ${ANSWERS[k]}`)]), wait(300), ...clear(),
      ...together([...paintAll(cells, 'plain'), ...paintAll(midBlocks, 'visited'), paint(qId(k), 'visited'), paint(rId(k), 'path')], true));
  });

  finish(rec, BLOCK_AT.done, meta, `블록 합 ${N}번에 질문마다 자투리와 블록을 더해 모두 ${work}번을 더했습니다. 누적 합은 ${N + M}번이었으니 질문마다 손해이지만, 수가 바뀌어도 블록 합 하나만 고치면 됩니다.`);
  return paced(rec.finish());
}

/* ------------------------------------------------------------------ */
/* 함정 질문마다 처음부터 더하기: 범위 짚기 → 하나씩 더하기                    */
/* ------------------------------------------------------------------ */

function slowSum(): Visualization {
  const rec = new StepRecorder(board('none'));
  let work = 0;
  const now = { i: '-' as number | string, j: '-' as number | string, total: '-' as number | string };
  const done: number[] = [];
  const meta: Meta = () => ({ work, variables: { i: now.i, j: now.j, total: now.total, result: listText(done) } });

  rec.step({ title: 'result = []로 시작', codeHighlights: SLOW_AT.start, ...meta() });
  rec.phase('시작', `${SHARED_START} 질문마다 그 구간의 칸을 하나씩 더해 보면 어떨까요?`);
  rec.do(calcTo('질문마다 칸을 하나씩 더한다'));

  QUERIES.forEach((query, k) => {
    const [i, j] = query;
    const cells = idsFrom(i - 1, j, aId);
    work += cells.length;
    now.i = i;
    now.j = j;
    now.total = ANSWERS[k];
    const chain = NUMS.slice(i - 1, j).join(' + ');
    rec.step({ title: `질문 ${i}~${j}: ${cells.length}칸을 더해 ${ANSWERS[k]}`, codeHighlights: SLOW_AT.put, ...meta() });
    rec.phase('범위 짚기', `${askText(query)} ${cells.length}칸이 구간입니다. total을 0으로 두고 처음부터 더해 갑니다.`, SLOW_AT.ask);
    rec.do(...together([paint(qId(k), 'current'), ...paintAll(cells, 'current'), focus(qId(k), ...cells), calcTo(`total = 0`)]));
    rec.phase('하나씩 더하기', cells.length === 1 ? `칸이 하나라 더하면 ${ANSWERS[k]}입니다.` : `칸을 ${cells.length}번 더합니다. ${chain} = ${ANSWERS[k]}입니다.`, SLOW_AT.add);
    done.push(ANSWERS[k]);
    rec.do(...together([setItem(rId(k), { text: String(ANSWERS[k]) }, true), calcTo(cells.length === 1 ? `total = ${ANSWERS[k]}` : `${chain} = ${ANSWERS[k]}`)]), wait(300), ...clear(), ...settle(k, query));
  });

  rec.step({ title: `답: ${listText(ANSWERS)} (칸 ${work}번 더함)`, codeHighlights: SLOW_AT.done, ...meta(), answer: ANSWERS, isKeyframe: true });
  rec.phase('답 확인', `답은 맞습니다. 하지만 칸을 ${work}번 더했고, 누적 합은 ${N + M}번이면 됩니다.`);
  rec.do(calcTo(`칸을 ${work}번 더함 (누적 합은 ${N + M}번)`));
  rec.phase('최대 입력', '수 100,000개, 질문 100,000개에서 질문마다 100,000칸을 더하면 10^10, 곧 100억 번이라 시간 안에 끝나지 않습니다.');
  rec.do(calcTo('N = M = 100,000 → 최대 100억 번'));
  return paced(rec.finish());
}

/* ------------------------------------------------------------------ */
/* 문제                                                                 */
/* ------------------------------------------------------------------ */

const problem: Problem = {
  id: 'range-sum',
  title: '구간 합 구하기 4',
  level: 'S3',
  category: 'two-pointer',
  sourceUrl: 'https://www.acmicpc.net/problem/11659',
  description: {
    summary:
      '수 N개가 한 줄로 놓여 있고, 질문이 M개 들어옵니다. 질문 하나는 i와 j이고, i번째 수부터 j번째 수까지를 모두 더한 값을 묻습니다. 질문마다 그 합을 차례로 구해 한 줄에 하나씩 출력합니다. 코드는 입력을 읽은 뒤 부르는 solution 함수만 보여 줍니다. 백준에 낼 때는 입력 읽기와 출력을 붙여 주세요.',
    rules: [
      '입력은 첫 줄에 수의 개수 N과 질문의 개수 M, 둘째 줄에 수 N개, 다음 M줄에 질문 i와 j',
      '수의 개수 N은 1 이상 100,000 이하, 질문의 개수 M도 1 이상 100,000 이하',
      '각 수는 1,000 이하의 자연수',
      '각 질문은 1 ≤ i ≤ j ≤ N',
      '질문마다 i번째부터 j번째 수까지의 합을 한 줄에 하나씩 출력',
      '시간 제한 1초, 메모리 제한 256MB',
    ],
    examples: [{ input: '5 3\n5 4 3 2 1\n1 3\n2 4\n5 5', output: '12\n9\n1' }],
  },
  keyIntuitions: [
    '질문마다 칸을 처음부터 더하면 최악에 100,000 × 100,000 = 100억 번입니다. 질문끼리 같은 칸을 계속 다시 더하는 것이 낭비입니다.',
    '앞에서부터의 합 prefix[k](앞의 k개 수의 합)를 한 번만 만들어 두면, i번째부터 j번째까지의 합은 prefix[j] − prefix[i−1] 하나로 나옵니다. 앞의 합에서 필요 없는 앞부분을 빼는 것입니다.',
    '블록으로 묶어 두는 방법도 맞지만 질문마다 √N칸 정도를 더해야 합니다. 대신 수가 바뀌는 문제로 넓히기는 쉽습니다. 이 문제처럼 수가 바뀌지 않으면 누적 합이 가장 빠르고 단순합니다.',
  ],
  demo: { input: [NUMS, QUERIES], label: `수 ${listText(NUMS)}, 질문 ${QUERIES.map(([i, j]) => `(${i}, ${j})`).join(', ')}` },
  workUnit: '더하거나 뺀 횟수',
  approaches: [
    {
      id: 'range-prefix',
      name: '누적 합',
      rank: 'BEST',
      timeComplexity: 'O(N + M)',
      spaceComplexity: 'O(N)',
      verdict: '앞에서부터의 합을 한 번 만들고, 질문마다 두 칸을 빼서 답하는 풀이입니다.',
      pros: [
        '준비에 N번, 질문마다 빼기 한 번이라 N, M이 100,000이어도 20만 번 남짓한 계산으로 끝납니다.',
        '코드가 짧고, 구간 합이 나오는 문제 어디서나 같은 모양으로 씁니다.',
        '질문 순서나 구간 길이에 상관없이 시간이 같습니다.',
      ],
      cons: [
        'prefix[0] = 0을 빼먹으면 1번째부터 시작하는 질문에서 i − 1 = 0 칸을 찾지 못합니다.',
        '수가 중간에 바뀌면 그 뒤의 prefix를 모두 고쳐야 해서, 그런 문제에는 맞지 않습니다.',
      ],
      whyThisRank:
        '질문이 몇 개든 앞의 합 한 줄을 재활용하니 가장 빠르고 가장 짧습니다. 합을 한 번 만들어 두고 두 칸의 차로 답한다는 생각은 구간 합 문제의 기본 도구입니다.',
      code: PREFIX,
      visualize: prefixSum,
    },
    {
      id: 'range-block',
      name: '블록 합 (제곱근 분할)',
      rank: 'ALTERNATIVE',
      timeComplexity: 'O(N + M√N)',
      spaceComplexity: 'O(√N)',
      verdict: '수를 약 √N칸씩 블록으로 묶어 블록 합을 구해 두고, 질문은 양 끝 자투리 칸과 가운데 블록들을 더해 답하는 풀이입니다.',
      pros: [
        '칸을 하나씩 더하는 함정보다 질문마다 더하는 양이 √N 수준으로 훨씬 적습니다.',
        '수 하나가 바뀌면 그 칸이 든 블록 합 하나만 고치면 되어, 값이 바뀌는 문제로 넓히기 쉽습니다.',
      ],
      cons: [
        '질문마다 √N번 정도를 더해야 해서, 값이 바뀌지 않는 이 문제에서는 누적 합보다 느립니다.',
        '통째로 들어가는 블록이 없는 경우, 왼쪽과 오른쪽 자투리의 경계를 맞추는 코드에서 한 칸 어긋나기 쉽습니다.',
      ],
      whyThisRank:
        '답은 같지만 질문마다 O(√N)을 쓰므로 O(1)인 누적 합보다 손해입니다. 값이 바뀌지 않는 이 문제에서는 블록의 장점인 수정이 쓰이지 않아 정석이 되지 못합니다.',
      code: BLOCK,
      visualize: blockSum,
    },
    {
      id: 'range-loop',
      name: '질문마다 칸을 처음부터 더하기',
      rank: 'TRAP',
      trap: 'slow',
      timeComplexity: 'O(N × M)',
      spaceComplexity: 'O(1)',
      verdict: '질문마다 i번째부터 j번째까지 칸을 하나씩 더하면 맞지만, 최대 입력에서는 100억 번 더해야 해서 끝나지 않습니다.',
      pros: ['생각하기 가장 쉽고 틀릴 곳이 거의 없습니다.', '수와 질문이 적을 때는 충분히 빠릅니다.'],
      cons: [
        'N, M이 100,000이면 질문마다 최대 100,000칸, 모두 10^10번이라 1초 안에 끝나지 않습니다.',
        '질문끼리 겹치는 칸을 매번 처음부터 다시 더합니다.',
      ],
      whyThisRank:
        '같은 수열에 질문이 여러 번 들어온다는 신호를 놓친 풀이입니다. 앞에서부터의 합을 한 번 만들어 두면 질문마다 칸을 더하지 않고 같은 답을 얻습니다.',
      code: SLOW,
      visualize: slowSum,
    },
  ],
  checks: {
    cases: [
      { args: [[5, 4, 3, 2, 1], [[1, 3], [2, 4], [5, 5]]], expected: [12, 9, 1] },
      { args: [NUMS, QUERIES], expected: ANSWERS },
      { args: [[7], [[1, 1]]], expected: [7] },
      { args: [[1000, 1000], [[1, 2], [1, 1], [2, 2]]], expected: [2000, 1000, 1000] },
      { args: [[1, 2, 3, 4, 5, 6, 7, 8, 9], [[1, 9], [3, 7], [4, 6], [1, 3], [7, 9], [5, 5]]], expected: [45, 25, 15, 6, 24, 5] },
      { args: [[3, 1, 4, 1, 5, 9, 2, 6, 5, 3], [[10, 10], [1, 1], [2, 9], [6, 10]]], expected: [3, 3, 33, 25] },
    ],
    // 수 1~10개(1~1000), 질문 1~6개(1 ≤ i ≤ j ≤ N)
    random: (rand) => {
      const n = 1 + Math.floor(rand() * 10);
      const nums = Array.from({ length: n }, () => 1 + Math.floor(rand() * 1000));
      const queries = Array.from({ length: 1 + Math.floor(rand() * 6) }, (): Query => {
        const a = 1 + Math.floor(rand() * n);
        const b = 1 + Math.floor(rand() * n);
        return [Math.min(a, b), Math.max(a, b)];
      });
      return [nums, queries];
    },
  },
};

export default problem;

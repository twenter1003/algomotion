// 평범한 배낭(백준 12865): 정석 무게별 최대 가치 표(2차원), 대안 한 줄 표를 거꾸로 채우기, 함정 가성비 그리디를 움직인다.
// 정석은 물건 0~4행 × 무게 한도 0~7열 표, 대안은 한도 0~7칸 한 줄과 물건 4개, 함정은 가성비 순서로 늘어선 물건 4개와 배낭 막대이다.
import { grid } from '../../engine/layout.ts';
import type { Action, Item, ItemPatch, Problem, Rect, Scene, Tone, Verdict, Visualization } from '../../engine/model.ts';
import { StepRecorder } from '../../engine/recorder.ts';
import { KEYFRAME_TAIL, PHASE_GAP, STEP_TAIL, planStep } from '../../engine/timeline.ts';
import { josa, lines, together } from '../shared.ts';

type Pair = [number, number]; // [무게, 가치]

// 시각화 입력: 원문 예제 그대로. 가성비가 가장 큰 (5, 12)를 먼저 담으면 12, 정답은 (4, 8) + (3, 6) = 14
const K = 7;
const ITEMS: Pair[] = [[6, 13], [4, 8], [3, 6], [5, 12]];
const N = ITEMS.length;
const kg = (w: number) => `${w}kg`;
const itemText = ([w, v]: Pair) => `${kg(w)} ${v}`;

/* ------------------------------------------------------------------ */
/* 풀이 코드와 마디마다 비출 줄                                          */
/* ------------------------------------------------------------------ */

const TABLE = {
  python: `def solution(k, items):
    n = len(items)
    # dp[i][w] = 앞의 i개 물건으로 무게 한도 w에서 얻는 최대 가치
    dp = [[0] * (k + 1) for _ in range(n + 1)]

    for i in range(1, n + 1):
        weight, value = items[i - 1]
        for w in range(1, k + 1):
            dp[i][w] = dp[i - 1][w]  # 이번 물건을 안 담으면 위 칸
            if w >= weight:
                # 담으면 위 행의 (w - weight) 칸 + value
                dp[i][w] = max(dp[i][w], dp[i - 1][w - weight] + value)

    return dp[n][k]`,
  javascript: `function solution(k, items) {
  const n = items.length;
  // dp[i][w] = 앞의 i개 물건으로 무게 한도 w에서 얻는 최대 가치
  const dp = Array.from({ length: n + 1 }, () => Array(k + 1).fill(0));

  for (let i = 1; i <= n; i++) {
    const [weight, value] = items[i - 1];
    for (let w = 1; w <= k; w++) {
      dp[i][w] = dp[i - 1][w]; // 이번 물건을 안 담으면 위 칸
      if (w >= weight) {
        // 담으면 위 행의 (w - weight) 칸 + value
        dp[i][w] = Math.max(dp[i][w], dp[i - 1][w - weight] + value);
      }
    }
  }

  return dp[n][k];
}`,
};
const TABLE_AT = {
  start: lines(TABLE, ['dp = [[0]'], ['const dp = Array.from']),
  copy: lines(TABLE, ['for i in range', 'weight, value = items', 'for w in range', 'dp[i][w] = dp[i - 1][w]', 'if w >= weight'], ['for (let i = 1', 'const [weight, value]', 'for (let w = 1', 'dp[i][w] = dp[i - 1][w]', 'if (w >= weight)']),
  skip: lines(TABLE, ['for w in range', 'dp[i][w] = dp[i - 1][w]', 'if w >= weight'], ['for (let w = 1', 'dp[i][w] = dp[i - 1][w]', 'if (w >= weight)']),
  keep: lines(TABLE, ['dp[i][w] = dp[i - 1][w]', 'if w >= weight'], ['dp[i][w] = dp[i - 1][w]', 'if (w >= weight)']),
  take: lines(TABLE, ['if w >= weight', 'dp[i - 1][w - weight] + value'], ['if (w >= weight)', 'dp[i - 1][w - weight] + value']),
  pick: lines(TABLE, ['dp[i][w] = max('], ['dp[i][w] = Math.max(']),
  done: lines(TABLE, ['return dp[n][k]'], ['return dp[n][k]']),
};

const LINE = {
  python: `def solution(k, items):
    dp = [0] * (k + 1)  # dp[w] = 무게 한도 w에서 얻는 최대 가치

    for weight, value in items:
        # 거꾸로 돌아야 dp[w - weight]가 아직 이번 물건을 담기 전 값입니다
        for w in range(k, weight - 1, -1):
            dp[w] = max(dp[w], dp[w - weight] + value)

    return dp[k]`,
  javascript: `function solution(k, items) {
  const dp = Array(k + 1).fill(0); // dp[w] = 무게 한도 w에서 얻는 최대 가치

  for (const [weight, value] of items) {
    // 거꾸로 돌아야 dp[w - weight]가 아직 이번 물건을 담기 전 값입니다
    for (let w = k; w >= weight; w--) {
      dp[w] = Math.max(dp[w], dp[w - weight] + value);
    }
  }

  return dp[k];
}`,
};
const LINE_AT = {
  start: lines(LINE, ['dp = [0] * (k + 1)'], ['const dp = Array(k + 1)']),
  item: lines(LINE, ['for weight, value in items', 'for w in range(k'], ['for (const [weight, value]', 'for (let w = k']),
  keep: lines(LINE, ['for w in range(k', 'dp[w] = max('], ['for (let w = k', 'dp[w] = Math.max(']),
  take: lines(LINE, ['dp[w - weight] + value'], ['dp[w - weight] + value']),
  pick: lines(LINE, ['dp[w] = max('], ['dp[w] = Math.max(']),
  done: lines(LINE, ['return dp[k]'], ['return dp[k]']),
};

const GREEDY = {
  python: `# 주의: 가성비(가치 ÷ 무게)가 큰 물건부터 담으면 틀리는 풀이입니다
def solution(k, items):
    order = sorted(items, key=lambda item: item[1] / item[0], reverse=True)

    total = 0
    for weight, value in order:
        if weight <= k:  # 들어가는 물건은 바로 담습니다
            k -= weight
            total += value

    return total`,
  javascript: `// 주의: 가성비(가치 ÷ 무게)가 큰 물건부터 담으면 틀리는 풀이입니다
function solution(k, items) {
  const order = [...items].sort((a, b) => b[1] / b[0] - a[1] / a[0]);

  let total = 0;
  for (const [weight, value] of order) {
    if (weight <= k) { // 들어가는 물건은 바로 담습니다
      k -= weight;
      total += value;
    }
  }

  return total;
}`,
};
const GREEDY_AT = {
  sort: lines(GREEDY, ['order = sorted('], ['const order = [...items]']),
  look: lines(GREEDY, ['for weight, value in order', 'if weight <= k'], ['for (const [weight, value] of order)', 'if (weight <= k)']),
  take: lines(GREEDY, ['k -= weight', 'total += value'], ['k -= weight', 'total += value']),
  skip: lines(GREEDY, ['for weight, value in order', 'if weight <= k'], ['for (const [weight, value] of order)', 'if (weight <= k)']),
  done: lines(GREEDY, ['return total'], ['return total']),
};

/* ------------------------------------------------------------------ */
/* 공용 동작                                                            */
/* ------------------------------------------------------------------ */

const wait = (ms: number): Action => ({ type: 'wait', ms });
const set = (id: string, patch: ItemPatch, pop = false): Action => ({ type: 'set', id, patch, ...(pop ? { pop } : {}) });
const paint = (id: string, tone: Tone) => set(id, { tone });
const calcTo = (text: string): Action => set('calc', { text });
const focus = (...ids: string[]): Action => ({ type: 'focus', ids });
const clear = (): Action[] => together([{ type: 'clearMarks' }, { type: 'unfocus' }]);
const look = (from: string, to: string, verdict: Verdict, label: string): Action => ({ type: 'arrow', from, to, verdict, label });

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

// 담는 쪽과 안 담는 쪽 중 어느 쪽이 큰지에 따른 판정과 자막
const compare = (up: number, take: number): { verdict: Verdict; caption: string; value: number } =>
  take > up ? { verdict: 'good', caption: `담는 쪽(${take})이 더 커서 ${josa(take, '을', '를')} 적습니다.`, value: take }
    : take < up ? { verdict: 'bad', caption: `안 담는 쪽(${up})이 더 커서 ${josa(up, '을', '를')} 적습니다.`, value: up }
      : { verdict: 'seen', caption: `둘 다 ${josa(up, '이라', '라')} ${josa(up, '을', '를')} 적습니다.`, value: up };

/* ------------------------------------------------------------------ */
/* 정석 무게별 최대 가치 표: 안 담기 → 담기 → 큰 값 넣기                       */
/* ------------------------------------------------------------------ */

// 맨 윗줄 칸에 붙는 판정 표시(칸 위 11px)가 열 번호와 겹치지 않게 칸은 y 30부터 둔다.
const TW = 430;
const cellRect = grid({ x: 64, y: 30, rows: N + 1, cols: K + 1, cell: 40, gap: 6 });
const TCALC_Y = 30 + (N + 1) * 46 + 2;
const TH = TCALC_Y + 28;
const tid = (i: number, w: number) => `cell:${i}:${w}`;

function tableBoard(): Scene {
  const items: Item[] = [{ id: 'corner', kind: 'text', rect: { x: 0, y: 0, w: 58, h: 16 }, tone: 'muted', text: '한도 w' }];
  for (let w = 0; w <= K; w++) items.push({ id: `col:${w}`, kind: 'text', rect: { x: cellRect(0, w).x, y: 0, w: 40, h: 16 }, tone: 'muted', text: String(w) });
  for (let i = 0; i <= N; i++) {
    items.push({ id: `row:${i}`, kind: 'text', rect: { x: 0, y: cellRect(i, 0).y, w: 58, h: 40 }, tone: 'muted', text: i ? itemText(ITEMS[i - 1]) : '없음' });
    for (let w = 0; w <= K; w++) items.push({ id: tid(i, w), kind: 'cell', rect: cellRect(i, w), tone: 'plain' });
  }
  items.push({ id: 'calc', kind: 'text', rect: { x: 0, y: TCALC_Y, w: TW, h: 26 }, text: '' });
  return { width: TW, height: TH, items };
}

function table(): Visualization {
  const rec = new StepRecorder(tableBoard());
  const dp = Array.from({ length: N + 1 }, () => Array<number>(K + 1).fill(0));
  let done = 0;
  let lit: string | undefined; // 노란 칸(바로 전에 계산한 칸)
  let cur: { i: number; w: number | string; up: number | string; take: number | string; value: number | string } | undefined;
  // 변수와 일의 양은 단계가 끝났을 때의 값이다
  const meta = () => ({
    work: done,
    variables: { i: cur?.i ?? '-', w: cur?.w ?? '-', '안 담으면': cur?.up ?? '-', '담으면': cur?.take ?? '-', 'dp[i][w]': cur?.value ?? '-' },
  });
  const settle = (): Action[] => (lit ? [paint(lit, 'visited')] : []);

  rec.step({ title: '표 준비: 0행과 0열은 0', codeHighlights: TABLE_AT.start, ...meta() });
  rec.phase('시작', 'dp[i][w]는 앞의 i개 물건으로 한도 w에서 얻는 최대 가치입니다.');
  rec.do(calcTo('dp[i][w] = 앞의 i개 물건, 한도 w의 최대 가치'));
  rec.phase('0 채우기', '물건이 없거나 한도가 0이면 가치도 0이라 0행과 0열을 먼저 채웁니다.');
  const zeros: Action[] = [];
  for (let w = 0; w <= K; w++) zeros.push(set(tid(0, w), { text: '0', tone: 'visited' }));
  for (let i = 1; i <= N; i++) zeros.push(set(tid(i, 0), { text: '0', tone: 'visited' }));
  rec.do(...together(zeros));

  ITEMS.forEach(([weight, value], index) => {
    const i = index + 1;
    const row = `물건 ${i}`;
    // 물건보다 가벼운 한도: 담을 수 없으니 위 칸을 그대로 가져온다(같은 일이라 한 단계로 묶는다)
    const copies: Action[] = [];
    for (let w = 1; w < weight && w <= K; w++) {
      dp[i][w] = dp[i - 1][w];
      copies.push(set(tid(i, w), { text: String(dp[i][w]), tone: 'visited' }));
    }
    done += copies.length;
    const settling = settle();
    lit = undefined;
    cur = { i, w: `1~${weight - 1}`, up: '-', take: '-', value: '-' };
    rec.step({ title: `${row}(${kg(weight)})보다 가벼운 한도는 위 칸 그대로`, codeHighlights: TABLE_AT.copy, ...meta() });
    rec.phase('위 칸 복사', `${josa(row, '은', '는')} 무게가 ${kg(weight)}이라 한도 1~${weight - 1}에는 못 담습니다. 위 칸 값을 그대로 적습니다.`, TABLE_AT.skip);
    rec.do(...together([
      ...settling,
      ...(i > 1 ? [paint(`row:${i - 1}`, 'muted')] : []),
      paint(`row:${i}`, 'current'),
      ...copies,
      calcTo(`${row}: ${kg(weight)}, 가치 ${value}`),
    ]));

    for (let w = weight; w <= K; w++) {
      const up = dp[i - 1][w];
      const before = dp[i - 1][w - weight];
      const take = before + value;
      const pick = compare(up, take);
      dp[i][w] = pick.value;
      done++;
      const cell = tid(i, w);
      const upCell = tid(i - 1, w);
      const takeCell = tid(i - 1, w - weight);
      const settling = settle();
      lit = cell;
      cur = { i, w, up, take, value: pick.value };
      rec.step({ title: `dp[${i}][${w}] = max(${up}, ${before} + ${value}) = ${pick.value}`, codeHighlights: TABLE_AT.pick, ...meta() });
      rec.phase('안 담기', `이번 물건을 안 담으면 위 칸의 ${up}입니다.`, TABLE_AT.keep);
      rec.do(...together([...settling, paint(cell, 'current'), focus(cell, upCell), calcTo(`안 담으면 ${up}`)]), look(cell, upCell, 'seen', `위 ${up}`));
      rec.phase('담기', `담으면 위 행 ${w - weight}kg 칸의 ${before}에 물건 가치 ${josa(value, '을', '를')} 더해 ${take}입니다.`, TABLE_AT.take);
      rec.do(...together([focus(cell, upCell, takeCell), calcTo(`담으면 ${before} + ${value} = ${take}`)]), look(cell, takeCell, pick.verdict, `${before}+${value}`));
      rec.phase('큰 값 넣기', pick.caption, TABLE_AT.pick);
      rec.do(...together([set(cell, { text: String(pick.value) }, true), calcTo(`max(${up}, ${take}) = ${pick.value}`)]), wait(300), ...clear());
    }
  });

  const answer = dp[N][K];
  const settling = settle();
  cur = { i: N, w: K, up: '-', take: '-', value: answer };
  rec.step({ title: `답: dp[${N}][${K}] = ${answer}`, codeHighlights: TABLE_AT.done, ...meta(), answer, isKeyframe: true });
  rec.phase('답', `맨 오른쪽 아래 칸 dp[${N}][${K}] = ${josa(answer, '이', '가')} 답입니다. 칸 ${done}개를 한 번씩만 계산했습니다.`);
  rec.do(...together([...settling, paint(`row:${N}`, 'muted'), paint(tid(N, K), 'path'), calcTo(`답 = dp[${N}][${K}] = ${answer}`)]));
  return paced(rec.finish());
}

/* ------------------------------------------------------------------ */
/* 대안 한 줄 표 거꾸로 채우기: 안 담기 → 담기 → 큰 값 넣기                    */
/* ------------------------------------------------------------------ */

const LW = 410;
const lineCell = (w: number): Rect => ({ x: 20 + w * 46, y: 22, w: 40, h: 40 });
const itemSlot = (j: number): Rect => ({ x: 25 + j * 92, y: 84, w: 84, h: 34 });
const LCALC_Y = 134;
const LH = LCALC_Y + 28;
const lid = (w: number) => `dp:${w}`;

function lineBoard(): Scene {
  const items: Item[] = [];
  for (let w = 0; w <= K; w++) {
    items.push({ id: `col:${w}`, kind: 'text', rect: { x: lineCell(w).x, y: 2, w: 40, h: 16 }, tone: 'muted', text: `w=${w}` });
    items.push({ id: lid(w), kind: 'cell', rect: lineCell(w), tone: 'plain', text: '' });
  }
  ITEMS.forEach((pair, j) => items.push({ id: `it:${j}`, kind: 'token', rect: itemSlot(j), tone: 'queued', text: itemText(pair) }));
  items.push({ id: 'calc', kind: 'text', rect: { x: 0, y: LCALC_Y, w: LW, h: 26 }, text: '' });
  return { width: LW, height: LH, items };
}

function oneLine(): Visualization {
  const rec = new StepRecorder(lineBoard());
  const dp = Array<number>(K + 1).fill(0);
  let done = 0;
  let lit: number | undefined;
  let cur: { j: number | string; w: number | string; up: number | string; take: number | string; value: number | string } | undefined;
  const meta = () => ({
    work: done,
    variables: { 물건: cur?.j ?? '-', w: cur?.w ?? '-', '안 담으면': cur?.up ?? '-', '담으면': cur?.take ?? '-', 'dp[w]': cur?.value ?? '-' },
  });
  const settle = (): Action[] => (lit === undefined ? [] : [paint(lid(lit), 'visited')]);

  rec.step({ title: '한 줄 표 준비: 모두 0', codeHighlights: LINE_AT.start, ...meta() });
  rec.phase('시작', 'dp[w]는 한도 w에서 얻는 최대 가치입니다. 처음에는 모두 0입니다.');
  const zeros: Action[] = [];
  for (let w = 0; w <= K; w++) zeros.push(set(lid(w), { text: '0' }));
  rec.do(...together([...zeros, calcTo('dp[w] = 한도 w의 최대 가치')]));
  rec.phase('거꾸로', '표를 한 줄만 쓰려면 한도가 큰 칸부터 거꾸로 고쳐야 합니다.');
  rec.do(calcTo('한도가 큰 칸부터 거꾸로 고친다'));

  ITEMS.forEach(([weight, value], index) => {
    const j = index + 1;
    const settling = settle();
    lit = undefined;
    cur = { j, w: '-', up: '-', take: '-', value: '-' };
    const reset: Action[] = [];
    for (let w = 0; w <= K; w++) reset.push(paint(lid(w), 'plain'));
    rec.step({ title: `물건 ${j}(${kg(weight)}, 가치 ${value}): 한도 ${K}부터 ${weight}까지`, codeHighlights: LINE_AT.item, ...meta() });
    rec.phase('물건 꺼내기', `물건 ${j}의 무게는 ${kg(weight)}입니다. 한도 ${K}부터 ${weight}까지 거꾸로 고치고 더 작은 칸은 그대로 둡니다.`);
    rec.do(...together([
      ...settling,
      ...reset,
      ...(j > 1 ? [paint(`it:${j - 2}`, 'visited')] : []),
      paint(`it:${index}`, 'current'),
      calcTo(`물건 ${j}: ${kg(weight)}, 가치 ${value}`),
    ]));

    for (let w = K; w >= weight; w--) {
      const up = dp[w];
      const before = dp[w - weight]; // 아직 이번 물건을 담기 전 값
      const take = before + value;
      const pick = compare(up, take);
      dp[w] = pick.value;
      done++;
      const settling = settle();
      lit = w;
      cur = { j, w, up, take, value: pick.value };
      rec.step({ title: `dp[${w}] = max(${up}, ${before} + ${value}) = ${pick.value}`, codeHighlights: LINE_AT.pick, ...meta() });
      rec.phase('안 담기', `이번 물건을 안 담으면 지금 칸의 ${up} 그대로입니다.`, LINE_AT.keep);
      rec.do(...together([...settling, paint(lid(w), 'current'), focus(lid(w)), calcTo(`안 담으면 ${up}`)]));
      rec.phase('담기', `담으면 ${w - weight}kg 칸의 ${before}에 물건 가치 ${josa(value, '을', '를')} 더해 ${take}입니다. 이 칸은 아직 안 고쳤습니다.`, LINE_AT.take);
      rec.do(...together([focus(lid(w), lid(w - weight)), calcTo(`담으면 ${before} + ${value} = ${take}`)]), look(lid(w), lid(w - weight), pick.verdict, `${before}+${value}`));
      rec.phase('큰 값 넣기', pick.caption, LINE_AT.pick);
      rec.do(...together([set(lid(w), { text: String(pick.value) }, true), calcTo(`max(${up}, ${take}) = ${pick.value}`)]), wait(300), ...clear());
    }
  });

  const answer = dp[K];
  const settling = settle();
  cur = { j: N, w: K, up: '-', take: '-', value: answer };
  rec.step({ title: `답: dp[${K}] = ${answer}`, codeHighlights: LINE_AT.done, ...meta(), answer, isKeyframe: true });
  rec.phase('답', `맨 오른쪽 칸 dp[${K}] = ${josa(answer, '이', '가')} 답입니다. 한 줄만 써서 같은 답에 이르렀습니다.`);
  rec.do(...together([...settling, paint(`it:${N - 1}`, 'visited'), paint(lid(K), 'path'), calcTo(`답 = dp[${K}] = ${answer}`)]));
  return paced(rec.finish());
}

/* ------------------------------------------------------------------ */
/* 함정 가성비 그리디: 줄 세우기 → 물건마다 살피기와 담기                      */
/* ------------------------------------------------------------------ */

const GW = 410;
const GCALC_Y = 142;
const GH = GCALC_Y + 28;
const BAG: Rect = { x: 22, y: 102, w: 366, h: 28 };
const gSlot = (s: number): Rect => ({ x: 22 + s * 94, y: 24, w: 84, h: 60 });
const ratioOf = ([w, v]: Pair) => v / w;
const ratioText = (p: Pair) => `${Number(ratioOf(p).toFixed(2))}배`;
const bagText = (used: number, total: number) => `배낭 ${used}/${K}kg · 가치 ${total}`;
// 가성비가 큰 순서(같으면 입력 순서): 담는 차례
const ORDER = ITEMS.map((pair, j) => ({ pair, j })).sort((a, b) => ratioOf(b.pair) - ratioOf(a.pair));

function greedyBoard(): Scene {
  const items: Item[] = ITEMS.map((pair, j) => ({ id: `it:${j}`, kind: 'cell', rect: gSlot(j), tone: 'plain', text: `가치 ${pair[1]}`, tag: `무게 ${pair[0]}` }));
  items.push({ id: 'bag', kind: 'bar', rect: BAG, tone: 'plain', fill: 0, text: bagText(0, 0) });
  items.push({ id: 'calc', kind: 'text', rect: { x: 0, y: GCALC_Y, w: GW, h: 26 }, text: '' });
  return { width: GW, height: GH, items };
}

// 정답을 이루는 물건들(모든 부분집합을 살펴 가치가 가장 큰 것. 같으면 먼저 찾은 것)
function bestSubset(): Pair[] {
  let best: Pair[] = [];
  let bestValue = -1;
  for (let mask = 0; mask < 1 << N; mask++) {
    const picked = ITEMS.filter((_, j) => mask & (1 << j));
    const weight = picked.reduce((a, [w]) => a + w, 0);
    const value = picked.reduce((a, [, v]) => a + v, 0);
    if (weight <= K && value > bestValue) [best, bestValue] = [picked, value];
  }
  return best;
}

function greedy(): Visualization {
  const rec = new StepRecorder(greedyBoard());
  let left = K;
  let total = 0;
  let seen = 0;
  let cur: number | undefined;
  const meta = () => ({ work: seen, variables: { 차례: cur ?? '-', '남은 무게': left, '가치 합': total } });

  rec.step({ title: '가성비(가치 ÷ 무게)로 줄 세우기', codeHighlights: GREEDY_AT.sort, ...meta() });
  rec.phase('가성비 계산', '물건마다 가치를 무게로 나눠 가성비를 구합니다.');
  rec.do(...together(ORDER.map(({ pair, j }) => set(`it:${j}`, { sub: ratioText(pair) }))));
  rec.phase('줄 세우기', `가성비가 큰 물건부터 세웁니다. 무게 ${ORDER[0].pair[0]}, 가치 ${ORDER[0].pair[1]}인 물건이 가장 높습니다.`);
  rec.do(...together(ORDER.map(({ j }, s) => set(`it:${j}`, { rect: gSlot(s) })), false), calcTo(`남은 무게 ${K}kg`));

  let used = 0;
  const taken: number[] = [];
  ORDER.forEach(({ pair: [weight, value], j }, s) => {
    const fits = weight <= left;
    seen++;
    cur = s + 1;
    if (fits) {
      left -= weight;
      used += weight;
      total += value;
      taken.push(j);
    }
    const id = `it:${j}`;
    rec.step({
      title: fits ? `가성비 ${s + 1}위: ${kg(weight)} 담기 → 남은 ${kg(left)}` : `가성비 ${s + 1}위: ${kg(weight)}은 안 들어감`,
      codeHighlights: GREEDY_AT.look,
      ...meta(),
    });
    rec.phase('살피기', `무게 ${weight}kg 물건이 남은 ${left + (fits ? weight : 0)}kg에 들어가는지 봅니다.`, GREEDY_AT.look);
    rec.do(...together([focus(id, 'bag'), paint(id, 'current')]), look(id, 'bag', fits ? 'good' : 'wall', fits ? `+${value}` : '못 담음'));
    if (fits) {
      rec.phase('담기', `들어가니 담습니다. 가치 합은 ${total}입니다.`, GREEDY_AT.take);
      rec.do(...together([paint(id, 'chosen'), set('bag', { fill: used / K, text: bagText(used, total) }, true), calcTo(`남은 무게 ${left}kg`)]), wait(300), ...clear());
    } else {
      rec.phase('건너뛰기', `무게 ${josa(weight, '이', '가')} 남은 ${left}kg보다 커서 못 담습니다.`, GREEDY_AT.skip);
      rec.do(...together([paint(id, 'wall'), calcTo(`남은 무게 ${left}kg`)]), wait(300), ...clear());
    }
  });

  const answer = total;
  const better = bestSubset();
  const rightValue = better.reduce((a, [, v]) => a + v, 0);
  const rightWeight = better.reduce((a, [w]) => a + w, 0);
  cur = undefined;
  rec.step({ title: `그리디 답 ${answer}, 정답은 ${rightValue}`, codeHighlights: GREEDY_AT.done, ...meta(), answer, isKeyframe: true });
  rec.phase('그리디 답', `그리디는 가치 ${answer}에서 멈춥니다. 남은 ${left}kg에는 더 들어가는 물건이 없습니다.`);
  rec.do(...together([...taken.map((j) => paint(`it:${j}`, 'bad')), calcTo(`그리디 답 = ${answer}`)]));
  rec.phase('정답과 비교', `무게 ${better.map(([w]) => kg(w)).join(', ')} 물건을 담으면 무게 ${kg(rightWeight)}에 가치 ${rightValue}라 더 큽니다.`);
  rec.do(...together([...better.map((p) => paint(`it:${ITEMS.indexOf(p)}`, 'good')), set('bag', { text: `그리디 ${answer} < 정답 ${rightValue}`, tone: 'bad' }), calcTo(`가성비 높은 물건이 자리를 먼저 차지해 ${rightValue - answer} 손해`)]));
  return paced(rec.finish());
}

/* ------------------------------------------------------------------ */
/* 문제                                                                 */
/* ------------------------------------------------------------------ */

const problem: Problem = {
  id: 'knapsack',
  title: '평범한 배낭',
  level: 'G5',
  category: 'dp',
  sourceUrl: 'https://www.acmicpc.net/problem/12865',
  description: {
    summary:
      '배낭에 물건을 골라 담으려 합니다. 물건마다 무게와 가치가 있고, 담은 물건의 무게 합은 배낭이 버티는 한도 K 이하여야 합니다. 같은 물건은 한 번만 담을 수 있을 때, 담은 물건의 가치 합이 가장 크게 되는 값을 구합니다. 코드는 입력을 읽은 뒤 부르는 solution 함수만 보여 줍니다. 백준에 낼 때는 입력 읽기와 출력을 붙여 주세요.',
    rules: [
      '입력은 첫 줄에 물건 수 N과 배낭 한도 K, 다음 N줄에 물건의 무게 W와 가치 V',
      '물건 수 N은 1 이상 100 이하, 한도 K는 1 이상 100,000 이하',
      '무게 W는 1 이상 100,000 이하, 가치 V는 0 이상 1,000 이하의 정수',
      '각 물건은 한 번만 담을 수 있고, 담은 물건의 무게 합은 K 이하',
      '시간 제한 2초, 메모리 제한 512MB',
    ],
    examples: [{ input: '4 7\n6 13\n4 8\n3 6\n5 12', output: '14' }],
  },
  keyIntuitions: [
    '물건마다 담을지 말지만 정하면 되는데, 가치가 높은 순이나 가성비가 높은 순으로 담는 욕심은 틀립니다. 무게가 자리를 어떻게 채우는지가 달라지기 때문입니다.',
    '"앞의 i개 물건으로 무게 한도 w에서 얻는 최대 가치"를 칸 하나로 삼으면, 이번 물건을 안 담는 경우(위 칸)와 담는 경우(위 행의 w - 무게 칸 + 가치) 중 큰 값이 곧 그 칸입니다.',
    '표는 N × K칸이라 계산은 최대 1천만 번 남짓입니다. 한 줄만 쓰려면 한도가 큰 칸부터 거꾸로 고쳐서 같은 물건을 두 번 담지 않게 해야 합니다.',
  ],
  demo: { input: [K, ITEMS], label: 'K = 7, 물건 4개: (6, 13), (4, 8), (3, 6), (5, 12)' },
  workUnit: '계산한 횟수',
  approaches: [
    {
      id: 'knapsack-table',
      name: '무게별 최대 가치 표',
      rank: 'BEST',
      timeComplexity: 'O(N × K)',
      spaceComplexity: 'O(N × K)',
      verdict: '물건 수 × 한도 크기의 표를 위에서 아래로 채워 칸마다 한 번씩 계산하는 풀이입니다.',
      pros: [
        '칸마다 "안 담음"과 "담음" 두 값만 비교해 표 한 칸이 곧 하나의 부분 문제입니다.',
        '위 행만 읽으므로 같은 물건을 두 번 담는 일이 없습니다. 헷갈릴 방향 문제가 없습니다.',
        '표가 남아 있어 어느 물건을 담았는지 되짚어 볼 수도 있습니다.',
      ],
      cons: [
        '최대 입력(N = 100, K = 100,000)이면 표가 천만 칸이라 언어에 따라 메모리를 꽤 씁니다.',
        '물건보다 가벼운 한도의 칸은 담을 수 없으니 위 칸을 그대로 가져오는 것을 빼먹으면 값이 비게 됩니다.',
      ],
      whyThisRank:
        '점화식 그대로 칸을 채워 가장 읽기 쉽고 실수할 곳이 적습니다. 메모리가 빠듯할 때만 한 줄로 줄이면 됩니다.',
      code: TABLE,
      visualize: table,
    },
    {
      id: 'knapsack-one-line',
      name: '한 줄 표를 거꾸로 채우기',
      rank: 'ALTERNATIVE',
      timeComplexity: 'O(N × K)',
      spaceComplexity: 'O(K)',
      verdict: '표를 한 줄로 줄이고 한도가 큰 칸부터 거꾸로 고치는 풀이로, 답은 같지만 방향을 틀리기 쉽습니다.',
      pros: [
        '표가 한 줄(K + 1칸)이라 메모리가 N분의 1로 줄어듭니다.',
        '물건보다 가벼운 한도 칸은 건드릴 필요가 없어 반복도 조금 줄어듭니다.',
      ],
      cons: [
        '거꾸로 도는 이유를 알아야 합니다. 앞에서부터 돌면 이미 이번 물건을 담은 칸을 다시 읽어 같은 물건을 여러 번 담게 됩니다.',
        '이전 행이 사라져 어느 물건을 담았는지 되짚을 수 없습니다.',
      ],
      whyThisRank:
        '맞고 더 가볍지만 방향 하나만 뒤집어도 다른 문제(물건을 무한히 담는 배낭)의 답이 나옵니다. 메모리가 충분하면 위 행을 읽는 정석이 더 안전합니다.',
      code: LINE,
      visualize: oneLine,
    },
    {
      id: 'knapsack-greedy',
      name: '가성비 높은 물건부터 담기',
      rank: 'TRAP',
      trap: 'wrong',
      timeComplexity: 'O(N log N)',
      spaceComplexity: 'O(N)',
      verdict: '가치 ÷ 무게가 큰 물건부터 담는 그리디는 빠르지만, 물건을 쪼갤 수 없어서 정답을 놓칩니다.',
      pros: ['정렬 한 번이면 끝나 매우 빠릅니다.', '물건을 쪼갤 수 있는 문제라면 이 방법이 정답입니다.'],
      cons: [
        '물건을 통째로만 담을 수 있어, 가성비 1위가 자리를 차지하면 남는 무게가 어중간해져 낭비됩니다.',
        '예제에서 무게 5, 가치 12를 먼저 담아 12가 되지만 정답은 무게 4, 가치 8과 무게 3, 가치 6을 담은 14입니다.',
      ],
      whyThisRank:
        '지금 가장 좋아 보이는 물건이 전체로는 최선이 아닐 수 있습니다. 물건마다 담을 때와 안 담을 때를 모두 비교하는 DP가 필요합니다.',
      code: GREEDY,
      visualize: greedy,
    },
  ],
  checks: {
    cases: [
      { args: [7, [[6, 13], [4, 8], [3, 6], [5, 12]]], expected: 14 },
      { args: [1, [[1, 0]]], expected: 0 },
      { args: [1, [[2, 5]]], expected: 0 },
      { args: [5, [[5, 10]]], expected: 10 },
      { args: [10, [[5, 1]]], expected: 1 },
      { args: [3, [[1, 1], [1, 1], [1, 1], [1, 1]]], expected: 3 },
      { args: [100000, [[60000, 700], [40000, 400], [50000, 600]]], expected: 1100 },
    ],
    // 물건 1~6개, 한도 1~15, 무게 1~10, 가치 0~20
    random: (rand) => {
      const n = 1 + Math.floor(rand() * 6);
      const k = 1 + Math.floor(rand() * 15);
      const items = Array.from({ length: n }, (): Pair => [1 + Math.floor(rand() * 10), Math.floor(rand() * 21)]);
      return [k, items];
    },
  },
};

export default problem;

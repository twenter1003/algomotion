// 나무 자르기(백준 2805): 정석 톱 높이를 이분 탐색, 대안 높은 나무부터 정렬해 훑기, 함정 높이를 1씩 낮추며 전부 잘라 보기를 움직인다.
// 세 풀이가 같은 장면을 쓴다. 나무는 땅에서 선 칸 기둥이고, 톱은 가로로 놓인 얇은 토큰이다.
// 톱 아래로 남는 칸(keep)과 톱 위로 잘리는 칸(cut)이 나무마다 이어 붙고, 오른쪽에 탐색 범위, 아래에 잘린 합 막대가 있다.
import type { Action, Item, Problem, Rect, Scene, Tone, Verdict, Visualization } from '../../engine/model.ts';
import { StepRecorder } from '../../engine/recorder.ts';
import { KEYFRAME_TAIL, PHASE_GAP, STEP_TAIL, planStep } from '../../engine/timeline.ts';
import { josa, lines, ro, together } from '../shared.ts';

// 시각화 입력: 원문 예제 2. 정석은 톱 높이를 6번 시험하고(5그루씩 30번), 함정은 46에서 36까지 11번 낮춘다(55번).
const M = 20;
const TREES = [4, 42, 40, 26, 46];
const N = TREES.length;
const TOP = Math.max(...TREES);
const cutOf = (saw: number) => TREES.map((t) => Math.max(0, t - saw));
const cutSum = (saw: number) => cutOf(saw).reduce((a, b) => a + b, 0);
// 정렬에 드는 일: N개를 log₂N 번 훑는 것으로 센다(5 × 3)
const SORT_WORK = N * Math.ceil(Math.log2(N));

/* ------------------------------------------------------------------ */
/* 풀이 코드와 마디마다 비출 줄                                          */
/* ------------------------------------------------------------------ */

const BINARY = {
  python: `def solution(m, trees):
    lo, hi = 0, max(trees)  # 톱 높이의 범위
    answer = 0              # 높이 0이면 나무를 전부 가져가니 늘 가능합니다

    while lo <= hi:
        mid = (lo + hi) // 2
        # 톱을 mid에 맞췄을 때 잘린 길이의 합
        total = sum(t - mid for t in trees if t > mid)

        if total >= m:    # 충분하다 → 답 후보로 저장하고 더 높이
            answer = mid
            lo = mid + 1
        else:             # 모자라다 → 톱을 낮춘다
            hi = mid - 1

    return answer`,
  javascript: `function solution(m, trees) {
  let lo = 0;
  let hi = trees.reduce((a, b) => Math.max(a, b), 0); // 톱 높이의 범위
  let answer = 0; // 높이 0이면 나무를 전부 가져가니 늘 가능합니다

  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    // 톱을 mid에 맞췄을 때 잘린 길이의 합
    let total = 0;
    for (const t of trees) if (t > mid) total += t - mid;

    if (total >= m) { // 충분하다 → 답 후보로 저장하고 더 높이
      answer = mid;
      lo = mid + 1;
    } else { // 모자라다 → 톱을 낮춘다
      hi = mid - 1;
    }
  }

  return answer;
}`,
};
const BINARY_AT = {
  start: lines(BINARY, ['lo, hi = 0, max(trees)', 'answer = 0'], ['let lo = 0', 'let hi = trees.reduce', 'let answer = 0']),
  mid: lines(BINARY, ['while lo <= hi', 'mid = (lo + hi) // 2'], ['while (lo <= hi)', 'const mid = Math.floor']),
  count: lines(BINARY, ['total = sum('], ['let total = 0', 'for (const t of trees)']),
  pass: lines(BINARY, ['if total >= m', 'answer = mid', 'lo = mid + 1'], ['if (total >= m)', 'answer = mid', 'lo = mid + 1']),
  fail: lines(BINARY, ['if total >= m', 'else:', 'hi = mid - 1'], ['if (total >= m)', '} else {', 'hi = mid - 1']),
  done: lines(BINARY, ['while lo <= hi', 'return answer'], ['while (lo <= hi)', 'return answer']),
};

const SWEEP = {
  python: `def solution(m, trees):
    a = sorted(trees, reverse=True) + [0]  # 높은 나무부터, 맨 끝에 땅(높이 0)
    total = 0                              # 위에서 k그루의 높이 합

    for k in range(1, len(a)):
        total += a[k - 1]
        # 톱을 k+1번째 나무 높이 a[k]에 놓으면 위 k그루가 잘린다
        if total - k * a[k] >= m:
            # 위 k그루에서 잘린 길이는 total - k * H → m 이상인 가장 큰 H
            return (total - m) // k`,
  javascript: `function solution(m, trees) {
  const a = [...trees].sort((x, y) => y - x); // 높은 나무부터
  a.push(0); // 맨 끝에 땅(높이 0)
  let total = 0; // 위에서 k그루의 높이 합

  for (let k = 1; k < a.length; k++) {
    total += a[k - 1];
    // 톱을 k+1번째 나무 높이 a[k]에 놓으면 위 k그루가 잘린다
    if (total - k * a[k] >= m) {
      // 위 k그루에서 잘린 길이는 total - k * H → m 이상인 가장 큰 H
      return Math.floor((total - m) / k);
    }
  }
  return 0;
}`,
};
const SWEEP_AT = {
  sort: lines(SWEEP, ['a = sorted(trees, reverse=True)', 'total = 0'], ['const a = [...trees]', 'a.push(0)', 'let total = 0']),
  add: lines(SWEEP, ['for k in range(1, len(a))', 'total += a[k - 1]'], ['for (let k = 1', 'total += a[k - 1]']),
  judge: lines(SWEEP, ['if total - k * a[k] >= m'], ['if (total - k * a[k] >= m)']),
  done: lines(SWEEP, ['return (total - m) // k'], ['return Math.floor((total - m) / k)']),
};

const LINEAR = {
  python: `def solution(m, trees):
    h = max(trees)  # 가장 높은 나무에서 시작해 1씩 낮춘다
    while h > 0:
        # 톱을 h에 맞춰 전부 잘라 본다
        total = sum(t - h for t in trees if t > h)
        if total >= m:
            return h
        h -= 1  # 높이가 10억이면 10억 번 반복
    return 0`,
  javascript: `function solution(m, trees) {
  let h = 0;
  for (const t of trees) if (t > h) h = t; // 가장 높은 나무에서 시작해 1씩 낮춘다
  while (h > 0) {
    // 톱을 h에 맞춰 전부 잘라 본다
    let total = 0;
    for (const t of trees) if (t > h) total += t - h;
    if (total >= m) return h;
    h--; // 높이가 10억이면 10억 번 반복
  }
  return 0;
}`,
};
const LINEAR_AT = {
  start: lines(LINEAR, ['h = max(trees)'], ['let h = 0', 'for (const t of trees) if (t > h) h = t']),
  down: lines(LINEAR, ['h -= 1'], ['h--']),
  cut: lines(LINEAR, ['while h > 0', 'total = sum('], ['while (h > 0)', 'let total = 0', 'total += t - h']),
  check: lines(LINEAR, ['if total >= m'], ['if (total >= m)']),
  found: lines(LINEAR, ['if total >= m', 'return h'], ['if (total >= m) return h']),
};

/* ------------------------------------------------------------------ */
/* 공용 장면과 동작                                                      */
/* ------------------------------------------------------------------ */

const SC = 4; // 높이 1 = 4px
const COLW = 56;
const colX = (slot: number) => 100 + slot * 70;
const BASE = 246; // 땅의 y
const yOf = (v: number) => BASE - v * SC;
const W = 560;
const H = 348;
const BAR_Y = 282;

const set = (id: string, patch: Partial<Omit<Item, 'id' | 'kind'>>): Action => ({ type: 'set', id, patch });
const wait = (ms: number): Action => ({ type: 'wait', ms });
// 없으면 그 자리에 나타나고, 있으면 미끄러져 옮겨 가며 글과 색을 바꾼다
const put = (rec: StepRecorder, { id, kind, ...patch }: Item): Action =>
  rec.has(id) ? { type: 'set', id, patch } : { type: 'add', item: { id, kind, ...patch } };

// 나무마다 들어가는 물체: keep(톱 아래), cut(톱 위로 잘린 부분), lbl(높이 글), get(잘린 길이 글)
function board(perTree: boolean): Scene {
  const items: Item[] = [{ id: 'head:lbl', kind: 'text', rect: { x: 8, y: BASE + 6, w: 88, h: 22 }, tone: 'muted', text: '나무 높이' }];
  if (perTree) items.push({ id: 'head:get', kind: 'text', rect: { x: 8, y: 30, w: 88, h: 22 }, tone: 'muted', text: '잘린 길이' });
  TREES.forEach((t, i) => {
    items.push(
      { id: `keep:${i}`, kind: 'cell', rect: { x: colX(i), y: yOf(t), w: COLW, h: t * SC }, tone: 'plain' },
      { id: `lbl:${i}`, kind: 'text', rect: { x: colX(i), y: BASE + 6, w: COLW, h: 22 }, text: String(t) },
    );
    if (perTree) items.push({ id: `get:${i}`, kind: 'text', rect: { x: colX(i), y: 30, w: COLW, h: 22 }, tone: 'muted', text: '-' });
  });
  items.push(
    { id: 'sum:lbl', kind: 'text', rect: { x: 8, y: BAR_Y, w: 88, h: 30 }, text: '잘린 합' },
    { id: 'sum', kind: 'bar', rect: { x: 100, y: BAR_Y, w: 336, h: 30 }, fill: 0, tone: 'plain', text: '-' },
    { id: 'goal', kind: 'token', rect: { x: 444, y: BAR_Y, w: 104, h: 30 }, tone: 'plain', text: `목표 ${M}` },
    { id: 'note', kind: 'text', rect: { x: 0, y: BAR_Y + 42, w: W, h: 22 }, tone: 'muted', text: '' },
  );
  return { width: W, height: H, items };
}

// 톱: 나무 위로 가로지르는 얇은 토큰과 왼쪽 이름표
const sawTo = (rec: StepRecorder, v: number, tone: Tone, text = `톱 ${v}`): Action[] => [
  put(rec, { id: 'saw', kind: 'token', rect: { x: 92, y: yOf(v) - 2, w: 348, h: 4 }, tone }),
  put(rec, { id: 'saw:label', kind: 'token', rect: { x: 4, y: yOf(v) - 12, w: 84, h: 24 }, tone, text }),
];

// 칸 하나: 길이가 있으면 놓고(없던 것은 나타나고), 길이가 0이면 치운다
const piece = (rec: StepRecorder, id: string, len: number, rect: Rect, tone: Tone): Action[] =>
  len > 0 ? [put(rec, { id, kind: 'cell', rect, tone })] : rec.has(id) ? [{ type: 'remove', id }] : [];

// 톱이 saw에 있을 때 나무마다 남는 칸과 잘린 칸. slotOf[i]는 i번 나무가 선 자리.
const pieces = (rec: StepRecorder, saw: number, slotOf: number[], keepTone: (i: number) => Tone, perTree: boolean): Action[] =>
  TREES.flatMap((t, i): Action[] => {
    const x = colX(slotOf[i]);
    const [below, above] = [Math.min(t, saw), Math.max(0, t - saw)];
    return [
      ...piece(rec, `keep:${i}`, below, { x, y: yOf(below), w: COLW, h: below * SC }, keepTone(i)),
      ...piece(rec, `cut:${i}`, above, { x, y: yOf(t), w: COLW, h: above * SC }, 'good'),
      ...(perTree ? [set(`get:${i}`, { text: `잘린 ${above}`, tone: above ? 'good' : 'muted' })] : []),
    ];
  });

const cutIds = (saw: number): string[] => TREES.flatMap((t, i) => (t > saw ? [`cut:${i}`] : []));
const sumTo = (total: number): Action =>
  set('sum', { fill: Math.min(1, total / M), text: `${total} / ${M}`, tone: total >= M ? 'good' : 'bad' });
const verdict = (enough: boolean): Action =>
  ({ type: 'arrow', from: 'sum', to: 'goal', verdict: (enough ? 'good' : 'bad') as Verdict, label: enough ? '충분' : '모자람' });
const noteTo = (text: string): Action => set('note', { text });
const tidy = (): Action[] => together([{ type: 'unfocus' }, { type: 'clearMarks' }]);
// 잘린 길이 식: '19 + 17 + 3 + 23 = 62'
const cutFormula = (saw: number) => {
  const parts = cutOf(saw).filter((c) => c > 0);
  return parts.length > 1 ? `${parts.join(' + ')} = ${cutSum(saw)}` : String(cutSum(saw));
};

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

/* ------------------------------------------------------------------ */
/* 정석: 톱 높이를 이분 탐색 (가운데 고르기 → 잘라 보기 → 범위 줄이기)      */
/* ------------------------------------------------------------------ */

// 탐색 범위 lo~hi: 오른쪽 세로 띠. hi 이름표는 띠 위에, lo 이름표는 띠 아래에 붙어서 lo가 hi를 넘어도 겹치지 않는다
const range = (lo: number, hi: number): Item[] => [
  { id: 'range', kind: 'zone', rect: { x: 452, y: yOf(hi + 0.5), w: 20, h: (hi - lo + 1) * SC } },
  { id: 'hi', kind: 'token', rect: { x: 476, y: yOf(hi + 0.5) - 24, w: 76, h: 24 }, tone: 'plain', text: `hi ${hi}` },
  { id: 'lo', kind: 'token', rect: { x: 476, y: yOf(lo - 0.5), w: 76, h: 24 }, tone: 'plain', text: `lo ${lo}` },
];

function binarySearch(): Visualization {
  const rec = new StepRecorder(board(true));
  const slots = TREES.map((_, i) => i);
  const plain = (): Tone => 'plain';
  let [lo, hi] = [0, TOP];
  let answer = 0;
  let work = 0;
  let mid: number | undefined;
  let total: number | undefined;
  const meta = () => ({ work, variables: { lo, hi, mid: mid ?? '-', total: total ?? '-', answer } });

  rec.step({ title: `톱 높이 범위 0 ~ ${TOP} 정하기`, codeHighlights: BINARY_AT.start, ...meta() });
  rec.phase('시작', `톱 높이의 답은 0과 가장 높은 나무 ${TOP} 사이에 있습니다. 높이 0이면 나무를 전부 가져가니 늘 가능해서 answer = 0에서 시작합니다.`, BINARY_AT.start);
  rec.do(...together(range(lo, hi).map((item) => put(rec, item))));

  while (lo <= hi) {
    const [l, h] = [lo, hi];
    mid = Math.floor((lo + hi) / 2);
    total = cutSum(mid);
    const ok = total >= M;
    work += N;
    if (ok) [answer, lo] = [mid, mid + 1];
    else hi = mid - 1;
    const decide = ok ? BINARY_AT.pass : BINARY_AT.fail;

    rec.step({ title: `mid = ${mid}: 잘린 합 ${total} (${ok ? '충분' : '모자람'})`, codeHighlights: decide, ...meta() });
    rec.phase('가운데 고르기', `mid = ⌊(${l} + ${h}) ÷ 2⌋ = ${mid}. 톱을 ${ro(mid)} 맞춥니다.`, BINARY_AT.mid);
    rec.do(...together(sawTo(rec, mid, 'current')));

    rec.phase('잘라 보기', total
      ? `톱보다 높은 나무는 위로 나온 만큼 잘립니다. 잘린 길이는 ${cutFormula(mid)}입니다.`
      : `톱보다 높은 나무가 없어 잘린 길이는 0입니다.`, BINARY_AT.count);
    rec.do(...together(pieces(rec, mid, slots, plain, true)));
    if (total) rec.do({ type: 'focus', ids: cutIds(mid) });
    rec.do(sumTo(total));

    rec.phase('범위 줄이기', ok
      ? `잘린 합 ${josa(total, '이', '가')} 목표 ${M} 이상입니다. answer = ${ro(mid)} 저장하고 lo = ${ro(lo)} 올립니다.`
      : `잘린 합 ${josa(total, '이', '가')} 목표 ${M}에 못 미칩니다. hi = ${ro(hi)} 낮춥니다.`, decide);
    rec.do(verdict(ok));
    rec.do(...together(range(lo, hi).map((item) => put(rec, item))));
    rec.do(...tidy());
  }

  const found = cutSum(answer);
  rec.step({
    title: `답: 톱 높이 ${answer}`,
    codeHighlights: BINARY_AT.done,
    work,
    variables: { lo, hi, answer, '답에서 잘린 합': found },
    answer,
    isKeyframe: true,
  });
  rec.phase('답', `lo = ${josa(lo, '이', '가')} hi = ${hi}보다 커져 탐색이 끝납니다. 답 ${answer}에서 잘린 합은 ${found}이라 목표 ${M}에 닿는 가장 높은 톱입니다.`, BINARY_AT.done);
  rec.do(...together([...sawTo(rec, answer, 'path', `답 ${answer}`), { type: 'remove', id: 'range' }]));
  rec.do(...together(pieces(rec, answer, slots, plain, true)));
  rec.do(sumTo(found));
  return paced(rec.finish());
}

/* ------------------------------------------------------------------ */
/* 대안: 높은 나무부터 정렬해 훑기 (줄 세우기 → 더하기 → 톱 놓기 → 계산)       */
/* ------------------------------------------------------------------ */

function sortedSweep(): Visualization {
  const rec = new StepRecorder(board(false));
  // 높은 순서의 나무 번호와, 정렬한 뒤 나무마다 서는 자리
  const order = TREES.map((_, i) => i).sort((p, q) => TREES[q] - TREES[p] || p - q);
  const a = [...order.map((i) => TREES[i]), 0];
  const slotOf = TREES.map(() => 0);
  order.forEach((tree, slot) => { slotOf[tree] = slot; });

  let work = SORT_WORK;
  let scans = 0;
  let k: number | undefined;
  let total = 0;
  let saw: number | undefined;
  let cut: number | undefined;
  const counted = () => order.slice(0, k ?? 0);
  const keepTone = (i: number): Tone => (counted().includes(i) ? 'chosen' : 'plain');
  const meta = () => ({
    work,
    workNote: `정렬 ${SORT_WORK}번 + 훑기 ${scans}번`,
    variables: { a: `[${a.join(', ')}]`, k: k ?? '-', total, 'a[k]': saw ?? '-', '잘린 합': cut ?? '-' },
  });

  rec.step({ title: '높은 나무부터 줄 세우기', codeHighlights: SWEEP_AT.sort, ...meta() });
  rec.phase('줄 세우기', `나무를 높은 순서로 세우고 맨 끝에 땅(높이 0)을 붙입니다. 정렬에는 ${SORT_WORK}번쯤 듭니다.`, SWEEP_AT.sort);
  rec.do(...together(TREES.flatMap((_, i) => ['keep', 'lbl'].map((p) =>
    set(`${p}:${i}`, { rect: { ...rec.get(`${p}:${i}`).rect, x: colX(slotOf[i]) } })))));

  let found: { k: number; saw: number } | undefined;
  for (let step = 1; step < a.length && !found; step++) {
    k = step;
    total += a[k - 1];
    work += 1;
    scans += 1;
    saw = undefined;
    cut = undefined;
    rec.step({ title: `k = ${k}: 위 ${k}그루의 높이 더하기 → total = ${total}`, codeHighlights: SWEEP_AT.add, ...meta() });
    rec.phase('더하기', `위에서 ${k}번째 나무의 높이 ${josa(a[k - 1], '을', '를')} total에 더합니다. 위 ${k}그루의 높이 합 total = ${total}입니다.`, SWEEP_AT.add);
    rec.do(...together([set(`keep:${order[k - 1]}`, { tone: 'chosen' }), noteTo(`위 ${k}그루 높이 합 total = ${total}`)]));

    saw = a[k];
    cut = total - k * saw;
    const ok = cut >= M;
    work += 1;
    scans += 1;
    rec.step({ title: `k = ${k}: 톱을 ${saw}에 놓으면 잘린 합 ${cut} (${ok ? '충분' : '모자람'})`, codeHighlights: SWEEP_AT.judge, ...meta() });
    rec.phase('톱 놓기', k < N
      ? `${k + 1}번째 나무의 높이 ${saw}에 톱을 놓습니다. 그 위로 위 ${k}그루가 잘립니다.`
      : `맨 끝의 땅 높이 0에 톱을 놓습니다. 위 ${k}그루가 전부 잘립니다.`, SWEEP_AT.judge);
    rec.do(...together(sawTo(rec, saw, 'current')));
    rec.phase('잘린 합 계산', `잘린 합은 total − k × a[k] = ${total} − ${k} × ${saw} = ${cut}입니다.`, SWEEP_AT.judge);
    rec.do(...together(pieces(rec, saw, slotOf, keepTone, false)));
    rec.do(...together([sumTo(cut), noteTo(`total − k × a[k] = ${total} − ${k} × ${saw} = ${cut}`)]));
    rec.phase('판정', ok
      ? `잘린 합 ${josa(cut, '이', '가')} 목표 ${M} 이상입니다. 답은 이 구간 안에 있습니다.`
      : `잘린 합 ${josa(cut, '이', '가')} 목표 ${M}에 못 미칩니다. 다음 나무로 넘어가 한 그루 더 더합니다.`, SWEEP_AT.judge);
    rec.do(verdict(ok));
    rec.do({ type: 'clearMarks' });
    if (ok) found = { k, saw };
  }

  const { k: kk } = found!;
  const answer = Math.floor((total - M) / kk);
  const answerCut = cutSum(answer);
  saw = answer;
  cut = answerCut;
  rec.step({
    title: `답: ⌊(${total} − ${M}) ÷ ${kk}⌋ = ${answer}`,
    codeHighlights: SWEEP_AT.done,
    ...meta(),
    variables: { a: `[${a.join(', ')}]`, k: kk, total, 'a[k]': a[kk], '잘린 합': answerCut },
    answer,
    isKeyframe: true,
  });
  rec.phase('높이 계산', `위 ${kk}그루에서 잘린 길이는 total − k × H입니다. 이것이 ${M} 이상인 가장 큰 H는 ⌊(${total} − ${M}) ÷ ${kk}⌋ = ${answer}입니다.`, SWEEP_AT.done);
  rec.do(...together(sawTo(rec, answer, 'current')));
  rec.do(...together(pieces(rec, answer, slotOf, keepTone, false)));
  rec.do(...together([sumTo(answerCut), noteTo(`H = ⌊(${total} − ${M}) ÷ ${kk}⌋ = ${answer}`)]));
  rec.phase('답', `답은 ${answer}입니다. 정렬 ${SORT_WORK}번과 훑기 ${scans}번으로 이분 탐색 없이 높이를 바로 구했습니다.`, SWEEP_AT.done);
  rec.do(...together(sawTo(rec, answer, 'path', `답 ${answer}`)));
  return paced(rec.finish());
}

/* ------------------------------------------------------------------ */
/* 함정: 가장 높은 나무에서 1씩 낮추며 전부 잘라 보기 (시간 초과)             */
/* ------------------------------------------------------------------ */

function stepDown(): Visualization {
  const rec = new StepRecorder(board(true));
  const slots = TREES.map((_, i) => i);
  const plain = (): Tone => 'plain';
  let h = TOP;
  let total: number | undefined;
  let work = 0;
  let tries = 0;
  const meta = () => ({ work, variables: { h, total: total ?? '-' } });

  for (;;) {
    total = cutSum(h);
    const ok = total >= M;
    work += N;
    tries += 1;
    rec.step({ title: `h = ${h}: 잘린 합 ${total} (${ok ? '충분' : '모자람'})`, codeHighlights: ok ? LINEAR_AT.found : LINEAR_AT.check, ...meta() });
    rec.phase('톱 놓기', h === TOP
      ? `톱을 가장 높은 나무의 높이 ${TOP}에 놓고 시작합니다. 여기서부터 1씩 낮춥니다.`
      : `톱을 1 낮춰 h = ${ro(h)} 맞춥니다.`, h === TOP ? LINEAR_AT.start : LINEAR_AT.down);
    rec.do(...together(sawTo(rec, h, 'current')));
    rec.phase('잘라 보기', total
      ? `톱보다 높은 나무를 모두 잘라 더합니다. 잘린 길이는 ${cutFormula(h)}입니다.`
      : `톱보다 높은 나무가 없어 잘린 길이는 0입니다.`, LINEAR_AT.cut);
    rec.do(...together(pieces(rec, h, slots, plain, true)));
    if (total) rec.do({ type: 'focus', ids: cutIds(h) });
    rec.do(sumTo(total));
    rec.phase('판정', ok
      ? `잘린 합 ${josa(total, '이', '가')} 목표 ${M} 이상입니다. h = ${josa(h, '을', '를')} 돌려줍니다.`
      : `잘린 합 ${josa(total, '이', '가')} 목표 ${M}에 못 미칩니다. 한 칸 더 낮춰 다시 잘라 봅니다.`, ok ? LINEAR_AT.found : LINEAR_AT.check);
    rec.do(verdict(ok));
    rec.do(...tidy());
    if (ok) break;
    h -= 1;
  }

  const answer = h;
  rec.step({ title: `답 ${answer}: ${tries}번 시험하며 ${work}번 확인`, codeHighlights: LINEAR_AT.found, ...meta(), answer, isKeyframe: true });
  rec.phase('답', `답 ${answer}은 맞게 찾았습니다. 하지만 톱 높이를 ${tries}번 시험하며 나무를 ${work}번 살폈습니다.`, LINEAR_AT.found);
  rec.do(...together(sawTo(rec, answer, 'path', `답 ${answer}`)));
  rec.phase('최대 입력', '최대 입력은 높이 10억, 나무 100만 그루라 높이를 1씩 내리면 최악에 10억 × 100만 = 10¹⁵번 확인합니다. 1초 안에 끝나지 않습니다.', LINEAR_AT.cut);
  rec.do(noteTo(`최대 입력: 10억 × 100만 = 10¹⁵번 (지금은 ${work}번)`));
  return paced(rec.finish());
}

/* ------------------------------------------------------------------ */
/* 문제                                                                 */
/* ------------------------------------------------------------------ */

const problem: Problem = {
  id: 'tree-cutting',
  title: '나무 자르기',
  level: 'S2',
  category: 'binary-search',
  sourceUrl: 'https://www.acmicpc.net/problem/2805',
  description: {
    summary:
      '한 줄로 선 나무들에서 필요한 길이 M만큼 나무를 가져가려 합니다. 절단기를 땅에서 H만큼 올려 두면 H보다 높은 나무는 H 위로 나온 만큼 잘리고, H 이하인 나무는 그대로 남습니다. 잘린 길이를 모두 합쳐 가져갈 때, 적어도 M을 가져가는 절단기 높이 H 중 가장 높은 값을 구합니다. 코드는 입력을 읽은 뒤 부르는 solution 함수만 보여 줍니다. 백준에 낼 때는 입력 읽기와 출력을 붙여 주세요.',
    rules: [
      '입력은 첫 줄에 나무 수 N과 가져갈 길이 M, 둘째 줄에 나무 높이 N개',
      '나무 수 N은 1 이상 1,000,000 이하, 가져갈 길이 M은 1 이상 2,000,000,000 이하',
      '나무 높이는 0 이상 1,000,000,000 이하의 정수이고, 높이의 합은 항상 M 이상',
      '절단기 높이 H는 0 이상의 정수이고, H보다 높은 나무만 높은 만큼 잘림',
      '적어도 M을 가져가는 H의 최댓값을 출력',
      '시간 제한 1초, 메모리 제한 256MB',
    ],
    examples: [
      { input: '4 7\n20 15 10 17', output: '15' },
      { input: '5 20\n4 42 40 26 46', output: '36' },
    ],
  },
  keyIntuitions: [
    '톱을 높이면 가져가는 길이는 줄고 낮추면 늘어납니다. 그래서 "M 이상 가져가는 H 중 가장 높은 값"은 H를 이분 탐색하면 찾을 수 있습니다.',
    'H를 하나 정하면 나무를 한 번 훑어 잘린 합을 바로 셀 수 있습니다. H의 범위가 0~10억이라 30번쯤만 시험하면 됩니다.',
    '합이 M 이상이면 답 후보로 저장하고 더 높은 쪽을, 모자라면 낮은 쪽을 봅니다. 잘린 합은 최대 10¹⁵이라 Python과 JavaScript는 그대로 담기지만 C++이나 Java는 64비트 정수가 필요합니다.',
  ],
  demo: { input: [M, TREES], label: 'M = 20, 나무 높이 [4, 42, 40, 26, 46]' },
  workUnit: '나무 높이를 살펴본 횟수',
  approaches: [
    {
      id: 'tree-cutting-binary',
      name: '높이를 이분 탐색',
      rank: 'BEST',
      timeComplexity: 'O(N log maxH)',
      spaceComplexity: 'O(1)',
      verdict: '톱 높이를 반씩 줄여 가며 나무를 한 번 훑어 잘린 합을 세는 풀이로, 최대 입력에서도 30번쯤의 훑기로 끝납니다.',
      pros: [
        '"이 높이로 M만큼 가져가나"를 한 번 훑어 판정하고, 높이 범위 10억을 약 30번의 판정으로 좁힙니다.',
        '추가 메모리가 필요 없고 나무를 정렬하지 않아도 됩니다.',
        '판정 식만 바꾸면 "~를 만족하는 최댓값·최솟값" 문제에 그대로 쓰는 일반적인 틀입니다.',
      ],
      cons: [
        '"답이 높을수록 가져가는 길이가 줄어든다"는 단조성을 알아채야 합니다.',
        '조건을 만족하는 마지막 값을 놓치지 않도록 lo = mid + 1, hi = mid - 1과 answer 저장을 짝지어야 합니다.',
        'Python은 나무 100만 그루를 30번 훑어 시간 제한(5초)에 비교적 가깝습니다.',
      ],
      whyThisRank:
        '답의 범위(0~10억)가 입력 크기보다 훨씬 크다는 것이 이분 탐색의 신호입니다. 높이 하나를 판정하는 비용이 나무 수 N뿐이라 가장 안전합니다.',
      code: BINARY,
      visualize: binarySearch,
    },
    {
      id: 'tree-cutting-sweep',
      name: '높은 나무부터 정렬해 훑기',
      rank: 'ALTERNATIVE',
      timeComplexity: 'O(N log N)',
      spaceComplexity: 'O(N)',
      verdict: '나무를 높은 순서로 세우고 위에서 k그루가 잘릴 때의 합을 식으로 풀어, 이분 탐색 없이 높이를 계산으로 구하는 풀이입니다.',
      pros: [
        '정렬 한 번과 한 번의 훑기뿐이라 판정을 여러 번 되풀이하지 않습니다.',
        '높이의 범위(10억)에 상관없이 나무 수 N만으로 시간이 정해집니다.',
      ],
      cons: [
        '잘린 길이가 H에 대해 직선 조각이라는 이 문제만의 성질에 기대서, 판정 함수를 갈아 끼우는 일반적인 틀로 쓸 수 없습니다.',
        '맨 끝의 땅(높이 0), 같은 높이 나무, 나누어떨어지지 않을 때의 내림 같은 경계를 직접 챙겨야 합니다.',
        '정렬한 복사본이 필요해 메모리를 N만큼 더 씁니다.',
      ],
      whyThisRank:
        '맞고 이론상 더 빠르지만, 경계 계산을 한 번 틀리면 답이 1씩 어긋납니다. 어떤 문제에도 쓰이는 이분 탐색 틀이 더 안전해서 정석 자리를 내줍니다.',
      code: SWEEP,
      visualize: sortedSweep,
    },
    {
      id: 'tree-cutting-linear',
      name: '높이를 1씩 낮추며 전부 잘라 보기',
      rank: 'TRAP',
      trap: 'slow',
      timeComplexity: 'O(maxH × N)',
      spaceComplexity: 'O(1)',
      verdict: '가장 높은 나무에서 톱을 1씩 낮추며 매번 모든 나무를 잘라 보는 풀이로, 답은 맞지만 최대 입력에서 끝나지 않습니다.',
      pros: ['코드가 짧고 문제 그대로라 이해하기 쉽습니다.', '높이가 작은 입력에서는 정확한 답을 냅니다.'],
      cons: [
        '높이가 최대 10억이면 톱을 10억 번까지 내릴 수 있습니다.',
        '내릴 때마다 나무 100만 그루를 다시 훑어 최악에 10¹⁵번쯤 계산합니다.',
      ],
      whyThisRank:
        '톱이 낮을수록 잘린 합이 늘어난다는 성질을 쓰지 않고 높이를 하나씩 확인합니다. 같은 판정을 이분 탐색으로 감싸기만 하면 정석 풀이가 됩니다.',
      code: LINEAR,
      visualize: stepDown,
    },
  ],
  checks: {
    cases: [
      { args: [7, [20, 15, 10, 17]], expected: 15 },
      { args: [M, TREES], expected: 36 },
      { args: [3, [10]], expected: 7 },
      { args: [10, [4, 6]], expected: 0 },
      { args: [6, [5, 5, 5]], expected: 3 },
      { args: [7, [10, 10]], expected: 6 },
      { args: [5, [0, 0, 5]], expected: 0 },
      { args: [1, [1_000_000_000]], expected: 999_999_999 },
      { args: [2_000_000_000, [1_000_000_000, 1_000_000_000]], expected: 0 },
    ],
    // 나무 1~8그루, 높이 0~30, M은 1 이상 높이 합 이하(합이 0이면 다시 뽑는다)
    random: (rand) => {
      for (;;) {
        const trees = Array.from({ length: 1 + Math.floor(rand() * 8) }, () => Math.floor(rand() * 31));
        const total = trees.reduce((a, b) => a + b, 0);
        if (total > 0) return [1 + Math.floor(rand() * total), trees];
      }
    },
  },
};

export default problem;

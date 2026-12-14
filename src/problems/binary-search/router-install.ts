// 공유기 설치(백준 2110): 정석 거리를 이분 탐색, 대안 건너뛰며 확인하는 이분 탐색, 함정 균등 간격 자리에 놓는 그리디를 움직인다.
// 장면은 위에 거리 눈금(lo, hi, mid, answer), 아래에 집 7채가 좌표대로 선 줄(집 번호, 놓인 공유기, 거리 화살표)이다.
// 거리 눈금과 집 줄은 같은 눈금자라서, 눈금의 d칸이 집 줄의 좌표 d만큼이다. 함정은 눈금 대신 균등 간격 자리(목표)를 집 줄 위에 띄운다.
import { axis } from '../../engine/layout.ts';
import type { Action, Item, ItemPatch, Problem, Rect, Scene, Tone, Verdict, Visualization } from '../../engine/model.ts';
import { StepRecorder } from '../../engine/recorder.ts';
import { KEYFRAME_TAIL, PHASE_GAP, STEP_TAIL, planStep } from '../../engine/timeline.ts';
import { josa, lines, ro, together } from '../shared.ts';

// 시각화 입력. 집 7채(입력 순서는 뒤섞임), 공유기 4개.
// 정답은 9, 42, 54, 71에 놓아 가장 가까운 거리 12. 균등 간격 그리디는 9와 71 사이 등분점 29.7, 50.3에 가까운 42와 48을 골라 42, 48이 6으로 붙는다.
const C = 4;
const HOUSES = [48, 9, 71, 54, 16, 63, 42];
const XS = [...HOUSES].sort((a, b) => a - b);
const N = XS.length;
const MIN = XS[0];
const MAX = XS[N - 1];
const SPAN = MAX - MIN;
const list = (xs: number[]) => xs.join(', ');
const one = (v: number) => String(Number(v.toFixed(1))); // 소수 한 자리(29.666… → 29.7)

// 거리 d를 놓고 왼쪽 집부터 d 이상 떨어진 집마다 놓았을 때 놓인 집 번호들(작은 쪽부터)
const placeAt = (d: number): number[] => {
  const routers = [0];
  for (let i = 1; i < N; i++) if (XS[i] - XS[routers[routers.length - 1]] >= d) routers.push(i);
  return routers;
};

// from번 집부터 target 이상인 첫 집을 이분 탐색으로 찾는다(없으면 N). 비교 횟수도 센다. 풀이 코드의 bisect와 같은 반복이다.
const firstAtLeast = (target: number, from: number) => {
  let [lo, hi, probes] = [from, N, 0];
  while (lo < hi) {
    const m = Math.floor((lo + hi) / 2);
    probes++;
    if (XS[m] < target) lo = m + 1;
    else hi = m;
  }
  return { index: lo, probes };
};

// 건너뛰기 풀이로 놓아 본 기록: 한 번 뛸 때마다 (직전 공유기, 목표 좌표, 찾은 집 번호, 비교 횟수). C개가 차면 멈춘다.
interface Jump { from: number; target: number; index: number; probes: number }
const jumpsAt = (d: number) => {
  const routers = [0];
  const jumps: Jump[] = [];
  while (routers.length < C) {
    const from = routers[routers.length - 1];
    const target = XS[from] + d;
    const { index, probes } = firstAtLeast(target, from + 1);
    jumps.push({ from, target, index, probes });
    if (index === N) break;
    routers.push(index);
  }
  return { routers, jumps, ok: routers.length >= C };
};

// 정답: 정석과 같은 이분 탐색(함정의 마지막 장면에서 정답을 보여 줄 때 쓴다)
function bestDistance(): number {
  let [lo, hi, answer] = [1, SPAN, 0];
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (placeAt(mid).length >= C) [answer, lo] = [mid, mid + 1];
    else hi = mid - 1;
  }
  return answer;
}
const BEST = bestDistance();
const BEST_ROUTERS = placeAt(BEST).slice(0, C);
const gapsOf = (routers: number[]) => routers.slice(1).map((r, k) => XS[r] - XS[routers[k]]);

/* ------------------------------------------------------------------ */
/* 풀이 코드와 마디마다 비출 줄                                          */
/* ------------------------------------------------------------------ */

const STD = {
  python: `def solution(c, houses):
    xs = sorted(houses)

    def can_place(d):
        count, last = 1, xs[0]  # 맨 앞 집에 하나 놓는다
        for x in xs[1:]:
            if x - last >= d:  # 앞 공유기와 d 이상 떨어진 집이면 놓는다
                count += 1
                last = x
        return count >= c

    lo, hi = 1, xs[-1] - xs[0]
    answer = 0
    while lo <= hi:
        mid = (lo + hi) // 2
        if can_place(mid):  # 거리 mid로 c개를 놓을 수 있다 → 더 넓게
            answer = mid
            lo = mid + 1
        else:  # 못 놓는다 → 더 좁게
            hi = mid - 1
    return answer`,
  javascript: `function solution(c, houses) {
  const xs = [...houses].sort((a, b) => a - b);

  const canPlace = (d) => {
    let count = 1;
    let last = xs[0]; // 맨 앞 집에 하나 놓는다
    for (let i = 1; i < xs.length; i++) {
      if (xs[i] - last >= d) { // 앞 공유기와 d 이상 떨어진 집이면 놓는다
        count++;
        last = xs[i];
      }
    }
    return count >= c;
  };

  let lo = 1;
  let hi = xs[xs.length - 1] - xs[0];
  let answer = 0;
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (canPlace(mid)) { // 거리 mid로 c개를 놓을 수 있다 → 더 넓게
      answer = mid;
      lo = mid + 1;
    } else { // 못 놓는다 → 더 좁게
      hi = mid - 1;
    }
  }
  return answer;
}`,
};
const STD_AT = {
  sort: lines(STD, ['xs = sorted(houses)'], ['const xs = [...houses]']),
  start: lines(STD, ['lo, hi = 1,', 'answer = 0'], ['let lo = 1', 'let hi = ', 'let answer = 0']),
  mid: lines(STD, ['while lo <= hi', 'mid = (lo + hi) // 2'], ['while (lo <= hi)', 'const mid = Math.floor']),
  // 첫 집에 놓고 훑는다. 두 번째 공유기부터는 count += 1, last = x도 돈다
  place: (more: boolean) => lines(STD,
    ['count, last = 1, xs[0]', 'for x in xs[1:]', 'if x - last >= d', ...(more ? ['count += 1', 'last = x'] : []), 'return count >= c'],
    ['let count = 1', 'let last = xs[0]', 'for (let i = 1', 'if (xs[i] - last >= d)', ...(more ? ['count++', 'last = xs[i]'] : []), 'return count >= c']),
  pass: lines(STD, ['if can_place(mid)', 'answer = mid', 'lo = mid + 1'], ['if (canPlace(mid))', 'answer = mid', 'lo = mid + 1']),
  fail: lines(STD, ['if can_place(mid)', 'else:', 'hi = mid - 1'], ['if (canPlace(mid))', '} else {', 'hi = mid - 1']),
  done: lines(STD, ['while lo <= hi', 'return answer'], ['while (lo <= hi)', 'return answer']),
};

const JUMP = {
  python: `from bisect import bisect_left

def solution(c, houses):
    xs = sorted(houses)
    n = len(xs)

    def can_place(d):
        count, i = 1, 0  # 맨 앞 집(i번)에 하나 놓는다
        while count < c:
            # xs[i] + d 이상인 첫 집으로 곧장 건너뛴다 (이분 탐색)
            i = bisect_left(xs, xs[i] + d, i + 1)
            if i == n:  # 그런 집이 없다
                return False
            count += 1
        return True

    lo, hi = 1, xs[-1] - xs[0]
    answer = 0
    while lo <= hi:
        mid = (lo + hi) // 2
        if can_place(mid):  # 거리 mid로 c개를 놓을 수 있다 → 더 넓게
            answer = mid
            lo = mid + 1
        else:  # 못 놓는다 → 더 좁게
            hi = mid - 1
    return answer`,
  javascript: `function solution(c, houses) {
  const xs = [...houses].sort((a, b) => a - b);
  const n = xs.length;

  // from번 집부터 target 이상인 첫 집 번호 (없으면 n)
  const firstAtLeast = (target, from) => {
    let lo = from;
    let hi = n;
    while (lo < hi) {
      const m = Math.floor((lo + hi) / 2);
      if (xs[m] < target) lo = m + 1;
      else hi = m;
    }
    return lo;
  };

  const canPlace = (d) => {
    let count = 1;
    let i = 0; // 맨 앞 집(i번)에 하나 놓는다
    while (count < c) {
      i = firstAtLeast(xs[i] + d, i + 1); // xs[i] + d 이상인 첫 집으로 곧장 건너뛴다
      if (i === n) return false; // 그런 집이 없다
      count++;
    }
    return true;
  };

  let lo = 1;
  let hi = xs[n - 1] - xs[0];
  let answer = 0;
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (canPlace(mid)) { // 거리 mid로 c개를 놓을 수 있다 → 더 넓게
      answer = mid;
      lo = mid + 1;
    } else { // 못 놓는다 → 더 좁게
      hi = mid - 1;
    }
  }
  return answer;
}`,
};
const JUMP_AT = {
  sort: lines(JUMP, ['xs = sorted(houses)'], ['const xs = [...houses]']),
  start: lines(JUMP, ['lo, hi = 1,', 'answer = 0'], ['let lo = 1', 'let hi = ', 'let answer = 0']),
  mid: lines(JUMP, ['while lo <= hi', 'mid = (lo + hi) // 2'], ['while (lo <= hi)', 'const mid = Math.floor']),
  // 건너뛰며 놓는다. 끝까지 놓았으면 return True, 건너뛸 집이 없었으면 if i == n과 return False가 돈다
  place: (ok: boolean) => lines(JUMP,
    ['count, i = 1, 0', 'while count < c', 'i = bisect_left(', 'if i == n', ...(ok ? ['count += 1', 'return True'] : ['return False'])],
    ['let count = 1', 'let i = 0', 'while (count < c)', 'i = firstAtLeast(', 'if (i === n)', ...(ok ? ['count++', 'return true'] : ['return false'])]),
  pass: lines(JUMP, ['if can_place(mid)', 'answer = mid', 'lo = mid + 1'], ['if (canPlace(mid))', 'answer = mid', 'lo = mid + 1']),
  fail: lines(JUMP, ['if can_place(mid)', 'else:', 'hi = mid - 1'], ['if (canPlace(mid))', '} else {', 'hi = mid - 1']),
  done: lines(JUMP, ['while lo <= hi', 'return answer'], ['while (lo <= hi)', 'return answer']),
};

const EVEN = {
  python: `# 주의: 양 끝에 놓고 균등 간격 자리에 가까운 집에 놓는 직관 풀이는 틀립니다
def solution(c, houses):
    xs = sorted(houses)
    n = len(xs)
    used = [False] * n
    used[0] = used[n - 1] = True  # 양 끝 집에 먼저 놓는다

    for k in range(1, c - 1):
        target = xs[0] + k * (xs[-1] - xs[0]) / (c - 1)  # 균등 간격 자리
        near = -1
        for i in range(n):
            if not used[i] and (near < 0 or abs(xs[i] - target) < abs(xs[near] - target)):
                near = i
        used[near] = True  # 그 자리에 가장 가까운 안 쓴 집에 놓는다

    spots = [x for x, u in zip(xs, used) if u]
    return min(b - a for a, b in zip(spots, spots[1:]))`,
  javascript: `// 주의: 양 끝에 놓고 균등 간격 자리에 가까운 집에 놓는 직관 풀이는 틀립니다
function solution(c, houses) {
  const xs = [...houses].sort((a, b) => a - b);
  const n = xs.length;
  const used = Array(n).fill(false);
  used[0] = used[n - 1] = true; // 양 끝 집에 먼저 놓는다

  for (let k = 1; k <= c - 2; k++) {
    const target = xs[0] + (k * (xs[n - 1] - xs[0])) / (c - 1); // 균등 간격 자리
    let near = -1;
    for (let i = 0; i < n; i++) {
      if (!used[i] && (near < 0 || Math.abs(xs[i] - target) < Math.abs(xs[near] - target))) near = i;
    }
    used[near] = true; // 그 자리에 가장 가까운 안 쓴 집에 놓는다
  }

  const spots = xs.filter((_, i) => used[i]);
  let gap = Infinity;
  for (let i = 1; i < spots.length; i++) gap = Math.min(gap, spots[i] - spots[i - 1]);
  return gap;
}`,
};
const EVEN_AT = {
  sort: lines(EVEN, ['xs = sorted(houses)'], ['const xs = [...houses]']),
  ends: lines(EVEN, ['used = [False] * n', 'used[0] = used[n - 1]'], ['const used = Array(n)', 'used[0] = used[n - 1]']),
  target: lines(EVEN, ['for k in range(1, c - 1)', 'target = xs[0]'], ['for (let k = 1', 'const target = xs[0]']),
  find: lines(EVEN, ['near = -1', 'for i in range(n)', 'if not used[i]'], ['let near = -1', 'for (let i = 0; i < n', 'if (!used[i]']),
  put: lines(EVEN, ['used[near] = True'], ['used[near] = true']),
  pick: lines(EVEN, ['for k in range(1, c - 1)', 'target = xs[0]', 'near = -1', 'for i in range(n)', 'if not used[i]', 'used[near] = True'], ['for (let k = 1', 'const target = xs[0]', 'let near = -1', 'for (let i = 0; i < n', 'if (!used[i]', 'used[near] = true']),
  gap: lines(EVEN, ['spots = [x for', 'return min('], ['const spots = xs.filter', 'let gap = Infinity', 'for (let i = 1; i < spots.length', 'gap = Math.min']),
  done: lines(EVEN, ['return min('], ['return gap']),
};

/* ------------------------------------------------------------------ */
/* 장면과 공용 동작                                                     */
/* ------------------------------------------------------------------ */

// 가로 720. 집 줄과 거리 눈금은 같은 눈금자(좌표 MIN ~ MAX가 x 80 ~ 620)다. 집 칸 36px, 좌표 간격 최소 6이 52px이라 겹치지 않는다.
// 거리 눈금(정석·대안만): answer 이름표 0~24 · lo, hi 30~54 · mid 이름표 62~88 · mid 선 88~118 · 구간 94~118(눈금선 106)
// 집 줄은 위쪽 높이 top에서 시작: 집 칸 36 · 바닥선 +40 · 집 번호 +46~+64 · 설명 글 +76~+102
const W = 720;
const AX = 80;
const AW = 540;
const hx = axis({ x: AX, w: AW, min: MIN, max: MAX }); // 집 좌표 → x
const dx = axis({ x: AX, w: AW, min: 0, max: SPAN }); // 거리 → x (눈금 d칸이 좌표 d만큼)
const CELL = 36;
const TW = 70;
const geom = (top: number) => ({
  house: (v: number): Rect => ({ x: hx(v) - CELL / 2, y: top, w: CELL, h: CELL }),
  label: (v: number): Rect => ({ x: hx(v) - CELL / 2, y: top + CELL + 10, w: CELL, h: 18 }),
  groundY: top + CELL + 4,
  calc: { x: 0, y: top + CELL + 40, w: W, h: 26 } as Rect,
  height: top + CELL + 72,
});
const SEARCH_TOP = 170;
const TARGET_TOP = 44;
const hid = (i: number) => `house:${i}`;
const nid = (i: number) => `no:${i}`;
const hids = (xs: number[]) => xs.map(hid);

function board(top: number, withSearch: boolean): Scene {
  const g = geom(top);
  const items: Item[] = [];
  const full = { x: 0, y: 0, w: W, h: g.height };
  if (withSearch) {
    items.push(
      { id: 'track', kind: 'line', rect: full, tone: 'trail', points: [[dx(1), 106], [dx(SPAN), 106]] },
      { id: 'axis:label', kind: 'text', rect: { x: 6, y: 94, w: 64, h: 24 }, tone: 'muted', text: '거리 눈금' },
    );
  }
  items.push({ id: 'ground', kind: 'line', rect: full, tone: 'trail', points: [[hx(MIN) - 30, g.groundY], [hx(MAX) + 30, g.groundY]] });
  // 입력 순서대로 놓되 이름은 정렬한 번호(rank)로 붙인다
  for (const x of HOUSES) {
    const rank = XS.indexOf(x);
    items.push({ id: hid(rank), kind: 'cell', rect: g.house(x), tone: 'plain', text: String(x) });
    items.push({ id: nid(rank), kind: 'text', rect: g.label(x), tone: 'muted', text: '' });
  }
  items.push({ id: 'calc', kind: 'text', rect: g.calc, text: `입력 순서: ${list(HOUSES)}` });
  return { width: W, height: g.height, items };
}

const wait = (ms: number): Action => ({ type: 'wait', ms });
const set = (id: string, patch: ItemPatch, pop = false): Action => ({ type: 'set', id, patch, ...(pop ? { pop } : {}) });
const paint = (id: string, tone: Tone) => set(id, { tone });
const calcTo = (text: string): Action => set('calc', { text });
const focus = (...ids: string[]): Action => ({ type: 'focus', ids });
const arrow = (from: string, to: string, verdict: Verdict, label: string): Action => ({ type: 'arrow', from, to, verdict, label });
const clear = (): Action[] => together([{ type: 'unfocus' }, { type: 'clearMarks' }]);
const allPlain = (): Action[] => Array.from({ length: N }, (_, i) => paint(hid(i), 'plain'));
// 처음이면 그 자리에 나타나고, 이미 있으면 미끄러져 옮겨 가며 글과 색을 바꾼다
const put = (rec: StepRecorder, { id, kind, ...patch }: Item): Action =>
  rec.has(id) ? { type: 'set', id, patch } : { type: 'add', item: { id, kind, ...patch } };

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

// 집 번호 매기기(정렬): 세 풀이가 같은 첫 단계를 쓴다
const sortActions = (): Action[] =>
  together([...XS.map((_, r) => set(nid(r), { text: `${r + 1}번` })), calcTo(`정렬한 좌표: ${list(XS)}`)]);
const SORT_CAPTION = '집 좌표가 뒤섞여 들어옵니다. 이웃한 집을 바로 알 수 있도록 왼쪽부터 오른쪽으로 정렬해 번호를 붙입니다.';

// 거리 눈금 도구(정석·대안). 탐색 구간 [l, r]은 거리 v를 [v - 0.5, v + 0.5] 칸으로 보고, lo는 구간 왼쪽 바깥, hi는 오른쪽 바깥에 붙인다
const searchRange = (l: number, r: number): Item[] => [
  { id: 'range', kind: 'zone', rect: { x: dx(l - 0.5), y: 94, w: dx(r + 0.5) - dx(l - 0.5), h: 24 } },
  { id: 'lo', kind: 'token', rect: { x: dx(l - 0.5) - TW, y: 30, w: TW, h: 24 }, tone: 'plain', text: `lo ${l}` },
  { id: 'hi', kind: 'token', rect: { x: dx(r + 0.5), y: 30, w: TW, h: 24 }, tone: 'plain', text: `hi ${r}` },
];
const answerLabel = (v: number): Item =>
  ({ id: 'answer', kind: 'token', rect: { x: dx(v) - 44, y: 0, w: 88, h: 24 }, tone: 'path', text: `answer ${v}` });
// 시험하는 거리 표시: 이름표와, 그 아래로 눈금까지 내려오는 선
const probeTo = (rec: StepRecorder, v: number, tone: Tone): Action[] => [
  put(rec, { id: 'probe', kind: 'token', rect: { x: dx(v) - 2, y: 88, w: 4, h: 30 }, tone }),
  put(rec, { id: 'probe:label', kind: 'token', rect: { x: dx(v) - 44, y: 62, w: 88, h: 26 }, tone, text: `mid ${v}` }),
];
// 탐색 구간을 줄이고 answer 이름표를 옮긴다
const narrow = (rec: StepRecorder, ok: boolean, lo: number, hi: number, answer: number) => {
  const [zone, loMark, hiMark] = searchRange(lo, hi);
  rec.do(...together([put(rec, zone), put(rec, ok ? loMark : hiMark), ...(ok ? [put(rec, answerLabel(answer))] : [])]));
};
const narrowed = (ok: boolean, mid: number, count: number, lo: number, hi: number) =>
  (ok
    ? `${count}개 ≥ ${C}개라 거리 ${josa(mid, '은', '는')} 됩니다. answer를 ${ro(mid)}, lo를 ${ro(lo)} 바꿉니다.`
    : `${count}개 < ${C}개라 거리 ${josa(mid, '은', '는')} 안 됩니다. hi를 ${ro(hi)} 줄입니다.`)
  + (lo > hi ? ' lo가 hi보다 커져 탐색이 끝납니다.' : '');
// 탐색이 끝난 뒤: 구간 표시를 걷고 답으로 놓은 공유기 C개와 그 사이 거리를 보여 준다
const crown = (rec: StepRecorder, routers: number[]) => {
  const gaps = gapsOf(routers);
  rec.do(...together([
    { type: 'remove', id: 'range' },
    { type: 'remove', id: 'probe' },
    { type: 'remove', id: 'probe:label' },
    paint('lo', 'muted'),
    paint('hi', 'muted'),
    ...routers.map((r) => paint(hid(r), 'path')),
    ...gaps.map((g, k) => arrow(hid(routers[k]), hid(routers[k + 1]), 'good', `거리 ${g}`)),
    calcTo(`이웃한 거리 ${list(gaps)} 중 가장 작은 값 = ${Math.min(...gaps)}`),
  ]));
};
const crownCaption = (routers: number[], answer: number, failed: boolean) =>
  `거리 ${ro(answer)} 놓은 공유기 ${C}개입니다. 이웃한 거리는 ${list(gapsOf(routers))}이고 가장 가까운 거리가 답 ${answer}입니다.`
  + (failed ? ` 거리 ${josa(answer + 1, '은', '는')} 앞에서 놓을 수 없는 것으로 확인했습니다.` : '');

/* ------------------------------------------------------------------ */
/* 정석 거리를 이분 탐색: 가운데 고르기 → 공유기 놓기 → 범위 줄이기          */
/* ------------------------------------------------------------------ */

function binarySearch(): Visualization {
  const rec = new StepRecorder(board(SEARCH_TOP, true));
  let [lo, hi, answer] = [1, SPAN, 0];
  let work = 0;
  const st: Record<string, string | number> = { xs: '-', lo: '-', hi: '-', mid: '-', count: '-', last: '-', answer: '-' };
  // 변수와 일의 양은 단계가 끝났을 때의 값이다
  const meta = () => ({ work, variables: { ...st } });
  const failed: number[] = [];

  st.xs = `[${list(XS)}]`;
  rec.step({ title: '집을 좌표 순서로 정렬', codeHighlights: STD_AT.sort, ...meta() });
  rec.phase('정렬', SORT_CAPTION);
  rec.do(...sortActions());

  Object.assign(st, { lo, hi, answer });
  rec.step({ title: `거리의 범위 1 ~ ${SPAN}`, codeHighlights: STD_AT.start, ...meta() });
  rec.phase('범위 정하기', `이웃한 두 공유기 사이 거리는 작아도 1, 커도 맨 끝 두 집 사이의 ${SPAN}입니다. 답은 이 안에 있습니다.`);
  rec.do(...together([...searchRange(lo, hi).map((it) => put(rec, it)), calcTo(`거리의 범위 1 ~ ${SPAN}`)]));

  while (lo <= hi) {
    const [l, r] = [lo, hi];
    const mid = Math.floor((lo + hi) / 2);
    const routers = placeAt(mid);
    const count = routers.length;
    const ok = count >= C;
    if (ok) [answer, lo] = [mid, mid + 1];
    else hi = mid - 1;
    if (!ok) failed.push(mid);
    work += N - 1;
    Object.assign(st, { lo, hi, mid, count, last: XS[routers[count - 1]], answer });
    rec.step({ title: `거리 ${mid}: ${ok ? '놓을 수 있음, 더 넓게' : '못 놓음, 더 좁게'}`, codeHighlights: ok ? STD_AT.pass : STD_AT.fail, ...meta() });

    rec.phase('가운데 고르기', `mid = ⌊(${l} + ${r}) ÷ 2⌋ = ${mid}입니다. 공유기 ${C}개를 ${mid} 이상 띄울 수 있을까요?`, STD_AT.mid);
    rec.do(...together([...probeTo(rec, mid, 'current'), calcTo(`거리 ${mid} 이상으로 ${C}개를 놓을 수 있을까?`)]));

    rec.phase('공유기 놓기', `${XS[0]}에 먼저 놓고, 앞 공유기와 ${mid} 이상 떨어진 집마다 놓습니다(가까운 집은 주황). 모두 ${count}개를 놓았습니다.`, STD_AT.place(count > 1));
    rec.do(...together([paint(hid(0), 'chosen'), calcTo(`맨 왼쪽 집 ${XS[0]}에 먼저 놓음 · 설치 1개`)]));
    routers.slice(1).forEach((cur, k) => {
      const prev = routers[k];
      const skipped = Array.from({ length: cur - prev - 1 }, (_, i) => prev + 1 + i);
      rec.do(...together([
        arrow(hid(prev), hid(cur), 'good', `거리 ${XS[cur] - XS[prev]}`),
        paint(hid(cur), 'chosen'),
        ...skipped.map((i) => paint(hid(i), 'bad')),
        calcTo(`설치 ${k + 2}개 · 마지막 공유기 ${XS[cur]}`),
      ]));
    });
    const tail = Array.from({ length: N - 1 - routers[count - 1] }, (_, i) => routers[count - 1] + 1 + i);
    if (tail.length) rec.do(...together([...tail.map((i) => paint(hid(i), 'bad')), calcTo(`설치 ${count}개 · 남은 집은 모두 너무 가까움`)]));

    rec.phase('범위 줄이기', narrowed(ok, mid, count, lo, hi), ok ? STD_AT.pass : STD_AT.fail);
    narrow(rec, ok, lo, hi, answer);
    rec.do(...together([...clear(), ...allPlain(), calcTo(ok ? `설치 ${count}개 ≥ ${C}개 → 거리 ${josa(mid, '은', '는')} 가능` : `설치 ${count}개 < ${C}개 → 거리 ${josa(mid, '은', '는')} 불가능`)]));
  }

  const routers = BEST_ROUTERS;
  Object.assign(st, { mid: '-', count: C, last: XS[routers[C - 1]] });
  rec.step({ title: `가장 인접한 거리의 최댓값 ${answer}`, codeHighlights: STD_AT.done, ...meta(), answer, isKeyframe: true });
  rec.phase('정답', crownCaption(routers, answer, failed.includes(answer + 1)));
  crown(rec, routers);
  return paced(rec.finish());
}

/* ------------------------------------------------------------------ */
/* 대안 건너뛰며 확인하는 이분 탐색: 가운데 고르기 → 건너뛰며 놓기 → 범위 줄이기 */
/* ------------------------------------------------------------------ */

function jumpSearch(): Visualization {
  const rec = new StepRecorder(board(SEARCH_TOP, true));
  let [lo, hi, answer] = [1, SPAN, 0];
  let work = 0;
  const st: Record<string, string | number> = { xs: '-', lo: '-', hi: '-', mid: '-', count: '-', i: '-', answer: '-' };
  const meta = () => ({ work, variables: { ...st } });
  const failed: number[] = [];

  st.xs = `[${list(XS)}]`;
  rec.step({ title: '집을 좌표 순서로 정렬', codeHighlights: JUMP_AT.sort, ...meta() });
  rec.phase('정렬', SORT_CAPTION);
  rec.do(...sortActions());

  Object.assign(st, { lo, hi, answer });
  rec.step({ title: `거리의 범위 1 ~ ${SPAN}`, codeHighlights: JUMP_AT.start, ...meta() });
  rec.phase('범위 정하기', `이웃한 두 공유기 사이 거리는 작아도 1, 커도 맨 끝 두 집 사이의 ${SPAN}입니다. 정석과 같은 범위에서 시작합니다.`);
  rec.do(...together([...searchRange(lo, hi).map((it) => put(rec, it)), calcTo(`거리의 범위 1 ~ ${SPAN}`)]));

  while (lo <= hi) {
    const [l, r] = [lo, hi];
    const mid = Math.floor((lo + hi) / 2);
    const { routers, jumps, ok } = jumpsAt(mid);
    const count = routers.length;
    const probes = jumps.reduce((a, j) => a + j.probes, 0);
    if (ok) [answer, lo] = [mid, mid + 1];
    else hi = mid - 1;
    if (!ok) failed.push(mid);
    work += probes;
    Object.assign(st, { lo, hi, mid, count, i: routers[count - 1], answer });
    rec.step({ title: `거리 ${mid}: ${ok ? '놓을 수 있음, 더 넓게' : '못 놓음, 더 좁게'}`, codeHighlights: ok ? JUMP_AT.pass : JUMP_AT.fail, ...meta() });

    rec.phase('가운데 고르기', `mid = ⌊(${l} + ${r}) ÷ 2⌋ = ${mid}입니다. 공유기 ${C}개를 ${mid} 이상 띄울 수 있을까요?`, JUMP_AT.mid);
    rec.do(...together([...probeTo(rec, mid, 'current'), calcTo(`거리 ${mid} 이상으로 ${C}개를 놓을 수 있을까?`)]));

    rec.phase('건너뛰며 놓기', `집을 하나씩 안 보고 이분 탐색으로 "${mid} 이상 떨어진 첫 집"에 곧장 건너뜁니다(안 본 집은 흐리게). 비교 ${probes}번에 ${count}개를 놓았습니다.`, JUMP_AT.place(ok));
    rec.do(...together([paint(hid(0), 'chosen'), calcTo(`맨 왼쪽 집 ${XS[0]}에 먼저 놓음 · 설치 1개`)]));
    jumps.forEach((j, k) => {
      const placed = routers.slice(0, k + 1);
      if (j.index === N) {
        rec.do(...together([focus(...hids(placed)), calcTo(`${XS[j.from]} + ${mid} = ${j.target} 이상인 집이 없음 (비교 ${j.probes}번)`)]));
        return;
      }
      rec.do(...together([
        focus(...hids([...placed, j.index])),
        arrow(hid(j.from), hid(j.index), 'good', `${j.target} 이상`),
        paint(hid(j.index), 'chosen'),
        calcTo(`${XS[j.from]} + ${mid} = ${j.target} 이상인 첫 집은 ${XS[j.index]} (비교 ${j.probes}번)`),
      ]));
    });

    rec.phase('범위 줄이기', narrowed(ok, mid, count, lo, hi), ok ? JUMP_AT.pass : JUMP_AT.fail);
    narrow(rec, ok, lo, hi, answer);
    rec.do(...together([...clear(), ...allPlain(), calcTo(ok ? `설치 ${count}개 ≥ ${C}개 → 거리 ${josa(mid, '은', '는')} 가능` : `설치 ${count}개 < ${C}개 → 거리 ${josa(mid, '은', '는')} 불가능`)]));
  }

  const routers = BEST_ROUTERS;
  Object.assign(st, { mid: '-', count: C, i: routers[C - 1] });
  rec.step({ title: `가장 인접한 거리의 최댓값 ${answer}`, codeHighlights: JUMP_AT.done, ...meta(), answer, isKeyframe: true });
  rec.phase('정답', crownCaption(routers, answer, failed.includes(answer + 1)));
  crown(rec, routers);
  return paced(rec.finish());
}

/* ------------------------------------------------------------------ */
/* 함정 균등 간격 그리디: 양 끝 놓기 → (등분점 구하기 → 가까운 집 찾기 → 놓기) → 거리 재기 → 정답과 비교 */
/* ------------------------------------------------------------------ */

// 함정 풀이를 코드와 같은 순서·같은 계산으로 돌려 본 기록(점마다 안 쓴 집, 고른 집)
function evenRun() {
  const used = Array<boolean>(N).fill(false);
  used[0] = used[N - 1] = true;
  const picks: { k: number; target: number; unused: number[]; near: number }[] = [];
  for (let k = 1; k <= C - 2; k++) {
    const target = XS[0] + (k * SPAN) / (C - 1);
    const unused = Array.from({ length: N }, (_, i) => i).filter((i) => !used[i]);
    let near = -1;
    for (const i of unused) if (near < 0 || Math.abs(XS[i] - target) < Math.abs(XS[near] - target)) near = i;
    used[near] = true;
    picks.push({ k, target, unused, near });
  }
  const spots = Array.from({ length: N }, (_, i) => i).filter((i) => used[i]);
  return { picks, spots, gap: Math.min(...gapsOf(spots)) };
}

function evenSpacing(): Visualization {
  const rec = new StepRecorder(board(TARGET_TOP, false));
  const run = evenRun();
  const tid = (k: number) => `target:${k}`;
  let work = 0;
  const st: Record<string, string | number> = { xs: '-', k: '-', target: '-', near: '-', '놓은 집': '-' };
  const meta = () => ({ work, variables: { ...st } });
  const placed: number[] = [];

  st.xs = `[${list(XS)}]`;
  rec.step({ title: '집을 좌표 순서로 정렬', codeHighlights: EVEN_AT.sort, ...meta() });
  rec.phase('정렬', SORT_CAPTION);
  rec.do(...sortActions());

  placed.push(0, N - 1);
  st['놓은 집'] = list(placed.map((i) => XS[i]));
  rec.step({ title: `양 끝 집 ${XS[0]}, ${XS[N - 1]}에 먼저 놓기`, codeHighlights: EVEN_AT.ends, ...meta() });
  rec.phase('양 끝 놓기', `가장 멀리 떨어진 맨 왼쪽 집 ${josa(XS[0], '과', '와')} 맨 오른쪽 집 ${XS[N - 1]}에 공유기를 먼저 놓습니다.`);
  rec.do(...together([paint(hid(0), 'chosen'), paint(hid(N - 1), 'chosen'), calcTo(`양 끝 ${XS[0]}, ${XS[N - 1]}에 설치 · 남은 공유기 ${C - 2}개`)]));

  for (const { k, target, unused, near } of run.picks) {
    const dist = Math.abs(XS[near] - target);
    work += unused.length;
    st.k = k;
    st.target = one(target);
    st.near = XS[near];
    placed.push(near);
    st['놓은 집'] = list(placed.map((i) => XS[i]).sort((a, b) => a - b));
    rec.step({ title: `${k}번째 등분점 ${one(target)} → 가장 가까운 집 ${XS[near]}`, codeHighlights: EVEN_AT.pick, ...meta() });

    rec.phase('등분점 구하기', `${k}번째 공유기는 ${josa(XS[0], '과', '와')} ${XS[N - 1]} 사이를 ${C - 1}등분한 자리 ${XS[0]} + ${k} × ${SPAN} ÷ ${C - 1} = ${one(target)}에 놓으려 합니다.`, EVEN_AT.target);
    rec.do(...together([
      { type: 'add', item: { id: tid(k), kind: 'token', rect: { x: hx(target) - 28, y: 0, w: 56, h: 26 }, tone: 'queued', text: one(target) } },
      calcTo(`${k}번째 등분점 = ${one(target)}`),
    ]));

    rec.phase('가까운 집 찾기', `등분점 ${one(target)}에서 아직 안 쓴 집 ${unused.length}곳까지 거리를 재 봅니다. 가장 가까운 집은 ${XS[near]}(거리 ${one(dist)})입니다.`, EVEN_AT.find);
    rec.do(...together([focus(tid(k), ...hids(unused)), calcTo(`안 쓴 집 ${list(unused.map((i) => XS[i]))}까지 거리를 잼`)]), arrow(tid(k), hid(near), 'good', `거리 ${one(dist)}`));

    rec.phase('놓기', `${XS[near]}에 놓습니다. 이 집은 이제 안 쓴 집이 아닙니다.`, EVEN_AT.put);
    rec.do(...together([paint(hid(near), 'chosen'), paint(tid(k), 'muted'), ...clear(), calcTo(`놓은 집: ${st['놓은 집']}`)]));
  }

  // 놓은 공유기 사이 거리 중 가장 작은 값이 그리디의 답이다
  const { spots } = run;
  const gaps = gapsOf(spots);
  const at = gaps.indexOf(run.gap);
  const [a, b] = [spots[at], spots[at + 1]];
  work += gaps.length;
  Object.assign(st, { k: '-', target: '-', near: '-', '놓은 집': list(spots.map((i) => XS[i])) });
  rec.step({ title: `놓은 공유기 ${list(spots.map((i) => XS[i]))} 사이 거리 재기`, codeHighlights: EVEN_AT.gap, ...meta() });
  rec.phase('거리 재기', `이웃한 공유기 사이 거리는 ${list(gaps)}입니다. 가장 가까운 ${josa(XS[a], '과', '와')} ${XS[b]}의 거리 ${josa(run.gap, '이', '가')} 그리디의 답입니다.`, EVEN_AT.gap);
  rec.do(...together([
    ...gaps.map((gp, i) => arrow(hid(spots[i]), hid(spots[i + 1]), i === at ? 'bad' : 'good', `거리 ${gp}`)),
    paint(hid(a), 'bad'),
    paint(hid(b), 'bad'),
    calcTo(`그리디: 이웃한 거리 ${list(gaps)} 중 가장 작은 값 = ${run.gap}`),
  ]));

  // 정답과 나란히: 정답 위치는 초록, 그리디가 더 고른 집은 주황으로 남긴다
  const bestGaps = gapsOf(BEST_ROUTERS);
  const tone = (i: number): Tone => (BEST_ROUTERS.includes(i) ? 'good' : spots.includes(i) ? 'bad' : 'plain');
  rec.step({ title: `그리디 답 ${run.gap}, 정답은 ${BEST}`, codeHighlights: EVEN_AT.done, ...meta(), answer: run.gap, isKeyframe: true });
  rec.phase('정답과 비교', `공유기를 ${list(BEST_ROUTERS.map((i) => XS[i]))}에 놓으면 이웃한 거리 ${list(bestGaps)} 중 가장 작은 값이 ${BEST}입니다. 그리디는 ${josa(XS[a], '과', '와')} ${josa(XS[b], '이', '가')} 붙는 것을 막지 못해 ${BEST - run.gap}만큼 손해를 봅니다.`);
  rec.do(...together([
    { type: 'clearMarks' },
    ...Array.from({ length: N }, (_, i) => paint(hid(i), tone(i))),
    ...bestGaps.map((gp, i) => arrow(hid(BEST_ROUTERS[i]), hid(BEST_ROUTERS[i + 1]), 'good', `거리 ${gp}`)),
    calcTo(`그리디 ${run.gap} < 정답 ${BEST}`),
  ]));
  return paced(rec.finish());
}

/* ------------------------------------------------------------------ */
/* 문제                                                                 */
/* ------------------------------------------------------------------ */

const problem: Problem = {
  id: 'router-install',
  title: '공유기 설치',
  level: 'G4',
  category: 'binary-search',
  sourceUrl: 'https://www.acmicpc.net/problem/2110',
  description: {
    summary:
      '수직선 위에 집이 여러 채 있고 집마다 좌표가 다릅니다(입력 순서는 정렬되어 있지 않을 수 있습니다). 이 중 C채에 공유기를 한 대씩 설치하려 합니다. 이웃한 두 공유기 사이 거리 가운데 가장 짧은 거리를 최대한 길게 만들도록 설치할 때, 그 거리를 구합니다. 코드는 입력을 읽은 뒤 부르는 solution 함수만 보여 줍니다. 백준에 낼 때는 입력 읽기와 출력을 붙여 주세요.',
    rules: [
      '입력은 첫 줄에 집의 수 N과 공유기의 수 C, 다음 N줄에 집의 좌표 xi(정렬되어 있지 않을 수 있음)',
      '집의 수 N은 2 이상 200,000 이하, 공유기의 수 C는 2 이상 N 이하',
      '좌표 xi는 0 이상 1,000,000,000 이하의 정수이고 서로 다름',
      '한 집에는 공유기를 하나만 설치할 수 있음',
      '출력은 가장 인접한 두 공유기 사이의 거리의 최댓값',
      '시간 제한 2초, 메모리 제한 128MB',
    ],
    examples: [{ input: '5 3\n1\n2\n8\n4\n9', output: '3' }],
  },
  keyIntuitions: [
    '공유기를 놓는 모든 경우를 따지면 너무 많습니다. 양 끝에 먼저 놓고 균등 간격 자리에 가까운 집을 고르는 직관도, 고른 집이 서로 붙어 버려 틀립니다.',
    '질문을 뒤집어 "가장 가까운 거리를 d 이상으로 C개를 놓을 수 있나?"를 묻습니다. 정렬한 뒤 맨 왼쪽 집부터 앞 공유기와 d 이상 떨어진 집마다 놓으면 가장 많이 놓을 수 있어서, 판정은 집을 한 번 훑으면 끝납니다.',
    'd가 커질수록 놓기 어려워지는 한쪽 방향이라서, 놓을 수 있는 가장 큰 d를 이분 탐색합니다. 정렬 O(N log N)에 판정 O(N)을 좌표 범위의 log(약 30)번 하면 최대 입력도 순식간입니다.',
  ],
  demo: { input: [C, HOUSES], label: `C = ${C}, 집 좌표 = [${list(HOUSES)}]` },
  workUnit: '집을 비교한 횟수',
  approaches: [
    {
      id: 'router-binary',
      name: '거리를 이분 탐색',
      rank: 'BEST',
      timeComplexity: 'O(N log N + N log X)',
      spaceComplexity: 'O(N)',
      verdict: '거리 d를 이분 탐색하고, d마다 왼쪽 집부터 d 이상 떨어진 집에 차례로 놓아 보며 C개가 되는지 확인하는 풀이입니다.',
      pros: [
        '판정이 "앞 공유기와 d 이상 떨어졌나?" 한 번의 훑기라 코드가 짧고 틀릴 곳이 적습니다.',
        '확인 횟수가 log₂(좌표 범위) ≈ 30번이라 집 20만 채도 판정 600만 번 남짓이면 끝납니다.',
        '맨 왼쪽 집부터 되도록 일찍 놓는 것이 가장 많이 놓는 방법이라서, 판정이 정확합니다.',
      ],
      cons: [
        '"d를 정해 놓고 놓을 수 있나?"로 질문을 뒤집는 발상이 필요합니다.',
        '입력이 정렬되어 있다는 보장이 없어 먼저 정렬해야 하고, C개가 넘게 놓여도 통과(count >= c)임을 놓치기 쉽습니다.',
      ],
      whyThisRank:
        '거리가 커질수록 놓기 어려워지는 단조성이 있어 최대 거리를 이분 탐색할 수 있고, 판정은 집을 한 번 훑는 그리디라 가장 단순하고 안전합니다.',
      code: STD,
      visualize: binarySearch,
    },
    {
      id: 'router-jump',
      name: '건너뛰며 확인하는 이분 탐색',
      rank: 'ALTERNATIVE',
      timeComplexity: 'O(N log N + C log N log X)',
      spaceComplexity: 'O(N)',
      verdict: '같은 이분 탐색이지만 판정할 때 집을 하나씩 보지 않고, 공유기마다 "앞 공유기 + d 이상인 첫 집"을 이분 탐색으로 곧장 찾아 건너뜁니다.',
      pros: [
        'C가 작으면 판정이 집 수 N이 아니라 C번의 이분 탐색(C log N)이라, 집이 20만 채여도 훨씬 적게 비교합니다.',
        '공유기를 C개 놓으면 바로 멈춰 남은 집을 볼 필요가 없습니다.',
      ],
      cons: [
        'C가 N에 가까우면 공유기마다 이분 탐색을 해서 오히려 정석보다 비교가 늘어납니다(그림의 7채, 4개도 그렇습니다).',
        '이분 탐색 안에 이분 탐색이 들어가 코드가 더 길고, 경계(건너뛸 집이 없는 경우)를 하나 더 챙겨야 합니다.',
      ],
      whyThisRank:
        '답은 정석과 같고 C가 작을 때는 빠르지만, 정석의 한 번 훑기도 이미 충분히 빨라서 얻는 것이 적습니다. 코드가 복잡해지는 만큼 대안입니다.',
      code: JUMP,
      visualize: jumpSearch,
    },
    {
      id: 'router-even',
      name: '균등 간격 자리에 놓기',
      rank: 'TRAP',
      trap: 'wrong',
      timeComplexity: 'O(N log N + N × C)',
      spaceComplexity: 'O(N)',
      verdict: '양 끝 집에 먼저 놓고 남은 공유기를 균등 간격 자리에 가장 가까운 집에 놓는 직관 풀이로, 빠르지만 가까운 집이 붙어 정답을 놓칩니다.',
      pros: [
        '이분 탐색 없이 정렬과 몇 번의 훑기뿐이라 코드가 짧고 빠릅니다.',
        '공유기를 2개만 놓는 경우(C = 2)는 양 끝에 놓는 것이 정답이라 맞습니다.',
      ],
      cons: [
        '집이 균등하게 있지 않으면 등분점에 가까운 집이 서로 붙어서, 가장 가까운 거리가 정답보다 작아집니다.',
        '그림의 7채에서는 등분점 29.7, 50.3에 가까운 42와 48을 골라 거리 6에 그치지만, 정답은 9, 42, 54, 71에 놓은 12입니다.',
      ],
      whyThisRank:
        '공유기끼리의 거리가 아니라 "등분점과의 거리"를 줄이는 방법이라, 목표(가장 가까운 거리를 최대로)와 다릅니다. "d 이상으로 놓을 수 있나?"를 묻는 이분 탐색이 필요합니다.',
      code: EVEN,
      visualize: evenSpacing,
    },
  ],
  checks: {
    cases: [
      { args: [3, [1, 2, 8, 4, 9]], expected: 3 },
      { args: [2, [7, 3]], expected: 4 },
      { args: [2, [5, 1, 9]], expected: 8 },
      { args: [3, [1, 2, 3]], expected: 1 },
      { args: [4, [10, 1, 5, 3]], expected: 2 },
      { args: [2, [0, 1000000000]], expected: 1000000000 },
      { args: [3, [1, 500000000, 0, 1000000000]], expected: 500000000 },
      { args: [C, HOUSES], expected: 12 },
    ],
    // 집 2~8채, 서로 다른 좌표 0~40(순서는 뒤섞음), 공유기는 2개 ~ 집 수만큼
    random: (rand) => {
      const n = 2 + Math.floor(rand() * 7);
      const pool = Array.from({ length: 41 }, (_, i) => i);
      const houses = Array.from({ length: n }, () => pool.splice(Math.floor(rand() * pool.length), 1)[0]);
      return [2 + Math.floor(rand() * (n - 1)), houses];
    },
  },
};

export default problem;

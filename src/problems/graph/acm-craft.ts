// ACM Craft(백준 1005): 정석 위상 정렬 + DP, 대안 목표에서 거꾸로 재귀 + 메모, 함정 가장 빨리 끝나는 선행 건물만 기다리기를 움직인다.
// 세 풀이는 같은 건물 8개 지도에서 돈다. 선(규칙)은 왼쪽 건물을 다 지어야 오른쪽 건물을 지을 수 있다는 뜻이다.
// 정석과 함정은 큐를, 대안은 호출 스택을 위 줄에 두고, 건물 칸 아래 글에 선행 건물 수·시작 가능 시각·완성 시각을 적는다.
import { around } from '../../engine/layout.ts';
import { Lane, type LaneOptions } from '../../engine/lane.ts';
import type { Action, Item, ItemPatch, Point, Problem, Rect, Scene, Tone, Verdict, Visualization } from '../../engine/model.ts';
import { StepRecorder } from '../../engine/recorder.ts';
import { KEYFRAME_TAIL, PHASE_GAP, STEP_TAIL, planStep } from '../../engine/timeline.ts';
import { josa, lines, ro, together } from '../shared.ts';

type Rule = [number, number];

// 시각화 입력: 원문 예제 1의 둘째 케이스. 7번은 5번(38)과 6번(18)이 모두 끝나야 시작하므로 39,
// 가장 빨리 끝나는 6번만 기다리는 함정은 18에 시작해 19라고 답한다.
const TIMES = [10, 20, 1, 5, 8, 7, 1, 43];
const RULES: Rule[] = [[1, 2], [1, 3], [2, 4], [2, 5], [3, 6], [5, 7], [6, 7], [7, 8]];
const GOAL = 7;
const N = TIMES.length;
const INF = Infinity;

const SUCC: { to: number; edge: number }[][] = Array.from({ length: N + 1 }, () => []);
const BEFORE: number[][] = Array.from({ length: N + 1 }, () => []);
const INDEG = Array<number>(N + 1).fill(0);
RULES.forEach(([x, y], edge) => {
  SUCC[x].push({ to: y, edge });
  BEFORE[y].push(x);
  INDEG[y]++;
});
const ALL = Array.from({ length: N }, (_, i) => i + 1);
const num = (n: number) => (n === INF ? '∞' : String(n));
const list = (xs: number[]) => `[${xs.slice(1).map(num).join(', ')}]`;
const bldgs = (xs: number[]) => xs.map((v) => `${v}번`).join(', ');
const edgeOf = (a: number, b: number) => RULES.findIndex(([x, y]) => x === a && y === b);

// 정답(모든 선행 건물 중 가장 늦게 끝나는 것을 기다림). 함정의 마지막 단계에서 나란히 보인다.
const TRUTH = (() => {
  const memo: number[] = [];
  const go = (v: number): number => (memo[v] ??= TIMES[v - 1] + Math.max(0, ...BEFORE[v].map(go)));
  return go(GOAL);
})();

/* ------------------------------------------------------------------ */
/* 풀이 코드와 마디마다 비출 줄                                          */
/* ------------------------------------------------------------------ */

const TOPO = {
  python: `from collections import deque

def solution(times, rules, w):
    n = len(times)
    graph = [[] for _ in range(n + 1)]
    indeg = [0] * (n + 1)  # 아직 끝나지 않은 선행 건물 수
    for x, y in rules:
        graph[x].append(y)
        indeg[y] += 1

    ready = [0] * (n + 1)   # 시작할 수 있는 시각
    finish = [0] * (n + 1)  # 완성 시각
    queue = deque(v for v in range(1, n + 1) if indeg[v] == 0)

    while queue:
        u = queue.popleft()
        finish[u] = ready[u] + times[u - 1]
        for v in graph[u]:
            ready[v] = max(ready[v], finish[u])  # 가장 늦게 끝나는 선행 건물을 기다립니다
            indeg[v] -= 1
            if indeg[v] == 0:
                queue.append(v)

    return finish[w]`,
  javascript: `function solution(times, rules, w) {
  const n = times.length;
  const graph = Array.from({ length: n + 1 }, () => []);
  const indeg = Array(n + 1).fill(0); // 아직 끝나지 않은 선행 건물 수
  for (const [x, y] of rules) {
    graph[x].push(y);
    indeg[y]++;
  }

  const ready = Array(n + 1).fill(0);  // 시작할 수 있는 시각
  const finish = Array(n + 1).fill(0); // 완성 시각
  const queue = [];
  let head = 0;
  for (let v = 1; v <= n; v++) {
    if (indeg[v] === 0) queue.push(v);
  }

  while (head < queue.length) {
    const u = queue[head++];
    finish[u] = ready[u] + times[u - 1];
    for (const v of graph[u]) {
      ready[v] = Math.max(ready[v], finish[u]); // 가장 늦게 끝나는 선행 건물을 기다립니다
      indeg[v]--;
      if (indeg[v] === 0) {
        queue.push(v);
      }
    }
  }

  return finish[w];
}`,
};
const TOPO_AT = {
  count: lines(TOPO, ['for x, y in rules:', 'graph[x].append(y)', 'indeg[y] += 1', 'ready = [0]', 'finish = [0]'], ['for (const [x, y] of rules)', 'graph[x].push(y)', 'indeg[y]++', 'const ready = Array', 'const finish = Array']),
  enqueue: lines(TOPO, ['queue = deque('], ['const queue = []', 'for (let v = 1', '    if (indeg[v] === 0) queue.push(v)']),
  pop: lines(TOPO, ['while queue:', 'u = queue.popleft()'], ['while (head < queue.length)', 'const u = queue[head++]']),
  finish: lines(TOPO, ['finish[u] = ready[u] + times[u - 1]'], ['finish[u] = ready[u] + times[u - 1]']),
  look: lines(TOPO, ['for v in graph[u]:', 'ready[v] = max(ready[v], finish[u])', 'indeg[v] -= 1'], ['for (const v of graph[u])', 'ready[v] = Math.max(ready[v], finish[u])', 'indeg[v]--']),
  push: lines(TOPO, ['if indeg[v] == 0:', 'queue.append(v)'], ['      if (indeg[v] === 0) {', '        queue.push(v);']),
  done: lines(TOPO, ['return finish[w]'], ['return finish[w]']),
};

const MEMO = {
  python: `import sys

def solution(times, rules, w):
    sys.setrecursionlimit(10_000)  # 건물 1000개가 한 줄이면 재귀가 1000겹까지 깊어집니다
    n = len(times)
    before = [[] for _ in range(n + 1)]  # before[y] = y의 선행 건물들
    for x, y in rules:
        before[y].append(x)

    memo = [-1] * (n + 1)  # 완성 시각 (-1이면 아직 모름)

    def finish(v):
        if memo[v] >= 0:
            return memo[v]  # 이미 구했으면 그대로 돌려줍니다
        start = 0
        for u in before[v]:
            start = max(start, finish(u))  # 가장 늦게 끝나는 선행 건물을 기다립니다
        memo[v] = start + times[v - 1]
        return memo[v]

    return finish(w)`,
  javascript: `function solution(times, rules, w) {
  const n = times.length;
  const before = Array.from({ length: n + 1 }, () => []); // before[y] = y의 선행 건물들
  for (const [x, y] of rules) {
    before[y].push(x);
  }

  const memo = Array(n + 1).fill(-1); // 완성 시각 (-1이면 아직 모름)

  function finish(v) {
    if (memo[v] >= 0) return memo[v]; // 이미 구했으면 그대로 돌려줍니다
    let start = 0;
    for (const u of before[v]) {
      start = Math.max(start, finish(u)); // 가장 늦게 끝나는 선행 건물을 기다립니다
    }
    memo[v] = start + times[v - 1];
    return memo[v];
  }

  return finish(w);
}`,
};
const MEMO_AT = {
  prep: lines(MEMO, ['before = [[] for', 'before[y].append(x)', 'memo = [-1]'], ['const before = Array.from', 'before[y].push(x)', 'const memo = Array']),
  call: lines(MEMO, ['return finish(w)', 'def finish(v):', 'if memo[v] >= 0:', 'start = 0'], ['return finish(w)', 'function finish(v)', 'if (memo[v] >= 0)', 'let start = 0']),
  look: lines(MEMO, ['for u in before[v]:', 'start = max(start, finish(u))'], ['for (const u of before[v])', 'start = Math.max(start, finish(u))']),
  hit: lines(MEMO, ['for u in before[v]:', '이미 구했으면', 'start = max(start, finish(u))'], ['for (const u of before[v])', '이미 구했으면', 'start = Math.max(start, finish(u))']),
  noBefore: lines(MEMO, ['for u in before[v]:', 'memo[v] = start + times[v - 1]'], ['for (const u of before[v])', 'memo[v] = start + times[v - 1]']),
  done: lines(MEMO, ['memo[v] = start + times[v - 1]'], ['memo[v] = start + times[v - 1]']),
  back: lines(MEMO, ['start = max(start, finish(u))'], ['start = Math.max(start, finish(u))']),
  answer: lines(MEMO, ['return finish(w)'], ['return finish(w)']),
};

const MIN_WAIT = {
  python: `# 주의: 선행 건물 중 가장 빨리 끝나는 것만 기다리는 오답 풀이입니다
from collections import deque

def solution(times, rules, w):
    n = len(times)
    graph = [[] for _ in range(n + 1)]
    indeg = [0] * (n + 1)
    for x, y in rules:
        graph[x].append(y)
        indeg[y] += 1

    ready = [float('inf')] * (n + 1)  # 시작할 수 있는 시각 (가장 작은 값을 찾으려고 ∞에서 시작)
    finish = [0] * (n + 1)
    queue = deque()
    for v in range(1, n + 1):
        if indeg[v] == 0:
            ready[v] = 0
            queue.append(v)

    while queue:
        u = queue.popleft()
        finish[u] = ready[u] + times[u - 1]
        for v in graph[u]:
            ready[v] = min(ready[v], finish[u])  # 가장 빨리 끝난 선행 건물만 기다립니다
            indeg[v] -= 1
            if indeg[v] == 0:
                queue.append(v)

    return finish[w]`,
  javascript: `// 주의: 선행 건물 중 가장 빨리 끝나는 것만 기다리는 오답 풀이입니다
function solution(times, rules, w) {
  const n = times.length;
  const graph = Array.from({ length: n + 1 }, () => []);
  const indeg = Array(n + 1).fill(0);
  for (const [x, y] of rules) {
    graph[x].push(y);
    indeg[y]++;
  }

  const ready = Array(n + 1).fill(Infinity); // 시작할 수 있는 시각 (가장 작은 값을 찾으려고 ∞에서 시작)
  const finish = Array(n + 1).fill(0);
  const queue = [];
  let head = 0;
  for (let v = 1; v <= n; v++) {
    if (indeg[v] === 0) {
      ready[v] = 0;
      queue.push(v);
    }
  }

  while (head < queue.length) {
    const u = queue[head++];
    finish[u] = ready[u] + times[u - 1];
    for (const v of graph[u]) {
      ready[v] = Math.min(ready[v], finish[u]); // 가장 빨리 끝난 선행 건물만 기다립니다
      indeg[v]--;
      if (indeg[v] === 0) {
        queue.push(v);
      }
    }
  }

  return finish[w];
}`,
};
const TRAP_AT = {
  count: lines(MIN_WAIT, ['for x, y in rules:', 'graph[x].append(y)', 'indeg[y] += 1', 'ready = [float', 'finish = [0]'], ['for (const [x, y] of rules)', 'graph[x].push(y)', 'indeg[y]++', 'const ready = Array', 'const finish = Array']),
  enqueue: lines(MIN_WAIT, ['queue = deque()', 'for v in range(1, n + 1):', '        if indeg[v] == 0:', 'ready[v] = 0', '            queue.append(v)'], ['const queue = []', 'for (let v = 1', '    if (indeg[v] === 0) {', 'ready[v] = 0', '      queue.push(v);']),
  pop: lines(MIN_WAIT, ['while queue:', 'u = queue.popleft()'], ['while (head < queue.length)', 'const u = queue[head++]']),
  finish: lines(MIN_WAIT, ['finish[u] = ready[u] + times[u - 1]'], ['finish[u] = ready[u] + times[u - 1]']),
  look: lines(MIN_WAIT, ['for v in graph[u]:', 'ready[v] = min(ready[v], finish[u])', 'indeg[v] -= 1'], ['for (const v of graph[u])', 'ready[v] = Math.min(ready[v], finish[u])', 'indeg[v]--']),
  push: lines(MIN_WAIT, ['            if indeg[v] == 0:', '                queue.append(v)'], ['      if (indeg[v] === 0) {', '        queue.push(v);']),
  done: lines(MIN_WAIT, ['return finish[w]'], ['return finish[w]']),
};

/* ------------------------------------------------------------------ */
/* 장면과 도구                                                          */
/* ------------------------------------------------------------------ */

const CELL = 54;
const W = 560;
const H = 412;
const FULL: Rect = { x: 0, y: 0, w: W, h: H };
// 왼쪽에서 오른쪽으로 갈수록 나중에 짓는 건물이다
const CENTERS: Record<number, Point> = {
  1: [60, 206],
  2: [172, 150],
  3: [172, 262],
  4: [284, 100],
  5: [284, 190],
  6: [284, 280],
  7: [396, 235],
  8: [508, 235],
};
const LANE: LaneOptions = { id: 'lane', x: 42, y: 6, slotW: 50, slotH: 30, gap: 6, max: 8 };

const rectOf = (v: number): Rect => ({ x: CENTERS[v][0] - CELL / 2, y: CENTERS[v][1] - CELL / 2, w: CELL, h: CELL });
const infoRect = (v: number): Rect => ({ x: CENTERS[v][0] - 52, y: CENTERS[v][1] + CELL / 2 + 3, w: 104, h: 18 });
const nid = (v: number) => `v:${v}`;
const iid = (v: number) => `i:${v}`;
const eid = (i: number) => `e:${i}`;
const grp = (v: number) => [nid(v), iid(v)];

function edgePoints(a: number, b: number): Point[] {
  const [[ax, ay], [bx, by]] = [CENTERS[a], CENTERS[b]];
  const len = Math.hypot(bx - ax, by - ay);
  const [ux, uy] = [(bx - ax) / len, (by - ay) / len];
  const gap = CELL / 2 / Math.max(Math.abs(ux), Math.abs(uy)) + 3;
  return [[ax + ux * gap, ay + uy * gap], [bx - ux * gap, by - uy * gap]];
}

function board(laneLabel: string): Scene {
  const items: Item[] = [
    { id: 'lane:label', kind: 'text', rect: { x: 4, y: 6, w: 34, h: 30 }, text: laneLabel },
    { id: 'lane:bg', kind: 'zone', rect: { x: 38, y: 4, w: W - 42, h: 34 } },
  ];
  RULES.forEach(([a, b], i) => items.push({ id: eid(i), kind: 'line', rect: FULL, tone: 'trail', points: edgePoints(a, b) }));
  for (const v of ALL) {
    items.push({ id: nid(v), kind: 'cell', rect: rectOf(v), tone: 'plain', text: `${v}번`, tag: `짓기 ${TIMES[v - 1]}` });
    items.push({ id: iid(v), kind: 'text', rect: infoRect(v), text: '' });
  }
  items.push(
    { id: 'ring', kind: 'ring', rect: around(rectOf(GOAL), 5) },
    { id: 'target', kind: 'token', rect: { x: 8, y: 338, w: 210, h: 30 }, tone: 'plain', text: `${GOAL}번 완성 시각: ?` },
    { id: 'legend:1', kind: 'text', rect: { x: 8, y: 374, w: W - 16, h: 18 }, tone: 'muted', text: "칸 왼쪽 위 '짓기'는 짓는 시간이고, 굵은 테두리가 목표 건물입니다." },
    { id: 'legend:2', kind: 'text', rect: { x: 8, y: 392, w: W - 16, h: 18 }, tone: 'muted', text: '선은 왼쪽 건물을 다 지어야 오른쪽 건물을 지을 수 있다는 뜻입니다.' },
  );
  return { width: W, height: H, items };
}

const wait = (ms: number): Action => ({ type: 'wait', ms });
const set = (id: string, patch: ItemPatch, pop = false): Action => ({ type: 'set', id, patch, ...(pop ? { pop } : {}) });
const paint = (v: number, tone: Tone, pop = false) => set(nid(v), { tone }, pop);
const label = (v: number, text: string) => set(iid(v), { text }, true);
const edgeTone = (i: number, tone: Tone) => set(eid(i), { tone });
const look = (from: number, to: number, verdict: Verdict, text: string): Action => ({ type: 'arrow', from: nid(from), to: nid(to), verdict, label: text });
const focus = (...vs: number[]): Action => ({ type: 'focus', ids: vs.flatMap(grp) });
const clear = (): Action[] => together([{ type: 'unfocus' }, { type: 'clearMarks' }]);
const target = (text: string, tone: Tone): Action => set('target', { text, tone }, true);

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

const joinHl = (a: Record<'python' | 'javascript', number[]>, b: Record<'python' | 'javascript', number[]>) => ({
  python: [...a.python, ...b.python],
  javascript: [...a.javascript, ...b.javascript],
});

// 답을 정한 길: w에서 가장 늦게 끝난 선행 건물을 거슬러 올라간다
const chainTo = (parent: number[], from: number): number[] => {
  const chain = [from];
  while (parent[chain[0]]) chain.unshift(parent[chain[0]]);
  return chain;
};
const lightPath = (chain: number[]): Action[] =>
  together([
    ...chain.map((v) => paint(v, 'path', true)),
    ...chain.slice(1).map((v, i) => edgeTone(edgeOf(chain[i], v), 'path')),
  ]);

/* ------------------------------------------------------------------ */
/* 정석(위상 정렬 + DP)과 함정(min): 같은 순서로 도는 두 풀이               */
/* ------------------------------------------------------------------ */

function topoViz(mode: 'max' | 'min'): Visualization {
  const trap = mode === 'min';
  const at = trap ? TRAP_AT : TOPO_AT;
  const rec = new StepRecorder(board('큐'));
  const lane = new Lane(rec, LANE);
  const indeg = INDEG.slice();
  const ready = Array<number>(N + 1).fill(trap ? INF : 0);
  const finish = Array<number>(N + 1).fill(0);
  const parent = Array<number>(N + 1).fill(0);
  const finished = Array<boolean>(N + 1).fill(false);
  const queue: number[] = [];
  let work = 0;
  let u: number | '-' = '-';
  const meta = () => ({
    work,
    variables: { u, finish: list(finish), ready: list(ready), indeg: list(indeg), queue: `[${queue.join(', ')}]` },
  });
  const info = (v: number) => (finished[v] ? `끝 ${finish[v]}` : `선행 ${indeg[v]} · 시작 ${num(ready[v])}`);
  const qid = (v: number) => `q:${v}`;

  // 단계 1: 선행 건물 수 세기, 선행 건물이 없는 건물을 큐에 넣기
  const roots = ALL.filter((v) => indeg[v] === 0);
  const before = (v: number) => `선행 ${indeg[v]} · 시작 ${trap ? '∞' : 0}`;
  for (const v of roots) {
    queue.push(v);
    if (trap) ready[v] = 0;
  }
  rec.step({ title: `선행 건물 수를 세고, 0인 ${bldgs(roots)}을 큐에 넣기`, codeHighlights: at.enqueue, ...meta() });
  rec.phase(
    '세기',
    `규칙마다 뒤에 오는 건물의 선행 건물 수(진입 차수)를 올려 셉니다. ${trap ? '시작 가능 시각은 모두 ∞에서 출발합니다. 가장 작은 값을 찾으려는 것입니다.' : '7번은 선행 건물이 5번과 6번이라 2입니다. 시작 가능 시각은 모두 0에서 출발합니다.'}`,
    at.count,
  );
  rec.do(...together(ALL.map((v) => label(v, before(v)))));
  rec.phase(
    '큐에 넣기',
    trap
      ? `선행 건물이 없는 ${bldgs(roots)}은 바로 지을 수 있어 시작 가능 시각을 0으로 하고 큐에 넣습니다.`
      : `선행 건물 수가 0인 ${bldgs(roots)}은 바로 지을 수 있어 큐에 넣습니다.`,
    at.enqueue,
  );
  for (const v of roots) {
    if (trap) rec.do(label(v, info(v)));
    rec.do(paint(v, 'queued'));
    lane.push({ id: qid(v), text: `${v}번` }, nid(v));
  }

  // 단계 2~: 큐에서 꺼낸 건물의 완성 시각을 확정하고, 뒤에 오는 건물의 시작 가능 시각과 선행 건물 수를 고친다
  while (queue.length > 0) {
    const cur = queue.shift()!;
    u = cur;
    const r = ready[cur];
    const d = TIMES[cur - 1];
    finish[cur] = r + d;
    finished[cur] = true;
    const f = finish[cur];
    const rows = SUCC[cur].map(({ to, edge }) => {
      work++;
      const old = ready[to];
      const changed = trap ? f < old : f > old;
      ready[to] = trap ? Math.min(old, f) : Math.max(old, f);
      if (changed || parent[to] === 0) parent[to] = cur;
      indeg[to]--;
      const pushed = indeg[to] === 0;
      if (pushed) queue.push(to);
      return { to, edge, old, changed, pushed };
    });
    const pushed = rows.filter((x) => x.pushed).map((x) => x.to);

    rec.step({
      title: `${cur}번 완성 (${r}+${d}=${f})${pushed.length ? ` → ${bldgs(pushed)} 큐에` : ''}`,
      codeHighlights: rows.length ? at.look : at.finish,
      ...meta(),
    });
    rec.phase('꺼내기', `${cur}번을 꺼내, 시작 가능 시각 ${r}에 짓는 시간 ${josa(d, '을', '를')} 더한 ${f}에 완성합니다.`, joinHl(at.pop, at.finish));
    lane.shift(nid(cur));
    rec.do(...together([paint(cur, 'current', true), label(cur, info(cur))]));

    if (rows.length) {
      const first = rows.filter((x) => x.old === INF);
      const bumped = rows.filter((x) => x.old !== INF && x.changed);
      const kept = rows.filter((x) => x.old !== INF && !x.changed);
      const parts: string[] = [];
      if (first.length) parts.push(`${bldgs(first.map((x) => x.to))}의 시작 가능 시각을 ${ro(f)} 정하고`);
      for (const old of new Set(bumped.map((x) => x.old))) {
        const tos = bldgs(bumped.filter((x) => x.old === old).map((x) => x.to));
        parts.push(trap ? `${tos}의 시작 가능 시각을 ${old}에서 ${ro(f)} 낮추고(먼저 끝난 쪽에 맞춥니다)` : `${tos}의 시작 가능 시각을 ${old}에서 ${ro(f)} 올리고`);
      }
      for (const x of kept) {
        parts.push(`${x.to}번은 시작 가능 시각 ${josa(x.old, '이', '가')} ${x.old === f ? '같아' : `${f}보다 ${trap ? '빨라' : '늦어'}`} 그대로 두고`);
      }
      rec.phase('살피기', `${parts.join(', ')}, 선행 건물 수는 1씩 줄입니다.`, at.look);
      rec.do(focus(cur, ...rows.map((x) => x.to)));
      for (const x of rows) {
        const verdict: Verdict = !trap ? (x.changed ? 'good' : 'seen') : x.old === INF ? 'new' : x.changed ? 'bad' : 'seen';
        const text = !trap
          ? (x.changed ? `시작 ${x.old}→${f}` : `${x.old} 유지`)
          : x.old === INF ? `시작 ${f}` : x.changed ? `${x.old}→${f} 낮춤!` : `${x.old} 유지`;
        rec.do(look(cur, x.to, verdict, text));
        rec.do(...together([label(x.to, info(x.to)), ...(x.pushed ? [paint(x.to, 'queued')] : [])], true));
      }
      rec.do(...clear());
    }
    if (pushed.length) {
      rec.phase('넣기', `선행 건물 수가 0이 된 ${bldgs(pushed)}을 큐에 넣습니다.`, at.push);
      for (const v of pushed) lane.push({ id: qid(v), text: `${v}번` }, nid(v));
    }
    rec.do(paint(cur, 'visited'));
  }

  const answer = finish[GOAL];
  if (!trap) {
    rec.step({ title: `답: ${GOAL}번의 완성 시각 ${answer}`, codeHighlights: at.done, ...meta(), answer, isKeyframe: true });
    rec.phase('결과 확인', `목표 ${GOAL}번의 완성 시각 ${josa(answer, '이', '가')} 답입니다. 8번은 목표보다 나중이라 답과 상관없지만, 큐가 빌 때까지 모든 건물을 확정합니다.`, at.done);
    rec.do(target(`${GOAL}번 완성 시각: ${answer}`, 'good'));
    const chain = chainTo(parent, GOAL);
    rec.phase('답을 정한 길', `시작 가능 시각은 늘 가장 늦게 끝나는 선행 건물이 정합니다. ${chain.map((v) => `${v}번`).join(' → ')}으로 이어진 길이 ${GOAL}번의 시각 ${josa(answer, '을', '를')} 정했습니다.`, at.done);
    rec.do(...lightPath(chain));
    return paced(rec.finish());
  }

  const early = parent[GOAL];
  const late = BEFORE[GOAL].reduce((a, b) => (finish[b] > finish[a] ? b : a));
  rec.step({ title: `내 답 ${answer}, 정답은 ${TRUTH}`, codeHighlights: at.done, ...meta(), answer, isKeyframe: true });
  rec.phase(
    '오답 확인',
    `${GOAL}번은 선행 건물 중 가장 빨리 끝난 ${early}번(완성 ${finish[early]})만 기다려 ${ready[GOAL]}에 시작하고, ${answer}에 완성되는 것으로 계산합니다.`,
    at.done,
  );
  rec.do(...together([paint(GOAL, 'bad', true), target(`${GOAL}번 완성 시각: ${answer}`, 'bad')]));
  rec.phase('어긴 규칙', `하지만 ${late}번은 ${finish[late]}에야 끝나므로, 선행 건물이 모두 끝나야 시작한다는 규칙을 어긴 계산입니다. 정답은 ${TRUTH}입니다.`, at.done);
  rec.do(focus(late, GOAL), look(late, GOAL, 'bad', `${late}번은 ${finish[late]}에 끝남`));
  rec.do(
    { type: 'add', item: { id: 'mine', kind: 'token', rect: { x: 226, y: 338, w: 96, h: 30 }, tone: 'bad', text: `내 답 ${answer}` } },
    { type: 'add', item: { id: 'truth', kind: 'token', rect: { x: 330, y: 338, w: 96, h: 30 }, tone: 'good', text: `정답 ${TRUTH}` }, together: true },
  );
  return paced(rec.finish());
}

/* ------------------------------------------------------------------ */
/* 대안: 목표에서 거꾸로 재귀 + 메모                                      */
/* ------------------------------------------------------------------ */

function memoViz(): Visualization {
  interface Frame { v: number; start: number; parent: number }
  const rec = new StepRecorder(board('호출'));
  const lane = new Lane(rec, LANE);
  const memo = Array<number>(N + 1).fill(-1);
  const parentOf = Array<number>(N + 1).fill(0);
  const frames: Frame[] = [];
  let work = 0;
  const meta = () => {
    const top = frames.at(-1);
    return { work, variables: { v: top?.v ?? '-', start: top?.start ?? '-', memo: list(memo) } };
  };
  const text = (v: number) => {
    const frame = frames.find((x) => x.v === v);
    return memo[v] >= 0 ? `memo ${memo[v]}` : frame ? `계산 중 · 시작 ${frame.start}` : 'memo -1';
  };
  const fid = (v: number) => `f:${v}`;
  // 돌려받은 값 val을 caller의 시작 가능 시각에 max로 반영한다. 바뀌기 전 값을 돌려준다.
  const absorb = (caller: Frame, from: number, val: number) => {
    const old = caller.start;
    if (val > old || caller.parent === 0) caller.parent = from;
    caller.start = Math.max(old, val);
    return old;
  };
  const upNote = (v: number, old: number, val: number, now: number) =>
    now > old ? `${v}번의 시작 가능 시각이 ${old}에서 ${ro(now)} 오릅니다` : `${v}번의 시작 가능 시각 ${josa(old, '은', '는')} ${val}보다 늦거나 같아 그대로입니다`;

  const visit = (v: number): void => {
    const frame = frames.at(-1)!;
    for (const u of BEFORE[v]) {
      work++;
      if (memo[u] >= 0) {
        // 이미 구한 건물: 호출하자마자 memo 값이 돌아온다
        const val = memo[u];
        const old = absorb(frame, u, val);
        rec.step({ title: `${v}번이 선행 ${u}번을 물음 → 이미 구한 ${val} 사용`, codeHighlights: MEMO_AT.hit, ...meta() });
        rec.phase('선행 살피기', `${v}번의 선행 건물 ${u}번을 확인합니다. 이미 구해 memo에 적어 둔 값이 있습니다.`, MEMO_AT.look);
        rec.do(focus(v, u), look(v, u, 'seen', '이미 구함'));
        rec.phase('기억 쓰기', `다시 계산하지 않고 memo의 ${josa(val, '을', '를')} 바로 돌려받습니다. ${upNote(v, old, val, frame.start)}.`, MEMO_AT.hit);
        rec.do(...clear());
        rec.do(look(u, v, frame.start > old ? 'good' : 'seen', frame.start > old ? `시작 ${old}→${val}` : `${val} ≤ ${old} 유지`));
        rec.do(...together([label(v, text(v))], true));
        rec.do(...clear());
        continue;
      }
      // 아직 모르는 건물: 한 겹 더 들어간다
      frames.push({ v: u, start: 0, parent: 0 });
      rec.step({ title: `${v}번이 선행 ${u}번을 물음 → ${u}번 호출`, codeHighlights: MEMO_AT.look, ...meta() });
      rec.phase('선행 살피기', `${v}번을 지으려면 선행 건물 ${u}번이 끝나야 하니 ${u}번의 완성 시각을 먼저 구해야 합니다. 아직 계산한 적이 없습니다.`, MEMO_AT.look);
      rec.do(focus(v, u), look(v, u, 'new', '먼저 구하기'));
      rec.phase('호출', `${u}번의 완성 시각을 구하러 한 겹 들어갑니다. 시작 가능 시각은 0에서 출발합니다.`, MEMO_AT.call);
      rec.do(...clear());
      rec.do(...together([paint(u, 'current', true), label(u, text(u))]));
      lane.push({ id: fid(u), text: `${u}번` }, nid(u));
      visit(u);
    }

    // 선행 건물을 모두 확인했다: 완성 시각을 memo에 적고 부른 쪽에 돌려준다
    const d = TIMES[v - 1];
    const f = frame.start + d;
    memo[v] = f;
    parentOf[v] = frame.parent;
    frames.pop();
    const caller = frames.at(-1);
    const oldCaller = caller ? absorb(caller, v, f) : 0;
    rec.step({ title: `${v}번 완성 (${frame.start}+${d}=${f})`, codeHighlights: MEMO_AT.done, ...meta() });
    rec.phase(
      '완성',
      BEFORE[v].length
        ? `${v}번의 선행 건물을 모두 확인해 시작 가능 시각이 ${frame.start}입니다. 짓는 시간 ${josa(d, '을', '를')} 더한 ${f}에 완성이고, memo에 적어 둡니다.`
        : `${v}번은 선행 건물이 없어 시작 가능 시각이 0입니다. 짓는 시간 ${josa(d, '을', '를')} 더한 ${f}에 완성이고, memo에 적어 둡니다.`,
      BEFORE[v].length ? MEMO_AT.done : MEMO_AT.noBefore,
    );
    rec.do(...together([label(v, text(v)), paint(v, 'visited')]));
    if (caller) {
      const raised = caller.start > oldCaller;
      rec.phase('돌려주기', `${v}번을 부른 ${caller.v}번에게 ${josa(f, '을', '를')} 돌려줍니다. ${upNote(caller.v, oldCaller, f, caller.start)}.`, MEMO_AT.back);
      rec.do(look(v, caller.v, raised ? 'good' : 'seen', raised ? `시작 ${oldCaller}→${f}` : `${f} ≤ ${oldCaller} 유지`));
      lane.pop(nid(caller.v));
      rec.do(label(caller.v, text(caller.v)));
      rec.do(...clear());
    } else {
      rec.phase('돌려주기', `맨 처음 부른 곳으로 ${josa(f, '을', '를')} 돌려주며 호출이 모두 끝납니다.`, MEMO_AT.answer);
      lane.pop(nid(v));
    }
  };

  // 단계 1: 선행 건물 목록과 memo를 만들고, 목표 건물에서 시작
  frames.push({ v: GOAL, start: 0, parent: 0 });
  rec.step({ title: `목표 ${GOAL}번의 완성 시각 구하기 시작`, codeHighlights: MEMO_AT.call, ...meta() });
  rec.phase('준비', '규칙을 거꾸로 뒤집어 건물마다 선행 건물 목록을 만들고, 완성 시각을 적어 둘 memo를 모두 -1(아직 모름)로 채웁니다.', MEMO_AT.prep);
  rec.do(...together(ALL.map((v) => label(v, 'memo -1'))));
  rec.phase('호출', `목표 ${GOAL}번의 완성 시각을 구하는 finish 함수를 부릅니다. 아직 계산한 적이 없어 시작 가능 시각 0에서 출발합니다.`, MEMO_AT.call);
  rec.do(...together([paint(GOAL, 'current', true), label(GOAL, text(GOAL))]));
  lane.push({ id: fid(GOAL), text: `${GOAL}번` }, nid(GOAL));
  visit(GOAL);

  const answer = memo[GOAL];
  const chain = chainTo(parentOf, GOAL);
  const skipped = ALL.filter((v) => memo[v] < 0);
  rec.step({ title: `답: ${GOAL}번의 완성 시각 ${answer}`, codeHighlights: MEMO_AT.answer, ...meta(), answer, isKeyframe: true });
  rec.phase('결과 확인', `finish를 부른 곳으로 ${josa(answer, '이', '가')} 돌아와 이것이 답입니다. 답을 정한 길은 ${chain.map((v) => `${v}번`).join(' → ')}입니다.`, MEMO_AT.answer);
  rec.do(...together([target(`${GOAL}번 완성 시각: ${answer}`, 'good'), ...lightPath(chain)]));
  rec.phase(
    '계산하지 않은 건물',
    `${bldgs(skipped)}은 ${GOAL}번의 선행 건물이 아니라서 한 번도 계산하지 않았습니다. ${ALL.length - skipped.length}개 건물만 구했습니다.`,
    MEMO_AT.answer,
  );
  rec.do(...together(skipped.map((v) => paint(v, 'muted', true))));
  return paced(rec.finish());
}

/* ------------------------------------------------------------------ */
/* 문제 정의                                                            */
/* ------------------------------------------------------------------ */

const problem: Problem = {
  id: 'acm-craft',
  title: 'ACM Craft',
  level: 'G3',
  category: 'graph',
  sourceUrl: 'https://www.acmicpc.net/problem/1005',
  description: {
    summary:
      '건물을 N개 지어야 하고, 건물마다 짓는 데 걸리는 시간이 있습니다. 건물 사이에는 "X를 다 지어야 Y를 짓기 시작할 수 있다"는 순서 규칙이 K개 있고, 한 건물의 선행 건물이 여럿이면 모두 끝나야 시작할 수 있습니다. 서로 상관없는 건물은 동시에 지을 수 있을 때, 목표 건물 W를 완성하는 데 걸리는 최소 시간을 구합니다. 테스트 케이스가 여러 개 주어지며, 케이스마다 solution 함수를 한 번씩 부릅니다. 코드는 입력을 읽은 뒤 부르는 solution 함수만 보여 줍니다. 백준에 낼 때는 입력 읽기와 출력을 붙여 주세요.',
    rules: [
      '입력은 첫 줄에 테스트 케이스 수 T, 케이스마다 건물 수 N과 규칙 수 K, 건물별 짓는 시간 D1~DN, 규칙 K줄(X Y), 마지막 줄에 목표 건물 W',
      '건물 수 N은 2 이상 1,000 이하, 규칙 수 K는 1 이상 100,000 이하, 건물 번호는 1부터 N',
      '짓는 시간 Di는 0 이상 100,000 이하의 정수',
      '규칙 X Y는 X를 다 지어야 Y를 짓기 시작할 수 있다는 뜻이고, 모든 건물을 지을 수 있도록(순환 없이) 주어짐',
      '선행 건물이 여럿이면 모두 끝나야 시작할 수 있고, 여러 건물을 동시에 지을 수 있음',
      '시간 제한 1초, 메모리 제한 512MB',
    ],
    examples: [
      {
        input: '2\n4 4\n10 1 100 10\n1 2\n1 3\n2 4\n3 4\n4\n8 8\n10 20 1 5 8 7 1 43\n1 2\n1 3\n2 4\n2 5\n3 6\n5 7\n6 7\n7 8\n7',
        output: '120\n39',
      },
      {
        input:
          '5\n3 2\n1 2 3\n3 2\n2 1\n1\n4 3\n5 5 5 5\n1 2\n1 3\n2 3\n4\n5 10\n100000 99999 99997 99994 99990\n4 5\n3 5\n3 4\n2 5\n2 4\n2 3\n1 5\n1 4\n1 3\n1 2\n4\n4 3\n1 1 1 1\n1 2\n3 2\n1 4\n4\n7 8\n0 0 0 0 0 0 0\n1 2\n1 3\n2 4\n3 4\n4 5\n4 6\n5 7\n6 7\n7',
        output: '6\n5\n399990\n2\n0',
      },
    ],
  },
  keyIntuitions: [
    '건물은 선행 건물이 모두 끝나야 시작하므로, 시작 가능 시각은 선행 건물들의 완성 시각 중 가장 늦은 값(max)입니다. "최소 시간"이라는 말에 끌려 가장 빨리 끝나는 것(min)을 쓰면 규칙을 어깁니다.',
    '선행 건물이 모두 끝난 건물부터 차례로 꺼내면(위상 정렬) 꺼낼 때 시작 가능 시각이 이미 확정되어 있습니다. 완성 시각을 확정하고, 뒤에 오는 건물의 선행 건물 수(진입 차수)를 1 줄여 0이 되면 큐에 넣습니다.',
    '건물마다 한 번 꺼내고 규칙마다 한 번 살피므로 O(N + K)이고, 케이스마다 건물 1,000개와 규칙 10만 개면 충분합니다. 목표에서 거꾸로 재귀하는 풀이도 되지만, 건물이 한 줄로 이어지면 재귀가 1,000겹까지 깊어집니다.',
  ],
  demo: {
    input: [TIMES, RULES, GOAL],
    label: '건물 8개, 목표 7번. 짓는 시간 [10, 20, 1, 5, 8, 7, 1, 43], 규칙 1→2, 1→3, 2→4, 2→5, 3→6, 5→7, 6→7, 7→8',
  },
  workUnit: '확인한 규칙 수',
  approaches: [
    {
      id: 'acm-craft-topological',
      name: '위상 정렬 + DP',
      rank: 'BEST',
      timeComplexity: 'O(N + K)',
      spaceComplexity: 'O(N + K)',
      verdict: '선행 건물이 모두 끝난 건물부터 큐에서 꺼내 완성 시각을 확정하고, 뒤에 오는 건물의 시작 가능 시각을 max로 올려 가는 풀이입니다.',
      pros: [
        '건물은 한 번, 규칙은 한 번씩만 보므로 O(N + K)이고 재귀 깊이 걱정이 없습니다.',
        '큐에서 꺼낼 때 그 건물의 선행 건물이 모두 끝나 있어, 시작 가능 시각이 이미 최종 값입니다.',
        '건물을 짓는 순서(꺼낸 순서)도 함께 얻어, 모든 건물의 완성 시각을 한 번에 구합니다.',
      ],
      cons: [
        '선행 건물 수(진입 차수)를 세고 줄이는 준비와 큐가 필요합니다.',
        '목표와 상관없는 건물(예제의 4번, 8번)까지 모두 확정합니다.',
      ],
      whyThisRank:
        '규칙이 순환 없이 주어지는 문제에서 가장 정석적인 풀이입니다. 재귀를 쓰지 않아 건물이 한 줄로 이어져도 안전하고, 모든 건물의 완성 시각이 한꺼번에 나옵니다.',
      code: TOPO,
      visualize: () => topoViz('max'),
    },
    {
      id: 'acm-craft-memo-dfs',
      name: '목표에서 거꾸로 재귀 + 메모',
      rank: 'ALTERNATIVE',
      timeComplexity: 'O(N + K)',
      spaceComplexity: 'O(N + K), 재귀 깊이 O(N)',
      verdict: '목표 건물에서 출발해 "선행 건물들의 완성 시각 중 가장 늦은 것 + 짓는 시간"을 재귀로 구하고, 한 번 구한 값은 memo에 적어 두는 풀이입니다.',
      pros: [
        '목표에 이어지는 건물만 계산해, 상관없는 건물(예제의 4번, 8번)은 건드리지 않습니다.',
        '"완성(v) = 짓는 시간 + 선행 건물 완성 시각의 최댓값"이라는 점화식을 그대로 코드로 옮긴 모양입니다.',
      ],
      cons: [
        '건물 1,000개가 한 줄로 이어지면 재귀가 1,000겹까지 깊어져, Python은 sys.setrecursionlimit을 올려야 합니다.',
        '규칙을 뒤집어 선행 건물 목록을 따로 만들어야 하고, 건물을 짓는 순서는 얻지 못합니다.',
        'memo 없이 재귀만 쓰면 같은 건물을 되풀이 계산해 시간이 크게 늘어납니다.',
      ],
      whyThisRank:
        '답은 같고 필요한 건물만 계산하는 장점이 있지만, 재귀 깊이를 신경 써야 하고 순서 정보를 주지 않아 큐로 도는 위상 정렬보다 덜 일반적입니다.',
      code: MEMO,
      visualize: memoViz,
    },
    {
      id: 'acm-craft-min-wait',
      name: '가장 빨리 끝나는 선행 건물만 기다리기',
      rank: 'TRAP',
      trap: 'wrong',
      timeComplexity: 'O(N + K)',
      spaceComplexity: 'O(N + K)',
      verdict: '"최소 시간"이라는 말에 끌려 선행 건물 중 가장 빨리 끝나는 것만 기다리면, 아직 안 끝난 선행 건물이 있는데도 시작해 답이 작게 나옵니다.',
      pros: ['위상 순서로 도는 틀은 정석과 같아, max를 min으로 바꾼 한 줄 차이라 코드가 거의 같습니다.'],
      cons: [
        '선행 건물이 여럿이면 모두 끝나야 시작할 수 있는데, 가장 빨리 끝난 하나만 보고 시작해 규칙을 어깁니다.',
        '예제에서 7번은 5번(38)과 6번(18)이 있는데 18에 시작해 19라고 답하지만, 정답은 39입니다.',
      ],
      whyThisRank:
        '구하는 값은 "최소 시간"이지만, 최소로 만드는 일은 동시에 짓는 것까지이고 시작 시각은 가장 늦게 끝나는 선행 건물이 정합니다. 선행 건물이 하나뿐인 입력에서는 맞아 보이다가, 둘 이상이면 틀립니다.',
      code: MIN_WAIT,
      visualize: () => topoViz('min'),
    },
  ],
  checks: {
    cases: [
      { args: [[10, 1, 100, 10], [[1, 2], [1, 3], [2, 4], [3, 4]], 4], expected: 120 },
      { args: [TIMES, RULES, GOAL], expected: 39 },
      { args: [[1, 2, 3], [[3, 2], [2, 1]], 1], expected: 6 },
      { args: [[5, 5, 5, 5], [[1, 2], [1, 3], [2, 3]], 4], expected: 5 },
      { args: [[100000, 99999, 99997, 99994, 99990], [[4, 5], [3, 5], [3, 4], [2, 5], [2, 4], [2, 3], [1, 5], [1, 4], [1, 3], [1, 2]], 4], expected: 399990 },
      { args: [[1, 1, 1, 1], [[1, 2], [3, 2], [1, 4]], 4], expected: 2 },
      { args: [[0, 0, 0, 0, 0, 0, 0], [[1, 2], [1, 3], [2, 4], [3, 4], [4, 5], [4, 6], [5, 7], [6, 7]], 7], expected: 0 },
      // 경계: 선행 건물이 없는 목표, 같은 규칙이 두 번, 짓는 시간이 0인 건물
      { args: [[5, 3], [[1, 2]], 1], expected: 5 },
      { args: [[3, 4], [[1, 2], [1, 2]], 2], expected: 7 },
      { args: [[0, 9, 0], [[1, 2], [2, 3]], 3], expected: 9 },
      // 경계: 건물 1,000개가 한 줄(재귀 깊이 1,000)
      { args: [Array<number>(1000).fill(100000), Array.from({ length: 999 }, (_, i): Rule => [i + 1, i + 2]), 1000], expected: 100000000 },
    ],
    // 건물 2~7개. 무작위 순서에서 앞 → 뒤로만 규칙을 만들어 순환이 없고, 규칙은 1개 이상
    random: (rand) => {
      const n = 2 + Math.floor(rand() * 6);
      const order = Array.from({ length: n }, (_, i) => i + 1);
      for (let i = n - 1; i > 0; i--) {
        const j = Math.floor(rand() * (i + 1));
        [order[i], order[j]] = [order[j], order[i]];
      }
      const rules: Rule[] = [];
      for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (rand() < 0.4) rules.push([order[i], order[j]]);
      if (!rules.length) rules.push([order[0], order[1]]);
      const times = Array.from({ length: n }, () => Math.floor(rand() * 21));
      return [times, rules, 1 + Math.floor(rand() * n)];
    },
  },
};

export default problem;

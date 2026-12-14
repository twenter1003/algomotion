// 숨바꼭질(백준 1697): 정석 수직선 BFS, 대안 위치별 시간 표 반복 고쳐 쓰기, 함정 순간이동부터 하는 그리디를 같은 장면에서 움직인다.
// 장면은 위에 줄(큐 · 표 · 횟수), 가운데 수직선(위치 이름표 아래 칸 한 줄), 아래에 이번에 살피는 세 위치(걷기 −1, 걷기 +1, 순간이동 ×2)다.
// 칸 글은 그 위치에 처음 닿는 시간이다. 입력은 n = 2, k = 7이고, 세 풀이가 보는 위치는 0 ~ limit = max(n, 2k) = 14뿐이다.
import { Lane } from '../../engine/lane.ts';
import { around, center, slots } from '../../engine/layout.ts';
import type { Action, Item, ItemPatch, Point, Problem, Rect, Scene, Tone, Visualization } from '../../engine/model.ts';
import { StepRecorder } from '../../engine/recorder.ts';
import { KEYFRAME_TAIL, PHASE_GAP, STEP_TAIL, planStep } from '../../engine/timeline.ts';
import { josa, lines, ro, together } from '../shared.ts';

// 시각화 입력이자 점검 사례. 동생을 처음 지나쳐 가는 위치는 2k를 넘지 않으므로 limit = max(n, 2k)까지만 보면 된다.
const START = 2;
const GOAL = 7;
const LIMIT = Math.max(START, 2 * GOAL);
const INF = Infinity;
const show = (t: number) => (t === INF ? '∞' : String(t));

// 걷기 −1, 걷기 +1, 순간이동 ×2. 세 풀이 코드와 같은 순서다.
const OPS = [
  { tag: '걷기 −1', next: (x: number) => x - 1 },
  { tag: '걷기 +1', next: (x: number) => x + 1 },
  { tag: '순간이동 ×2', next: (x: number) => 2 * x },
];

// 정답 경로(BFS가 먼저 찾은 길): 같은 순서로 넓혀 가며 이전 위치를 적어 두고 동생 위치에서 되짚는다
function bestRoute(): number[] {
  const prev = new Map<number, number>();
  const seen = new Set([START]);
  const queue = [START];
  for (let head = 0; head < queue.length; head++) {
    const x = queue[head];
    if (x === GOAL) break;
    for (const { next } of OPS) {
      const to = next(x);
      if (to < 0 || to > LIMIT || seen.has(to)) continue;
      seen.add(to);
      prev.set(to, x);
      queue.push(to);
    }
  }
  const route = [GOAL];
  for (let v = prev.get(GOAL); v !== undefined; v = prev.get(v)) route.unshift(v);
  return route;
}
const BEST = bestRoute();

/* ------------------------------------------------------------------ */
/* 풀이 코드와 마디마다 비출 줄                                          */
/* ------------------------------------------------------------------ */

const BFS = {
  python: `from collections import deque

def solution(n, k):
    # 동생을 지나쳐 가도 2k보다 먼 곳은 소용없어서 그 밖은 보지 않습니다
    limit = max(n, 2 * k)
    dist = [-1] * (limit + 1)  # dist[x] = x에 처음 닿는 시간 (-1이면 아직)
    dist[n] = 0
    queue = deque([n])

    while queue:
        x = queue.popleft()
        if x == k:
            return dist[x]  # 동생 위치를 처음 꺼낸 순간이 가장 빠른 시간

        for nx in (x - 1, x + 1, 2 * x):  # 걷기 -1, 걷기 +1, 순간이동
            if 0 <= nx <= limit and dist[nx] == -1:
                dist[nx] = dist[x] + 1
                queue.append(nx)

    return -1`,
  javascript: `function solution(n, k) {
  // 동생을 지나쳐 가도 2k보다 먼 곳은 소용없어서 그 밖은 보지 않습니다
  const limit = Math.max(n, 2 * k);
  const dist = Array(limit + 1).fill(-1); // dist[x] = x에 처음 닿는 시간 (-1이면 아직)
  dist[n] = 0;
  const queue = [n];
  let head = 0;

  while (head < queue.length) {
    const x = queue[head++];
    if (x === k) return dist[x]; // 동생 위치를 처음 꺼낸 순간이 가장 빠른 시간

    for (const nx of [x - 1, x + 1, 2 * x]) { // 걷기 -1, 걷기 +1, 순간이동
      if (nx >= 0 && nx <= limit && dist[nx] === -1) {
        dist[nx] = dist[x] + 1;
        queue.push(nx);
      }
    }
  }

  return -1;
}`,
};
const BFS_AT = {
  start: lines(BFS, ['limit = max', 'dist[n] = 0', 'queue = deque([n])'], ['const limit = Math.max', 'dist[n] = 0', 'const queue = [n]']),
  pop: lines(BFS, ['x = queue.popleft()'], ['const x = queue[head++]']),
  look: lines(BFS, ['for nx in', 'if 0 <= nx <= limit'], ['for (const nx of', 'if (nx >= 0']),
  mark: lines(BFS, ['for nx in', 'if 0 <= nx <= limit', 'dist[nx] = dist[x] + 1'], ['for (const nx of', 'if (nx >= 0', 'dist[nx] = dist[x] + 1']),
  push: lines(BFS, ['queue.append(nx)'], ['queue.push(nx)']),
  next: lines(BFS, ['while queue'], ['while (head < queue.length)']),
  goal: lines(BFS, ['if x == k', 'return dist[x]'], ['if (x === k)']),
};

const SWEEP = {
  python: `def solution(n, k):
    # 동생을 지나쳐 가도 2k보다 먼 곳은 소용없어서 그 밖은 보지 않습니다
    limit = max(n, 2 * k)
    INF = float('inf')
    t = [INF] * (limit + 1)  # t[x] = x에 지금까지 알아낸 가장 빠른 시간
    t[n] = 0

    changed = True
    while changed:  # 한 바퀴를 돌아도 안 바뀔 때까지 되풀이
        changed = False
        for x in range(limit + 1):  # 왼쪽 → 오른쪽: 앞으로 가는 이동(+1, 2배)
            if t[x] == INF:
                continue
            for nx in (x + 1, 2 * x):
                if nx <= limit and t[x] + 1 < t[nx]:
                    t[nx] = t[x] + 1
                    changed = True
        for x in range(limit, 0, -1):  # 오른쪽 → 왼쪽: 뒤로 걷기(-1)
            if t[x] != INF and t[x] + 1 < t[x - 1]:
                t[x - 1] = t[x] + 1
                changed = True

    return t[k]`,
  javascript: `function solution(n, k) {
  // 동생을 지나쳐 가도 2k보다 먼 곳은 소용없어서 그 밖은 보지 않습니다
  const limit = Math.max(n, 2 * k);
  const t = Array(limit + 1).fill(Infinity); // t[x] = x에 지금까지 알아낸 가장 빠른 시간
  t[n] = 0;

  let changed = true;
  while (changed) { // 한 바퀴를 돌아도 안 바뀔 때까지 되풀이
    changed = false;
    for (let x = 0; x <= limit; x++) { // 왼쪽 → 오른쪽: 앞으로 가는 이동(+1, 2배)
      if (t[x] === Infinity) continue;
      for (const nx of [x + 1, 2 * x]) {
        if (nx <= limit && t[x] + 1 < t[nx]) {
          t[nx] = t[x] + 1;
          changed = true;
        }
      }
    }
    for (let x = limit; x >= 1; x--) { // 오른쪽 → 왼쪽: 뒤로 걷기(-1)
      if (t[x] !== Infinity && t[x] + 1 < t[x - 1]) {
        t[x - 1] = t[x] + 1;
        changed = true;
      }
    }
  }

  return t[k];
}`,
};
const SWEEP_AT = {
  start: lines(SWEEP, ['limit = max', 't = [INF]', 't[n] = 0'], ['const limit = Math.max', 'const t = Array', 't[n] = 0']),
  loop: lines(SWEEP, ['while changed', 'changed = False'], ['while (changed)', 'changed = false']),
  fwd: lines(SWEEP, ['for x in range(limit + 1)', 'for nx in (x + 1, 2 * x)', 't[nx] = t[x] + 1'],
    ['for (let x = 0; x <= limit; x++)', 'for (const nx of [x + 1, 2 * x])', 't[nx] = t[x] + 1']),
  bwd: lines(SWEEP, ['for x in range(limit, 0, -1)', 't[x - 1] = t[x] + 1'], ['for (let x = limit; x >= 1; x--)', 't[x - 1] = t[x] + 1']),
  done: lines(SWEEP, ['while changed', 'return t[k]'], ['while (changed)', 'return t[k]']),
};

const GREEDY = {
  python: `# 주의: 순간이동부터 하다가 걸어서 먼저 가는 길을 놓쳐 오답이 나는 풀이입니다
def solution(n, k):
    x = n
    seconds = 0
    while 0 < x and 2 * x <= k:  # 동생을 넘지 않는 한 순간이동부터
        x *= 2
        seconds += 1
    return seconds + abs(k - x)  # 남은 거리는 걸어서`,
  javascript: `// 주의: 순간이동부터 하다가 걸어서 먼저 가는 길을 놓쳐 오답이 나는 풀이입니다
function solution(n, k) {
  let x = n;
  let seconds = 0;
  while (0 < x && 2 * x <= k) { // 동생을 넘지 않는 한 순간이동부터
    x *= 2;
    seconds++;
  }
  return seconds + Math.abs(k - x); // 남은 거리는 걸어서
}`,
};
const GREEDY_AT = {
  start: lines(GREEDY, ['x = n', 'seconds = 0'], ['let x = n', 'let seconds = 0']),
  jump: lines(GREEDY, ['while 0 < x and 2 * x <= k', 'x *= 2', 'seconds += 1'], ['while (0 < x && 2 * x <= k)', 'x *= 2', 'seconds++']),
  stop: lines(GREEDY, ['while 0 < x and 2 * x <= k'], ['while (0 < x && 2 * x <= k)']),
  walk: lines(GREEDY, ['return seconds + abs(k - x)'], ['return seconds + Math.abs(k - x)']),
};

/* ------------------------------------------------------------------ */
/* 장면과 자주 쓰는 동작                                                 */
/* ------------------------------------------------------------------ */

const PITCH = 40;
const X0 = 6; // 첫 칸의 x. 지금 칸 테두리가 장면 밖으로 나가지 않을 만큼 띄운다
const LABEL_Y = 46;
const CELL_Y = 66;
const CELL_H = 44;
const CAND_Y = 172;
const CAND_W = 84;
const CAND_GAP = 10;
const W = X0 * 2 + (LIMIT + 1) * PITCH - 6;
const H = CAND_Y + 42 + 8;
const FULL: Rect = { x: 0, y: 0, w: W, h: H }; // line은 rect 대신 points로 그린다
const cellRect = slots({ x: X0, y: CELL_Y, w: 34, h: CELL_H, gap: 6 });
const LANE = { id: 'lane', x: 40, y: 5, slotW: 36, slotH: 30, gap: 4, max: 13 };
const cellId = (v: number) => `cell:${v}`;
const candId = (i: number) => `cand:${i}`;
const positions = Array.from({ length: LIMIT + 1 }, (_, v) => v);
const wait = (ms: number): Action => ({ type: 'wait', ms });
const paint = (v: number, patch: ItemPatch): Extract<Action, { type: 'set' }> => ({ type: 'set', id: cellId(v), patch });
const mid = (v: number): Point => center(cellRect(v));
const setText = (id: string, text: string): Action => ({ type: 'set', id, patch: { text } });

// 지금 칸 테두리: 처음에는 그 자리에 나타나고, 그 뒤로는 미끄러져 옮겨 간다
const ringTo = (rec: StepRecorder, v: number): Action => {
  const rect = around(cellRect(v), 4);
  return rec.has('ring') ? { type: 'set', id: 'ring', patch: { rect } } : { type: 'add', item: { id: 'ring', kind: 'ring', rect } };
};

// v 위치에서 w 위치로 가는 한 번: 칸 줄 아래로 얕게 파인 V자. 멀리 갈수록 깊다.
const hop = (v: number, w: number): Point[] => {
  const [x1, y1] = mid(v);
  const [x2] = mid(w);
  return [[(x1 + x2) / 2, CELL_Y + CELL_H + Math.min(34, 12 + 4 * Math.abs(w - v))], [x2, y1]];
};
const route = (stops: number[]): Point[] => [mid(stops[0]), ...stops.slice(1).flatMap((w, i) => hop(stops[i], w))];

// 세 풀이가 같이 쓰는 장면: 맨 위 줄(이름표와 바탕, 표·횟수 풀이는 안내 글), 위치 이름표, 칸, 정답 경로 선
function board(top: '큐' | '훑기' | '횟수', cell: (v: number) => ItemPatch, ...extra: Item[]): Scene {
  const items: Item[] = [
    { id: 'lane:label', kind: 'text', rect: { x: 0, y: 0, w: 34, h: 40 }, text: top },
    { id: 'lane:bg', kind: 'zone', rect: { x: 34, y: 0, w: W - 34, h: 40 } },
  ];
  if (top !== '큐') items.push({ id: 'info', kind: 'text', rect: { x: 40, y: 0, w: W - 46, h: 40 }, text: '' });
  for (const v of positions) {
    const { x, w } = cellRect(v);
    const tag = v === START ? '수빈' : v === GOAL ? '동생' : undefined;
    items.push(
      { id: `label:${v}`, kind: 'text', rect: { x, y: LABEL_Y, w, h: 16 }, tone: 'muted', text: String(v) },
      { id: cellId(v), kind: 'cell', rect: cellRect(v), tone: 'plain', ...(tag ? { tag } : {}), ...cell(v) },
    );
  }
  items.push({ id: 'path', kind: 'line', rect: FULL, tone: 'path', points: [] }, ...extra);
  return { width: W, height: H, items };
}

// 정답 경로: 지나는 칸을 분홍으로 칠하고 분홍 선을 처음부터 끝까지 긋는다
const crown = (rec: StepRecorder, stops: number[]) => {
  rec.do(...together(stops.map((v): Action => paint(v, { tone: 'path' }))));
  rec.do({ type: 'trace', id: 'path', points: route(stops) });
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
/* 정석 수직선 BFS: 꺼내기 → 살피기 → 넣기                                */
/* ------------------------------------------------------------------ */

const VERDICT: Record<'wall' | 'seen' | 'new', { label: string; tone: Tone }> = {
  wall: { label: '범위 밖', tone: 'wall' },
  seen: { label: '방문함', tone: 'visited' },
  new: { label: '새 위치', tone: 'queued' },
};

// 이번에 살피는 세 위치 토큰: 지금 위치 아래에 나란히 놓는다(장면 가장자리에서는 안쪽으로 비킨다)
const candRect = (i: number, x: number): Rect => {
  const group = Math.min(W - 136, Math.max(136, mid(x)[0]));
  return { x: group + (i - 1) * (CAND_W + CAND_GAP) - CAND_W / 2, y: CAND_Y, w: CAND_W, h: 42 };
};
const candItems = (): Item[] =>
  OPS.map(({ tag }, i): Item => ({ id: candId(i), kind: 'token', rect: candRect(i, START), tone: 'muted', sub: tag, text: '?' }));

function bfs(): Visualization {
  const rec = new StepRecorder(board('큐', () => ({ text: '' }), ...candItems()));
  const lane = new Lane(rec, LANE);
  const dist = new Map<number, number>([[START, 0]]);
  const prev = new Map<number, number>(); // 정답 경로를 되짚을 때 쓰는 이전 위치
  const waiting: number[] = [START]; // 큐에 든 위치, 꺼낼 차례대로
  let pops = 0;
  let last: number | undefined; // 바로 전에 꺼낸 위치
  const token = (v: number) => ({ id: `tok:${v}`, text: String(v) });
  // 변수와 일의 양은 단계가 끝났을 때의 값이다
  const meta = (x?: number, news: number[] = []) => ({
    work: pops,
    variables: {
      x: x ?? '-',
      'dist[x]': x === undefined ? '-' : dist.get(x)!,
      '새로 넣은 위치': news.length ? news.join(', ') : '없음',
      queue: `[${waiting.join(', ')}]`,
    },
  });
  // 꺼내기: 줄 맨 앞 토큰이 칸으로 날아가 그 칸이 지금 위치가 되고, 바로 전 위치는 처리를 마친다
  const takeOut = (x: number) => {
    lane.shift(cellId(x));
    // 앞 위치에서 살피며 켠 흐림과 화살표도 이때 지운다
    rec.do(...together([
      paint(x, { tone: 'current' }), ringTo(rec, x), ...(last !== undefined ? [paint(last, { tone: 'visited' })] : []),
      { type: 'unfocus' }, { type: 'clearMarks' },
    ], true));
  };

  rec.step({ title: `수빈이 위치 ${START}를 큐에 넣기`, codeHighlights: BFS_AT.start, ...meta(undefined, [START]) });
  rec.phase('시작', `수빈이가 있는 위치 ${START}에 0초를 적고 큐에 넣습니다. 볼 위치는 0부터 limit = max(${START}, 2×${GOAL}) = ${LIMIT}까지입니다.`);
  rec.do({ ...paint(START, { tone: 'queued', text: '0' }), pop: true });
  lane.push(token(START), cellId(START));

  while (waiting.length) {
    const x = waiting.shift()!;
    const d = dist.get(x)!;
    pops++;

    if (x === GOAL) {
      rec.step({ title: `동생 위치 ${GOAL} 꺼내기 — 가장 빠른 시간 ${d}초`, codeHighlights: BFS_AT.goal, ...meta(x), answer: d, isKeyframe: true });
      rec.phase('꺼내기', `큐 맨 앞에서 동생 위치 ${josa(GOAL, '을', '를')} 꺼냈습니다.`, BFS_AT.pop);
      takeOut(x);
      rec.phase('도착', `동생 위치에 처음 닿은 시간 ${josa(d, '이', '가')} 가장 빠른 시간입니다. 위치를 ${pops}번 꺼냈습니다.`);
      const stops = [x];
      for (let v = prev.get(x); v !== undefined; v = prev.get(v)) stops.unshift(v);
      rec.do(...together(OPS.map((_, i): Action => ({ type: 'remove', id: candId(i) })))); // 이번에 살필 위치 토큰은 더 쓰지 않는다
      crown(rec, stops);
      break;
    }

    // 걷기 −1, 걷기 +1, 순간이동 ×2를 차례로 판정한다. 앞에서 새로 적은 위치는 뒤에서 방문한 곳이 된다.
    const probes = OPS.map(({ next }, i) => ({ i, to: next(x) }));
    const verdicts: ('wall' | 'seen' | 'new')[] = [];
    const news: number[] = [];
    for (const { to } of probes) {
      const verdict = to < 0 || to > LIMIT ? 'wall' : dist.has(to) ? 'seen' : 'new';
      if (verdict === 'new') {
        dist.set(to, d + 1);
        prev.set(to, x);
        waiting.push(to);
        news.push(to);
      }
      verdicts.push(verdict);
    }
    const outside = verdicts.includes('wall');

    rec.step({
      title: news.length ? `위치 ${x} 꺼내고 ${news.length}곳 넣기` : `위치 ${x} 꺼내기 — 넣을 곳 없음`,
      codeHighlights: news.length ? BFS_AT.push : BFS_AT.next,
      ...meta(x, news),
    });
    rec.phase('꺼내기', `큐 맨 앞에서 ${josa(x, '을', '를')} 꺼냅니다. 이 위치까지 ${d}초 걸렸습니다.`, BFS_AT.pop);
    takeOut(x);

    rec.phase('살피기',
      `${x}에서 1초 뒤 갈 수 있는 세 위치를 하나씩 봅니다. ${outside ? `0~${LIMIT} 밖이거나 ` : ''}이미 시간이 적힌 위치는 ${
        news.length ? `건너뛰고, 처음 닿는 곳에는 ${d + 1}초를 적습니다.` : '건너뜁니다.'}`,
      news.length ? BFS_AT.mark : BFS_AT.look);
    const focused = [cellId(x), 'ring', ...OPS.map((_, i) => candId(i)), ...probes.filter((_, k) => verdicts[k] !== 'wall').map((p) => cellId(p.to))];
    rec.do(...together([
      { type: 'focus', ids: [...new Set(focused)] },
      ...probes.map(({ i, to }): Action => {
        const rect = candRect(i, x);
        const moved = JSON.stringify(rec.get(candId(i)).rect) !== JSON.stringify(rect); // 제자리면 미끄러지지 않는다
        return { type: 'set', id: candId(i), patch: { ...(moved ? { rect } : {}), tone: 'plain', text: to < 0 ? `−${-to}` : String(to) } };
      }),
    ]));
    probes.forEach(({ i, to }, k) => {
      const { label, tone } = VERDICT[verdicts[k]];
      rec.do(
        { type: 'arrow', from: cellId(x), to: candId(i), verdict: verdicts[k], label },
        { type: 'set', id: candId(i), patch: { tone }, together: true },
      );
      if (verdicts[k] === 'new') rec.do({ ...paint(to, { tone: 'queued', text: String(d + 1) }), pop: true, together: true });
    });

    rec.phase('넣기', news.length ? `새로 닿은 ${josa(news.join(', '), '을', '를')} 큐 뒤에 넣습니다.` : '새로 넣을 위치가 없어 그대로 넘어갑니다.');
    for (const n of news) lane.push(token(n), cellId(n));
    last = x;
  }
  return paced(rec.finish());
}

/* ------------------------------------------------------------------ */
/* 대안 시간 표 반복 고쳐 쓰기: 훑기 → 고치기                              */
/* ------------------------------------------------------------------ */

function sweeps(): Visualization {
  const rec = new StepRecorder(board('훑기', () => ({ text: '∞' })));
  const t: number[] = positions.map(() => INF);
  const looked = { count: 0 }; // 값이 적힌 위치를 살핀 횟수(= 일의 양)
  let yellow: number[] = []; // 바로 앞 훑기에서 바뀐 칸
  let round = 0;
  let changedNow = 0;
  const meta = (extra: Record<string, string | number> = {}) => ({ work: looked.count, variables: { 바퀴: round || '-', '바뀐 곳': changedNow, 't[k]': show(t[GOAL]), ...extra } });

  t[START] = 0;
  rec.step({ title: `수빈이 위치 ${START}에 0초 적기`, codeHighlights: SWEEP_AT.start, ...meta() });
  rec.phase('시작', `표 t의 모든 칸을 ∞로 두고 수빈이 위치 ${START}에만 0초를 적습니다. 위치는 0부터 limit = max(${START}, 2×${GOAL}) = ${LIMIT}까지입니다.`);
  rec.do(...together([paint(START, { tone: 'visited', text: '0' }), setText('info', `t[${START}] = 0, 나머지는 ∞`)]));

  // 한 번 훑는다. forward면 +1과 ×2를 왼쪽에서 오른쪽으로, 아니면 −1을 오른쪽에서 왼쪽으로 고친다.
  const sweep = (forward: boolean) => {
    const changes: number[] = [];
    const order = forward ? positions : [...positions].reverse().filter((x) => x >= 1);
    for (const x of order) {
      if (t[x] === INF) continue;
      looked.count++;
      for (const nx of forward ? [x + 1, 2 * x] : [x - 1]) {
        if (nx <= LIMIT && t[x] + 1 < t[nx]) {
          t[nx] = t[x] + 1;
          if (!changes.includes(nx)) changes.push(nx);
        }
      }
    }
    changedNow = changes.length;
    return changes;
  };

  let again = true;
  while (again) {
    round++;
    let roundChanges = 0;
    for (const forward of [true, false]) {
      const changes = sweep(forward);
      roundChanges += changes.length;
      const where = forward ? '왼쪽 0에서 오른쪽 ' + LIMIT + '까지' : `오른쪽 ${LIMIT}에서 왼쪽 1까지`;
      const how = forward ? '값이 적힌 위치 x마다 x+1과 2x의 시간을 고칩니다.' : '값이 적힌 위치 x마다 x−1의 시간을 고칩니다.';
      rec.step({
        title: `${round}바퀴 · ${forward ? '오른쪽으로 훑기 (+1, ×2)' : '왼쪽으로 훑기 (−1)'}`,
        codeHighlights: forward ? SWEEP_AT.fwd : SWEEP_AT.bwd,
        ...meta({ 방향: forward ? '→' : '←' }),
      });
      rec.phase('훑기', `${round}바퀴째, ${where} 훑습니다. ${how} 더 빠른 시간이면 덮어씁니다.`, forward ? SWEEP_AT.fwd : SWEEP_AT.bwd);
      rec.do(setText('info', `${round}바퀴 · ${forward ? '오른쪽으로 훑기: x+1, 2x를 고칩니다' : '왼쪽으로 훑기: x−1을 고칩니다'}`));
      const list = changes.length <= 3 ? changes.map((v) => `${josa(v, '은', '는')} ${t[v]}초`).join(', ') : '';
      rec.phase('고치기', changes.length
        ? `이번에 시간이 정해지거나 줄어든 위치는 ${changes.length}곳입니다(노랑)${list ? `: ${list}` : ''}. 위치 ${GOAL}의 시간은 ${show(t[GOAL])}초입니다.`
        : `바뀐 위치가 없습니다. 위치 ${GOAL}의 시간은 ${show(t[GOAL])}초 그대로입니다.`);
      rec.do(...together([
        ...yellow.filter((v) => !changes.includes(v)).map((v): Action => paint(v, { tone: 'visited' })),
        ...changes.map((v): Action => ({ ...paint(v, { tone: 'current', text: show(t[v]) }), pop: true })),
      ]));
      yellow = changes;
    }
    again = roundChanges > 0;
  }

  const stops = [GOAL];
  for (let v = GOAL; v !== START; ) {
    // 시간이 1 작은 이웃 하나(걷기 −1로 온 쪽, 반으로 나눈 쪽, 걷기 +1로 온 쪽 순서)가 이전 위치다
    const from = [v - 1, v % 2 === 0 ? v / 2 : -1, v + 1].find((u) => u >= 0 && u <= LIMIT && t[u] === t[v] - 1)!;
    stops.unshift(from);
    v = from;
  }
  rec.step({ title: `${t[GOAL]}초 — 바뀐 곳이 없어 끝`, codeHighlights: SWEEP_AT.done, ...meta({ 방향: '-' }), answer: t[GOAL], isKeyframe: true });
  rec.phase('정답', `${round}바퀴째에는 앞뒤 훑기 모두 바뀐 곳이 없어 멈춥니다. 동생 위치의 시간 ${show(t[GOAL])}초가 답입니다. 위치를 ${looked.count}번 살폈습니다.`);
  rec.do(setText('info', `바뀐 곳이 없어 끝 — t[${GOAL}] = ${t[GOAL]}`));
  crown(rec, stops);
  return paced(rec.finish());
}

/* ------------------------------------------------------------------ */
/* 함정 순간이동부터 하는 그리디: 순간이동 → 멈춤 → 걷기 → 정답과 나란히     */
/* ------------------------------------------------------------------ */

function greedy(): Visualization {
  const rec = new StepRecorder(board('횟수', () => ({ text: '' }), { id: 'trail', kind: 'line', rect: FULL, tone: 'trail', points: [] }));
  // x, seconds는 코드의 변수, pos와 elapsed는 그림에서 수빈이가 선 위치와 지금까지 지난 시간(걷는 동안 코드의 변수는 그대로다)
  let x = START;
  let seconds = 0;
  let pos = START;
  let elapsed = 0;
  let jumps = 0;
  let walks = 0;
  let visits = 1; // 서 본 위치 수(= 일의 양)
  const stops = [START];
  const info = () => setText('info', `순간이동 ${jumps}번 · 걷기 ${walks}번 = ${elapsed}초`);
  // 변수는 단계가 끝났을 때의 값이다
  const meta = () => ({ work: visits, variables: { x, seconds, '|k - x|': Math.abs(GOAL - x), '걸린 시간': elapsed } });
  // 한 칸 옮긴다: 전 칸은 지나온 길로, 새 칸은 지금 위치로 칠하고 지나온 길 선을 늘린다
  const moveTo = (to: number) => {
    const from = stops.at(-1)!;
    stops.push(to);
    rec.do(...together([
      paint(from, { tone: 'trail' }),
      paint(to, { tone: 'current', text: String(elapsed) }),
      ringTo(rec, to),
      { type: 'set', id: 'trail', patch: { points: route(stops) } },
      info(),
    ], true));
  };

  rec.step({ title: `수빈이 위치 ${START}에서 시작`, codeHighlights: GREEDY_AT.start, ...meta() });
  rec.phase('시작', `수빈이는 위치 ${START}, 동생은 위치 ${GOAL}에 있습니다. 순간이동부터 하는 풀이로 시작합니다.`);
  rec.do(...together([paint(START, { tone: 'current', text: '0' }), ringTo(rec, START), info()], true));

  while (x > 0 && 2 * x <= GOAL) {
    const from = x;
    [x, seconds, pos, elapsed, jumps] = [2 * x, seconds + 1, 2 * x, elapsed + 1, jumps + 1];
    visits++;
    rec.step({ title: `순간이동 ${from} → ${x}`, codeHighlights: GREEDY_AT.jump, ...meta() });
    rec.phase('시도', `${from}×2 = ${josa(x, '은', '는')} 동생 위치 ${GOAL}을 넘지 않습니다. 걷기 전에 순간이동부터 합니다.`);
    rec.do({ type: 'arrow', from: cellId(from), to: cellId(x), verdict: 'good', label: '순간이동' });
    rec.phase('이동', `${ro(x)} 순간이동했습니다. ${elapsed}초가 지났습니다.`);
    rec.do({ type: 'clearMarks' });
    moveTo(x);
  }

  const gap = GOAL - x;
  rec.step({ title: `${x}에서 순간이동 멈춤`, codeHighlights: GREEDY_AT.stop, ...meta() });
  rec.phase('멈춤', `${x}×2 = ${josa(2 * x, '은', '는')} 동생 위치 ${GOAL}을 넘으므로 순간이동을 멈춥니다. 남은 거리 ${gap}은 걸어서 갑니다.`);
  rec.do({ type: 'arrow', from: cellId(x), to: cellId(2 * x), verdict: 'bad', label: `${GOAL} 넘음` });

  while (pos < GOAL) {
    pos++;
    elapsed++;
    walks++;
    visits++;
    rec.step({ title: `걷기 ${pos - 1} → ${pos}`, codeHighlights: GREEDY_AT.walk, ...meta() });
    rec.phase('걷기', `한 칸 걸어서 ${ro(pos)} 갑니다. ${elapsed}초가 지났습니다. 동생까지 ${GOAL - pos}칸 남았습니다.`);
    rec.do({ type: 'clearMarks' });
    moveTo(pos);
  }

  const best = BEST.length - 1;
  rec.step({ title: `내 답 ${elapsed}초 — 정답은 ${best}초`, codeHighlights: GREEDY_AT.walk, ...meta(), answer: elapsed, isKeyframe: true });
  rec.phase('비교', `이 풀이는 ${elapsed}초가 걸립니다. 하지만 ${BEST.join(' → ')}로 가면 ${best}초입니다. 순간이동부터 하면 걸어서 먼저 간 뒤 두 배로 뛰는 길을 놓칩니다.`);
  rec.do(...together([
    { type: 'add', item: { id: 'mine', kind: 'token', rect: { x: 157, y: CAND_Y, w: 130, h: 40 }, tone: 'bad', text: `내 답 ${elapsed}초` } },
    { type: 'add', item: { id: 'truth', kind: 'token', rect: { x: 307, y: CAND_Y, w: 130, h: 40 }, tone: 'good', text: `정답 ${best}초` } },
  ]));
  crown(rec, BEST);
  return paced(rec.finish());
}

/* ------------------------------------------------------------------ */
/* 문제                                                                 */
/* ------------------------------------------------------------------ */

const problem: Problem = {
  id: 'hide-and-seek',
  title: '숨바꼭질',
  level: 'S1',
  category: 'dfs-bfs',
  sourceUrl: 'https://www.acmicpc.net/problem/1697',
  description: {
    summary:
      '수빈이는 수직선의 점 N에, 동생은 점 K에 있습니다. 수빈이는 1초마다 지금 위치 X에서 X−1이나 X+1로 걷거나, 2×X로 순간이동할 수 있습니다. 수빈이가 동생이 있는 곳에 닿는 가장 빠른 시간(초)을 구합니다. 코드는 입력을 읽은 뒤 부르는 solution 함수만 보여 줍니다. 백준에 낼 때는 입력 읽기와 출력을 붙여 주세요.',
    rules: [
      'N과 K는 0 이상 100,000 이하의 정수',
      '한 번 움직이는 데 1초: 걷기(X−1, X+1)와 순간이동(2×X) 모두 같음',
      '동생은 위치 K에 있고, 수빈이가 그 위치에 닿으면 끝',
      '시간 제한 2초, 메모리 제한 128MB',
    ],
    examples: [{ input: '5 17', output: '4' }],
  },
  keyIntuitions: [
    '세 가지 이동이 모두 1초라, 가까운 위치부터 한 겹씩 넓히는 BFS에서 어떤 위치에 처음 닿은 시간이 그 위치의 최단 시간입니다. 동생 위치를 처음 꺼내는 순간이 답입니다.',
    '위치마다 처음 닿은 시간만 적으면 같은 위치를 두 번 넣지 않아, 볼 위치 수만큼만 일하고 끝납니다.',
    '동생을 지나쳐 갔다가 걸어서 돌아오는 길도 있어서(예: 4 → 8 → 7) 순간이동을 서두르거나 앞으로만 가는 풀이는 틀립니다. 지나쳐 가는 위치는 2K를 넘지 않으니 max(N, 2K)까지만 보면 됩니다.',
  ],
  demo: { input: [START, GOAL], label: `n = ${START}, k = ${GOAL}` },
  workUnit: '위치를 살핀 횟수',
  approaches: [
    {
      id: 'hide-and-seek-bfs',
      name: '수직선 BFS',
      rank: 'BEST',
      timeComplexity: 'O(max(N, K))',
      spaceComplexity: 'O(max(N, K))',
      verdict: '위치를 칸처럼 보고 큐로 넓히는 표준 풀이입니다.',
      pros: [
        '위치마다 처음 닿은 시간이 곧 최단 시간이라, 동생 위치를 꺼내는 순간 바로 답입니다.',
        '위치를 한 번씩만 큐에 넣어 최대 입력(10만)에서도 수십만 번 안팎의 연산으로 끝납니다.',
        '이동 방법이 더 늘어나도 이웃 위치만 더하면 되어 고치기 쉽습니다.',
      ],
      cons: [
        '위치 범위를 직접 정해야 합니다. 0보다 작거나 max(N, 2K)보다 큰 곳을 넣지 않도록 조건을 빠뜨리기 쉽습니다.',
        '시간을 적는 배열과 큐에 위치 수만큼 메모리가 필요합니다.',
      ],
      whyThisRank: '모든 이동에 드는 시간이 1초로 같은 최단 시간 문제라서, 가중치 없는 그래프의 최단 거리를 구하는 BFS가 가장 단순하고 빠릅니다.',
      code: BFS,
      visualize: bfs,
    },
    {
      id: 'hide-and-seek-sweep',
      name: '시간 표 반복 고쳐 쓰기',
      rank: 'ALTERNATIVE',
      timeComplexity: 'O(바퀴 수 × max(N, K))',
      spaceComplexity: 'O(max(N, K))',
      verdict: '정답은 나오지만 표를 여러 바퀴 훑어야 해서 손해입니다.',
      pros: [
        '큐 없이 배열 하나만 두고, 바뀌지 않을 때까지 되풀이하면 답이 됩니다.',
        '이동 비용이 서로 다른 문제로 넓혀도 같은 틀로 풀 수 있습니다.',
      ],
      cons: [
        '−1로 뒤로 걷는 이동 때문에 왼쪽에서 오른쪽으로 한 번 훑는 것으로는 끝나지 않아, 오른쪽에서 왼쪽으로 훑는 길을 따로 두고 여러 바퀴 돌아야 합니다.',
        '바퀴마다 모든 위치를 훑어 BFS보다 일을 훨씬 많이 합니다.',
        '더 안 바뀌는지 확인하려고 마지막에 한 바퀴를 더 돕니다.',
      ],
      whyThisRank: 'BFS는 가까운 위치부터 차례로 확정해 각 위치를 한 번만 보지만, 이 풀이는 확정 순서를 모르는 채 전체를 되풀이해 훑으므로 같은 답을 더 비싸게 얻습니다.',
      code: SWEEP,
      visualize: sweeps,
    },
    {
      id: 'hide-and-seek-greedy',
      name: '순간이동부터 하는 그리디',
      rank: 'TRAP',
      trap: 'wrong',
      timeComplexity: 'O(log K + K)',
      spaceComplexity: 'O(1)',
      verdict: '빨라 보이지만 걸어서 먼저 가는 길을 놓쳐 오답이 납니다.',
      pros: ['짧고 빨라서 예제 몇 개는 맞힙니다.', '순간이동이 가장 멀리 가니 먼저 쓰자는 생각이 자연스럽습니다.'],
      cons: [
        '걷기로 한두 칸 가서 두 배로 뛰는 길(2 → 3 → 6 → 7)이나, 동생을 지나쳤다가 돌아오는 길(5 → 10 → 9 같은)을 전혀 보지 않습니다.',
        '동생보다 앞에 있을 때만 두 배로 가고 지나치면 안 된다고 정해 버려서, 가장 빠른 길이 그 밖에 있으면 틀립니다.',
      ],
      whyThisRank: '순간이동이 지금은 가장 멀리 가지만, 그 위치가 동생에게 가장 가깝다는 보장이 없습니다. 모든 갈림길을 같은 시간으로 따져 보는 BFS가 필요합니다.',
      code: GREEDY,
      visualize: greedy,
    },
  ],
  checks: {
    cases: [
      { args: [5, 17], expected: 4 },
      { args: [START, GOAL], expected: 3 },
      { args: [0, 0], expected: 0 },
      { args: [7, 7], expected: 0 },
      { args: [10, 3], expected: 7 },
      { args: [1, 2], expected: 1 },
      { args: [0, 1], expected: 1 },
      { args: [0, 100000], expected: 22 },
      { args: [99999, 100000], expected: 1 },
      { args: [100000, 0], expected: 100000 },
    ],
    // n, k는 0~30. 느린 풀이도 순식간에 끝나는 크기다.
    random: (rand) => [Math.floor(rand() * 31), Math.floor(rand() * 31)],
  },
};

export default problem;

// 토마토(백준 7576): 정석 다중 출발점 BFS, 대안 하루씩 상자 전체 훑기, 함정 익은 토마토마다 BFS 따로를 같은 상자에서 움직인다.
// 장면은 위에 줄(큐 또는 날짜), 가운데에 3×4 상자(칸 글은 익는 날짜), 아래에 답 표시(함정은 정답을 나란히)다.
import { Lane, type LaneOptions } from '../../engine/lane.ts';
import { around, grid } from '../../engine/layout.ts';
import type { Action, Item, ItemPatch, Problem, Rect, Scene, Verdict, Visualization } from '../../engine/model.ts';
import { StepRecorder } from '../../engine/recorder.ts';
import { fmt, josa, lines, together } from '../shared.ts';
import { fit } from './pacing.ts';

type Cell = [number, number];

// 시각화 입력: 익은 토마토 둘(왼쪽 위, 오른쪽 아래)과 빈칸 하나. 정답은 2일이다.
// 익은 토마토를 하나씩 따로 BFS하는 함정은 (0, 0)이 먼저 돌며 (1, 3), (2, 2)까지 4일째로 차지해 4를 낸다.
const BOX: number[][] = [
  [1, 0, 0, 0],
  [0, 0, -1, 0],
  [0, 0, 0, 1],
];
const N = BOX.length;
const M = BOX[0].length;
const DIRS: Cell[] = [[-1, 0], [1, 0], [0, -1], [0, 1]]; // 상, 하, 좌, 우(세 풀이 코드와 같은 순서)

const key = ([r, c]: Cell) => `${r},${c}`;
const same = (a: Cell, b: Cell) => a[0] === b[0] && a[1] === b[1];
const cid = (c: Cell) => `cell:${key(c)}`;
const neighbors = ([r, c]: Cell): Cell[] =>
  DIRS.map(([dr, dc]): Cell => [r + dr, c + dc]).filter(([nr, nc]) => nr >= 0 && nr < N && nc >= 0 && nc < M);
const listOf = (cells: Cell[]) => cells.map(fmt).join(', ');
const RIPE: Cell[] = BOX.flatMap((row, r) => row.flatMap((v, c): Cell[] => (v === 1 ? [[r, c]] : [])));

// 정답(익은 토마토를 모두 함께 시작하는 BFS)의 날짜 표: 함정 마지막 단계에서 정답과 나란히 놓는 데 쓴다
const CORRECT = (() => {
  const day: number[][] = BOX.map((row) => row.map((v) => (v === 1 ? 0 : -1)));
  const queue = [...RIPE];
  for (let head = 0; head < queue.length; head++) {
    const cur = queue[head];
    for (const [r, c] of neighbors(cur)) {
      if (BOX[r][c] === 0 && day[r][c] === -1) {
        day[r][c] = day[cur[0]][cur[1]] + 1;
        queue.push([r, c]);
      }
    }
  }
  return Math.max(...day.flat());
})();

/* ------------------------------------------------------------------ */
/* 풀이 코드와 마디마다 비출 줄                                          */
/* ------------------------------------------------------------------ */

const BFS = {
  python: `from collections import deque

def solution(box):
    n, m = len(box), len(box[0])
    dx = [-1, 1, 0, 0]  # 상, 하, 좌, 우
    dy = [0, 0, -1, 1]

    day = [[-1] * m for _ in range(n)]
    queue = deque()
    for i in range(n):
        for j in range(m):
            if box[i][j] == 1:
                day[i][j] = 0  # 처음 익은 토마토는 0일째
                queue.append((i, j))  # 모두 한꺼번에 큐에 넣고 시작

    while queue:
        x, y = queue.popleft()
        for k in range(4):
            nx, ny = x + dx[k], y + dy[k]
            if 0 <= nx < n and 0 <= ny < m:
                if box[nx][ny] == 0 and day[nx][ny] == -1:
                    day[nx][ny] = day[x][y] + 1
                    queue.append((nx, ny))

    answer = 0
    for i in range(n):
        for j in range(m):
            if box[i][j] == 0 and day[i][j] == -1:
                return -1  # 끝내 익지 못한 토마토
            answer = max(answer, day[i][j])
    return answer`,
  javascript: `function solution(box) {
  const n = box.length;
  const m = box[0].length;
  const dx = [-1, 1, 0, 0]; // 상, 하, 좌, 우
  const dy = [0, 0, -1, 1];

  const day = Array.from({ length: n }, () => Array(m).fill(-1));
  const queue = [];
  let head = 0; // shift() 대신 머리 인덱스로 꺼냅니다
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < m; j++) {
      if (box[i][j] === 1) {
        day[i][j] = 0; // 처음 익은 토마토는 0일째
        queue.push([i, j]); // 모두 한꺼번에 큐에 넣고 시작
      }
    }
  }

  while (head < queue.length) {
    const [x, y] = queue[head++];
    for (let k = 0; k < 4; k++) {
      const nx = x + dx[k];
      const ny = y + dy[k];
      if (nx >= 0 && nx < n && ny >= 0 && ny < m && box[nx][ny] === 0 && day[nx][ny] === -1) {
        day[nx][ny] = day[x][y] + 1;
        queue.push([nx, ny]);
      }
    }
  }

  let answer = 0;
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < m; j++) {
      if (box[i][j] === 0 && day[i][j] === -1) return -1; // 끝내 익지 못한 토마토
      answer = Math.max(answer, day[i][j]);
    }
  }
  return answer;
}`,
};
const BFS_AT = {
  mark0: lines(BFS, ['if box[i][j] == 1', 'day[i][j] = 0'], ['if (box[i][j] === 1)', 'day[i][j] = 0']),
  enqueue0: lines(BFS, ['queue.append((i, j))'], ['queue.push([i, j])']),
  run: lines(BFS, ['queue = deque()'], ['const queue = []']), // 함정과 모양을 맞추려고 둔 자리(정석은 쓰지 않음)
  start: lines(BFS, ['if box[i][j] == 1', 'day[i][j] = 0', 'queue.append((i, j))'], ['if (box[i][j] === 1)', 'day[i][j] = 0', 'queue.push([i, j])']),
  pop: lines(BFS, ['while queue:', 'x, y = queue.popleft()'], ['while (head < queue.length)', 'const [x, y] = queue[head++]']),
  look: lines(BFS, ['for k in range(4)', 'nx, ny = x + dx[k]', 'if 0 <= nx < n and 0 <= ny < m', 'if box[nx][ny] == 0 and day[nx][ny] == -1'],
    ['for (let k = 0; k < 4; k++)', 'const nx = x + dx[k]', 'if (nx >= 0 && nx < n && ny >= 0 && ny < m']),
  mark: lines(BFS, ['for k in range(4)', 'if 0 <= nx < n and 0 <= ny < m', 'if box[nx][ny] == 0 and day[nx][ny] == -1', 'day[nx][ny] = day[x][y] + 1'],
    ['for (let k = 0; k < 4; k++)', 'if (nx >= 0 && nx < n && ny >= 0 && ny < m', 'day[nx][ny] = day[x][y] + 1']),
  push: lines(BFS, ['queue.append((nx, ny))'], ['queue.push([nx, ny])']),
  next: lines(BFS, ['while queue:'], ['while (head < queue.length)']),
  result: lines(BFS, ['answer = max(answer, day[i][j])', 'return answer'], ['answer = Math.max(answer, day[i][j])', 'return answer']),
};

const SCAN = {
  python: `def solution(box):
    n, m = len(box), len(box[0])
    box = [row[:] for row in box]  # 입력을 고치지 않도록 복사
    today = [(i, j) for i in range(n) for j in range(m) if box[i][j] == 1]
    days = 0

    while True:
        tomorrow = []
        for x, y in today:
            for dx, dy in ((-1, 0), (1, 0), (0, -1), (0, 1)):  # 상, 하, 좌, 우
                nx, ny = x + dx, y + dy
                if 0 <= nx < n and 0 <= ny < m and box[nx][ny] == 0:
                    box[nx][ny] = 1  # 내일 익을 칸
                    tomorrow.append((nx, ny))
        if not tomorrow:
            break  # 더 익을 토마토가 없음
        today = tomorrow
        days += 1

    if any(0 in row for row in box):
        return -1  # 끝내 익지 못한 토마토
    return days`,
  javascript: `function solution(box) {
  const n = box.length;
  const m = box[0].length;
  box = box.map((row) => row.slice()); // 입력을 고치지 않도록 복사
  let today = [];
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < m; j++) {
      if (box[i][j] === 1) today.push([i, j]);
    }
  }
  let days = 0;

  while (true) {
    const tomorrow = [];
    for (const [x, y] of today) {
      for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) { // 상, 하, 좌, 우
        const nx = x + dx;
        const ny = y + dy;
        if (nx >= 0 && nx < n && ny >= 0 && ny < m && box[nx][ny] === 0) {
          box[nx][ny] = 1; // 내일 익을 칸
          tomorrow.push([nx, ny]);
        }
      }
    }
    if (tomorrow.length === 0) break; // 더 익을 토마토가 없음
    today = tomorrow;
    days++;
  }

  if (box.some((row) => row.includes(0))) return -1; // 끝내 익지 못한 토마토
  return days;
}`,
};
const SCAN_AT = {
  start: lines(SCAN, ['today = [(i, j)', 'days = 0'], ['let today = []', 'let days = 0']),
  look: lines(SCAN, ['tomorrow = []', 'for x, y in today', 'if 0 <= nx < n and 0 <= ny < m and box[nx][ny] == 0'],
    ['const tomorrow = []', 'for (const [x, y] of today)', 'if (nx >= 0 && nx < n && ny >= 0 && ny < m && box[nx][ny] === 0)']),
  mark: lines(SCAN, ['for x, y in today', 'box[nx][ny] == 0', 'box[nx][ny] = 1', 'tomorrow.append((nx, ny))'],
    ['for (const [x, y] of today)', 'box[nx][ny] === 0', 'box[nx][ny] = 1', 'tomorrow.push([nx, ny])']),
  ripen: lines(SCAN, ['today = tomorrow', 'days += 1'], ['today = tomorrow', 'days++']),
  stop: lines(SCAN, ['if not tomorrow', 'break  # 더 익을 토마토가 없음'], ['if (tomorrow.length === 0) break']),
  done: lines(SCAN, ['if any(0 in row for row in box)', 'return days'], ['if (box.some((row) => row.includes(0)))', 'return days']),
};

const ONE = {
  python: `# 주의: 오답이 나오는 풀이입니다 (익은 토마토마다 BFS를 따로 돌려서, 먼저 돈 BFS가 다른 토마토 가까운 칸까지 늦은 날짜로 차지합니다)
from collections import deque

def solution(box):
    n, m = len(box), len(box[0])
    dx = [-1, 1, 0, 0]  # 상, 하, 좌, 우
    dy = [0, 0, -1, 1]

    day = [[-1] * m for _ in range(n)]
    ripe = []
    for i in range(n):
        for j in range(m):
            if box[i][j] == 1:
                day[i][j] = 0
                ripe.append((i, j))

    for sx, sy in ripe:  # 익은 토마토 하나씩 차례로 BFS
        queue = deque([(sx, sy)])
        while queue:
            x, y = queue.popleft()
            for k in range(4):
                nx, ny = x + dx[k], y + dy[k]
                if 0 <= nx < n and 0 <= ny < m:
                    if box[nx][ny] == 0 and day[nx][ny] == -1:  # 먼저 적힌 날짜는 고치지 않음
                        day[nx][ny] = day[x][y] + 1
                        queue.append((nx, ny))

    answer = 0
    for i in range(n):
        for j in range(m):
            if box[i][j] == 0 and day[i][j] == -1:
                return -1  # 끝내 익지 못한 토마토
            answer = max(answer, day[i][j])
    return answer`,
  javascript: `// 주의: 오답이 나오는 풀이입니다 (익은 토마토마다 BFS를 따로 돌려서, 먼저 돈 BFS가 다른 토마토 가까운 칸까지 늦은 날짜로 차지합니다)
function solution(box) {
  const n = box.length;
  const m = box[0].length;
  const dx = [-1, 1, 0, 0]; // 상, 하, 좌, 우
  const dy = [0, 0, -1, 1];

  const day = Array.from({ length: n }, () => Array(m).fill(-1));
  const ripe = [];
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < m; j++) {
      if (box[i][j] === 1) {
        day[i][j] = 0;
        ripe.push([i, j]);
      }
    }
  }

  for (const [sx, sy] of ripe) { // 익은 토마토 하나씩 차례로 BFS
    const queue = [[sx, sy]];
    let head = 0; // shift() 대신 머리 인덱스로 꺼냅니다
    while (head < queue.length) {
      const [x, y] = queue[head++];
      for (let k = 0; k < 4; k++) {
        const nx = x + dx[k];
        const ny = y + dy[k];
        if (nx >= 0 && nx < n && ny >= 0 && ny < m && box[nx][ny] === 0 && day[nx][ny] === -1) { // 먼저 적힌 날짜는 고치지 않음
          day[nx][ny] = day[x][y] + 1;
          queue.push([nx, ny]);
        }
      }
    }
  }

  let answer = 0;
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < m; j++) {
      if (box[i][j] === 0 && day[i][j] === -1) return -1; // 끝내 익지 못한 토마토
      answer = Math.max(answer, day[i][j]);
    }
  }
  return answer;
}`,
};
const ONE_AT = {
  ...BFS_AT,
  mark0: lines(ONE, ['if box[i][j] == 1', 'day[i][j] = 0', 'ripe.append((i, j))'], ['if (box[i][j] === 1)', 'day[i][j] = 0', 'ripe.push([i, j])']),
  run: lines(ONE, ['for sx, sy in ripe', 'queue = deque([(sx, sy)])'], ['for (const [sx, sy] of ripe)', 'const queue = [[sx, sy]]']),
  pop: lines(ONE, ['while queue:', 'x, y = queue.popleft()'], ['while (head < queue.length)', 'const [x, y] = queue[head++]']),
  look: lines(ONE, ['for k in range(4)', 'nx, ny = x + dx[k]', 'if 0 <= nx < n and 0 <= ny < m', 'if box[nx][ny] == 0 and day[nx][ny] == -1'],
    ['for (let k = 0; k < 4; k++)', 'const nx = x + dx[k]', 'if (nx >= 0 && nx < n && ny >= 0 && ny < m']),
  mark: lines(ONE, ['for k in range(4)', 'if 0 <= nx < n and 0 <= ny < m', 'if box[nx][ny] == 0 and day[nx][ny] == -1', 'day[nx][ny] = day[x][y] + 1'],
    ['for (let k = 0; k < 4; k++)', 'if (nx >= 0 && nx < n && ny >= 0 && ny < m', 'day[nx][ny] = day[x][y] + 1']),
  push: lines(ONE, ['queue.append((nx, ny))'], ['queue.push([nx, ny])']),
  next: lines(ONE, ['while queue:'], ['while (head < queue.length)']),
  result: lines(ONE, ['answer = max(answer, day[i][j])', 'return answer'], ['answer = Math.max(answer, day[i][j])', 'return answer']),
};

/* ------------------------------------------------------------------ */
/* 장면과 자주 쓰는 동작                                                 */
/* ------------------------------------------------------------------ */

// 가로 0~352, 세로: 줄 0~40, 상자 칸 y 58~236(54px 칸, 간격 8), 답 표시 y 252~282
const W = 352;
const H = 292;
const LANE: LaneOptions = { id: 'lane', x: 40, y: 5, slotW: 58, slotH: 30, gap: 4, max: 5 };
const cellRect = grid({ x: 56, y: 58, rows: N, cols: M, cell: 54, gap: 8 });
const ANS_RECT: Rect = { x: 56, y: 252, w: 117, h: 30 };
const TRUTH_RECT: Rect = { x: 179, y: 252, w: 117, h: 30 };
const DAY_RECT: Rect = { x: 40, y: 5, w: 100, h: 30 };
const token = (c: Cell) => ({ id: `tok:${key(c)}`, text: fmt(c) });
const VERDICT_LABEL = { wall: '빈칸', seen: '날짜 있음', new: '익음' } as const;

// 세 풀이가 같이 쓰는 장면: 줄 이름표와 바탕, 상자(빈칸은 빗금, 익은 토마토는 초록), 답 표시
function board(label: string, ...extra: Item[]): Scene {
  const items: Item[] = [
    { id: 'lane:label', kind: 'text', rect: { x: 0, y: 0, w: 34, h: 40 }, text: label },
    { id: 'lane:bg', kind: 'zone', rect: { x: 34, y: 0, w: W - 34, h: 40 } },
  ];
  BOX.forEach((row, r) => row.forEach((v, c) => {
    const tone = v === -1 ? 'wall' : v === 1 ? 'visited' : 'plain';
    items.push({ id: cid([r, c]), kind: 'cell', rect: cellRect(r, c), tone, ...(v === 1 ? { tag: '익음' } : v === -1 ? { tag: '빈칸' } : {}) });
  }));
  items.push({ id: 'ans', kind: 'token', rect: ANS_RECT, tone: 'muted', text: '답 ?' }, ...extra);
  return { width: W, height: H, items };
}

const paint = (c: Cell, patch: ItemPatch, pop = false): Extract<Action, { type: 'set' }> => ({ type: 'set', id: cid(c), patch, ...(pop ? { pop } : {}) });
// 지금 칸 테두리: 처음에는 그 자리에 나타나고, 그 뒤로는 미끄러져 옮겨 간다
const ringTo = (rec: StepRecorder, c: Cell): Action => {
  const rect = around(cellRect(...c), 5);
  return rec.has('ring') ? { type: 'set', id: 'ring', patch: { rect } } : { type: 'add', item: { id: 'ring', kind: 'ring', rect } };
};
const setAnswer = (text: string, tone: 'good' | 'bad'): Action => ({ type: 'set', id: 'ans', patch: { text, tone }, pop: true });

/* ------------------------------------------------------------------ */
/* 정석 다중 출발점 BFS · 함정 토마토마다 BFS: 꺼내기 → 살피기 → 넣기       */
/* ------------------------------------------------------------------ */

// trap이면 익은 토마토 하나씩 큐를 비우고 새로 BFS를 돌린다. 날짜 표는 이어 쓰고, 이미 날짜가 적힌 칸은 고치지 않는다.
function layered(trap: boolean): Visualization {
  const AT = trap ? ONE_AT : BFS_AT;
  const rec = new StepRecorder(board('큐'));
  const lane = new Lane(rec, LANE);
  const day: number[][] = BOX.map((row) => row.map((v) => (v === 1 ? 0 : -1)));
  const owner: number[][] = BOX.map((row) => row.map(() => -1)); // 칸에 날짜를 적은 BFS의 차례(함정은 토마토마다 한 번씩)
  const waiting: Cell[] = []; // 큐에 든 칸, 꺼낼 차례대로
  let pops = 0;
  let run = 0;
  let from: Cell | undefined; // 함정: 지금 BFS를 시작한 토마토
  let last: Cell | undefined; // 바로 전에 꺼낸 칸
  const d = ([r, c]: Cell) => day[r][c];
  // 변수와 일의 양은 단계가 끝났을 때의 값이다
  const meta = (cur?: Cell, news: Cell[] = []) => ({
    work: pops,
    variables: {
      ...(trap ? { '(sx, sy)': from ? fmt(from) : '-' } : {}),
      '(x, y)': cur ? fmt(cur) : '-',
      'day[x][y]': cur ? d(cur) : '-',
      '새로 넣은 칸': news.length ? listOf(news) : '없음',
      queue: `[${listOf(waiting)}]`,
    },
  });

  const runs: Cell[][] = trap ? RIPE.map((c) => [c]) : [RIPE];
  runs.forEach((starts, k) => {
    run = k;
    from = trap ? starts[0] : undefined;
    waiting.push(...starts);
    if (!trap) {
      rec.step({ title: '익은 토마토를 모두 큐에 넣기', codeHighlights: AT.start, ...meta(undefined, starts) });
      rec.phase('시작', `익은 토마토 ${listOf(starts)}의 날짜를 0으로 적습니다.`, AT.mark0);
      rec.do(...together(starts.map((c) => paint(c, { tone: 'queued', text: '0' }, true))));
      rec.phase('넣기', `익은 토마토 ${starts.length}개를 큐에 한꺼번에 넣습니다. 하나씩 따로 돌리지 않고 함께 시작하는 것이 핵심입니다.`, AT.enqueue0);
      for (const c of starts) lane.push(token(c), cid(c));
    } else if (!k) {
      rec.step({ title: `첫 토마토 ${fmt(starts[0])}에서 BFS 시작`, codeHighlights: AT.run, ...meta(undefined, starts) });
      rec.phase('시작', `익은 토마토 ${listOf(RIPE)}의 날짜를 0으로 적고, 이번에는 ${fmt(starts[0])} 하나만 큐에 넣어 BFS를 시작합니다.`, AT.run);
      rec.do(...together([...RIPE.map((c) => paint(c, same(c, starts[0]) ? { tone: 'queued', text: '0' } : { text: '0' }, true))]));
      lane.push(token(starts[0]), cid(starts[0]));
    } else {
      rec.step({ title: `다음 토마토 ${fmt(starts[0])}에서 BFS 다시 시작`, codeHighlights: AT.run, ...meta(last, starts) });
      rec.phase('시작', `큐가 비어 앞의 BFS가 끝났습니다. 다음 익은 토마토 ${fmt(starts[0])}에서 BFS를 새로 시작합니다. 날짜 표는 그대로 이어 씁니다.`, AT.run);
      rec.do(...together([
        ...(last ? [paint(last, { tone: 'visited' })] : []),
        { type: 'remove', id: 'ring' } as Action,
        paint(starts[0], { tone: 'queued' }, true),
      ]));
      lane.push(token(starts[0]), cid(starts[0]));
      last = undefined;
    }

    while (waiting.length) {
      const cur = waiting.shift()!;
      pops++;
      const probes = neighbors(cur).map(([r, c]) => {
        const to: Cell = [r, c];
        const verdict: Verdict = BOX[r][c] === -1 ? 'wall'
          : day[r][c] === -1 ? 'new'
            : trap && BOX[r][c] === 0 && owner[r][c] !== run ? 'bad' : 'seen';
        return { to, verdict };
      });
      const news = probes.filter((p) => p.verdict === 'new').map((p) => p.to);
      const stale = probes.filter((p) => p.verdict === 'bad').map((p) => p.to);
      for (const [r, c] of news) {
        day[r][c] = d(cur) + 1;
        owner[r][c] = run;
        waiting.push([r, c]);
      }

      rec.step({
        title: news.length ? `${fmt(cur)} 꺼내고 ${news.length}칸 익히기` : `${fmt(cur)} 꺼내기 — 새로 익을 칸 없음`,
        codeHighlights: news.length ? AT.push : AT.next,
        ...meta(cur, news),
      });
      rec.phase('꺼내기', `큐 맨 앞에서 ${josa(fmt(cur), '을', '를')} 꺼냅니다. ${d(cur) ? `${d(cur)}일째에 익은 토마토입니다.` : '처음부터 익어 있던 토마토입니다.'}`, AT.pop);
      lane.shift(cid(cur));
      rec.do(...together([paint(cur, { tone: 'current' }), ringTo(rec, cur), ...(last ? [paint(last, { tone: 'visited' })] : [])]));

      rec.phase('살피기', stale.length
        ? `${josa(listOf(stale), '은', '는')} 앞서 돈 BFS가 이미 늦은 날짜를 적어 둔 칸이라, 가까운 토마토가 와도 고치지 못하고 건너뜁니다.`
        : `상하좌우 칸을 하나씩 확인합니다. 빈칸이나 날짜가 이미 적힌 칸은 건너뛰고${
          news.length ? `, 안 익은 칸에는 ${d(cur) + 1}일째를 적습니다.` : ' 넘어갑니다.'}`, news.length ? AT.mark : AT.look);
      rec.do({ type: 'focus', ids: [cid(cur), 'ring', ...probes.map((p) => cid(p.to))] });
      for (const { to, verdict } of probes) {
        const label = verdict === 'bad' ? `이미 ${d(to)}일` : VERDICT_LABEL[verdict];
        rec.do({ type: 'arrow', from: cid(cur), to: cid(to), verdict, label });
        // 안 익은 칸은 화살표와 함께 칠하고 날짜를 적는다
        if (verdict === 'new') rec.do({ ...paint(to, { tone: 'queued', text: String(d(to)) }, true), together: true });
      }

      rec.phase('넣기', news.length ? `새로 날짜를 적은 ${josa(listOf(news), '을', '를')} 큐 뒤에 넣습니다.` : '큐에 넣을 칸이 없어 그대로 넘어갑니다.');
      if (news.length) {
        news.forEach((n, i) => {
          lane.push(token(n), cid(n));
          if (!i) rec.do({ type: 'unfocus', together: true }, { type: 'clearMarks', together: true }); // 흐림과 화살표 걷기는 첫 토큰이 날아가는 것과 같이
        });
      } else {
        rec.do({ type: 'unfocus' }, { type: 'clearMarks', together: true });
      }
      last = cur;
    }
  });

  const max = Math.max(...day.flat());
  const slowest = BOX.flatMap((row, r) => row.flatMap((_, c): Cell[] => (day[r][c] === max ? [[r, c]] : []))); // 가장 늦게 익은 칸
  const finish = [last!, ...slowest.filter((c) => !same(c, last!))].map((c) =>
    paint(c, { tone: day[c[0]][c[1]] === max ? (trap ? 'bad' : 'path') : 'visited' }, true));
  rec.step({ title: `${max}일째에 모두 익음 — 답 ${max}`, codeHighlights: AT.result, ...meta(last), variables: { ...meta(last).variables, answer: max }, answer: max, isKeyframe: true });
  if (!trap) {
    rec.phase('결과', `큐가 비었습니다. 안 익은 토마토는 남지 않았고, 가장 늦게 익은 날인 ${max}일이 답입니다. 칸을 ${pops}번 살폈습니다.`);
    rec.do(...together([...finish, { type: 'remove', id: 'ring' } as Action, setAnswer(`답 ${max}일`, 'good')]));
  } else {
    rec.phase('결과', `큐가 비어 BFS가 모두 끝났습니다. 가장 늦게 적힌 날짜 ${max}일을 답으로 냅니다. 칸을 ${pops}번 살폈습니다.`);
    rec.do(...together([...finish, { type: 'remove', id: 'ring' } as Action, setAnswer(`답 ${max}일`, 'bad')]));
    rec.phase('비교', `${listOf(slowest)} 바로 옆에 익은 토마토 ${fmt(RIPE[1])}이 있는데도 앞서 돈 BFS가 ${max}일째로 먼저 차지했습니다. 정답은 ${CORRECT}일이라 ${max}일은 틀린 답입니다.`);
    rec.do({ type: 'add', item: { id: 'truth', kind: 'token', rect: TRUTH_RECT, tone: 'good', text: `정답 ${CORRECT}일` }, from: 'ans' });
  }
  return fit(rec.finish());
}

/* ------------------------------------------------------------------ */
/* 대안 하루치씩 끊어 도는 BFS: 살피기 → 익히기                            */
/* ------------------------------------------------------------------ */

function level(): Visualization {
  const rec = new StepRecorder(board('날짜', { id: 'day', kind: 'token', rect: DAY_RECT, tone: 'plain', text: '0일째' }));
  const open = BOX.map((row) => row.map((v) => v === 0)); // 아직 안 익은 칸(코드의 box가 0인 칸)
  let today: Cell[] = RIPE;
  let tomorrow: Cell[] = [];
  let days = 0;
  let work = 0; // today에서 살핀 칸 수
  // 변수와 일의 양은 단계가 끝났을 때의 값이다
  const meta = () => ({
    work,
    variables: { days, today: `[${listOf(today)}]`, tomorrow: `[${listOf(tomorrow)}]`, '안 익은 칸 수': open.flat().filter(Boolean).length },
  });

  rec.step({ title: '0일째 — today에 익은 토마토 담기', codeHighlights: SCAN_AT.start, ...meta() });
  rec.phase('시작', `익은 토마토 ${RIPE.length}개를 today에 담고 날짜를 0으로 둡니다.`, SCAN_AT.start);
  // 이 풀이의 상자에는 날짜가 아니라 익음(1)만 적힌다. 날짜는 위의 days 하나로 센다
  rec.do({ type: 'focus', ids: RIPE.map(cid) }, ...together(RIPE.map((c) => paint(c, { text: '1' }, true)), true));
  rec.phase('준비', '오늘 익어 있는 칸만 살피고, 거기서 번진 칸을 tomorrow에 모아 하루씩 끊어 나갑니다.', SCAN_AT.start);
  rec.do({ type: 'unfocus' });

  for (;;) {
    // today의 칸을 차례로 살피며 상하좌우의 안 익은 칸을 tomorrow에 담는다
    const found: { cell: Cell; src: Cell }[] = [];
    for (const src of today) {
      for (const [r, c] of neighbors(src)) {
        if (open[r][c]) {
          open[r][c] = false;
          found.push({ cell: [r, c], src });
        }
      }
    }
    work += today.length;
    const done = today;
    tomorrow = found.map((f) => f.cell);
    if (!tomorrow.length) {
      rec.step({ title: `today ${done.length}칸을 살폈지만 tomorrow가 빔`, codeHighlights: SCAN_AT.stop, ...meta() });
      rec.phase('살피기', `today의 ${done.length}칸을 모두 살피지만 상하좌우에 안 익은 칸이 없어 tomorrow가 비어 있습니다.`, SCAN_AT.look);
      rec.do({ type: 'focus', ids: done.map(cid) });
      rec.phase('멈춤', 'tomorrow가 비었으니 days를 올리지 않고 여기서 반복을 멈춥니다.', SCAN_AT.stop);
      rec.do({ type: 'unfocus' }, ...together(done.map((c) => paint(c, { tone: 'visited' })), true));
      break;
    }
    days++;
    const prev = today;
    today = tomorrow; // 코드처럼 tomorrow는 같은 목록을 가리킨 채로 다음 반복에서 새로 만들어진다
    rec.step({ title: `${days}일째 — ${done.length}칸에서 ${today.length}칸 익힘`, codeHighlights: SCAN_AT.ripen, ...meta() });
    rec.phase('살피기', `today의 ${done.length}칸에서 상하좌우를 살핍니다. 안 익은 칸 ${today.length}개를 바로 익은 칸으로 바꾸고 tomorrow에 모읍니다.`, SCAN_AT.mark);
    rec.do({ type: 'focus', ids: [...done.map(cid), ...found.map((f) => cid(f.cell))] },
      ...together(found.map((f) => ({ type: 'arrow', from: cid(f.src), to: cid(f.cell), verdict: 'new', label: '익음' }) as Action)));
    rec.phase('익히기', `tomorrow가 비어 있지 않으니 today로 옮기고 ${days}일째로 넘어갑니다.`, SCAN_AT.ripen);
    rec.do({ type: 'unfocus' }, { type: 'clearMarks', together: true });
    rec.do(...together([
      ...prev.map((c) => paint(c, { tone: 'visited' })),
      ...today.map((c) => paint(c, { tone: 'current', text: '1' }, true)),
      { type: 'set', id: 'day', patch: { text: `${days}일째` }, pop: true } as Action,
    ]));
  }

  rec.step({ title: `안 익은 칸 확인 — 답 ${days}`, codeHighlights: SCAN_AT.done, ...meta(), variables: { ...meta().variables, answer: days }, answer: days, isKeyframe: true });
  rec.phase('결과', `안 익은 토마토가 남았는지 보니 하나도 없습니다. 걸린 날은 ${days}일이고, 칸을 ${work}번 살폈습니다.`, SCAN_AT.done);
  rec.do(...together([...today.map((c) => paint(c, { tone: 'path' }, true)), setAnswer(`답 ${days}일`, 'good')]));
  return fit(rec.finish());
}

/* ------------------------------------------------------------------ */
/* 문제                                                                 */
/* ------------------------------------------------------------------ */

const EX = (cols: number, rows: number, box: string[]) => `${cols} ${rows}\n${box.join('\n')}`;

const problem: Problem = {
  id: 'tomato',
  title: '토마토',
  level: 'G5',
  category: 'dfs-bfs',
  sourceUrl: 'https://www.acmicpc.net/problem/7576',
  description: {
    summary:
      '창고의 상자 칸마다 익은 토마토, 안 익은 토마토, 빈칸 중 하나가 들어 있습니다. 하루가 지나면 익은 토마토의 상하좌우에 붙은 안 익은 토마토가 익습니다. 모든 토마토가 익을 때까지 걸리는 최소 일수를 구합니다. 처음부터 다 익어 있으면 0, 끝내 다 익지 못하면 -1입니다. 코드는 입력을 읽은 뒤 부르는 solution 함수만 보여 줍니다. 백준에 낼 때는 입력 읽기와 출력을 붙여 주세요.',
    rules: [
      '입력의 첫 줄에 가로 칸 수 M과 세로 칸 수 N이 오고, 2 이상 1,000 이하',
      '이어지는 N줄에 M개씩 상자의 상태: 1은 익은 토마토, 0은 안 익은 토마토, -1은 토마토가 없는 칸',
      '토마토는 하나 이상 있음',
      '하루에 한 칸씩, 상하좌우로만 번짐(대각선은 아님). 저절로 익는 일은 없음',
      '처음부터 모두 익어 있으면 0, 다 익지 못하는 토마토가 남으면 -1 출력',
      '시간 제한 1초, 메모리 제한 256MB',
      'solution(box)의 box는 입력 줄 순서 그대로 N행 × M열 정수 2차원 배열',
    ],
    examples: [
      { input: EX(6, 4, ['0 0 0 0 0 0', '0 0 0 0 0 0', '0 0 0 0 0 0', '0 0 0 0 0 1']), output: '8' },
      { input: EX(6, 4, ['0 -1 0 0 0 0', '-1 0 0 0 0 0', '0 0 0 0 0 0', '0 0 0 0 0 1']), output: '-1' },
      { input: EX(6, 4, ['1 -1 0 0 0 0', '0 -1 0 0 0 0', '0 0 0 0 -1 0', '0 0 0 0 -1 1']), output: '6' },
      { input: EX(5, 5, ['-1 1 0 0 0', '0 -1 -1 -1 0', '0 -1 -1 -1 0', '0 -1 -1 -1 0', '0 0 0 0 0']), output: '14' },
      { input: EX(2, 2, ['1 -1', '-1 1']), output: '0' },
    ],
  },
  keyIntuitions: [
    '익은 토마토가 여러 개여도 모두 처음에 한꺼번에 큐에 넣고 0일째부터 BFS를 시작합니다. 그러면 큐가 날짜 순서로 돌아서 칸마다 가장 빠른 날짜가 단번에 정해집니다.',
    '익은 토마토마다 BFS를 따로 돌리면 먼저 돈 쪽이 다른 토마토 가까운 칸까지 늦은 날짜로 차지해 버려, 날짜가 부풀고 답이 커집니다. 한편 날마다 상자 전체를 다시 훑으면, 1000×1000 상자 귀퉁이 하나에서 시작할 때 1,998일 동안 100만 칸씩, 약 20억 칸을 보게 되어 시간 초과가 납니다.',
    'BFS가 끝난 뒤에도 안 익은 토마토가 남아 있으면 -1, 아니면 가장 늦게 익은 날짜가 답입니다. 처음부터 다 익어 있으면 날짜가 모두 0이라 0이 나옵니다.',
  ],
  demo: { input: [BOX], label: 'box = 3×4 상자 (익은 토마토 2개, 빈칸 1개)' },
  workUnit: '칸을 살핀 횟수',
  approaches: [
    {
      id: 'tomato-multi-bfs',
      name: '다중 출발점 BFS',
      rank: 'BEST',
      timeComplexity: 'O(N × M)',
      spaceComplexity: 'O(N × M)',
      verdict: '익은 토마토를 모두 큐에 넣고 시작하는 한 번의 BFS로 끝납니다.',
      pros: [
        '여러 출발점에서 동시에 퍼져 나가므로 칸마다 가장 가까운 토마토의 날짜가 한 번에 정해집니다.',
        '각 칸을 한 번만 큐에 넣고 꺼내 1,000×1,000 상자도 100만 번 안팎의 연산으로 끝납니다.',
        '큐에서 꺼낸 순서가 곧 날짜 순서라 날짜별로 따로 묶을 필요가 없습니다.',
      ],
      cons: ['날짜 표와 큐에 상자 크기만큼 메모리가 필요합니다.'],
      whyThisRank:
        '출발점이 여럿인 최단 거리는 출발점을 모두 큐에 넣고 시작하는 BFS가 가장 단순하고 빠릅니다. 입력이 커도 칸 수에 비례해서만 일합니다.',
      code: BFS,
      visualize: () => layered(false),
    },
    {
      id: 'tomato-level-bfs',
      name: '하루치씩 끊어 도는 BFS',
      rank: 'ALTERNATIVE',
      timeComplexity: 'O(N × M)',
      spaceComplexity: 'O(N × M)',
      verdict: '맞고 빠르지만 하루 경계를 today·tomorrow 목록으로 직접 끊어 관리해야 합니다.',
      pros: [
        '오늘 익은 칸(today)만 살피므로 정석과 같이 칸마다 한 번씩만 일합니다.',
        '날짜 표 없이 상자 하나와 날짜 하나로 풀어 메모리 구조가 단순합니다.',
      ],
      cons: [
        '칸마다 날짜를 적지 않아 언제 익었는지 되짚을 수 없습니다.',
        'today와 tomorrow로 하루 경계를 직접 관리해야 하고, 익은 칸이 없을 때 days를 늘리면 하루가 더 세지는 실수가 쉽습니다.',
      ],
      whyThisRank:
        '맞고 빠르지만 정석은 큐 하나로 날짜를 칸마다 적어 하루 경계를 따로 관리하지 않아도 됩니다. 이 풀이는 같은 일을 하면서 하루 단위를 손으로 끊어야 해서 덜 일반적입니다.',
      code: SCAN,
      visualize: level,
    },
    {
      id: 'tomato-one-by-one',
      name: '익은 토마토마다 BFS 따로',
      rank: 'TRAP',
      trap: 'wrong',
      timeComplexity: 'O(N × M)',
      spaceComplexity: 'O(N × M)',
      verdict: '빠르지만 먼저 돈 BFS가 날짜를 늦게 적어 오답이 나옵니다.',
      pros: ['단일 출발점 BFS를 그대로 반복하면 돼서 떠올리기 쉽습니다.'],
      cons: [
        '먼저 돈 BFS가 다른 토마토 가까운 칸까지 큰 날짜로 먼저 차지하고, 날짜가 적힌 칸은 고치지 않아 더 빠른 날짜로 바뀌지 않습니다.',
        '익은 토마토가 하나뿐일 때만 맞고, 둘 이상이면 답이 커질 수 있습니다.',
      ],
      whyThisRank:
        '날짜는 가장 가까운 익은 토마토 기준이어야 하는데, 이 풀이는 먼저 시작한 토마토 기준으로 적습니다. 출발점을 모두 한꺼번에 큐에 넣어야 맞습니다.',
      code: ONE,
      visualize: () => layered(true),
    },
  ],
  checks: {
    cases: [
      { args: [[[0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 1]]], expected: 8 },
      { args: [[[0, -1, 0, 0, 0, 0], [-1, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 1]]], expected: -1 },
      { args: [[[1, -1, 0, 0, 0, 0], [0, -1, 0, 0, 0, 0], [0, 0, 0, 0, -1, 0], [0, 0, 0, 0, -1, 1]]], expected: 6 },
      { args: [[[-1, 1, 0, 0, 0], [0, -1, -1, -1, 0], [0, -1, -1, -1, 0], [0, -1, -1, -1, 0], [0, 0, 0, 0, 0]]], expected: 14 },
      { args: [[[1, -1], [-1, 1]]], expected: 0 },
      { args: [BOX], expected: 2 },
      { args: [[[1, 1], [1, 1]]], expected: 0 }, // 빈칸 없이 모두 익어 있음
      { args: [[[0, -1], [-1, 1]]], expected: -1 }, // 빈칸에 둘러싸여 익을 수 없는 토마토
      { args: [[[1, 0, 0, 0], [-1, -1, -1, -1]]], expected: 3 }, // 한 줄로 번짐
      { args: [[[0, 0], [0, 1]]], expected: 2 },
    ],
    // 2~5 × 2~5 상자, 값은 -1·0·1(빈칸 25%, 안 익음 45%, 익음 30%). 토마토가 하나도 없으면 한 칸을 안 익은 토마토로 바꾼다.
    random: (rand) => {
      const size = () => 2 + Math.floor(rand() * 4);
      const [n, m] = [size(), size()];
      const box: number[][] = Array.from({ length: n }, () => Array.from({ length: m }, (): number => {
        const x = rand();
        return x < 0.25 ? -1 : x < 0.7 ? 0 : 1;
      }));
      if (Math.max(...box.flat()) === -1) box[Math.floor(rand() * n)][Math.floor(rand() * m)] = 0;
      return [box];
    },
  },
};

export default problem;

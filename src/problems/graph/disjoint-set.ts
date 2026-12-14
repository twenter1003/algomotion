// 집합의 표현(백준 1717): 정석 유니온 파인드(경로 압축), 대안 집합 번호표 다시 붙이기(작은 쪽을 큰 쪽으로),
// 함정 경로 압축 없는 유니온 파인드를 같은 연산 12개로 움직인다. 원소 0~7을 한 줄로 늘어놓고,
// 유니온 파인드는 칸 아래 선으로 부모를 잇고, 대안은 칸마다 집합 번호를 적는다.
import { Lane } from '../../engine/lane.ts';
import type { Action, CodeHighlights, Item, Point, Problem, Rect, Scene, Tone, Visualization } from '../../engine/model.ts';
import { StepRecorder } from '../../engine/recorder.ts';
import { KEYFRAME_TAIL, PHASE_GAP, STEP_TAIL, planStep } from '../../engine/timeline.ts';
import { josa, lines, ro, together } from '../shared.ts';

type Op = [number, number, number]; // [명령, a, b]. 명령 0은 합치기, 1은 확인

// 시각화 입력: 원소 0~7, 연산 12개.
// 앞의 6개로 0 → 1 → … → 6 한 줄 사슬(루트 6)을 만들고, 이어서 사슬 아래쪽 원소를 되풀이해 확인한다.
// 경로 압축이 없으면 확인마다 사슬을 끝까지 올라가고, 압축이 있으면 첫 확인 뒤로는 루트 바로 아래라 한 칸이면 된다.
const N = 7;
const COUNT = N + 1;
const OPS: Op[] = [
  [0, 1, 0], [0, 2, 1], [0, 3, 2], [0, 4, 3], [0, 5, 4], [0, 6, 5],
  [1, 0, 6], [1, 1, 6], [1, 0, 7], [1, 2, 6], [0, 7, 0], [1, 0, 7],
];
const M = OPS.length;

/* ------------------------------------------------------------------ */
/* 풀이 코드와 마디마다 비출 줄                                          */
/* ------------------------------------------------------------------ */

const STD = {
  python: `def solution(n, ops):
    parent = list(range(n + 1))

    def find(x):
        root = x
        while parent[root] != root:  # 루트까지 올라갑니다
            root = parent[root]
        while parent[x] != root:  # 지나온 칸을 루트에 바로 붙입니다(경로 압축)
            parent[x], x = root, parent[x]
        return root

    answer = []
    for cmd, a, b in ops:
        ra, rb = find(a), find(b)
        if cmd == 0:
            if ra != rb:  # 서로 다른 집합이면 루트끼리 잇습니다
                parent[rb] = ra
        else:
            answer.append('YES' if ra == rb else 'NO')
    return answer`,
  javascript: `function solution(n, ops) {
  const parent = Array.from({ length: n + 1 }, (_, i) => i);

  const find = (x) => {
    let root = x;
    while (parent[root] !== root) root = parent[root]; // 루트까지 올라갑니다
    while (parent[x] !== root) { // 지나온 칸을 루트에 바로 붙입니다(경로 압축)
      const next = parent[x];
      parent[x] = root;
      x = next;
    }
    return root;
  };

  const answer = [];
  for (const [cmd, a, b] of ops) {
    const ra = find(a);
    const rb = find(b);
    if (cmd === 0) {
      if (ra !== rb) parent[rb] = ra; // 서로 다른 집합이면 루트끼리 잇습니다
    } else {
      answer.push(ra === rb ? 'YES' : 'NO');
    }
  }
  return answer;
}`,
};
const std = {
  start: lines(STD, ['parent = list(range', 'answer = []'], ['const parent = Array.from', 'const answer = []']),
  find: (who: 'a' | 'b', hops: number): CodeHighlights =>
    lines(
      STD,
      ['ra, rb = find(a), find(b)', 'root = x', 'while parent[root] != root', ...(hops ? ['root = parent[root]'] : ['return root'])],
      [who === 'a' ? 'const ra = find(a)' : 'const rb = find(b)', 'let root = x', 'while (parent[root] !== root)', ...(hops ? [] : ['return root'])],
    ),
  squash: lines(STD, ['while parent[x] != root', 'parent[x], x = root, parent[x]'], ['while (parent[x] !== root)', 'const next = parent[x]', 'parent[x] = root', 'x = next']),
  link: lines(STD, ['if cmd == 0', 'if ra != rb', 'parent[rb] = ra'], ['if (cmd === 0)', 'if (ra !== rb) parent[rb] = ra']),
  same: lines(STD, ['if cmd == 0', 'if ra != rb'], ['if (cmd === 0)', 'if (ra !== rb)']),
  verdict: lines(STD, ['answer.append'], ['answer.push']),
  done: lines(STD, ['return answer'], ['return answer']),
};

const LABEL = {
  python: `def solution(n, ops):
    group = list(range(n + 1))  # group[x] = x가 든 집합의 번호표
    members = [[i] for i in range(n + 1)]  # members[번호표] = 그 집합의 원소들

    answer = []
    for cmd, a, b in ops:
        ga, gb = group[a], group[b]
        if cmd == 0:
            if ga != gb:
                if len(members[ga]) < len(members[gb]):  # 적은 쪽을 큰 쪽으로 옮깁니다
                    ga, gb = gb, ga
                for x in members[gb]:
                    group[x] = ga  # 번호표를 다시 붙입니다
                members[ga].extend(members[gb])
                members[gb] = []
        else:
            answer.append('YES' if ga == gb else 'NO')
    return answer`,
  javascript: `function solution(n, ops) {
  const group = Array.from({ length: n + 1 }, (_, i) => i); // group[x] = x가 든 집합의 번호표
  const members = Array.from({ length: n + 1 }, (_, i) => [i]); // members[번호표] = 그 집합의 원소들

  const answer = [];
  for (const [cmd, a, b] of ops) {
    let ga = group[a];
    let gb = group[b];
    if (cmd === 0) {
      if (ga !== gb) {
        if (members[ga].length < members[gb].length) [ga, gb] = [gb, ga]; // 적은 쪽을 큰 쪽으로 옮깁니다
        for (const x of members[gb]) {
          group[x] = ga; // 번호표를 다시 붙입니다
          members[ga].push(x);
        }
        members[gb] = [];
      }
    } else {
      answer.push(ga === gb ? 'YES' : 'NO');
    }
  }
  return answer;
}`,
};
const lab = {
  start: lines(LABEL, ['group = list(range', 'members = [[i]', 'answer = []'], ['const group = Array.from', 'const members = Array.from', 'const answer = []']),
  read: lines(LABEL, ['ga, gb = group[a], group[b]'], ['let ga = group[a]', 'let gb = group[b]']),
  same: lines(LABEL, ['ga, gb = group[a], group[b]', 'if cmd == 0', 'if ga != gb'], ['let ga = group[a]', 'let gb = group[b]', 'if (cmd === 0)', 'if (ga !== gb)']),
  pick: lines(LABEL, ['if ga != gb', 'if len(members[ga]) < len(members[gb])'], ['if (ga !== gb)', 'if (members[ga].length < members[gb].length)']),
  move: lines(
    LABEL,
    ['for x in members[gb]', 'group[x] = ga', 'members[ga].extend', 'members[gb] = []'],
    ['for (const x of members[gb])', 'group[x] = ga', 'members[ga].push(x)', 'members[gb] = []'],
  ),
  verdict: lines(LABEL, ['ga, gb = group[a], group[b]', 'answer.append'], ['let ga = group[a]', 'let gb = group[b]', 'answer.push']),
  done: lines(LABEL, ['return answer'], ['return answer']),
};

const NOSQUASH = {
  python: `# 주의: 경로 압축 없이 루트만 이어 붙이는 풀이입니다. 답은 맞지만 사슬이 길어지면 느립니다
def solution(n, ops):
    parent = list(range(n + 1))

    def find(x):
        while parent[x] != x:  # 루트까지 한 칸씩 올라갑니다(압축 없음)
            x = parent[x]
        return x

    answer = []
    for cmd, a, b in ops:
        ra, rb = find(a), find(b)
        if cmd == 0:
            if ra != rb:  # 서로 다른 집합이면 루트끼리 잇습니다
                parent[rb] = ra
        else:
            answer.append('YES' if ra == rb else 'NO')
    return answer`,
  javascript: `// 주의: 경로 압축 없이 루트만 이어 붙이는 풀이입니다. 답은 맞지만 사슬이 길어지면 느립니다
function solution(n, ops) {
  const parent = Array.from({ length: n + 1 }, (_, i) => i);

  const find = (x) => {
    while (parent[x] !== x) x = parent[x]; // 루트까지 한 칸씩 올라갑니다(압축 없음)
    return x;
  };

  const answer = [];
  for (const [cmd, a, b] of ops) {
    const ra = find(a);
    const rb = find(b);
    if (cmd === 0) {
      if (ra !== rb) parent[rb] = ra; // 서로 다른 집합이면 루트끼리 잇습니다
    } else {
      answer.push(ra === rb ? 'YES' : 'NO');
    }
  }
  return answer;
}`,
};
const slow = {
  start: lines(NOSQUASH, ['parent = list(range', 'answer = []'], ['const parent = Array.from', 'const answer = []']),
  find: (who: 'a' | 'b', hops: number): CodeHighlights =>
    lines(
      NOSQUASH,
      ['ra, rb = find(a), find(b)', 'while parent[x] != x', ...(hops ? ['x = parent[x]'] : ['return x'])],
      [who === 'a' ? 'const ra = find(a)' : 'const rb = find(b)', 'while (parent[x] !== x)', ...(hops ? [] : ['return x'])],
    ),
  link: lines(NOSQUASH, ['if cmd == 0', 'if ra != rb', 'parent[rb] = ra'], ['if (cmd === 0)', 'if (ra !== rb) parent[rb] = ra']),
  same: lines(NOSQUASH, ['if cmd == 0', 'if ra != rb'], ['if (cmd === 0)', 'if (ra !== rb)']),
  verdict: lines(NOSQUASH, ['answer.append'], ['answer.push']),
  done: lines(NOSQUASH, ['return answer'], ['return answer']),
};

/* ------------------------------------------------------------------ */
/* 장면과 도구                                                          */
/* ------------------------------------------------------------------ */

const W = 500;
const H = 312;
const FULL: Rect = { x: 0, y: 0, w: W, h: H };
const CELL = 50;
const STRIDE = 58;
const X0 = 22;
const CELL_Y = 64;
const BOTTOM = CELL_Y + CELL;
const LEGEND_Y = 218;
const LANE_Y = 268;

const cellRect = (v: number): Rect => ({ x: X0 + v * STRIDE, y: CELL_Y, w: CELL, h: CELL });
const mid = (v: number) => X0 + v * STRIDE + CELL / 2;
const cid = (v: number) => `v:${v}`;
const lid = (v: number) => `p:${v}`;

// 자식 칸 아래로 내려갔다가 부모 칸 아래로 올라가는 선. 자식마다 깊이와 부모 쪽 들어가는 자리가 달라 서로 겹치지 않는다.
function arc(child: number, parent: number): Point[] {
  if (child === parent) return [];
  const dx = Math.abs(parent - child);
  const dip = BOTTOM + 10 + 9 * dx + 2 * child;
  const arrive = mid(parent) + (child < parent ? -1 : 1) * Math.min(16, 4 + 2 * dx);
  return [[mid(child), BOTTOM], [mid(child), dip], [arrive, dip], [arrive, BOTTOM]];
}

const LANE = { id: 'ans', x: 96, y: LANE_Y, slotW: 56, slotH: 30, gap: 6, max: 6 };

function board(kind: 'forest' | 'label'): Scene {
  const items: Item[] = [{ id: 'op', kind: 'token', rect: { x: 8, y: 10, w: 300, h: 32 }, tone: 'plain', text: `연산 ${M}개, 시작 전` }];
  if (kind === 'forest') {
    for (let v = 0; v < COUNT; v++) items.push({ id: lid(v), kind: 'line', rect: FULL, tone: 'trail', points: [] });
  }
  for (let v = 0; v < COUNT; v++) {
    items.push({ id: cid(v), kind: 'cell', rect: cellRect(v), tone: 'plain', text: String(v), sub: kind === 'forest' ? '루트' : `집합 ${v}` });
  }
  items.push({
    id: 'legend',
    kind: 'text',
    rect: { x: 8, y: LEGEND_Y, w: 484, h: 24 },
    tone: 'muted',
    text: kind === 'forest' ? '선은 칸에서 부모 칸으로 이어집니다. 선이 없는 칸이 루트입니다.' : '칸 아래 글씨는 그 원소가 든 집합의 번호표입니다.',
  });
  items.push({ id: 'res-label', kind: 'text', rect: { x: 8, y: LANE_Y, w: 84, h: 30 }, tone: 'muted', text: '확인 결과' });
  return { width: W, height: H, items };
}

const wait = (ms: number): Action => ({ type: 'wait', ms });
const focus = (ids: string[]): Action => ({ type: 'focus', ids });
const setCell = (v: number, patch: { tone?: Tone; sub?: string }): Action => ({ type: 'set', id: cid(v), patch });
const opText = (i: number, [cmd, a, b]: Op) => `연산 ${i + 1}/${M}: ${cmd} ${a} ${b} (${cmd === 0 ? '합치기' : '확인'})`;
const ansTone = (yes: boolean): Tone => (yes ? 'good' : 'queued');

// 자막이 글자당 20ms 이상 보이도록, 모자란 만큼 마디 끝에 wait를 넣는다.
function holdCaptions(viz: Visualization): Visualization {
  for (const step of viz.steps) {
    const plan = planStep(step);
    step.phases.forEach((phase, i) => {
      const p = plan.phases[i];
      const tail = i < step.phases.length - 1 ? PHASE_GAP : step.isKeyframe ? KEYFRAME_TAIL : STEP_TAIL;
      const need = 20 * [...phase.caption].length;
      if (p.end - p.start + tail >= need) return;
      const actionsEnd = Math.max(p.start, ...p.actions.map((a) => a.start + a.duration)) - p.start;
      phase.actions.push(wait(Math.ceil(need - tail - actionsEnd)));
    });
  }
  return viz;
}

// 새 연산으로 넘어가며 지난 표시를 거두고 연산 이름표를 바꾼다. 지난 단계에 남겨 둔 색은 여기서 되돌린다.
function opening(text: string, lingering: Map<string, Tone>, ids: string[]): Action[] {
  const resets: Action[] = [...lingering].map(([id, tone]): Action => ({ type: 'set', id, patch: { tone } }));
  lingering.clear();
  return together([{ type: 'set', id: 'op', patch: { text }, pop: true }, { type: 'clearMarks' }, ...resets, ids.length ? focus(ids) : { type: 'unfocus' }]);
}

// 이전 화살표를 거두고 이 칸들만 밝힌다
const look = (ids: string[]): Action[] => together([{ type: 'clearMarks' }, focus(ids)]);

// 서로 다른 두 원소를 가리키는 화살표. 같은 원소이면 그을 수 없으니 없다.
const between = (from: number, to: number, verdict: 'new' | 'seen' | 'good' | 'bad', label: string): Action[] =>
  from === to ? [] : [{ type: 'arrow', from: cid(from), to: cid(to), verdict, label }];

/* ------------------------------------------------------------------ */
/* 정석·함정: 유니온 파인드 (경로 압축 있음 / 없음)                        */
/* ------------------------------------------------------------------ */

interface Find { x: number; path: number[]; root: number; fixed: number[] }

function forestViz(squash: boolean): Visualization {
  const hl = squash ? std : slow;
  const rec = new StepRecorder(board('forest'));
  const lane = new Lane(rec, LANE);
  const parent = Array.from({ length: COUNT }, (_, i) => i);
  const answer: string[] = [];
  const lingering = new Map<string, Tone>();
  let work = 0;
  let cur = { cmd: '-', a: '-', b: '-', ra: '-', rb: '-' };

  const meta = () => ({
    work,
    variables: { ...cur, parent: `[${parent.join(', ')}]`, answer: `[${answer.join(', ')}]` },
  });
  const subOf = (v: number) => (parent[v] === v ? '루트' : `부모 ${parent[v]}`);

  // 부모를 따라 루트까지 올라가고(압축이 있으면 지나온 칸을 루트에 붙이고), 본 칸과 고친 칸을 센다.
  const find = (x: number): Find => {
    const path = [x];
    while (parent[path.at(-1)!] !== path.at(-1)) path.push(parent[path.at(-1)!]);
    const root = path.at(-1)!;
    const fixed = squash ? path.slice(0, -1).filter((v) => parent[v] !== root) : [];
    for (const v of fixed) parent[v] = root;
    work += path.length + fixed.length;
    return { x, path, root, fixed };
  };

  const climb = (path: number[]): Action[] => {
    const hops = path.length - 1;
    const arrows = path.slice(1).map((to, k): Action => ({
      type: 'arrow',
      from: cid(path[k]),
      to: cid(to),
      verdict: k === hops - 1 ? 'good' : 'seen',
      label: k === hops - 1 ? `루트 ↑${hops}` : `↑${k + 1}`,
    }));
    return hops > 3 ? together(arrows) : arrows;
  };

  rec.step({ title: squash ? '원소마다 자기 자신을 부모로 두고 시작' : '원소마다 자기 자신을 부모로 두고 시작(압축 없음)', codeHighlights: hl.start, ...meta() });
  rec.phase('준비', `원소 0~${N}번이 각각 부모가 자기 자신인 집합 ${COUNT}개로 시작합니다.`, hl.start);
  rec.do(wait(500));

  OPS.forEach((op, i) => {
    const [cmd, a, b] = op;
    const fa = find(a);
    const fb = find(b);
    const same = fa.root === fb.root;
    const merge = cmd === 0 && !same;
    if (merge) {
      parent[fb.root] = fa.root;
      work++;
    }
    const ans = same ? 'YES' : 'NO';
    if (cmd === 1) answer.push(ans);
    cur = { cmd: String(cmd), a: String(a), b: String(b), ra: String(fa.root), rb: String(fb.root) };

    let title: string;
    let main: CodeHighlights;
    if (cmd === 1) {
      title = `연산 ${i + 1}: ${a}번과 ${b}번 확인 — ${ans}`;
      main = hl.verdict;
    } else if (merge) {
      title = `연산 ${i + 1}: ${a}번과 ${b}번 합치기 — 루트 ${fb.root}번을 ${fa.root}번 밑에 붙임`;
      main = hl.link;
    } else {
      title = `연산 ${i + 1}: ${a}번과 ${b}번은 이미 같은 집합 — 그대로 둠`;
      main = hl.same;
    }
    rec.step({ title, codeHighlights: main, ...meta() });

    const findPhases = (f: Find, who: 'a' | 'b', first: boolean) => {
      const hops = f.path.length - 1;
      const ids = f.path.map(cid);
      rec.phase(
        `${who}의 루트 찾기`,
        hops ? `${f.x}번에서 부모를 ${hops}칸 따라 올라가 루트 ${f.root}번을 찾았습니다.` : `${f.x}번은 부모가 자기 자신이라 루트입니다.`,
        hl.find(who, hops),
      );
      rec.do(...(first ? opening(opText(i, op), lingering, ids) : look(ids)), ...climb(f.path));
      if (!f.fixed.length) return;
      rec.phase(`${who} 경로 압축`, `지나온 ${f.fixed.join(', ')}번 칸을 루트 ${f.root}번에 바로 붙입니다.`, std.squash);
      const sets = f.fixed.flatMap((v): Action[] => {
        lingering.set(lid(v), 'trail');
        return [{ type: 'set', id: lid(v), patch: { points: arc(v, f.root), tone: 'path' } }, setCell(v, { sub: subOf(v) })];
      });
      rec.do(...together(sets));
    };
    findPhases(fa, 'a', true);
    findPhases(fb, 'b', false);

    if (cmd === 1) {
      rec.phase(
        '판정',
        same ? `루트가 둘 다 ${fa.root}번이라 YES를 적습니다.` : `루트가 ${fa.root}번과 ${fb.root}번으로 달라 NO를 적습니다.`,
        hl.verdict,
      );
      rec.do(...look([cid(a), cid(b)]), ...(same ? between(a, b, 'good', `같은 루트 ${fa.root}`) : between(fa.root, fb.root, 'bad', `루트 ${fa.root} ≠ ${fb.root}`)));
      lane.push({ id: `r${i}`, text: ans, tone: ansTone(same) }, 'op');
    } else if (merge) {
      rec.phase('합치기', `루트 ${fb.root}번을 루트 ${fa.root}번 밑에 붙입니다.`, hl.link);
      lingering.set(lid(fb.root), 'trail');
      rec.do(
        ...look([cid(fa.root), cid(fb.root)]),
        ...together([
          { type: 'set', id: lid(fb.root), patch: { points: arc(fb.root, fa.root), tone: 'path' } },
          setCell(fb.root, { sub: `부모 ${fa.root}` }),
        ]),
      );
    } else {
      rec.phase('이미 같은 집합', `두 루트가 같은 ${fa.root}번이라 그대로 둡니다.`, hl.same);
      rec.do(...look([cid(fa.root)]));
    }
  });

  const roots = parent.flatMap((p, v) => (p === v ? [v] : []));
  const text = `연산 ${M}개를 모두 처리했습니다. 확인 결과는 ${answer.join(', ')}입니다.`;
  rec.step({ title: `연산 끝 — 확인 결과 ${answer.join(', ')}`, codeHighlights: hl.done, ...meta(), answer, isKeyframe: true });
  if (squash) {
    rec.phase('결과 확인', `${text} 칸을 ${work}번 들여다보거나 고쳤습니다.`, hl.done);
    rec.do(...opening(`연산 ${M}개 처리 끝`, lingering, []), ...together(roots.map((v) => setCell(v, { tone: 'good' })), true));
  } else {
    const best = bestWork();
    rec.phase('결과 확인', `정석은 ${best}번인데 이 풀이는 ${work}번입니다. 최대 입력(연산 10만 개)이면 사슬 5만 칸을 5만 번 올라 약 25억 번이 됩니다.`, hl.done);
    const compare: Action[] = [
      { type: 'remove', id: 'legend' },
      { type: 'add', item: { id: 'best', kind: 'token', rect: { x: 40, y: LEGEND_Y - 6, w: 200, h: 30 }, tone: 'good', text: `정석 ${best}번` } },
      { type: 'add', item: { id: 'mine', kind: 'token', rect: { x: 260, y: LEGEND_Y - 6, w: 200, h: 30 }, tone: 'bad', text: `이 풀이 ${work}번` } },
    ];
    rec.do(...opening(`연산 ${M}개 처리 끝`, lingering, []), ...together(compare, true));
  }
  return holdCaptions(rec.finish());
}

// 정석(경로 압축 있음)이 같은 연산을 처리하며 센 마지막 work
const bestWork = () => forestViz(true).steps.at(-1)!.work;

/* ------------------------------------------------------------------ */
/* 대안: 집합 번호표 다시 붙이기                                          */
/* ------------------------------------------------------------------ */

function labelViz(): Visualization {
  const rec = new StepRecorder(board('label'));
  const lane = new Lane(rec, LANE);
  const group = Array.from({ length: COUNT }, (_, i) => i);
  const members = Array.from({ length: COUNT }, (_, i) => [i]);
  const answer: string[] = [];
  const lingering = new Map<string, Tone>();
  let work = 0;
  let cur = { cmd: '-', a: '-', b: '-', ga: '-', gb: '-' };

  const meta = () => ({
    work,
    variables: {
      ...cur,
      group: `[${group.join(', ')}]`,
      members: `[${members.map((m) => `[${m.join(',')}]`).join(', ')}]`,
      answer: `[${answer.join(', ')}]`,
    },
  });

  rec.step({ title: '원소마다 자기 번호를 집합 번호표로 두고 시작', codeHighlights: lab.start, ...meta() });
  rec.phase('준비', `원소 0~${N}번이 각각 번호표가 자기 번호인 집합 ${COUNT}개로 시작합니다.`, lab.start);
  rec.do(wait(500));

  OPS.forEach((op, i) => {
    const [cmd, a, b] = op;
    let ga = group[a];
    let gb = group[b];
    const readGa = ga;
    const readGb = gb;
    const same = ga === gb;
    work += 2;
    const merge = cmd === 0 && !same;
    // 같은 크기일 때는 바꾸지 않는다: 코드의 `<`와 같다
    const sizeA = members[ga].length;
    const sizeB = members[gb].length;
    if (merge && sizeA < sizeB) [ga, gb] = [gb, ga];
    const [big, small] = [ga, gb];
    const moved = merge ? [...members[small]] : [];
    for (const x of moved) {
      group[x] = big;
      members[big].push(x);
    }
    if (merge) {
      members[small] = [];
      work += moved.length;
    }
    const ans = same ? 'YES' : 'NO';
    if (cmd === 1) answer.push(ans);
    cur = { cmd: String(cmd), a: String(a), b: String(b), ga: String(merge ? big : readGa), gb: String(merge ? small : readGb) };

    let title: string;
    let main: CodeHighlights;
    if (cmd === 1) {
      title = `연산 ${i + 1}: ${a}번과 ${b}번 확인 — ${ans}`;
      main = lab.verdict;
    } else if (merge) {
      title = `연산 ${i + 1}: ${a}번과 ${b}번 합치기 — 집합 ${small}의 원소 ${moved.length}개를 집합 ${ro(big)} 옮김`;
      main = lab.move;
    } else {
      title = `연산 ${i + 1}: ${a}번과 ${b}번은 이미 같은 집합 — 그대로 둠`;
      main = lab.same;
    }
    rec.step({ title, codeHighlights: main, ...meta() });

    const mark = between(a, b, cmd === 1 ? (same ? 'good' : 'bad') : same ? 'seen' : 'new', same ? `같은 집합 ${readGa}` : `집합 ${readGa} ≠ ${readGb}`);
    if (cmd === 1) {
      rec.phase(
        '판정',
        same ? `둘 다 집합 ${readGa}에 있어 YES를 적습니다.` : `집합이 ${josa(readGa, '과', '와')} ${ro(readGb)} 달라 NO를 적습니다.`,
        lab.verdict,
      );
      rec.do(...opening(opText(i, op), lingering, [cid(a), cid(b)]), ...mark);
      lane.push({ id: `r${i}`, text: ans, tone: ansTone(same) }, 'op');
      return;
    }
    rec.phase(
      '번호표 읽기',
      same ? `${a}번과 ${b}번은 둘 다 집합 ${readGa}에 있어 그대로 둡니다.` : `${a}번은 집합 ${readGa}, ${b}번은 집합 ${readGb}에 있습니다.`,
      same ? lab.same : lab.read,
    );
    rec.do(...opening(opText(i, op), lingering, [cid(a), cid(b)]), ...mark);
    if (!merge) return;

    const tie = sizeA === sizeB;
    rec.phase(
      '작은 쪽 고르기',
      tie
        ? `두 집합의 원소가 ${moved.length}개로 같아 ${small}번 집합을 옮깁니다.`
        : `${small}번 집합은 원소 ${moved.length}개, ${big}번 집합은 ${members[big].length - moved.length}개라 작은 쪽을 옮깁니다.`,
      lab.pick,
    );
    rec.do(...look(moved.map(cid)));

    rec.phase('번호표 다시 붙이기', `${moved.join(', ')}번 원소의 집합을 ${ro(big)} 고칩니다.`, lab.move);
    for (const x of moved) lingering.set(cid(x), 'plain');
    rec.do(...together(moved.map((x) => setCell(x, { tone: 'good', sub: `집합 ${big}` }))));
  });

  rec.step({ title: `연산 끝 — 확인 결과 ${answer.join(', ')}`, codeHighlights: lab.done, ...meta(), answer, isKeyframe: true });
  rec.phase(
    '결과 확인',
    `확인 결과는 ${answer.join(', ')}입니다. 칸을 ${work}번 들여다보거나 고쳤지만, 큰 집합끼리 합치면 작은 쪽 원소를 모두 옮겨 적어야 합니다.`,
    lab.done,
  );
  rec.do(...opening(`연산 ${M}개 처리 끝`, lingering, []));
  return holdCaptions(rec.finish());
}

/* ------------------------------------------------------------------ */
/* 문제 정의                                                            */
/* ------------------------------------------------------------------ */

const problem: Problem = {
  id: 'disjoint-set',
  title: '집합의 표현',
  level: 'G5',
  category: 'graph',
  sourceUrl: 'https://www.acmicpc.net/problem/1717',
  description: {
    summary:
      '처음에는 0부터 n까지의 수가 각각 따로 한 집합씩 있습니다. 연산이 차례로 주어집니다. 합치기 연산은 두 수가 든 집합을 하나로 합치고, 확인 연산은 두 수가 같은 집합에 있는지 묻습니다. 확인 연산마다 같으면 YES, 아니면 NO를 차례로 구합니다. 코드는 입력을 읽은 뒤 부르는 solution 함수만 보여 줍니다. 백준에 낼 때는 입력 읽기와 출력을 붙여 주세요.',
    rules: [
      '입력은 첫 줄에 n과 연산 수 m, 다음 m줄에 연산 "명령 a b"',
      'n은 1 이상 1,000,000 이하, m은 1 이상 100,000 이하',
      '명령 0은 a가 든 집합과 b가 든 집합을 합치고, 명령 1은 a와 b가 같은 집합인지 확인',
      'a와 b는 0 이상 n 이하의 정수이고, 서로 같을 수도 있음',
      '확인 연산마다 같으면 YES(또는 yes), 아니면 NO(또는 no)를 한 줄에 하나씩 출력',
      '시간 제한 2초, 메모리 제한 128MB',
    ],
    examples: [{ input: '7 8\n0 1 3\n1 1 7\n0 7 6\n1 7 1\n0 3 7\n0 4 2\n0 1 1\n1 1 1', output: 'NO\nNO\nYES' }],
  },
  keyIntuitions: [
    '"같은 집합인가"는 집합마다 대표(루트) 하나를 정해 두고, 두 수의 대표가 같은지만 보면 됩니다. 수마다 부모 칸 하나를 두고 부모를 따라 올라가면 대표를 찾을 수 있습니다.',
    '합칠 때는 두 대표 가운데 하나를 다른 쪽 밑에 붙이기만 하면 됩니다. 원소를 하나하나 옮기지 않으니 합치기가 한 칸 고치는 일로 끝납니다.',
    '이어 붙이기만 하면 부모 사슬이 한 줄로 길어져 확인마다 끝까지 올라갑니다. 대표를 찾은 김에 지나온 칸을 대표에 바로 붙이면(경로 압축) 같은 길을 다시 오르지 않습니다.',
  ],
  demo: {
    input: [N, OPS],
    label: `원소 0~${N}, 연산 ${M}개: 앞 6개로 0 → 1 → … → 6 사슬을 만들고, 사슬 아래쪽을 되풀이해 확인`,
  },
  workUnit: '칸을 들여다보거나 고친 횟수',
  approaches: [
    {
      id: 'disjoint-set-find',
      name: '유니온 파인드 (경로 압축)',
      rank: 'BEST',
      timeComplexity: 'O(n + m log n)',
      spaceComplexity: 'O(n)',
      verdict: '수마다 부모 칸을 두고, 대표를 찾으며 지나온 칸을 대표에 바로 붙이는 정석 풀이입니다.',
      pros: [
        '합치기는 두 대표를 잇는 한 칸 수정이라 집합이 아무리 커도 원소를 옮기지 않습니다.',
        '경로 압축 덕에 한 번 올라간 길은 다음부터 대표 바로 아래라 한두 칸이면 됩니다.',
        '부모 배열 하나로 끝나서 메모리가 작고 코드가 짧습니다.',
      ],
      cons: ['대표를 찾는 find 함수를 반복문으로 써야 합니다. 재귀로 쓰면 사슬이 길 때 Python에서 재귀 깊이 제한에 걸립니다.'],
      whyThisRank:
        '합치기와 확인이 모두 거의 한두 칸 일이라, 연산 10만 개와 원소 100만 개 입력을 넉넉히 시간 안에 처리하는 표준 해법입니다.',
      code: STD,
      visualize: () => forestViz(true),
    },
    {
      id: 'disjoint-set-label',
      name: '집합 번호표 다시 붙이기',
      rank: 'ALTERNATIVE',
      timeComplexity: 'O(n + m log m)',
      spaceComplexity: 'O(n)',
      verdict: '원소마다 집합 번호표를 적어 두고, 합칠 때 작은 집합의 원소들 번호표를 큰 집합 번호로 고쳐 적습니다.',
      pros: [
        '확인은 번호표 두 개를 비교하는 한 번으로 끝나서 부모를 따라 올라갈 필요가 없습니다.',
        '작은 쪽을 큰 쪽으로 옮기면 한 원소가 옮겨질 때마다 집합 크기가 두 배 이상 되어, 전체 옮김은 O(m log m)로 묶입니다.',
      ],
      cons: [
        '합칠 때 작은 집합의 원소를 모두 옮겨 적고, 집합마다 원소 목록을 따로 들고 있어야 합니다.',
        '원소 100만 개 입력에서는 원소 목록 100만 개를 만드는 메모리와 시간이 유니온 파인드보다 훨씬 큽니다.',
      ],
      whyThisRank:
        '답은 맞고 상한도 O(m log m)로 묶이지만, 부모 칸 하나만 고치면 되는 유니온 파인드보다 합칠 때 옮겨 적는 일과 메모리가 더 듭니다.',
      code: LABEL,
      visualize: labelViz,
    },
    {
      id: 'disjoint-set-chain',
      name: '경로 압축 없는 유니온 파인드',
      rank: 'TRAP',
      trap: 'slow',
      timeComplexity: 'O(n + m × n)',
      spaceComplexity: 'O(n)',
      verdict: '대표만 이어 붙이고 압축을 하지 않으면 부모 사슬이 한 줄로 길어져, 확인마다 끝까지 올라가느라 시간 초과가 납니다.',
      pros: ['유니온 파인드 뼈대에서 압축 두 줄만 빼서 코드가 가장 짧고, 답은 항상 맞습니다.'],
      cons: [
        '"k번을 k − 1번과 합치기"를 되풀이하면 대표가 계속 위로 얹혀 사슬이 한 줄로 늘어납니다.',
        '사슬 아래쪽 원소를 확인할 때마다 사슬 전체를 올라가서, 연산 10만 개면 사슬 5만 칸을 5만 번 올라 약 25억 번이 됩니다.',
      ],
      whyThisRank:
        '합치기가 가볍다는 이유로 압축을 빼기 쉽지만, 사슬이 길어지는 순서의 입력을 만나면 확인마다 사슬 길이만큼 걸려 2초 안에 끝나지 않습니다.',
      code: NOSQUASH,
      visualize: () => forestViz(false),
    },
  ],
  checks: {
    cases: [
      {
        args: [7, [[0, 1, 3], [1, 1, 7], [0, 7, 6], [1, 7, 1], [0, 3, 7], [0, 4, 2], [0, 1, 1], [1, 1, 1]]],
        expected: ['NO', 'NO', 'YES'],
      },
      { args: [1, [[1, 0, 1], [1, 0, 0], [1, 1, 1]]], expected: ['NO', 'YES', 'YES'] },
      { args: [4, [[1, 0, 4]]], expected: ['NO'] },
      { args: [3, [[0, 2, 2], [1, 2, 2], [0, 0, 3], [1, 3, 0], [1, 0, 2]]], expected: ['YES', 'YES', 'NO'] },
      { args: [5, [[0, 0, 1], [0, 1, 2], [0, 2, 3], [0, 3, 4], [1, 0, 4], [1, 4, 0]]], expected: ['YES', 'YES'] },
      { args: [N, OPS], expected: ['YES', 'YES', 'NO', 'YES', 'YES'] },
    ],
    random: (rand) => {
      const pick = (k: number) => Math.floor(rand() * k);
      const n = 1 + pick(8);
      const ops: Op[] = Array.from({ length: 1 + pick(10) }, () => [pick(2), pick(n + 1), pick(n + 1)]);
      ops[pick(ops.length)][0] = 1;
      return [n, ops];
    },
  },
};

export default problem;

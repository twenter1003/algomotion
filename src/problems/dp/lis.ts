// 가장 긴 증가하는 부분 수열: 정석 끝나는 칸별 길이 표(dp), 대안 이분 탐색으로 끝값 표 관리, 함정 먼저 만난 큰 수 바로 붙이기(그리디)를 같은 장면에서 움직인다.
// 장면은 위 줄에 수열 A, 아래 줄에 풀이마다 다른 값(dp / tails / count), 맨 아래 계산 글과 오른쪽 길이 표시이다.
import type { Action, Item, ItemPatch, Problem, Scene, Tone, Visualization } from '../../engine/model.ts';
import { StepRecorder } from '../../engine/recorder.ts';
import { KEYFRAME_TAIL, PHASE_GAP, STEP_TAIL, planStep } from '../../engine/timeline.ts';
import { josa, lines, ro, together } from '../shared.ts';

// 시각화 입력: 길이 8. 그리디는 5, 8, 9로 3개, 정답은 2, 3, 6, 9로 4개다. 6이 두 번 나와 같은 값은 이어 붙일 수 없다는 것도 보인다
const SEQ = [5, 8, 2, 6, 3, 6, 9, 7];
const N = SEQ.length;

// 칸마다 끝나는 가장 긴 길이(정석), 정답 수열 하나(마지막 그림용), 그리디가 고르는 칸
const DP: number[] = SEQ.map(() => 1);
SEQ.forEach((v, i) => SEQ.slice(0, i).forEach((w, j) => { if (w < v) DP[i] = Math.max(DP[i], DP[j] + 1); }));
const BEST = Math.max(...DP);
const PATH: number[] = [];
for (let i = DP.indexOf(BEST); i >= 0; i = SEQ.findLastIndex((w, j) => j < i && w < SEQ[i] && DP[j] === DP[i] - 1)) PATH.unshift(i);
const GREEDY: number[] = [];
SEQ.forEach((v, i) => { if (!GREEDY.length || v > SEQ[GREEDY.at(-1)!]) GREEDY.push(i); });

/* ------------------------------------------------------------------ */
/* 풀이 코드와 마디마다 비출 줄                                          */
/* ------------------------------------------------------------------ */

const TABLE = {
  python: `def solution(a):
    n = len(a)
    dp = [1] * n  # dp[i] = a[i]로 끝나는 가장 긴 증가 부분 수열의 길이 (혼자만 고르면 1)

    for i in range(n):
        for j in range(i):
            if a[j] < a[i]:  # 더 작은 앞쪽 수에만 이어 붙일 수 있음 (같은 값은 안 됨)
                dp[i] = max(dp[i], dp[j] + 1)

    return max(dp)`,
  javascript: `function solution(a) {
  const n = a.length;
  const dp = Array(n).fill(1); // dp[i] = a[i]로 끝나는 가장 긴 증가 부분 수열의 길이 (혼자만 고르면 1)

  for (let i = 0; i < n; i++) {
    for (let j = 0; j < i; j++) {
      if (a[j] < a[i]) { // 더 작은 앞쪽 수에만 이어 붙일 수 있음 (같은 값은 안 됨)
        dp[i] = Math.max(dp[i], dp[j] + 1);
      }
    }
  }

  return Math.max(...dp);
}`,
};
const TABLE_AT = {
  start: lines(TABLE, ['n = len(a)', 'dp = [1] * n'], ['const n = a.length', 'const dp = Array(n)']),
  init: lines(TABLE, ['dp = [1] * n'], ['const dp = Array(n)']),
  head: lines(TABLE, ['for i in range(n)'], ['for (let i = 0; i < n']),
  look: lines(TABLE, ['for j in range(i)', 'if a[j] < a[i]'], ['for (let j = 0', 'if (a[j] < a[i])']),
  put: lines(TABLE, ['dp[i] = max(dp[i], dp[j] + 1)'], ['dp[i] = Math.max(dp[i], dp[j] + 1)']),
  done: lines(TABLE, ['return max(dp)'], ['return Math.max(...dp)']),
};

const TAILS = {
  python: `def solution(a):
    tails = []  # tails[k] = 길이 k + 1짜리 증가 부분 수열이 끝날 수 있는 가장 작은 값

    for v in a:
        lo, hi = 0, len(tails)  # tails에서 v 이상인 첫 자리를 이분 탐색
        while lo < hi:
            mid = (lo + hi) // 2
            if tails[mid] < v:
                lo = mid + 1
            else:
                hi = mid
        if lo == len(tails):
            tails.append(v)  # 모두 v보다 작음: 더 긴 수열이 생김
        else:
            tails[lo] = v  # 같은 길이를 더 작은 끝값으로 만들 수 있음

    return len(tails)`,
  javascript: `function solution(a) {
  const tails = []; // tails[k] = 길이 k + 1짜리 증가 부분 수열이 끝날 수 있는 가장 작은 값

  for (const v of a) {
    let lo = 0;
    let hi = tails.length; // tails에서 v 이상인 첫 자리를 이분 탐색
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (tails[mid] < v) {
        lo = mid + 1;
      } else {
        hi = mid;
      }
    }
    if (lo === tails.length) {
      tails.push(v); // 모두 v보다 작음: 더 긴 수열이 생김
    } else {
      tails[lo] = v; // 같은 길이를 더 작은 끝값으로 만들 수 있음
    }
  }

  return tails.length;
}`,
};
const TAILS_AT = {
  start: lines(TAILS, ['tails = []'], ['const tails = []']),
  empty: lines(TAILS, ['for v in a', 'lo, hi = 0, len(tails)'], ['for (const v of a)', 'let hi = tails.length']),
  search: lines(TAILS, ['lo, hi = 0, len(tails)', 'while lo < hi', 'mid = (lo + hi) // 2', 'if tails[mid] < v'], ['let hi = tails.length', 'while (lo < hi)', 'const mid = (lo + hi) >> 1', 'if (tails[mid] < v)']),
  push: lines(TAILS, ['if lo == len(tails)', 'tails.append(v)'], ['if (lo === tails.length)', 'tails.push(v)']),
  swap: lines(TAILS, ['tails[lo] = v'], ['tails[lo] = v']),
  done: lines(TAILS, ['return len(tails)'], ['return tails.length']),
};

const GREED = {
  python: `# 주의: 먼저 만난 큰 수를 바로 붙이면 뒤에 오는 더 긴 수열을 놓쳐 답이 틀립니다
def solution(a):
    count, last = 0, 0  # 고른 개수, 마지막으로 고른 수 (a[i] ≥ 1이라 0이면 아직 없음)

    for v in a:
        if v > last:  # 마지막에 고른 수보다 크면 바로 붙임
            count += 1
            last = v

    return count`,
  javascript: `// 주의: 먼저 만난 큰 수를 바로 붙이면 뒤에 오는 더 긴 수열을 놓쳐 답이 틀립니다
function solution(a) {
  let count = 0; // 고른 개수
  let last = 0; // 마지막으로 고른 수 (a[i] ≥ 1이라 0이면 아직 없음)

  for (const v of a) {
    if (v > last) { // 마지막에 고른 수보다 크면 바로 붙임
      count += 1;
      last = v;
    }
  }

  return count;
}`,
};
const GREED_AT = {
  start: lines(GREED, ['count, last = 0, 0'], ['let count = 0', 'let last = 0']),
  cmp: lines(GREED, ['for v in a', 'if v > last'], ['for (const v of a)', 'if (v > last)']),
  skip: lines(GREED, ['if v > last'], ['if (v > last)']),
  take: lines(GREED, ['count += 1', 'last = v'], ['count += 1', 'last = v']),
  done: lines(GREED, ['return count'], ['return count']),
};

/* ------------------------------------------------------------------ */
/* 장면과 자주 쓰는 동작                                                 */
/* ------------------------------------------------------------------ */

// 이름표는 맨 왼쪽 0~56, 칸은 x 62부터. 위 줄(수열)은 y 24, 아래 줄은 y 100(두 줄 사이 22px: 판정 표시 11px이 위 줄과 겹치지 않는다).
const X0 = 62;
const PITCH = 62;
const A_Y = 24;
const B_Y = 100;
const UNDER_Y = B_Y + 56;
const CALC_Y = UNDER_Y + 16 + 8;
const HEIGHT = CALC_Y + 28;
const WIDTH = X0 + N * PITCH - 8;
const aId = (i: number) => `a:${i}`;
const bId = (i: number) => `b:${i}`;
const wait = (ms: number): Action => ({ type: 'wait', ms });
const clear = (): Action[] => together([{ type: 'clearMarks' }, { type: 'unfocus' }]);
const calcTo = (text: string): Action => ({ type: 'set', id: 'calc', patch: { text } });
const setItem = (id: string, patch: ItemPatch, pop = false): Action => ({ type: 'set', id, patch, ...(pop ? { pop } : {}) });
const paint = (id: string, tone: Tone) => setItem(id, { tone });
const focus = (...ids: string[]): Action => ({ type: 'focus', ids });
const look = (from: string, to: string, verdict: 'good' | 'seen' | 'bad', label: string): Action => ({ type: 'arrow', from, to, verdict, label });
const lenTo = (text: string, tone?: Tone): Action => setItem('len', { text, ...(tone ? { tone } : {}) }, true);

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

// 세 풀이가 같이 쓰는 장면: 위 줄 수열, 아래 줄(비어 있음), 아래 줄 밑의 이름표, 계산 글, 오른쪽 길이 표시
function board(rowLabel: string, under: string[], lenText: string): Scene {
  const items: Item[] = [
    { id: 'label:a', kind: 'text', rect: { x: 0, y: A_Y, w: 56, h: 54 }, tone: 'muted', text: 'A' },
    { id: 'label:b', kind: 'text', rect: { x: 0, y: B_Y, w: 56, h: 54 }, tone: 'muted', text: rowLabel },
  ];
  for (let i = 0; i < N; i++) {
    items.push(
      { id: aId(i), kind: 'cell', rect: { x: X0 + i * PITCH, y: A_Y, w: 54, h: 54 }, tone: 'plain', text: String(SEQ[i]) },
      { id: bId(i), kind: 'cell', rect: { x: X0 + i * PITCH, y: B_Y, w: 54, h: 54 }, tone: 'plain', text: '' },
      { id: `under:${i}`, kind: 'text', rect: { x: X0 + i * PITCH, y: UNDER_Y, w: 54, h: 16 }, tone: 'muted', text: under[i] },
    );
  }
  items.push(
    { id: 'calc', kind: 'text', rect: { x: 0, y: CALC_Y, w: WIDTH - 136, h: 28 }, text: '' },
    { id: 'len', kind: 'token', rect: { x: WIDTH - 128, y: CALC_Y, w: 128, h: 28 }, tone: 'chosen', text: lenText },
  );
  return { width: WIDTH, height: HEIGHT, items };
}
const indexLabels = SEQ.map((_, i) => `${i}번`);

type Cell = number | string;
// 단계가 끝났을 때의 값만 담는 변수 표(pulse-subarray와 같은 방식)
const showAll = (xs: Cell[]) => xs.join(', ');

/* ------------------------------------------------------------------ */
/* 정석 끝나는 칸별 길이 표: 앞쪽 보기 → 길이 적기                           */
/* ------------------------------------------------------------------ */

function table(): Visualization {
  const rec = new StepRecorder(board('dp', indexLabels, '최대 길이 0'));
  let best = 0;
  let work = 0;
  const now = { i: '-' as Cell, v: '-' as Cell, base: '-' as Cell, dp: '-' as Cell };
  const meta = () => ({ work, variables: { i: now.i, 'A[i]': now.v, '앞쪽 최대 dp': now.base, 'dp[i]': now.dp, '최대 길이': best } });
  let lit: string[] = []; // 노랑 칸(바로 전에 채운 칸)
  const settle = (): Action[] => lit.map((id) => paint(id, 'visited'));

  rec.step({ title: 'dp를 모두 1로 시작', codeHighlights: TABLE_AT.start, ...meta() });
  rec.phase('시작', `길이 ${N}의 수열에서 값이 계속 커지는 부분 수열 중 가장 긴 것의 길이를 구합니다. 몇 칸을 건너뛰어도 되지만 순서는 지킵니다.`);
  rec.do(calcTo('A에서 가장 긴 증가 부분 수열의 길이'));
  rec.phase('규칙', 'dp[i]는 i번 수에서 끝나는 가장 긴 길이입니다. 앞쪽에서 더 작은 수를 찾아 그 dp에 1을 더하고, 없으면 혼자라 1입니다.', TABLE_AT.init);
  rec.do(calcTo('dp[i] = 1 + (더 작은 앞쪽 수의 dp 중 최댓값)'));

  SEQ.forEach((v, i) => {
    const before = Array.from({ length: i }, (_, j) => j);
    const small = before.filter((j) => SEQ[j] < v);
    const same = before.filter((j) => SEQ[j] === v);
    const base = Math.max(0, ...small.map((j) => DP[j]));
    work += i;
    now.i = i;
    now.v = v;
    now.base = base;
    now.dp = DP[i];
    const grew = DP[i] > best;
    if (grew) best = DP[i];

    rec.step({ title: `dp[${i}] = 1 + ${base} = ${DP[i]}`, codeHighlights: i ? TABLE_AT.put : TABLE_AT.init, ...meta() });
    if (!i) {
      rec.phase('앞쪽 보기', `${i}번 수 ${josa(v, '은', '는')} 맨 앞이라 앞쪽에 수가 없습니다.`, TABLE_AT.head);
      rec.do(...together([...settle(), paint(aId(i), 'current'), paint(bId(i), 'current'), focus(aId(i), bId(i)), calcTo(`${i}번 수 ${v}: 맨 앞`)]));
    } else {
      const sameNote = same.length ? ` 같은 값 ${v}에는 이어 붙일 수 없습니다.` : '';
      rec.phase('앞쪽 보기', small.length
        ? `앞쪽에서 ${v}보다 작은 수 ${showAll(small.map((j) => SEQ[j]))}에 이어 붙일 수 있고, 그 칸의 길이는 ${showAll(small.map((j) => DP[j]))}입니다.${sameNote}`
        : `앞쪽에 ${v}보다 작은 수가 없어 ${v}에서 새로 시작합니다.${sameNote}`, TABLE_AT.look);
      rec.do(...together([
        ...settle(), paint(aId(i), 'current'), paint(bId(i), 'current'),
        focus(aId(i), bId(i), ...[...small, ...same].flatMap((j) => [aId(j), bId(j)])),
        calcTo(small.length ? `${v}보다 작은 앞쪽 dp: ${showAll(small.map((j) => DP[j]))}` : `${v}보다 작은 앞쪽 수 없음`),
      ]));
      if (small.length || same.length) {
        rec.do(...together([
          ...small.map((j) => look(aId(i), bId(j), 'good', String(DP[j]))),
          ...same.map((j) => look(aId(i), bId(j), 'bad', '같음')),
        ]));
      }
    }
    rec.phase('길이 적기', small.length
      ? `가장 긴 길이 ${base}에 ${v} 하나를 붙여 ${josa(DP[i], '을', '를')} dp[${i}]에 적습니다.${grew ? ` 가장 긴 길이도 ${ro(DP[i])} 늘어납니다.` : ''}`
      : `이어 붙일 곳이 없어 처음 적어 둔 ${DP[i]} 그대로입니다.${grew ? ` 가장 긴 길이는 ${DP[i]}입니다.` : ''}`, small.length ? TABLE_AT.put : TABLE_AT.init);
    rec.do(...together([setItem(bId(i), { text: String(DP[i]) }, true), calcTo(`dp[${i}] = 1 + ${base} = ${DP[i]}`)]), ...(grew ? [lenTo(`최대 길이 ${best}`)] : []), wait(300), ...clear());
    lit = [aId(i), bId(i)];
  });

  now.i = now.v = now.base = now.dp = '-';
  rec.step({ title: `답: dp의 최댓값 ${best}`, codeHighlights: TABLE_AT.done, ...meta(), answer: best, isKeyframe: true });
  rec.phase('답', `답은 마지막 칸이 아니라 dp 전체의 최댓값 ${best}입니다. 어느 칸에서 끝나는 수열이 가장 길지는 모르기 때문입니다. 그림은 그 수열 하나입니다.`);
  rec.do(...together([...settle(), ...PATH.flatMap((i) => [paint(aId(i), 'path'), paint(bId(i), 'path')]), lenTo(`최대 길이 ${best}`, 'path'), calcTo(`${PATH.map((i) => SEQ[i]).join(' → ')}: 길이 ${best}`)]));
  return paced(rec.finish());
}

/* ------------------------------------------------------------------ */
/* 대안 끝값 표(tails)와 이분 탐색: 자리 찾기 → 놓기                         */
/* ------------------------------------------------------------------ */

function tailsSearch(): Visualization {
  const rec = new StepRecorder(board('tails', SEQ.map((_, k) => `길이 ${k + 1}`), '최대 길이 0'));
  const tails: number[] = [];
  let work = 0;
  const now = { i: '-' as Cell, v: '-' as Cell };
  const meta = () => ({ work, variables: { i: now.i, v: now.v, tails: `[${showAll(tails)}]`, '최대 길이': tails.length } });
  let lit: string[] = [];
  const settle = (): Action[] => lit.map((id) => paint(id, 'visited'));

  rec.step({ title: 'tails를 비워 시작', codeHighlights: TAILS_AT.start, ...meta() });
  rec.phase('시작', `길이 ${N}의 수열에서 값이 계속 커지는 부분 수열 중 가장 긴 것의 길이를 구합니다. 표를 칸마다 채우는 대신 길이별 끝값 표 하나만 관리합니다.`);
  rec.do(calcTo('A에서 가장 긴 증가 부분 수열의 길이'));
  rec.phase('규칙', 'tails[k]는 길이 k + 1짜리 증가 수열이 끝날 수 있는 가장 작은 값입니다. tails는 늘 오름차순이라 새 수의 자리를 이분 탐색으로 찾습니다.', TAILS_AT.start);
  rec.do(calcTo('tails = 길이별로 가장 작은 끝값'));

  SEQ.forEach((v, i) => {
    // 이분 탐색: v 이상인 첫 자리
    const probes: { mid: number; t: number }[] = [];
    let lo = 0;
    let hi = tails.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      probes.push({ mid, t: tails[mid] });
      if (tails[mid] < v) lo = mid + 1;
      else hi = mid;
    }
    const used = tails.length;
    const old = tails[lo];
    const append = lo === used;
    tails[lo] = v;
    work += probes.length;
    now.i = i;
    now.v = v;

    rec.step({ title: append ? `${v}: 길이 ${lo + 1} 자리에 새로 붙이기` : old === v ? `${v}: 길이 ${lo + 1} 자리는 이미 ${v}` : `${v}: 길이 ${lo + 1} 끝값 ${old} → ${v}`, codeHighlights: append ? TAILS_AT.push : TAILS_AT.swap, ...meta() });
    rec.phase('자리 찾기', probes.length
      ? `tails에서 ${v} 이상인 첫 자리를 이분 탐색으로 찾습니다. 길이 ${probes.map((p) => p.mid + 1).join(' → ')}의 끝값을 차례로 봅니다.`
      : `tails가 비어 있어 ${josa(v, '을', '를')} 길이 1 자리에 놓습니다.`, probes.length ? TAILS_AT.search : TAILS_AT.empty);
    rec.do(...together([
      ...settle(), paint(aId(i), 'current'),
      focus(aId(i), ...Array.from({ length: used }, (_, k) => bId(k))),
      calcTo(probes.length ? `${v} 이상인 첫 자리 찾기` : 'tails가 비었음'),
    ]));
    probes.forEach((p) => rec.do(look(aId(i), bId(p.mid), p.t < v ? 'seen' : 'good', p.t < v ? `${p.t} < ${v}` : `${p.t} ≥ ${v}`)));
    rec.phase(append ? '붙이기' : '바꿔 놓기', append
      ? `${used ? `모든 끝값이 ${v}보다 작아 ` : ''}${josa(v, '을', '를')} 길이 ${lo + 1} 자리에 새로 붙입니다.${used ? ` 가장 긴 길이가 ${ro(lo + 1)} 늘어납니다.` : ''}`
      : old === v ? `길이 ${lo + 1} 자리의 끝값이 이미 ${v}라 그대로입니다.`
        : `길이 ${lo + 1} 자리의 ${old}보다 ${josa(v, '이', '가')} 작아 ${old} 대신 ${josa(v, '을', '를')} 둡니다. 같은 길이를 더 작은 끝값으로 만들 수 있게 됩니다.`, append ? TAILS_AT.push : TAILS_AT.swap);
    rec.do(...together([setItem(bId(lo), { text: String(v), tone: 'current' }, true), calcTo(append ? `tails[${lo}] = ${v}` : `tails[${lo}]: ${old} → ${v}`)]), ...(append ? [lenTo(`최대 길이 ${tails.length}`)] : []), wait(300), ...clear());
    lit = [aId(i), bId(lo)];
  });

  now.i = now.v = '-';
  rec.step({ title: `답: tails의 길이 ${tails.length}`, codeHighlights: TAILS_AT.done, ...meta(), answer: tails.length, isKeyframe: true });
  rec.phase('답', `답은 tails의 길이 ${tails.length}입니다. tails는 길이별 가장 작은 끝값을 모은 표라 일반적으로 실제 수열과 다를 수 있어, 수열 자체는 알 수 없고 길이만 얻습니다.`);
  rec.do(...together([...settle(), lenTo(`최대 길이 ${tails.length}`, 'path'), calcTo(`tails = [${showAll(tails)}]: 길이 ${tails.length}`)]));
  return paced(rec.finish());
}

/* ------------------------------------------------------------------ */
/* 함정 먼저 만난 큰 수 바로 붙이기: 비교하기 → 고르기·넘기기                  */
/* ------------------------------------------------------------------ */

function greedy(): Visualization {
  const rec = new StepRecorder(board('count', indexLabels, '고른 개수 0'));
  let count = 0;
  let last = 0;
  let lastAt = -1;
  let work = 0;
  const now = { i: '-' as Cell, v: '-' as Cell };
  const meta = () => ({ work, variables: { i: now.i, v: now.v, last: last || '-', count } });
  let lit: string[] = [];
  const settle = (): Action[] => lit.map((id) => paint(id, 'visited'));

  rec.step({ title: 'count = 0, last = 0으로 시작', codeHighlights: GREED_AT.start, ...meta() });
  rec.phase('시작', `수열을 앞에서부터 보며 마지막에 고른 수보다 큰 수가 나오면 바로 고르는 방법입니다. 길이 ${N}의 수열입니다.`);
  rec.do(calcTo('마지막에 고른 수보다 크면 고른다'));
  rec.phase('규칙', '빠르고 간단해 보이지만, 지금 고른 수가 뒤의 더 긴 수열을 막을 수도 있습니다. 끝까지 해 봅니다.', GREED_AT.start);
  rec.do(calcTo('고른 수 count, 마지막 수 last'));

  SEQ.forEach((v, i) => {
    const take = v > last;
    const prev = last;
    const prevAt = lastAt;
    work++;
    now.i = i;
    now.v = v;
    if (take) {
      count++;
      last = v;
      lastAt = i;
    }

    rec.step({ title: take ? (prev ? `${prev} < ${v}: 고르기` : `${v}: 첫 수라 고르기`) : `${v} ≤ ${prev}: 넘기기`, codeHighlights: take ? GREED_AT.take : GREED_AT.skip, ...meta() });
    rec.phase('비교하기', prev
      ? `마지막에 고른 ${josa(prev, '과', '와')} ${josa(i + '번 수 ' + v, '을', '를')} 비교합니다.`
      : `${i}번 수 ${josa(v, '은', '는')} 첫 수라 마지막으로 고른 수가 없어 바로 고릅니다.`, GREED_AT.cmp);
    rec.do(...together([...settle(), paint(aId(i), 'current'), focus(aId(i), ...(prev ? [aId(prevAt)] : [])), calcTo(prev ? `${v} > ${prev}?` : `${v} > 0 (고른 수 없음)`)]));
    if (prev) rec.do(look(aId(i), aId(prevAt), take ? 'good' : 'bad', take ? `${v} > ${prev}` : `${v} ≤ ${prev}`));
    rec.phase(take ? '고르기' : '넘기기', take
      ? `${josa(v, '을', '를')} 고르고 마지막 수를 ${ro(v)} 바꿉니다. 고른 개수는 ${count}개입니다.`
      : `${josa(v, '은', '는')} ${prev}보다 크지 않아 넘어갑니다. 고른 개수는 ${count}개 그대로입니다.`, take ? GREED_AT.take : GREED_AT.skip);
    rec.do(...together([paint(aId(i), take ? 'chosen' : 'muted'), setItem(bId(i), { text: String(count), tone: 'visited' }, true), calcTo(take ? `last = ${v}, count = ${count}` : `넘김, count = ${count}`)]), ...(take ? [lenTo(`고른 개수 ${count}`)] : []), wait(300), ...clear());
    lit = [];
  });

  now.i = now.v = '-';
  const missed = PATH.filter((i) => !GREEDY.includes(i));
  rec.step({ title: `답: ${count} (정답은 ${BEST})`, codeHighlights: GREED_AT.done, ...meta(), answer: count, isKeyframe: true });
  rec.phase('답 확인', `그리디의 답은 고른 ${showAll(GREEDY.map((i) => SEQ[i]))}의 ${count}개입니다.`);
  rec.do(calcTo(`그리디: ${GREEDY.map((i) => SEQ[i]).join(' → ')}, ${count}개`));
  rec.phase('정답과 비교', `${josa(showAll(PATH.map((i) => SEQ[i])), '을', '를')} 고르면 ${BEST}개입니다. 그리디는 이 수열에서 ${josa(showAll(missed.map((i) => SEQ[i])), '을', '를')} 놓쳤습니다.`);
  rec.do(...together([
    ...GREEDY.filter((i) => !PATH.includes(i)).map((i) => paint(aId(i), 'bad')),
    ...PATH.map((i) => paint(aId(i), 'path')),
    lenTo(`정답은 ${BEST}`, 'bad'),
    calcTo(`그리디 ${count} ≠ 정답 ${BEST}`),
  ]));
  rec.phase('이유', `${josa(SEQ[GREEDY[1]], '을', '를')} 잡자 그보다 큰 수만 붙일 수 있어 ${ro(showAll(missed.map((i) => SEQ[i])))} 이어지는 수열을 쓰지 못했습니다. 지금 붙이는 것이 늘 최선은 아닙니다.`);
  rec.do(calcTo(`${josa(SEQ[GREEDY[1]], '을', '를')} 잡아 뒤의 긴 수열을 놓침`));
  return paced(rec.finish());
}

/* ------------------------------------------------------------------ */
/* 문제                                                                 */
/* ------------------------------------------------------------------ */

const problem: Problem = {
  id: 'lis',
  title: '가장 긴 증가하는 부분 수열',
  level: 'S2',
  category: 'dp',
  sourceUrl: 'https://www.acmicpc.net/problem/11053',
  description: {
    summary:
      '수열에서 몇 개를 골라 원래 순서대로 늘어놓았을 때 값이 계속 커지는 것을 증가하는 부분 수열이라 하고, 그중 가장 긴 것의 길이를 구합니다. 예를 들어 10, 20, 10, 30, 20, 50에서는 10, 20, 30, 50을 골라 길이 4입니다. 코드는 입력을 읽은 뒤 부르는 solution 함수만 보여 줍니다. 백준에 낼 때는 입력 읽기와 출력을 붙여 주세요.',
    rules: [
      '수열의 크기 N은 1 이상 1,000 이하',
      '수열의 원소는 1 이상 1,000 이하의 정수',
      '부분 수열은 원래 순서를 지키되 붙어 있지 않아도 됨',
      '값이 같은 수는 이어 붙일 수 없음 (순증가)',
      '가장 긴 증가하는 부분 수열의 길이를 출력',
      '시간 제한 1초, 메모리 제한 256MB',
    ],
    examples: [{ input: '6\n10 20 10 30 20 50', output: '4' }],
  },
  keyIntuitions: [
    '어느 수에서 끝나는 가장 긴 수열은, 그 앞에서 더 작은 수로 끝나는 수열 중 가장 긴 것에 자기 자신을 하나 붙인 것입니다. 그래서 dp[i] = 1 + (더 작은 앞쪽 수의 dp 중 최댓값)이고, 그런 수가 없으면 1입니다.',
    '답은 마지막 칸의 dp가 아니라 dp 전체의 최댓값입니다. 가장 긴 수열이 어느 칸에서 끝날지는 알 수 없습니다.',
    '앞에서부터 큰 수를 바로 붙이는 방법은 지금의 선택이 뒤를 막는 것을 놓쳐 틀립니다. N이 1,000이라 칸마다 앞쪽을 모두 보는 O(N²)이면 충분합니다.',
  ],
  demo: { input: [SEQ], label: `A = [${showAll(SEQ)}]` },
  workUnit: '값을 비교한 횟수',
  approaches: [
    {
      id: 'lis-end-table',
      name: '끝나는 칸별 길이 표',
      rank: 'BEST',
      timeComplexity: 'O(N²)',
      spaceComplexity: 'O(N)',
      verdict: '칸마다 그 수에서 끝나는 가장 긴 길이를 표에 적고, 더 작은 앞쪽 수의 길이에 1을 더해 가는 풀이입니다.',
      pros: [
        '점화식 dp[i] = 1 + max(dp[j])을 두 겹 반복문으로 그대로 옮깁니다.',
        'N ≤ 1,000이라 비교가 50만 번 남짓이라 1초 안에 충분히 끝납니다.',
        '표가 남아 있어 어느 수들이 수열을 이루는지 거슬러 올라가며 복원할 수 있습니다.',
      ],
      cons: [
        'N이 100,000처럼 커지면 O(N²)은 너무 느립니다.',
        '답이 마지막 칸이 아니라 dp 전체의 최댓값이고, 같은 값은 이어 붙이면 안 된다는 점(a[j] < a[i])을 놓치기 쉽습니다.',
      ],
      whyThisRank:
        '이 제한에서는 가장 짧고 틀릴 곳이 적습니다. 뜻이 분명해서 수열 복원이나 변형 문제로 넓히기도 쉬워 정석으로 둡니다.',
      code: TABLE,
      visualize: table,
    },
    {
      id: 'lis-tails-search',
      name: '이분 탐색으로 끝값 표 관리하기',
      rank: 'ALTERNATIVE',
      timeComplexity: 'O(N log N)',
      spaceComplexity: 'O(N)',
      verdict: '길이별 가장 작은 끝값 tails를 오름차순으로 유지하고, 새 수의 자리를 이분 탐색으로 찾아 O(N log N)에 끝내는 풀이입니다.',
      pros: ['N이 100,000 이상으로 커져도 풀립니다(백준 12015번).', '비교 횟수가 칸마다 log N번이라 적습니다.'],
      cons: [
        'tails는 실제 부분 수열이 아니라서 왜 맞는지 이해하기 어렵고, 수열을 복원하려면 따로 기록이 더 필요합니다.',
        '이 문제는 N이 1,000이라 O(N²)로 충분해, 이분 탐색의 경계(lo, hi, 같은 값 처리)를 실수할 위험만 늘어납니다.',
      ],
      whyThisRank:
        '더 빠르지만 이 제한에서는 이득이 없습니다. tails의 뜻이 직관적이지 않고 경계 실수가 잦아서, 뜻이 드러나는 표 채우기를 정석으로 둡니다.',
      code: TAILS,
      visualize: tailsSearch,
    },
    {
      id: 'lis-greedy',
      name: '먼저 만난 큰 수 바로 붙이기',
      rank: 'TRAP',
      trap: 'wrong',
      timeComplexity: 'O(N)',
      spaceComplexity: 'O(1)',
      verdict: '앞에서부터 마지막에 고른 수보다 큰 수를 바로 붙이면 빠르지만, 앞쪽의 큰 수를 잡으면 뒤의 더 긴 수열을 놓쳐 답이 틀립니다.',
      pros: ['한 번만 훑어 O(N)이고 코드가 아주 짧습니다.', '값이 계속 커지는 수열에서는 정답과 같습니다.'],
      cons: [
        '앞쪽의 큰 수를 잡으면 그보다 작은 수들을 모두 놓칩니다. 예를 들어 2, 9, 3, 4, 5에서는 2, 9로 2개지만 정답은 2, 3, 4, 5로 4개입니다.',
        '원문 예제처럼 우연히 답이 맞는 입력이 있어 제출 전에 틀린 것을 알아채기 어렵습니다.',
      ],
      whyThisRank:
        '지금 붙이는 것이 가장 좋다는 보장이 없는데도 그렇게 고르는 풀이입니다. 어느 수에서 끝나는 길이를 칸마다 따로 기억하는 DP가 필요한 문제입니다.',
      code: GREED,
      visualize: greedy,
    },
  ],
  checks: {
    cases: [
      { args: [[10, 20, 10, 30, 20, 50]], expected: 4 },
      { args: [SEQ], expected: BEST },
      { args: [[1]], expected: 1 },
      { args: [[5, 4, 3, 2, 1]], expected: 1 },
      { args: [[3, 3, 3]], expected: 1 },
      { args: [[1, 2, 3, 4, 5]], expected: 5 },
      { args: [[2, 9, 3, 4, 5]], expected: 4 },
      { args: [Array.from({ length: 1000 }, (_, i) => i + 1)], expected: 1000 },
    ],
    // 길이 1~10, 값 1~20(같은 값이 자주 나오게)
    random: (rand) => [Array.from({ length: 1 + Math.floor(rand() * 10) }, () => 1 + Math.floor(rand() * 20))],
  },
};

export default problem;

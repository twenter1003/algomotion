// 두 용액(백준 2470): 정석 정렬 + 양 끝 투 포인터, 대안 정렬 + 짝 이분 탐색, 함정 모든 쌍 비교(시간 초과)를 같은 장면에서 움직인다.
// 장면은 위에 용액 칸 한 줄(정렬하면 미끄러져 자리를 바꾼다), 가운데에 포인터 두 줄, 아래에 지금 합과 지금까지 가장 가까운 합이다.
import { grid } from '../../engine/layout.ts';
import type { Action, Item, Language, Problem, Rect, Scene, Tone, Verdict, Visualization } from '../../engine/model.ts';
import { StepRecorder } from '../../engine/recorder.ts';
import { KEYFRAME_TAIL, PHASE_GAP, STEP_TAIL, planStep } from '../../engine/timeline.ts';
import { josa, lines, together } from '../shared.ts';

// 시각화 입력. 정렬하면 [-52, -33, -7, 5, 12, 14, 25, 46]이고, 합이 0에 가장 가까운 쌍은 (-7, 5)(합 -2) 하나뿐이다.
const LIQ = [14, -7, 46, -33, 5, -52, 25, 12];
const N = LIQ.length;
// 정렬한 순서: ORDER[s]는 s번째로 작은 용액의 입력 번호
const ORDER = LIQ.map((_, k) => k).sort((a, b) => LIQ[a] - LIQ[b]);
const SORTED = ORDER.map((k) => LIQ[k]);
const PAIRS = (N * (N - 1)) / 2;
const MAX_N = 100_000;
const MAX_PAIRS = (MAX_N * (MAX_N - 1)) / 2;

/* ------------------------------------------------------------------ */
/* 풀이 코드와 마디마다 비출 줄                                          */
/* ------------------------------------------------------------------ */

const TWO_ENDS = {
  python: `def solution(liquids):
    a = sorted(liquids)               # 특성값 오름차순
    l, r = 0, len(a) - 1              # 양 끝에서 시작
    best = float('inf')               # 지금까지 가장 작은 |합|
    pair = None

    while l < r:
        s = a[l] + a[r]
        if abs(s) < best:             # 0에 더 가까우면 기록
            best = abs(s)
            pair = [a[l], a[r]]
        if s < 0:
            l += 1                    # 합이 음수면 더 큰 값이 필요
        elif s > 0:
            r -= 1                    # 합이 양수면 더 작은 값이 필요
        else:
            break                     # 합이 0이면 더 볼 것이 없음

    return pair`,
  javascript: `function solution(liquids) {
  const a = [...liquids].sort((x, y) => x - y); // 특성값 오름차순
  let l = 0;
  let r = a.length - 1; // 양 끝에서 시작
  let best = Infinity; // 지금까지 가장 작은 |합|
  let pair;

  while (l < r) {
    const s = a[l] + a[r];
    if (Math.abs(s) < best) { // 0에 더 가까우면 기록
      best = Math.abs(s);
      pair = [a[l], a[r]];
    }
    if (s < 0) l++; // 합이 음수면 더 큰 값이 필요
    else if (s > 0) r--; // 합이 양수면 더 작은 값이 필요
    else break; // 합이 0이면 더 볼 것이 없음
  }

  return pair;
}`,
};
const TWO_AT = {
  sort: lines(TWO_ENDS, ['a = sorted(liquids)'], ['const a = [...liquids]']),
  init: lines(TWO_ENDS, ['l, r = 0, len(a) - 1', 'best = float', 'pair = None'], ['let l = 0', 'let r = a.length - 1', 'let best = Infinity', 'let pair;']),
  sum: lines(TWO_ENDS, ['while l < r', 's = a[l] + a[r]'], ['while (l < r)', 'const s = a[l] + a[r]']),
  look: lines(TWO_ENDS, ['if abs(s) < best'], ['if (Math.abs(s) < best)']),
  record: lines(TWO_ENDS, ['best = abs(s)', 'pair = [a[l], a[r]]'], ['best = Math.abs(s)', 'pair = [a[l], a[r]]']),
  moveL: lines(TWO_ENDS, ['if s < 0', 'l += 1'], ['if (s < 0) l++']),
  moveR: lines(TWO_ENDS, ['elif s > 0', 'r -= 1'], ['else if (s > 0) r--']),
  stop: lines(TWO_ENDS, ['else:', 'break'], ['else break']),
  done: lines(TWO_ENDS, ['while l < r', 'return pair'], ['while (l < r)', 'return pair']),
};

const BISECT = {
  python: `def solution(liquids):
    a = sorted(liquids)
    n = len(a)
    best = float('inf')
    pair = None

    for i in range(n - 1):
        # i 오른쪽에서 a[i] + a[j] >= 0 이 되는 첫 자리를 이분 탐색
        lo, hi = i + 1, n
        while lo < hi:
            mid = (lo + hi) // 2
            if a[i] + a[mid] < 0:
                lo = mid + 1
            else:
                hi = mid
        # 후보: 그 자리 lo와 바로 앞 lo - 1
        for j in (lo - 1, lo):
            if i < j < n and abs(a[i] + a[j]) < best:
                best = abs(a[i] + a[j])
                pair = [a[i], a[j]]

    return pair`,
  javascript: `function solution(liquids) {
  const a = [...liquids].sort((x, y) => x - y);
  const n = a.length;
  let best = Infinity;
  let pair;

  for (let i = 0; i < n - 1; i++) {
    // i 오른쪽에서 a[i] + a[j] >= 0 이 되는 첫 자리를 이분 탐색
    let lo = i + 1;
    let hi = n;
    while (lo < hi) {
      const mid = Math.floor((lo + hi) / 2);
      if (a[i] + a[mid] < 0) lo = mid + 1;
      else hi = mid;
    }
    // 후보: 그 자리 lo와 바로 앞 lo - 1
    for (const j of [lo - 1, lo]) {
      if (j > i && j < n && Math.abs(a[i] + a[j]) < best) {
        best = Math.abs(a[i] + a[j]);
        pair = [a[i], a[j]];
      }
    }
  }

  return pair;
}`,
};
const BISECT_AT = {
  sort: lines(BISECT, ['a = sorted(liquids)'], ['const a = [...liquids]']),
  pick: lines(BISECT, ['for i in range(n - 1)', 'lo, hi = i + 1, n'], ['for (let i = 0', 'let lo = i + 1', 'let hi = n']),
  search: lines(BISECT, ['while lo < hi', 'mid = (lo + hi) // 2', 'if a[i] + a[mid] < 0', 'lo = mid + 1', 'hi = mid'], ['while (lo < hi)', 'const mid = Math.floor', 'if (a[i] + a[mid] < 0) lo = mid + 1', 'else hi = mid']),
  cand: lines(BISECT, ['for j in (lo - 1, lo)', 'if i < j < n and abs(a[i] + a[j]) < best'], ['for (const j of [lo - 1, lo])', 'if (j > i && j < n && Math.abs']),
  record: lines(BISECT, ['best = abs(a[i] + a[j])', 'pair = [a[i], a[j]]'], ['best = Math.abs(a[i] + a[j])', 'pair = [a[i], a[j]]']),
  done: lines(BISECT, ['for i in range(n - 1)', 'return pair'], ['for (let i = 0', 'return pair']),
};

const ALL_PAIRS = {
  python: `# 주의: 모든 쌍을 다 합해 보는 풀이입니다. 답은 맞지만 N = 100,000이면 약 50억 쌍이라 시간 초과입니다
def solution(liquids):
    n = len(liquids)
    best = float('inf')
    pair = None

    for i in range(n - 1):
        for j in range(i + 1, n):
            s = liquids[i] + liquids[j]
            if abs(s) < best:
                best = abs(s)
                pair = sorted([liquids[i], liquids[j]])

    return pair`,
  javascript: `// 주의: 모든 쌍을 다 합해 보는 풀이입니다. 답은 맞지만 N = 100,000이면 약 50억 쌍이라 시간 초과입니다
function solution(liquids) {
  const n = liquids.length;
  let best = Infinity;
  let pair;

  for (let i = 0; i < n - 1; i++) {
    for (let j = i + 1; j < n; j++) {
      const s = liquids[i] + liquids[j];
      if (Math.abs(s) < best) {
        best = Math.abs(s);
        pair = [liquids[i], liquids[j]].sort((x, y) => x - y);
      }
    }
  }

  return pair;
}`,
};
const ALL_AT = {
  init: lines(ALL_PAIRS, ['n = len(liquids)', 'best = float', 'pair = None'], ['const n = liquids.length', 'let best = Infinity', 'let pair;']),
  pick: lines(ALL_PAIRS, ['for i in range(n - 1)'], ['for (let i = 0']),
  sum: lines(ALL_PAIRS, ['for j in range(i + 1, n)', 's = liquids[i] + liquids[j]'], ['for (let j = i + 1', 'const s = liquids[i] + liquids[j]']),
  look: lines(ALL_PAIRS, ['if abs(s) < best'], ['if (Math.abs(s) < best)']),
  record: lines(ALL_PAIRS, ['best = abs(s)', 'pair = sorted('], ['best = Math.abs(s)', 'pair = [liquids[i], liquids[j]].sort']),
  done: lines(ALL_PAIRS, ['for i in range(n - 1)', 'return pair'], ['for (let i = 0', 'return pair']),
};

// 줄 번호 묶음을 합친다(중복 없이, 줄 번호 순)
const merge = (...parts: Record<Language, number[]>[]): Record<Language, number[]> => ({
  python: [...new Set(parts.flatMap((p) => p.python))].sort((a, b) => a - b),
  javascript: [...new Set(parts.flatMap((p) => p.javascript))].sort((a, b) => a - b),
});

/* ------------------------------------------------------------------ */
/* 장면과 자주 쓰는 동작                                                 */
/* ------------------------------------------------------------------ */

// 가로: 왼쪽 58px은 줄 이름, 용액 칸은 x 64부터 50px씩 4px 간격(8칸). 세로 띠: 칸 34~84(판정 표시가 칸 위 11px에 붙는다),
// 포인터 두 줄 92~114 · 120~142, 표시 줄 160~192.
const cellAt = grid({ x: 64, y: 34, rows: 1, cols: N, cell: 50, gap: 4 });
const W = 544;
const H = 200;
const ROW_Y = [92, 120] as const;
const SUM_RECT: Rect = { x: 64, y: 160, w: 210, h: 32 };
const BEST_RECT: Rect = { x: 282, y: 160, w: 250, h: 32 };
const vid = (k: number) => `v:${k}`; // 입력 순서 k번 칸
const sid = (s: number) => vid(ORDER[s]); // 정렬한 s번째 칸
const ptrRect = (row: 0 | 1, s: number): Rect => ({ x: cellAt(0, s).x + 7, y: ROW_Y[row], w: 36, h: 22 });
const wait = (ms: number): Action => ({ type: 'wait', ms });
const clear = (): Action[] => together([{ type: 'unfocus' }, { type: 'clearMarks' }]);
const focus = (...ids: string[]): Action => ({ type: 'focus', ids });
const paint = (id: string, tone: Tone): Action => ({ type: 'set', id, patch: { tone } });
const term = (x: number) => (x < 0 ? `(${x})` : String(x));
const sumText = (a: number, b: number) => `${a} + ${term(b)} = ${a + b}`;

// 지금까지 가장 가까운 쌍: 합의 절댓값, 오름차순 값 둘, 칸 번호 둘
interface Best { abs: number; pair: [number, number]; ids: [string, string] }
const bestText = (b?: Best) => (b ? `최선 ${b.pair[0]}, ${b.pair[1]}: |합| ${b.abs}` : '최선: 아직 없음');
const pairText = (b?: Best) => (b ? `[${b.pair[0]}, ${b.pair[1]}]` : '-');
// 두 값의 합이 지금 최선보다 0에 가까우면(strictly) 새 최선, 아니면 undefined (코드의 abs(s) < best)
const better = (best: Best | undefined, a: number, b: number, ids: [string, string]): Best | undefined => {
  const abs = Math.abs(a + b);
  return !best || abs < best.abs ? { abs, pair: [Math.min(a, b), Math.max(a, b)], ids } : undefined;
};
const prevAbs = (b?: Best) => (b ? b.abs : '∞');
const verdictOf = (isBetter: boolean): Verdict => (isBetter ? 'good' : 'seen');
const cmpLabel = (abs: number, prev: Best | undefined, isBetter: boolean) => `|합| ${abs} ${isBetter ? '<' : '≥'} ${prevAbs(prev)}`;

// 세 풀이가 같이 쓰는 장면: 용액 칸 여덟 개(입력 순서), 포인터 줄 이름, 지금 합과 최선 표시
function board(rows: string[]): Scene {
  const items: Item[] = [{ id: 'lab:cells', kind: 'text', rect: { x: 0, y: 34, w: 58, h: 50 }, text: '특성값' }];
  rows.forEach((name, row) => items.push({ id: `lab:ptr${row}`, kind: 'text', rect: { x: 0, y: ROW_Y[row], w: 58, h: 22 }, tone: 'muted', text: name }));
  items.push({ id: 'tok:sum', kind: 'token', rect: SUM_RECT, tone: 'plain', text: '합: -' });
  items.push({ id: 'tok:best', kind: 'token', rect: BEST_RECT, tone: 'plain', text: bestText() });
  LIQ.forEach((v, k) => items.push({ id: vid(k), kind: 'cell', rect: cellAt(0, k), tone: 'plain', text: String(v) }));
  return { width: W, height: H, items };
}

// 포인터: 처음이면 그 자리에 나타나고, 그 뒤로는 미끄러져 옮겨 간다
const pointer = (rec: StepRecorder, name: string, row: 0 | 1, s: number): Action => {
  const id = `ptr:${name}`;
  const rect = ptrRect(row, s);
  return rec.has(id) ? { type: 'set', id, patch: { rect } } : { type: 'add', item: { id, kind: 'token', rect, tone: 'chosen', text: name } };
};
const sumTo = (text: string): Action => ({ type: 'set', id: 'tok:sum', patch: { text }, pop: true });
const bestTo = (b: Best): Action => ({ type: 'set', id: 'tok:best', patch: { text: bestText(b), tone: 'chosen' }, pop: true });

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

// 첫 단계(정렬하는 두 풀이가 같다): 용액 칸이 크기순으로 미끄러져 자리를 바꾼다
function sortStep(rec: StepRecorder, codeHighlights: Record<Language, number[]>, meta: { work: number; variables: Record<string, string | number>; workNote?: string }) {
  rec.step({ title: `크기순으로 정렬: [${SORTED.join(', ')}]`, codeHighlights, ...meta });
  rec.phase('정렬하기', '특성값이 작은 쪽이 왼쪽에 오도록 크기순으로 정렬합니다.');
  rec.do(...together(ORDER.map((k, s): Action => ({ type: 'set', id: vid(k), patch: { rect: cellAt(0, s) } }))));
}

// 견주기 마디의 자막: 새로 기록하는지, 그대로 두는지
const compareCaption = (abs: number, prev: Best | undefined, isBetter: boolean) =>
  !prev ? `합의 절댓값이 ${abs}입니다. 아직 기록이 없어 이 쌍을 최선으로 기록합니다.`
    : isBetter ? `합의 절댓값이 ${abs}입니다. 지금까지 최선 ${prev.abs}보다 작아 새로 기록합니다.`
      : `합의 절댓값이 ${abs}입니다. 지금까지 최선 ${prev.abs}보다 작지 않아 그대로 둡니다.`;

// 마지막 단계에서 답 쌍의 두 칸과 최선 표시를 '답' 색으로
const answerActions = (best: Best, tone: Tone): Action[] =>
  together([...best.ids.map((id) => paint(id, tone)), { type: 'set', id: 'tok:best', patch: { text: `답 ${best.pair[0]}, ${best.pair[1]}`, tone } }]);

/* ------------------------------------------------------------------ */
/* 정석 정렬 + 양 끝 투 포인터: 합 구하기 → 견주기 → 옮기기 (비교 한 번이 한 단계)    */
/* ------------------------------------------------------------------ */

function twoEnds(): Visualization {
  const rec = new StepRecorder(board(['왼쪽 l', '오른쪽 r']));
  let [l, r, work] = [0, N - 1, 0];
  let started = false;
  let s: number | undefined;
  let best: Best | undefined;
  const meta = () => ({ work, variables: { l: started ? l : '-', r: started ? r : '-', s: s ?? '-', best: best?.abs ?? '-', pair: pairText(best) } });

  sortStep(rec, TWO_AT.sort, meta());

  started = true;
  rec.step({ title: `양 끝에 포인터 놓기: l = 0, r = ${N - 1}`, codeHighlights: TWO_AT.init, ...meta() });
  rec.phase('시작', `가장 작은 값(l = 0)과 가장 큰 값(r = ${N - 1})에서 시작합니다. 지금까지 가장 가까운 합은 아직 없습니다.`);
  rec.do(...together([pointer(rec, 'l', 0, l), pointer(rec, 'r', 1, r)]));

  while (l < r) {
    const [wasL, wasR] = [l, r];
    const [a, b] = [SORTED[wasL], SORTED[wasR]];
    const prev = best;
    const next = better(prev, a, b, [sid(wasL), sid(wasR)]);
    s = a + b;
    work++;
    if (next) best = next;
    const dir = s < 0 ? 'l' : s > 0 ? 'r' : 'stop';
    if (dir === 'l') l++;
    if (dir === 'r') r--;
    const abs = Math.abs(s);

    rec.step({
      title: `합 ${s}: ${dir === 'l' ? 'l을 오른쪽으로' : dir === 'r' ? 'r을 왼쪽으로' : '바로 끝'}`,
      codeHighlights: merge(TWO_AT.sum, TWO_AT.look, next ? TWO_AT.record : { python: [], javascript: [] }, dir === 'l' ? TWO_AT.moveL : dir === 'r' ? TWO_AT.moveR : TWO_AT.stop),
      ...meta(),
    });
    rec.phase('합 구하기', `${josa(a, '과', '와')} ${josa(b, '을', '를')} 더하면 합은 ${s}입니다.`, TWO_AT.sum);
    rec.do(focus(sid(wasL), sid(wasR)), sumTo(sumText(a, b)));
    rec.phase('견주기', compareCaption(abs, prev, !!next), merge(TWO_AT.look, next ? TWO_AT.record : { python: [], javascript: [] }));
    rec.do({ type: 'arrow', from: sid(wasR), to: sid(wasL), verdict: verdictOf(!!next), label: cmpLabel(abs, prev, !!next) });
    if (next) rec.do(bestTo(next));
    if (dir === 'stop') {
      rec.phase('옮기기', '합이 0이면 이보다 0에 가까운 쌍은 없어 바로 끝냅니다.', TWO_AT.stop);
      rec.do(...clear());
      break;
    }
    rec.phase('옮기기', dir === 'l'
      ? `합이 음수라 왼쪽 값을 키워야 합니다. l을 오른쪽으로 한 칸 옮기고, ${josa(a, '은', '는')} 후보에서 뺍니다.`
      : `합이 양수라 오른쪽 값을 줄여야 합니다. r을 왼쪽으로 한 칸 옮기고, ${josa(b, '은', '는')} 후보에서 뺍니다.`, dir === 'l' ? TWO_AT.moveL : TWO_AT.moveR);
    rec.do(...clear());
    rec.do(...together([paint(sid(dir === 'l' ? wasL : wasR), 'visited'), dir === 'l' ? pointer(rec, 'l', 0, l) : pointer(rec, 'r', 1, r)]));
  }

  const answer = best!;
  rec.step({ title: `끝: 가장 가까운 합은 ${answer.pair[0]} + ${term(answer.pair[1])}`, codeHighlights: TWO_AT.done, ...meta(), answer: answer.pair, isKeyframe: true });
  rec.phase('정답', `${l === r ? `l과 r이 만나` : '합이 0이라'} 끝났습니다. 합이 0에 가장 가까운 두 용액은 ${josa(answer.pair[0], '과', '와')} ${answer.pair[1]}(합 ${answer.pair[0] + answer.pair[1]})입니다. 양 끝에서 한 번 훑어 합을 ${work}번만 구했습니다.`);
  rec.do(...answerActions(answer, 'path'));
  return paced(rec.finish());
}

/* ------------------------------------------------------------------ */
/* 대안 정렬 + 짝 이분 탐색: 이분 탐색 → 후보 견주기 (용액 하나가 한 단계)            */
/* ------------------------------------------------------------------ */

function pairSearch(): Visualization {
  const rec = new StepRecorder(board(['가운데']));
  let work = 0;
  let cur: { i: number; lo: number; hi: number; mid: number } | undefined;
  let best: Best | undefined;
  const meta = () => ({
    work,
    workNote: '이분 탐색에서 가운데를 살필 때의 합도 셉니다',
    variables: { i: cur?.i ?? '-', lo: cur?.lo ?? '-', hi: cur?.hi ?? '-', mid: cur?.mid ?? '-', best: best?.abs ?? '-', pair: pairText(best) },
  });

  sortStep(rec, BISECT_AT.sort, meta());

  for (let i = 0; i < N - 1; i++) {
    const ai = SORTED[i];
    let [lo, hi] = [i + 1, N];
    const probes: { mid: number; sum: number }[] = [];
    while (lo < hi) {
      const mid = Math.floor((lo + hi) / 2);
      const sum = ai + SORTED[mid];
      probes.push({ mid, sum });
      work++;
      if (sum < 0) lo = mid + 1;
      else hi = mid;
    }
    // 후보 lo - 1, lo: 코드와 같은 차례로 견주고, 그때그때 최선을 갱신한다
    const cands: { j: number; sum: number; prev: Best | undefined; next: Best | undefined }[] = [];
    for (const j of [lo - 1, lo]) {
      if (j <= i || j >= N) continue;
      const prev = best;
      const next = better(prev, ai, SORTED[j], [sid(i), sid(j)]);
      work++;
      if (next) best = next;
      cands.push({ j, sum: ai + SORTED[j], prev, next });
    }
    const recorded = cands.some((c) => c.next);
    cur = { i, lo, hi: lo, mid: probes.at(-1)!.mid };

    rec.step({ title: `i = ${i}(${ai})의 짝 찾기`, codeHighlights: merge(BISECT_AT.pick, BISECT_AT.search, BISECT_AT.cand, recorded ? BISECT_AT.record : { python: [], javascript: [] }), ...meta() });
    rec.phase('이분 탐색', `${josa(ai, '과', '와')} 더해 처음 0 이상이 되는 자리를, 오른쪽 구간 ${i + 1}~${N - 1}에서 이분 탐색합니다.`, merge(BISECT_AT.pick, BISECT_AT.search));
    rec.do(...together([focus(sid(i), ...Array.from({ length: N - 1 - i }, (_, k) => sid(i + 1 + k))), paint(sid(i), 'current')]));
    for (const { mid } of probes) rec.do(...together([pointer(rec, 'mid', 0, mid), sumTo(sumText(ai, SORTED[mid]))]));

    rec.phase('후보 견주기',
      lo >= N ? `끝까지 합이 0 미만이라 lo = ${N}입니다. 맨 끝 j = ${N - 1} 하나의 합만 견줍니다.`
        : lo === i + 1 ? `바로 다음 칸 j = ${lo}부터 합이 0 이상입니다. 이 하나의 합만 견줍니다.`
          : `j = ${lo}에서 합이 처음 0 이상이 됩니다. 이 자리와 바로 앞 j = ${lo - 1}의 합을 견줍니다.`,
      merge(BISECT_AT.cand, recorded ? BISECT_AT.record : { python: [], javascript: [] }));
    rec.do(focus(sid(i), ...cands.map((c) => sid(c.j))));
    cands.forEach((c, k) => {
      if (k) rec.do({ type: 'clearMarks' });
      const abs = Math.abs(c.sum);
      rec.do(...together([
        { type: 'arrow', from: sid(i), to: sid(c.j), verdict: verdictOf(!!c.next), label: cmpLabel(abs, c.prev, !!c.next) },
        sumTo(sumText(ai, SORTED[c.j])),
      ]));
      if (c.next) rec.do(bestTo(c.next));
    });
    rec.do(...together([{ type: 'unfocus' }, { type: 'clearMarks' }, paint(sid(i), 'visited')]));
  }

  const answer = best!;
  rec.step({ title: `끝: 가장 가까운 합은 ${answer.pair[0]} + ${term(answer.pair[1])}`, codeHighlights: BISECT_AT.done, ...meta(), answer: answer.pair, isKeyframe: true });
  rec.phase('정답', `모든 용액의 짝을 찾아봐서 합이 0에 가장 가까운 두 용액은 ${josa(answer.pair[0], '과', '와')} ${answer.pair[1]}(합 ${answer.pair[0] + answer.pair[1]})입니다. 정석과 같은 답이지만 합을 ${work}번 구했습니다. N = 100,000이면 약 170만 번으로, 정석(약 10만 번)보다 많지만 모든 쌍(약 50억 번)보다는 훨씬 적습니다.`);
  rec.do(...answerActions(answer, 'path'));
  return paced(rec.finish());
}

/* ------------------------------------------------------------------ */
/* 함정 모든 쌍 비교: 합 구하기 → 견주기, 시간 초과 확인                             */
/* ------------------------------------------------------------------ */

function allPairs(): Visualization {
  const rec = new StepRecorder(board(['고른 i', '짝 j']));
  let work = 0;
  let cur: { i: number; j: number } | undefined;
  let s: number | undefined;
  let best: Best | undefined;
  const meta = () => ({ work, variables: { i: cur?.i ?? '-', j: cur?.j ?? '-', s: s ?? '-', best: best?.abs ?? '-', pair: pairText(best) } });

  cur = { i: 0, j: 1 };
  rec.step({ title: '모든 쌍 비교 시작: i = 0, j = 1', codeHighlights: ALL_AT.init, ...meta() });
  rec.phase('시작', `정렬 없이 ${N}개에서 둘을 고르는 모든 쌍(${PAIRS}쌍)을 하나씩 합해 봅니다. i = 0, j = 1에서 시작합니다.`);
  rec.do(...together([pointer(rec, 'i', 0, 0), pointer(rec, 'j', 1, 1)]));

  // 첫 줄(i = 0)은 쌍마다 한 단계, 나머지 줄은 한 줄씩 빨리 감는다
  for (let i = 0; i < N - 1; i++) {
    const ai = LIQ[i];
    if (i === 0) {
      for (let j = 1; j < N; j++) {
        const prev = best;
        const next = better(prev, ai, LIQ[j], [vid(i), vid(j)]);
        s = ai + LIQ[j];
        work++;
        if (next) best = next;
        cur = { i, j };
        const abs = Math.abs(s);
        rec.step({ title: `(i, j) = (${i}, ${j}): 합 ${s}`, codeHighlights: merge(ALL_AT.pick, ALL_AT.sum, ALL_AT.look, next ? ALL_AT.record : { python: [], javascript: [] }), ...meta() });
        rec.phase('합 구하기', `${josa(ai, '과', '와')} ${josa(LIQ[j], '을', '를')} 더하면 합은 ${s}입니다.`, merge(ALL_AT.pick, ALL_AT.sum));
        rec.do(...together([...(j > 1 ? [pointer(rec, 'j', 1, j)] : []), focus(vid(i), vid(j))]), sumTo(sumText(ai, LIQ[j])));
        rec.phase('견주기', compareCaption(abs, prev, !!next), merge(ALL_AT.look, next ? ALL_AT.record : { python: [], javascript: [] }));
        rec.do({ type: 'arrow', from: vid(i), to: vid(j), verdict: verdictOf(!!next), label: cmpLabel(abs, prev, !!next) });
        if (next) rec.do(bestTo(next));
        rec.do(...clear());
      }
      continue;
    }
    // 빨리 감기: i 줄의 쌍을 모두 합해 보고, 줄에서 가장 가까운 쌍을 견준다
    const prev = best;
    let rowBest: Best | undefined;
    let closestJ = i + 1;
    for (let j = i + 1; j < N; j++) {
      const next = better(best, ai, LIQ[j], [vid(i), vid(j)]);
      work++;
      if (next) best = next;
      const rowNext = better(rowBest, ai, LIQ[j], [vid(i), vid(j)]);
      if (rowNext) [rowBest, closestJ] = [rowNext, j];
    }
    const count = N - 1 - i;
    s = ai + LIQ[N - 1];
    cur = { i, j: N - 1 };
    const improved = best !== prev;
    const closest = rowBest!;
    rec.step({ title: `i = ${i}(${ai}): 남은 ${count}쌍을 한 번에 비교`, codeHighlights: merge(ALL_AT.pick, ALL_AT.sum, ALL_AT.look, improved ? ALL_AT.record : { python: [], javascript: [] }), ...meta() });
    rec.phase('합 구하기', `${josa(ai, '을', '를')} 오른쪽 ${count}개와 차례로 더합니다. 마지막 합은 ${s}입니다.`, merge(ALL_AT.pick, ALL_AT.sum));
    rec.do(...together([pointer(rec, 'i', 0, i), focus(...Array.from({ length: N - i }, (_, k) => vid(i + k)))]), sumTo(sumText(ai, LIQ[N - 1])));
    rec.phase('견주기', improved
      ? `이 줄에서 합의 절댓값이 가장 작은 쌍은 ${ai}, ${LIQ[closestJ]}로 ${closest.abs}입니다. 지금까지 최선 ${prev!.abs}보다 작아 기록합니다.`
      : `이 줄에서 합의 절댓값이 가장 작은 쌍은 ${ai}, ${LIQ[closestJ]}로 ${closest.abs}입니다. 지금까지 최선 ${prev!.abs}보다 작지 않아 그대로 둡니다.`,
      merge(ALL_AT.look, improved ? ALL_AT.record : { python: [], javascript: [] }));
    rec.do({ type: 'arrow', from: vid(i), to: vid(closestJ), verdict: verdictOf(improved), label: cmpLabel(closest.abs, prev, improved) });
    if (improved) rec.do(bestTo(best!));
    rec.do(...clear());
  }

  const answer = best!;
  rec.step({ title: `쌍 ${PAIRS}개를 모두 봄: 합을 ${work}번 구했습니다`, codeHighlights: ALL_AT.done, ...meta(), answer: answer.pair, isKeyframe: true });
  rec.phase('정답', `모든 쌍을 봤으니 답은 ${josa(answer.pair[0], '과', '와')} ${answer.pair[1]}로 정석과 같습니다. 하지만 합을 ${work}번 구했습니다. 정석은 ${N - 1}번이면 됩니다.`);
  rec.do(...answerActions(answer, 'path'), { type: 'set', id: 'tok:sum', patch: { text: `합 ${work}번 (정석 ${N - 1}번)`, tone: 'bad' }, together: true });
  rec.phase('최대 입력', `N = ${MAX_N.toLocaleString('en-US')}이면 쌍이 ${MAX_PAIRS.toLocaleString('en-US')}개(약 50억)입니다. 1초 안에는 끝낼 수 없습니다.`);
  rec.do({ type: 'set', id: 'tok:sum', patch: { text: '최대 입력: 약 50억 번', tone: 'bad' }, pop: true });
  return paced(rec.finish());
}

/* ------------------------------------------------------------------ */
/* 문제                                                                 */
/* ------------------------------------------------------------------ */

// 합의 절댓값이 가장 작은 쌍이 하나뿐인가(답이 여럿이면 deepEqual 점검을 못 쓴다)
const hasUniqueBest = (xs: number[]): boolean => {
  const abs = xs.flatMap((a, i) => xs.slice(i + 1).map((b) => Math.abs(a + b)));
  const min = Math.min(...abs);
  return abs.filter((v) => v === min).length === 1;
};

const problem: Problem = {
  id: 'two-solutions',
  title: '두 용액',
  level: 'G5',
  category: 'two-pointer',
  sourceUrl: 'https://www.acmicpc.net/problem/2470',
  description: {
    summary:
      '산성 용액은 양수, 알칼리성 용액은 음수의 특성값을 가집니다. 서로 다른 두 용액을 섞으면 특성값의 합이 그 용액의 특성값이 됩니다. 용액 여러 개가 주어질 때, 두 개를 골라 섞어 특성값이 0에 가장 가까운 용액을 만드는 두 용액을 찾아 작은 값부터 차례로 구합니다. 그런 쌍이 여럿이면 아무거나 하나여도 됩니다. 코드는 입력을 읽은 뒤 부르는 solution 함수만 보여 줍니다. 백준에 낼 때는 입력 읽기와 출력을 붙여 주세요.',
    rules: [
      '입력은 첫 줄에 용액의 수 N, 둘째 줄에 N개의 특성값',
      '용액의 수 N은 2 이상 100,000 이하',
      '특성값은 -1,000,000,000 이상 1,000,000,000 이하의 정수이고, 모두 다름',
      '산성 용액만 또는 알칼리성 용액만 주어질 수도 있음',
      '서로 다른 두 용액을 골라 합이 0에 가장 가까운 쌍을 특성값 오름차순으로 출력(답이 여럿이면 아무거나)',
      '시간 제한 1초(추가 시간 없음), 메모리 제한 128MB',
    ],
    examples: [{ input: '5\n-2 4 -99 -1 98', output: '-99 98' }],
  },
  keyIntuitions: [
    '합이 0에 가장 가까운 쌍을 찾는 문제입니다. 가능한 쌍은 N × (N - 1) ÷ 2개로, N = 100,000이면 약 50억 개라 모두 합해 볼 수 없습니다.',
    '크기순으로 정렬하고 양 끝에서 시작합니다. 합이 음수라면 왼쪽 값은 지금 오른쪽 값보다 작은 어떤 값과 짝지어도 합이 더 작아져 0에서 더 멀어집니다. 그러니 왼쪽 값을 버리고 l을 옮기고, 합이 양수라면 오른쪽 값을 버리고 r을 옮깁니다.',
    '매번 값 하나가 후보에서 빠지므로 정렬 뒤에는 N번이면 끝납니다. 전체는 정렬하는 시간 O(N log N)입니다. 합이 0이면 더 가까울 수 없어 바로 끝냅니다.',
  ],
  demo: { input: [LIQ], label: `liquids = [${LIQ.join(', ')}]` },
  workUnit: '합을 구한 횟수',
  approaches: [
    {
      id: 'two-solutions-two-pointer',
      name: '정렬 + 양 끝 투 포인터',
      rank: 'BEST',
      timeComplexity: 'O(N log N)',
      spaceComplexity: 'O(N)',
      verdict: '정렬한 뒤 양 끝에서 안쪽으로 포인터 둘을 좁혀 가며, 합이 음수면 왼쪽을, 양수면 오른쪽을 버리는 풀이입니다.',
      pros: [
        '정렬한 뒤에는 포인터 둘이 한 번씩만 움직여 합을 N - 1번만 구합니다.',
        '합의 부호만 보고 어느 쪽을 버릴지 정해 경계 처리가 적습니다.',
        '합이 0이면 바로 끝낼 수 있습니다.',
      ],
      cons: [
        '정렬이 필요해 입력의 원래 순서는 잃습니다(이 문제는 값만 출력하므로 문제 없습니다).',
        '왜 한쪽을 버려도 되는지(그 값과 더 좋은 짝이 없다는 것)를 이해해야 합니다.',
      ],
      whyThisRank:
        '합이 음수일 때 왼쪽 값은 더 작은 오른쪽 값과는 더 나쁜 합만 만들기 때문에 안전하게 버릴 수 있습니다. 이 한 가지 판단으로 후보가 매번 하나씩 줄어, 가장 짧고 가장 빠릅니다.',
      code: TWO_ENDS,
      visualize: twoEnds,
    },
    {
      id: 'two-solutions-bisect',
      name: '정렬 + 짝 이분 탐색',
      rank: 'ALTERNATIVE',
      timeComplexity: 'O(N log N)',
      spaceComplexity: 'O(N)',
      verdict: '정렬한 뒤 용액마다 합이 0이 될 자리를 이분 탐색으로 찾고, 그 자리와 바로 앞 용액을 후보로 견주는 풀이입니다.',
      pros: [
        '용액마다 "0에 가장 가까운 짝"을 따로 찾아, 문제를 둘로 나누지 않고도 생각할 수 있습니다.',
        '정석과 같은 답을 내고 N = 100,000에서도 시간 안에 끝납니다.',
      ],
      cons: [
        '용액마다 이분 탐색을 하므로 합을 약 N log N번 구해, 정석의 N번보다 일이 많습니다.',
        '자기 자신을 뺀 구간 설정과 양옆 후보(lo - 1, lo) 경계 처리가 많아 틀리기 쉽습니다.',
      ],
      whyThisRank:
        '맞고 같은 O(N log N)이지만 용액마다 이분 탐색을 새로 하는 것이 정렬한 순서를 한 번에 훑는 투 포인터보다 손이 많이 갑니다. 이미 정렬했다면 포인터 둘로 끝낼 수 있습니다.',
      code: BISECT,
      visualize: pairSearch,
    },
    {
      id: 'two-solutions-all-pairs',
      name: '모든 쌍 비교',
      rank: 'TRAP',
      trap: 'slow',
      timeComplexity: 'O(N²)',
      spaceComplexity: 'O(1)',
      verdict: '모든 쌍을 다 합해 가장 0에 가까운 쌍을 고르는 풀이로, 답은 맞지만 N = 100,000에서는 시간 초과입니다.',
      pros: ['정렬도 이분 탐색도 필요 없어 가장 짧고 틀릴 곳이 적습니다.', '용액이 몇 개 안 될 때는 충분히 빠릅니다.'],
      cons: [
        'N = 100,000이면 쌍이 약 50억 개라 1초 안에 끝낼 수 없습니다.',
        '값이 몇 개 늘 때마다 일이 제곱으로 늘어납니다.',
      ],
      whyThisRank:
        '답은 맞지만 시간 제한 1초에서 N²은 넘을 수 없는 벽입니다. 정렬만 해도 양 끝 투 포인터로 N번에 끝나는 문제입니다.',
      code: ALL_PAIRS,
      visualize: allPairs,
    },
  ],
  checks: {
    cases: [
      { args: [[-2, 4, -99, -1, 98]], expected: [-99, 98] },
      { args: [[5, -3]], expected: [-3, 5] },
      { args: [[2, 1]], expected: [1, 2] },
      { args: [[3, 7, 1, 20]], expected: [1, 3] },
      { args: [[-3, -7, -1, -20]], expected: [-3, -1] },
      { args: [[-6, 10, 6, -2]], expected: [-6, 6] },
      { args: [[-1000000000, 1000000000]], expected: [-1000000000, 1000000000] },
      { args: [[1000000000, 999999999]], expected: [999999999, 1000000000] },
      { args: [[-1000000000, -999999999, 5]], expected: [-999999999, 5] },
      { args: [LIQ], expected: [-7, 5] },
    ],
    // 2~8개, 서로 다른 -50~50 정수. 합의 절댓값이 가장 작은 쌍이 하나뿐일 때까지 다시 뽑는다.
    random: (rand) => {
      for (;;) {
        const n = 2 + Math.floor(rand() * 7);
        const xs = new Set<number>();
        while (xs.size < n) xs.add(Math.floor(rand() * 101) - 50);
        const liquids = [...xs];
        if (hasUniqueBest(liquids)) return [liquids];
      }
    },
  },
};

export default problem;

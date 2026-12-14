// 재생 화면 자막 아래 '실행 중인 줄'에 보일 코드 줄을 고른다.
// 하이라이트 묶음의 마지막 줄이 실제 동작이라 끝에서부터 show줄을 고르고(묶음의 70%가 2줄 이하),
// 고른 줄들의 공통 들여쓰기는 걷어 좁은 화면에 맞춘다. 범위 밖이거나 겹친 줄 번호는 버린다
export interface PeekLine {
  no: number;
  text: string;
}

export function peekLines(code: string, active: readonly number[], show = 2): { lines: PeekLine[]; hidden: number } {
  const all = code.split('\n');
  const nos = [...new Set(active)].filter((n) => Number.isInteger(n) && n >= 1 && n <= all.length).sort((a, b) => a - b);
  const picked = nos.slice(-show);
  const raw = picked.map((no) => ({ no, text: all[no - 1].replace(/\s+$/, '') }));
  const indents = raw.filter((l) => l.text.trim()).map((l) => /^[ \t]*/.exec(l.text)![0].length);
  const cut = indents.length ? Math.min(...indents) : 0;
  return { lines: raw.map((l) => ({ no: l.no, text: l.text.slice(cut) })), hidden: nos.length - picked.length };
}

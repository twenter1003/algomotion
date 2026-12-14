import React from 'react';
import { peekLines } from '../codePeek';
import type { CodeHighlights, CodeLanguage, CodeMap } from '../engine/model';
import { CODE_LANGUAGES, highlight } from './highlight';

// 재생 화면 자막 아래의 '실행 중인 줄'. 코드 칸이 그림 옆에 없을 때(900px 미만, 또는 코드 칸을 접었을 때)만 보인다(CSS).
// 높이를 두 줄로 고정해 재생하는 동안 아래 조작 버튼이 위아래로 움직이지 않게 한다. 언어는 코드 칸에서 고른 것을 따른다
export const CodePeek: React.FC<{
  code: CodeMap;
  lines: CodeHighlights | null;
  language: CodeLanguage;
  onShowAll?: () => void;
}> = ({ code, lines, language, onShowAll }) => {
  const lang: CodeLanguage = code[language] !== undefined ? language : 'python';
  const { lines: shown, hidden } = peekLines(code[lang] ?? '', lines?.[lang] ?? []);
  const label = CODE_LANGUAGES.find((l) => l.id === lang)?.label ?? lang;

  return (
    <div className="code-peek">
      <div className="code-peek-head">
        <span>
          실행 중인 줄 · {label}
          {hidden > 0 && ` (위로 ${hidden}줄 더)`}
        </span>
        {onShowAll && (
          <button type="button" className="code-peek-all" onClick={onShowAll}>
            전체 코드 ↓
          </button>
        )}
      </div>
      <pre className="code-peek-body">
        {shown.length ? (
          shown.map((l) => (
            <span key={l.no} className="code-peek-line">
              <span className="code-peek-no" aria-hidden="true">
                {l.no}
              </span>
              {highlight(l.text, lang)}
            </span>
          ))
        ) : (
          <span className="code-peek-line is-empty">재생하면 지금 실행 중인 코드가 여기에 보여요</span>
        )}
      </pre>
    </div>
  );
};

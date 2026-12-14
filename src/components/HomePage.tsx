import React, { useState } from 'react';
import { Keyboard } from 'lucide-react';
import { CATEGORIES, findProblem, searchCatalog, TIER_NAMES } from '../catalog';
import type { CategoryId, ProblemMeta } from '../engine/model';
import { progress } from '../progress';
import { problemHref } from '../route';
import { GuideModal } from './GuideModal';
import { LevelChip } from './LevelChip';
import { SiteNotice } from './SiteNotice';

const TIERS = [1, 2, 3, 4] as const;
const FOLD = 5; // 카드에 처음 보이는 문제 수. 넘으면 '더 보기'로 펼친다
const START_ID = 'target-number'; // 처음 온 사람에게 권하는 첫 문제

// 홈 맨 위 소개에 쓰는 숫자: 열리는 문제 수와 레벨 범위(목록이 바뀌어도 맞게 센다). 레벨이 숫자가 아닌 문제는 백준(티어)이다
const READY = CATEGORIES.flatMap((c) => c.problems).filter((p) => p.load);
const LEVELS = READY.map((p) => p.level).filter((level): level is 2 | 3 => typeof level === 'number');
const LEVEL_RANGE = Math.min(...LEVELS) === Math.max(...LEVELS) ? `Lv.${Math.min(...LEVELS)}` : `Lv.${Math.min(...LEVELS)}~${Math.max(...LEVELS)}`;
const BOJ_READY = READY.length - LEVELS.length;

// 단계 제목 옆 '유형마다 N문제'. 백준 문제가 더해진 유형이 섞이면 '10~12'처럼 범위로 쓴다
const perType = (tier: 1 | 2 | 3 | 4) => {
  const counts = CATEGORIES.filter((c) => c.tier === tier).map((c) => c.problems.length);
  const [lo, hi] = [Math.min(...counts), Math.max(...counts)];
  return lo === hi ? `${lo}` : `${lo}~${hi}`;
};

// 문제 줄: 레벨, 제목, 정석 풀이 이름, 봤으면 ✓. 준비 중이면 흐리게 두고 누를 수 없다
const ProblemRow: React.FC<{ meta: ProblemMeta; seen: boolean }> = ({ meta, seen }) => {
  const body = (
    <>
      <LevelChip level={meta.level} />
      <span className="prob-title">{meta.title}</span>
      <span className="prob-best">정석 · {meta.bestName}</span>
      {!meta.load ? (
        <span className="soon-tag">준비 중</span>
      ) : (
        seen && (
          <span className="seen-mark" role="img" aria-label="봤음">
            ✓
          </span>
        )
      )}
    </>
  );
  return meta.load ? (
    <a className="prob-row" href={problemHref(meta.id)}>
      {body}
    </a>
  ) : (
    <span className="prob-row is-soon" aria-disabled="true">
      {body}
    </span>
  );
};

// 홈(catalog.html 시안 A안): 출제 빈도 단계 아래 유형 카드. 위에 검색, 이어 보기, 사용법
export const HomePage: React.FC = () => {
  const [query, setQuery] = useState('');
  const [unfolded, setUnfolded] = useState<ReadonlySet<CategoryId>>(new Set());
  const [guideOpen, setGuideOpen] = useState(false);
  // 본 문제와 이어 보기는 홈을 열 때 한 번 읽는다(이어 보기는 준비된 문제일 때만)
  const [{ seen, resume }] = useState(() => {
    const last = progress.last();
    const found = last ? findProblem(last) : null;
    return { seen: progress.seen(), resume: found?.meta.load ? found.meta : null };
  });
  const q = query.trim();
  const groups = searchCatalog(q);
  const toggle = (id: CategoryId) =>
    setUnfolded((s) => {
      const next = new Set(s);
      if (!next.delete(id)) next.add(id);
      return next;
    });

  return (
    <main className="home">
      {/* 처음 온 사람이 무엇을 하는 곳인지 바로 알게 한다. 첫 문제 권유는 이어 볼 문제가 없을 때만 */}
      <section className="home-intro" aria-labelledby="home-title">
        <h1 id="home-title" className="intro-title">
          코딩테스트 풀이를 <span>한 단계씩 움직이는 그림</span>으로
        </h1>
        <p className="intro-sub">
          프로그래머스 {LEVEL_RANGE} 대표 문제 {LEVELS.length}개{BOJ_READY > 0 && `와 백준 단골 문제 ${BOJ_READY}개`}를 정석·대안·함정 세
          풀이로 보여 줘요. 그림이 움직이는 동안 실행
          중인 코드 줄과 변수 값도 함께 바뀌어요.
        </p>
        {!resume && findProblem(START_ID)?.meta.load && (
          <a className="btn-primary intro-cta" href={problemHref(START_ID)}>
            처음이라면 ‘{findProblem(START_ID)!.meta.title}’부터 보기 →
          </a>
        )}
      </section>
      <div className="home-bar">
        <label className="sr-only" htmlFor="home-search">
          문제 찾기
        </label>
        <input
          id="home-search"
          type="search"
          className="search-input home-search"
          placeholder="문제 이름, 유형, 정석 풀이로 찾기"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        {resume && (
          <a className="btn-outline resume-link" href={problemHref(resume.id)}>
            이어 보기 · {resume.title} →
          </a>
        )}
        <button type="button" className="btn-outline" onClick={() => setGuideOpen(true)}>
          <Keyboard size={16} aria-hidden="true" />
          사용법
        </button>
      </div>

      {TIERS.map((tier) => {
        const cards = groups.filter((g) => g.category.tier === tier);
        if (!cards.length) return null;
        return (
          <section key={tier} className="tier" data-tier={tier}>
            <div className="tier-head">
              <h2 className="tier-title">
                <span>{TIER_NAMES[tier]}</span>
              </h2>
              <p className="tier-note">유형마다 {perType(tier)}문제</p>
            </div>
            {/* 카드가 한 줄에 혼자 남지 않게 열 수는 카드 수로 나누어떨어지는 것만 쓴다(CSS) */}
            <div className="cat-grid" data-count={cards.length}>
              {cards.map(({ category, problems }) => {
                const total = category.problems.length;
                const seenCount = category.problems.filter((p) => seen.has(p.id)).length;
                const all = q !== '' || unfolded.has(category.id);
                return (
                  <article key={category.id} className="panel cat-card">
                    <div className="cat-top">
                      <h3 className="cat-name">{category.name}</h3>
                      <span className="cat-count">{total}문제</span>
                    </div>
                    <p className="cat-idea">{category.idea}</p>
                    <div className="cat-progress">
                      <span className="cat-track" aria-hidden="true">
                        <span className="cat-fill" style={{ width: `${(seenCount / total) * 100}%` }} />
                      </span>
                      {seenCount}/{total} 봤음
                    </div>
                    <ol className="prob-list">
                      {(all ? problems : problems.slice(0, FOLD)).map((p) => (
                        <li key={p.id}>
                          <ProblemRow meta={p} seen={seen.has(p.id)} />
                        </li>
                      ))}
                    </ol>
                    {q === '' && problems.length > FOLD && (
                      <button type="button" className="more-btn" aria-expanded={all} onClick={() => toggle(category.id)}>
                        {all ? '접기' : `나머지 ${problems.length - FOLD}문제 더 보기`}
                      </button>
                    )}
                  </article>
                );
              })}
            </div>
          </section>
        );
      })}
      {/* 화면 읽기 프로그램이 바뀐 글을 읽도록 알림 자리는 늘 둔다 */}
      <p className="home-empty" role="status">
        {!groups.length && <>&lsquo;{q}&rsquo;에 맞는 문제가 없습니다.</>}
      </p>

      <SiteNotice />

      <GuideModal isOpen={guideOpen} onClose={() => setGuideOpen(false)} />
    </main>
  );
};

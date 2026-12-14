import React, { useState } from 'react';
import { ThumbsDown, ThumbsUp, type LucideIcon } from 'lucide-react';
import { openFeedback, TALLY_FORM_ID, track, type FeedbackSource } from '../feedback';
import { reactions, type Reaction } from '../reactions';

const FeedbackLink: React.FC<{ source: FeedbackSource }> = ({ source }) => (
  <button type="button" className="link-btn" onClick={() => void openFeedback(source)}>
    의견 보내기
  </button>
);

// 문제 화면 맨 아래: '이 문제 설명이 도움이 됐나요?'(도움 됐어요 / 아쉬워요)와 의견 보내기 링크.
// 누르면 Umami 이벤트(reaction-up 또는 reaction-down, 속성 problem)를 한 번 보내고, 이 브라우저에서는 그 문제를 다시 세지 않는다.
// 아쉬워요를 누르면 이유를 적을 수 있게 의견 보내기로 이어 준다
export const ReactionBar: React.FC<{ problemId: string }> = ({ problemId }) => {
  const [mine, setMine] = useState<Reaction | null>(() => reactions.get(problemId));

  const react = (reaction: Reaction) => {
    if (mine) return;
    reactions.set(problemId, reaction);
    setMine(reaction);
    track(`reaction-${reaction}`, { problem: problemId });
  };

  const choice = (reaction: Reaction, Icon: LucideIcon, label: string) => (
    <button
      type="button"
      className="btn-outline head-btn"
      aria-pressed={mine === reaction}
      disabled={mine !== null && mine !== reaction}
      onClick={() => react(reaction)}
    >
      <Icon size={16} aria-hidden="true" />
      {label}
    </button>
  );

  return (
    <section className="panel reaction-bar" aria-labelledby="reaction-title">
      <div className="reaction-row">
        <h2 id="reaction-title" className="reaction-title">
          이 문제 설명이 도움이 됐나요?
        </h2>
        <div className="reaction-choices">
          {choice('up', ThumbsUp, '도움 됐어요')}
          {choice('down', ThumbsDown, '아쉬워요')}
        </div>
      </div>
      <p className="reaction-note" role="status">
        {mine === 'up' && '고마워요! 다음 개선에 참고할게요.'}
        {mine === 'down' &&
          (TALLY_FORM_ID ? (
            <>
              어떤 점이 아쉬웠는지 <FeedbackLink source="thumbs-down" />로 알려 주시면 고칠게요.
            </>
          ) : (
            '알려 주셔서 고마워요. 다음 개선에 참고할게요.'
          ))}
        {mine === null && TALLY_FORM_ID && (
          <>
            버그나 바라는 점은 <FeedbackLink source="bottom" />로 알려 주세요.
          </>
        )}
      </p>
    </section>
  );
};

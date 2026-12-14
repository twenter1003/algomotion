import React from 'react';
import { MessageSquare } from 'lucide-react';
import { openFeedback, TALLY_FORM_ID } from '../feedback';

// 앱 머리줄의 '의견 보내기'(홈은 오른쪽 끝, 문제 화면은 이전/다음 문제 옆). 문제 화면의 좁은 머리줄에서는 아이콘만 보인다.
// 폼 ID가 없으면 그리지 않는다
export const FeedbackButton: React.FC = () =>
  TALLY_FORM_ID ? (
    <button
      type="button"
      className="btn-outline head-btn feedback-btn"
      aria-label="의견 보내기"
      title="의견 보내기"
      onClick={() => void openFeedback('header')}
    >
      <MessageSquare size={15} aria-hidden="true" />
      <span className="feedback-label">의견 보내기</span>
    </button>
  ) : null;

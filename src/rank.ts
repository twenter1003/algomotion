import type { Rank } from './engine/model.ts';

// 풀이 등급 이름. 풀이 라벨(ApproachLabel)과 의견 보내기의 '보던 단계' 표시가 같이 쓴다
export const RANK_LABEL: Record<Rank, string> = { BEST: '정석', ALTERNATIVE: '대안', TRAP: '함정' };

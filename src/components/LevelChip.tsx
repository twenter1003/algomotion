import React from 'react';
import type { Level } from '../engine/model';

const TIER_NAME = { S: '실버', G: '골드' } as const;

// 레벨 칩: 프로그래머스는 'Lv.2', 백준은 solved.ac 티어를 '골드 5'처럼 쓴다
export const LevelChip: React.FC<{ level: Level }> = ({ level }) => {
  if (typeof level === 'number') return <span className={`level-chip lv-${level}`}>Lv.{level}</span>;
  const tier = level[0] as keyof typeof TIER_NAME;
  return (
    <span className={`level-chip lv-${tier.toLowerCase()}`}>
      {TIER_NAME[tier]} {level.slice(1)}
    </span>
  );
};

import { browserStorage } from './progress.ts';

// 문제별 반응(도움 됐어요 / 아쉬워요)을 이 브라우저에 적어 두어 같은 문제는 한 번만 센다(progress.ts와 같은 방식).
// 저장소가 없거나 막혀 있거나 값이 깨져도 '아직 안 누름'으로 읽고, 쓰지 못하면 그냥 넘어간다
export type Reaction = 'up' | 'down';

export interface ReactionStore {
  get(id: string): Reaction | null;
  set(id: string, reaction: Reaction): void;
}

const KEY = 'algomotion:reactions'; // JSON 객체 { 문제 id: 'up' | 'down' }

export function createReactions(storage: Pick<Storage, 'getItem' | 'setItem'> | null): ReactionStore {
  const read = (): Record<string, Reaction> => {
    try {
      const raw: unknown = JSON.parse(storage?.getItem(KEY) ?? '{}');
      if (typeof raw !== 'object' || raw === null || Array.isArray(raw)) return {};
      return Object.fromEntries(
        Object.entries(raw).filter((entry): entry is [string, Reaction] => entry[1] === 'up' || entry[1] === 'down'),
      );
    } catch {
      return {};
    }
  };
  return {
    get(id) {
      const all = read();
      return Object.hasOwn(all, id) ? all[id] : null;
    },
    set(id, reaction) {
      try {
        storage?.setItem(KEY, JSON.stringify({ ...read(), [id]: reaction }));
      } catch {
        // 저장하지 못해도 화면은 계속
      }
    },
  };
}

export const reactions: ReactionStore = createReactions(browserStorage());

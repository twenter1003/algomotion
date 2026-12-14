// 의견 보내기(Tally 팝업)와 문제별 반응 통계(Umami 이벤트).
// 팝업에 적은 의견은 Tally가 노션 'AlgoMotion 피드백' DB로 보낸다. 지금 보던 문제, 단계, 기기는 숨은 필드로 함께 붙는다.
// 폼 ID가 비어 있으면 의견 보내기를 그리지 않는다(폼을 만들기 전에 배포해도 누를 수 없는 버튼이 보이지 않게)
export const TALLY_FORM_ID: string = 'kbYpVj';

export type FeedbackSource = 'header' | 'bottom' | 'thumbs-down';

const SOURCE_LABEL: Record<FeedbackSource, string> = {
  header: '상단 버튼',
  bottom: '문제 아래 링크',
  'thumbs-down': '아쉬워요 다음',
};

// 의견에 붙일 지금 화면. 문제 화면이 문제와 단계를 적어 두고, 의견 보내기를 누르는 순간 읽는다(홈에서는 빈 값)
export interface FeedbackView {
  problem?: string;
  step?: string;
}

let view: FeedbackView = {};

export const setFeedbackView = (next: FeedbackView) => {
  view = next;
};

export const patchFeedbackView = (patch: FeedbackView) => {
  view = { ...view, ...patch };
};

// '정석 · 풀이 이름 · 3/12단계'. 재생을 시작하기 전이면 '시작 전'
export const stepText = (approach: string, stepIndex: number, totalSteps: number) =>
  `${approach} · ${stepIndex < 0 ? '시작 전' : `${stepIndex + 1}/${totalSteps}단계`}`;

export const deviceText = (width: number, height: number, userAgent: string) => `${width}×${height} · ${userAgent}`;

// Tally 폼에 같은 이름으로 만들어 둔 숨은 필드 4개(problem, step, source, device)
export const hiddenFields = (v: FeedbackView, source: FeedbackSource, device: string): Record<string, string> => ({
  problem: v.problem ?? '',
  step: v.step ?? '',
  source: SOURCE_LABEL[source],
  device,
});

type TallyPopupOptions = {
  layout?: 'default' | 'modal';
  width?: number;
  autoClose?: number;
  hiddenFields?: Record<string, string>;
};

type Globals = Window & {
  Tally?: { openPopup: (formId: string, options?: TallyPopupOptions) => void };
  umami?: { track: (event: string, data?: Record<string, string | number>) => void };
};

const globals = () => window as Globals;

// Tally 스크립트는 처음 누를 때 한 번만 불러온다(방문자 모두에게 외부 스크립트를 싣지 않게). 실패하면 다음에 다시 시도한다
let tallyScript: Promise<void> | null = null;

const loadTally = () =>
  (tallyScript ??= new Promise<void>((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://tally.so/widgets/embed.js';
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => {
      tallyScript = null;
      script.remove();
      reject(new Error('Tally 스크립트를 불러오지 못함'));
    };
    document.head.append(script);
  }));

export async function openFeedback(source: FeedbackSource) {
  if (!TALLY_FORM_ID) return;
  const fields = hiddenFields(view, source, deviceText(window.innerWidth, window.innerHeight, navigator.userAgent));
  try {
    await loadTally();
    const tally = globals().Tally;
    if (!tally) throw new Error('Tally 없음');
    tally.openPopup(TALLY_FORM_ID, { layout: 'modal', width: 480, autoClose: 2500, hiddenFields: fields });
  } catch {
    // 광고 차단 등으로 스크립트가 막히면 같은 폼을 새 탭으로 연다(숨은 필드는 주소 뒤에 붙는다)
    window.open(`https://tally.so/r/${TALLY_FORM_ID}?${new URLSearchParams(fields)}`, '_blank', 'noopener');
  }
}

// Umami 이벤트. 스크립트가 막혔거나 아직 불러오지 않았으면 조용히 넘어간다(통계를 못 보내도 화면은 계속)
export const track = (event: string, data?: Record<string, string | number>) => {
  try {
    globals().umami?.track(event, data);
  } catch {
    // 통계 실패는 무시
  }
};

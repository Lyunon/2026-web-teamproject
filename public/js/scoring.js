// 서버 채점·결과 화면·랭킹 저장에 공통으로 사용하는 규칙.
// v4: 1,000점에서 플레이 1초마다 난이도별 점수를 소수점 단위로 차감한다.
//     힌트는 회당 100점, 결정적 증거를 잘못 제출하면 200점, 범인을 맞히면 최저 100점, 오답은 0점.
//     부동소수 오차를 피하려고 내부에서는 0.01점 단위 정수(cents)로 계산한다.
export const SCORING_VERSION = 4;
export const MIN_ACCUSE_SECONDS = 60;
export const BASE_SCORE = 1000;
export const HINT_PENALTY = 100;
export const MIN_CORRECT_SCORE = 100;
export const EVIDENCE_PENALTY = 200;
// 초당 감점 (0.01점 단위). 어려운 사건일수록 천천히 깎인다.
export const DECAY_CENTS_PER_SECOND = { '쉬움': 50, '보통': 35, '어려움': 25 };
const DEFAULT_DECAY = DECAY_CENTS_PER_SECOND['보통'];

export function validCount(value) {
  return Number.isSafeInteger(value) && value >= 0;
}
export function canAccuse(seconds) {
  return validCount(seconds) && seconds >= MIN_ACCUSE_SECONDS;
}
export function decayPerSecond(difficulty) {
  return (Object.hasOwn(DECAY_CENTS_PER_SECOND, difficulty) ? DECAY_CENTS_PER_SECOND[difficulty] : DEFAULT_DECAY) / 100;
}
// 소수 둘째 자리까지 고정 표시 (예: 823.75 → "823.75", 1000 → "1,000.00")
export function formatScore(score) {
  return Number(score).toLocaleString('ko-KR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

// proofCorrect: 함께 제출한 결정적 증거가 맞았는지. false 일 때만 감점한다.
export function calculateScore({ isCorrect, elapsedSeconds, hintCount, difficulty, proofCorrect }) {
  if (typeof isCorrect !== 'boolean' || !validCount(elapsedSeconds) || !validCount(hintCount)) {
    throw new Error('올바른 플레이 시간과 힌트 횟수가 필요합니다.');
  }
  const rate = Math.round(decayPerSecond(difficulty) * 100);
  const baseC = isCorrect ? BASE_SCORE * 100 : 0;
  const timeC = isCorrect ? Math.min(elapsedSeconds, 10_000_000) * rate : 0;
  const hintC = isCorrect ? Math.min(hintCount, 1000) * HINT_PENALTY * 100 : 0;
  const proofC = isCorrect && proofCorrect === false ? EVIDENCE_PENALTY * 100 : 0;
  const scoreCents = isCorrect ? Math.max(MIN_CORRECT_SCORE * 100, baseC - timeC - hintC - proofC) : 0;
  return {
    base: baseC / 100,
    timePenalty: timeC / 100,
    hintPenalty: hintC / 100,
    proofPenalty: proofC / 100,
    penalty: (timeC + hintC + proofC) / 100,
    score: scoreCents / 100,
    scoreCents,
    decayPerSecond: rate / 100,
    scoringVersion: SCORING_VERSION,
  };
}

// 페이지를 열어 둔 시간만 합산. 복원 대기와 접속하지 않은 시간은 제외.
export function createPlayClock(savedSeconds = 0, now = () => performance.now()) {
  const base = validCount(savedSeconds) ? savedSeconds : 0;
  const startedAt = now();
  return () => base + Math.max(0, Math.floor((now() - startedAt) / 1000));
}

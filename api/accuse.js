// POST /api/accuse  { caseId, suspectId, proofClueId, unlocked, hintCount, elapsedSeconds }   (Authorization: Bearer <ID 토큰>)
// 범인과 함께 결정적 증거(secret.proof)를 제출한다. 범인은 맞고 증거가 틀리면 감점한다.
// 범인 판정 + 점수 계산(public/js/scoring.js 공통 규칙, 사건 난이도별 초당 감점) + 첫 지목이 정답이면 랭킹 등록.
// 힌트 수는 브라우저 값과 서버 기록 중 큰 값을 쓴다. 시간은 브라우저가 잰 플레이 시간이다(scoring-v2 설계).

import { route, HttpError } from "./_lib/http.js";
import { calculateScore, canAccuse, validCount } from "../public/js/scoring.js";
import { loadCase, cleanHintCount, cleanUnlocked } from "./_lib/caseStore.js";
import { db, requireUser } from "./_lib/firebase.js";
import { sessionRef, rankingRef, sortKeyOf } from "./_lib/session.js";

export default route(["POST"], async ({ body, req }) => {
  const user = await requireUser(req);
  const { casePublic, caseSecret, clueMap } = loadCase(body.caseId);

  if (!casePublic.suspects.some((s) => s.id === body.suspectId)) {
    throw new HttpError(400, "없는 용의자입니다.");
  }
  const tutorial = casePublic.tutorial === true;
  if (tutorial ? !validCount(body.elapsedSeconds) : !canAccuse(body.elapsedSeconds)) {
    throw new HttpError(400, "사건을 시작한 뒤 1분이 지나야 범인을 지목할 수 있습니다.");
  }
  const proofClueId = typeof body.proofClueId === "string" ? body.proofClueId : "";
  if (!cleanUnlocked(body.unlocked, casePublic, clueMap).includes(proofClueId)) {
    throw new HttpError(400, "확보한 단서 중에서 결정적 증거를 골라 주세요.");
  }
  const correct = body.suspectId === caseSecret.culprit;
  // 범인을 틀리면 증거가 맞았는지는 알려 주지 않는다.
  const proofCorrect = correct ? caseSecret.proof.includes(proofClueId) : null;
  const difficulty = casePublic.difficulty;
  const elapsedSeconds = body.elapsedSeconds;
  const clientHints = cleanHintCount(body.hintCount);

  // 수사 매뉴얼: 채점만 보여 주고 서버 기록·랭킹은 남기지 않는다.
  if (tutorial) {
    const points = calculateScore({ isCorrect: correct, elapsedSeconds, hintCount: clientHints, difficulty, proofCorrect });
    return { correct, proofCorrect, culprit: caseSecret.culprit, ...points, difficulty: difficulty ?? null, elapsedSeconds, hintCount: clientHints, ranked: false, tutorial: true, solutionExplain: caseSecret.solutionExplain };
  }

  const sRef = sessionRef(user.uid, body.caseId);
  const rRef = rankingRef(user.uid, body.caseId);
  const uRef = db().collection("users").doc(user.uid);

  const { hintCount, ranked } = await db().runTransaction(async (tx) => {
    const [sSnap, rSnap, uSnap] = await tx.getAll(sRef, rRef, uRef);
    const s = sSnap.data() || {};

    // 재도전: 점수는 보여 주되 랭킹·서버 기록은 바꾸지 않는다.
    if (s.firstAccusedAt) return { hintCount: clientHints, ranked: false };

    const hintCount = Math.max(clientHints, cleanHintCount(s.hintCount));
    const now = Date.now();
    tx.set(sRef, { firstAccusedAt: now, firstCorrect: correct, firstProofCorrect: proofCorrect, hintCount, elapsedSeconds }, { merge: true });
    if (!correct || rSnap.exists) return { hintCount, ranked: false };

    const p = calculateScore({ isCorrect: true, elapsedSeconds, hintCount, difficulty, proofCorrect });
    tx.set(rRef, {
      nickname: String(uSnap.get("nickname") || "수사관").slice(0, 12), // 브라우저 값이 아니라 프로필에서 읽는다
      score: p.score,
      elapsedSeconds,
      hintCount,
      proofCorrect,
      scoringVersion: p.scoringVersion,
      sortKey: sortKeyOf(p.scoreCents, elapsedSeconds),
      createdAt: now,
    });
    return { hintCount, ranked: true };
  });

  const points = calculateScore({ isCorrect: correct, elapsedSeconds, hintCount, difficulty, proofCorrect });
  return {
    correct,
    proofCorrect,
    culprit: caseSecret.culprit,
    ...points,
    difficulty: difficulty ?? null,
    elapsedSeconds,
    hintCount,
    ranked,
    solutionExplain: caseSecret.solutionExplain,
  };
});

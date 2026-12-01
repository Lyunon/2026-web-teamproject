// POST /api/investigate  { caseId, target, unlocked }
// 현장 조사. Gemini를 쓰지 않는다.

import { route } from "./_lib/http.js";
import { loadCase, publicClue, hasClue, cleanUnlocked } from "./_lib/caseStore.js";
import { unlockByInvestigate } from "./_lib/rules.js";
import { requireUser } from "./_lib/firebase.js"; 

export default route(["POST"], async ({ body, req }) => {
  await requireUser(req);
  const { casePublic, caseSecret, clueMap } = loadCase(body.caseId);
  const unlocked = cleanUnlocked(body.unlocked, casePublic, clueMap);
  const target = String(body.target ?? "").trim().slice(0, 50);
  // 잠금 장치 입력값 (비밀번호·다이얼·순서). 없으면 잠금 장치 정보를 돌려준다.
  const code = body.code == null ? null : String(body.code).slice(0, 120);

  const res = unlockByInvestigate(caseSecret.unlockRules, { target, unlocked, code });

  const none = (status, message, extra = {}) => ({ status, message, newClues: [], unlocked, ...extra });
  if (res.status === "NOTHING") return none("NOTHING", "조사할 만한 것이 없다.");
  if (res.status === "ALREADY") return none("ALREADY", "이미 확인한 곳이다.");
  if (res.status === "LOCKED") {
    return none("LOCKED", "이곳을 조사하려면 아래 할 일을 먼저 마쳐야 해요.", { todo: res.todo });
  }
  if (res.status === "CODE") return none("CODE", "잠겨 있다. 풀어야 열린다.", { lock: res.lock });
  if (res.status === "WRONG") return none("WRONG", "맞지 않는다. 다시 생각해 보자.", { lock: res.lock });

  if (!hasClue(clueMap, res.clueId) || unlocked.includes(res.clueId)) {
    return none("ALREADY", "이미 확인한 곳이다.");
  }
  return {
    status: "FOUND",
    message: "새 단서를 발견했다.",
    newClues: [publicClue(clueMap[res.clueId])],
    unlocked: [...unlocked, res.clueId],
  };
});

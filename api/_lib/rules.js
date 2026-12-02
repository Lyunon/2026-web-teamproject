// 단서 해금 규칙 판정. 서버 코드가 정하고 AI 응답에는 의존하지 않는다.
// 입력만 받고 값을 돌려주는 순수 함수만 둔다. (Firestore, Gemini 호출 없음)

/** 공개 단서와 비공개 단서를 id로 찾을 수 있게 합친다. */
export function getClueMap(casePublic, caseSecret) {
  const map = {};
  for (const c of casePublic.clues) map[c.id] = c;
  for (const c of Object.values(caseSecret.clues)) map[c.id] = c;
  return map;
}

/** 시작 시 공개되는 단서 id 목록 */
export function initialUnlocked(casePublic) {
  return casePublic.clues.map((c) => c.id);
}

function hasAll(have, ids) {
  return (ids || []).every((id) => have.has(id));
}

/**
 * 먼저 해야 할 일 목록 [{ text, done }]. 안내 글(rule.need)은 사건 JSON 에 있다.
 * 단서 이름이나 id 대신 "무엇을 하면 되는지"만 돌려준다.
 */
export function todoList(rule, have) {
  return (rule.requires || []).map((id) => ({
    text: rule.need?.[id] || "다른 현장 조사나 용의자 심문으로 필요한 단서를 먼저 확보하세요.",
    done: have.has(id),
  }));
}

/**
 * 질문은 맞았지만 선행 단서가 모자라 열리지 않은 경우의 할 일 목록. 해당 없으면 null.
 */
export function blockedAskGuide(rules, { suspectId, message, unlocked }) {
  const have = new Set(unlocked);
  const text = String(message || "");
  const rule = rules.find(
    (r) =>
      r.type === "ask" &&
      r.suspect === suspectId &&
      !have.has(r.clueId) &&
      !hasAll(have, r.requires) &&
      r.keywords.some((k) => text.includes(k))
  );
  return rule ? todoList(rule, have) : null;
}

/** 질문 메시지의 키워드로 해금될 단서 id 배열 */
export function unlockByAsk(rules, { suspectId, message, unlocked }) {
  const have = new Set(unlocked);
  const text = String(message || "");
  return rules
    .filter(
      (r) =>
        r.type === "ask" &&
        r.suspect === suspectId &&
        !have.has(r.clueId) &&
        hasAll(have, r.requires) &&
        r.keywords.some((k) => text.includes(k))
    )
    .map((r) => r.clueId);
}

/**
 * 단서 제시. 해금되지 않은 단서는 제시할 수 없다.
 * @returns {{ ok: boolean, reason?: string, newly: string[] }}
 */
export function unlockByShow(rules, { suspectId, clueId, unlocked }) {
  const have = new Set(unlocked);
  if (!have.has(clueId)) return { ok: false, reason: "NOT_OWNED", newly: [] };
  const newly = rules
    .filter(
      (r) =>
        r.type === "show" &&
        r.suspect === suspectId &&
        r.clue === clueId &&
        !have.has(r.clueId) &&
        hasAll(have, r.requires)
    )
    .map((r) => r.clueId);
  return { ok: true, newly };
}

/**
 * 잠금 장치(비밀번호·퍼즐)의 공개 정보. 정답(answer)은 절대 내보내지 않는다.
 * kind: code(번호 자물쇠) | dial(다이얼 자물쇠) | sequence(순서 퍼즐)
 */
export function publicLock(lock) {
  if (!lock) return null;
  const { answer, ...rest } = lock; // eslint-disable-line no-unused-vars
  return rest;
}

// 띄어쓰기·대소문자 차이는 정답으로 인정한다.
const normalizeAnswer = (v) => String(v ?? "").replace(/\s+/g, "").toUpperCase();

/**
 * 현장 조사.
 * status: NOTHING(아무것도 없음) | ALREADY(이미 얻음) | LOCKED(조건 부족) | UNLOCKED(새 단서)
 *         CODE(잠금 장치: 비밀번호·퍼즐 입력 필요) | WRONG(입력이 틀림)
 * code: 잠금 장치에 입력한 값. 없으면 잠금 장치를 보여 준다.
 */
export function unlockByInvestigate(rules, { target, unlocked, code }) {
  const have = new Set(unlocked);
  const rule = rules.find((r) => r.type === "investigate" && r.target === target);
  if (!rule) return { status: "NOTHING" };
  if (have.has(rule.clueId)) return { status: "ALREADY", clueId: rule.clueId };
  if (!hasAll(have, rule.requires)) return { status: "LOCKED", todo: todoList(rule, have) };
  if (rule.lock) {
    if (code == null || code === "") return { status: "CODE", lock: publicLock(rule.lock) };
    if (normalizeAnswer(code) !== normalizeAnswer(rule.lock.answer)) return { status: "WRONG", lock: publicLock(rule.lock) };
  }
  return { status: "UNLOCKED", clueId: rule.clueId };
}

/** 조사 가능한 대상 목록 */
/**
 * 심문 핵심 기록. 의미 있는 심문일 때만 사건 수첩에 남길 요약을 돌려준다.
 *  1) 이번 질문·제시로 새 단서가 열렸다 → 그 단서의 요약
 *  2) 열린 단서는 없지만, 제시한 증거에 이 용의자만의 반응이 있다 → 그 반응의 요약
 * 잡담이나 상관없는 증거 제시는 아무것도 남기지 않는다.
 */
export function buildKeyNotes(secret, { suspectId, shownClueId, newIds }) {
  const notes = secret.keyNotes || {};
  const out = [];
  for (const id of newIds || []) {
    const n = notes.unlock?.[id];
    if (n) out.push({ key: `u:${id}`, tag: n.tag || "새 단서", clueId: id, summary: n.summary, next: n.next });
  }
  if (!out.length && shownClueId) {
    const pair = `${suspectId}:${shownClueId}`;
    const n = notes.react?.[pair];
    if (n) out.push({ key: `r:${pair}`, tag: n.tag, clueId: shownClueId, summary: n.summary, next: n.next });
  }
  return out;
}

export function investigateTargets(rules) {
  return rules.filter((r) => r.type === "investigate").map((r) => r.target);
}

/** 범인 페르소나가 채팅에서 자백했는지 거칠게 검사한다. (테스트 경고용) */
const CONFESSION_PATTERNS = [
  /(내가|제가)\s*(케이크|케익)(을|를)?\s*(다\s*)?(먹었|훔쳤|꺼냈)/,
  /자백(합니다|할게|하겠)/,
  /(내|제)\s*(짓|소행)(이|입니다|이다)/,
  /(내가|제가)\s*(회장[님]?(을)?\s*)?(죽였|독살|바꿔치)/,
  /약병을\s*(제가|내가)\s*바꿔치/,
  /(내가|제가)\s*(다이아(몬드)?|보석|진품|푸른\s*별)(을|를)?\s*(훔쳤|바꿔|빼돌|숨겼)/,
  /(내가|제가)\s*(음원|USB|유에스비|파일|신곡)(을|를)?\s*(훔쳤|빼돌|바꿔치|바꿨|복사했|유출했|올렸)/,
  /(내가|제가)\s*(대장님?|한기주|그\s*사람)(을|를)?\s*(때렸|내리쳤|쳤|밀었|죽였)/,
  /(내가|제가)\s*(케이스|아이피스)[^.?!]{0,10}(때렸|내리쳤|휘둘렀)/,
  /(내가|제가)\s*(물|보온병)[^.?!]{0,10}(부었|뿌렸|얼렸)/,
  /(내가|제가)\s*(봉투|공연비|돈)(을|를)?\s*(훔쳤|가져갔|꺼냈|숨겼)/,
  /(내가|제가)\s*(셰프님?|문|걸쇠|냉동\s*창고)[^.?!]{0,12}(잠갔|가뒀|걸었|닫았)/,
  /(내가|제가)\s*와인(을|를)?\s*(바꿔치|가짜로|빼돌|팔았)/,
  /(내가|제가)\s*(등대지기|마도현|그\s*사람|어르신)(을|를)?\s*(밀었|떠밀|죽였)/,
  /(내가|제가)\s*(신호|모스)[^.?!]{0,12}(보냈)/,
  /(내가|제가)\s*(책|초판본|시집)(을|를)?\s*(훔쳤|가져갔|꺼냈|숨겼|빼돌)/,
  /(내가|제가)\s*(핀|고정핀|고정쇠)(을|를)?\s*(바꿔치|바꿨|바꿔|뺐|빼냈)/,
  /(내가|제가)\s*(왁스|가짜\s*핀)[^.?!]{0,12}(끼웠|꽂았|만들었)/,
  /(내가|제가)\s*(질소|밸브|센서)[^.?!]{0,14}(열었|연결했|흘려|감쌌|씌웠|막았)/,
  /(내가|제가)\s*(윤\s*박사|그\s*사람)(을|를)?\s*(죽였|질식)/,
  /(내가|제가)\s*(나\s*기자|기자|그\s*사람)(을|를)?\s*(때렸|내리쳤|쳤|죽였)/,
  /(내가|제가)\s*(망치)(로|를)[^.?!]{0,14}(때렸|내리쳤|휘둘렀|숨겼)/,
];
/**
 * 이 단서가 범행을 입증하는 결정적 증거(secret.proof)인지.
 * 범인이 이 증거를 직접 제시받으면 더는 버티지 못하고 자백한다(ask.js, prompt.js).
 */
export function isDecisiveProof(secret, clueId) {
  return Array.isArray(secret?.proof) && secret.proof.includes(clueId);
}

export function looksLikeConfession(text) {
  return CONFESSION_PATTERNS.some((re) => re.test(String(text || "")));
}

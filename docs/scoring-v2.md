# 점수 규칙 v5 (현재)

- v4에서 더했던 **결정적 증거 제출과 감점을 없앴다.** 범인 지목은 범인만 고른다.
- 점수 계산은 v3와 같다: 정답 기본 1000점, 시간 초당 감점(쉬움 0.50 / 보통 0.35 / 어려움 0.25), 힌트 회당 100점, 정답 최저 100점, 오답 0점.
- API 요청은 caseId, suspectId, hintCount, elapsedSeconds 만 필요하다. proofClueId, unlocked 는 더 이상 받지 않고(보내도 무시) 응답에도 proofCorrect, proofPenalty 가 없다. scoringVersion 5.
- 랭킹 저장 위치: rankings/{caseId}/entriesV5/{uid}. 이전 기록(entries, entriesV3, entriesV4)은 남기고 목록에는 나오지 않는다.
- 첫 지목만 랭킹에 반영하는 규칙(sessions)은 그대로라, 이전 버전에서 이미 정답을 지목한 계정은 v5 랭킹에 다시 등록되지 않는다.
- 사건 JSON 의 secret.proof 는 더 쓰지 않는다(지워도 되지만 남겨 두어도 동작에 영향 없음).

# 점수 규칙 v4 (이전)

- v3 규칙(아래)에 결정적 증거 제출을 더했다.
- 지목할 때 범인과 결정적 증거 1개를 함께 낸다. 정답 증거는 사건 JSON 의 secret.proof (서버 전용).
- 범인은 맞고 증거가 틀리면 -200점. 범인을 맞히면 최저 100점, 틀리면 0점 (증거는 채점하지 않고 맞았는지도 알려 주지 않는다).
- API 요청에 proofClueId, unlocked 가 필요하다. 확보하지 않은 단서면 400. 응답에 proofCorrect, proofPenalty 추가, scoringVersion 4.
- 랭킹 저장 위치: rankings/{caseId}/entriesV4/{uid}. 이전 기록은 남기고 목록에는 나오지 않는다.

# 점수 규칙 v3 (이전)

- 정답 기본 1000점에서 수사 시간 1초마다 난이도별로 소수점 단위 차감: 쉬움 0.50점, 보통 0.35점, 어려움 0.25점 (사건 JSON의 public.difficulty).
- 힌트 회당 100점 차감. 정답이면 최저 100점, 오답 0점.
- 점수는 소수 둘째 자리까지 표시. 내부 계산과 랭킹 정렬은 0.01점 단위 정수(scoreCents)로 해서 오차가 없다.
- 랭킹 정렬 키: scoreCents × 1,000,000 + (999,999 − 초). 같은 점수면 빨리 푼 순.
- 랭킹 저장 위치: rankings/{caseId}/entriesV3/{uid}. v2 기록(entries)은 지우지 않고 남겨 두며 목록에는 나오지 않는다.
- 첫 지목만 랭킹에 반영하는 규칙(sessions)은 그대로라, v2 때 이미 지목한 사건은 v3 랭킹에 다시 등록되지 않는다.
- 응답 data 에 scoreCents, decayPerSecond, difficulty 가 추가되고 scoringVersion 은 3.

아래는 이전 v2 규칙 기록이다.

# 점수 규칙 v2 및 랭킹 연동

- 정답 기본 1000점. 오답 0점. 최종 점수 하한 0점.
- 누적 시간 600초 이하 감점 0, 601~1079초 감점 200, 1080초부터 감점 350.
- 힌트 회당 100점 차감. 수법·동기 및 스피드 가산점 없음.
- 공통 계산 모듈: public/js/scoring.js. API와 결과 화면이 함께 사용.
- 범인 지목은 누적 60초부터 허용. 버튼·제출 핸들러·API에 검사.

## 이어하기
기존 users/{uid}/saves/{caseId}와 localStorage의 elapsedSeconds, hintCount를 그대로 복원한다.
사건 로딩·복원 대기 시간과 페이지를 닫아 둔 시간은 제외한다. 열린 페이지의 백그라운드 시간은 포함한다.
페이지를 떠날 때 최신 시간을 로컬에 즉시 저장하고 클라우드 쓰기를 요청한다.
브라우저 강제 종료/네트워크 단절 시 클라우드 쓰기는 보장되지 않아 다른 기기에서는 마지막 저장 시점부터 복원될 수 있다.
새 게임은 0초부터 시작한다. 기존 진행 저장본도 호환되며 완료 시 새 규칙으로 채점된다.

## 건호씨 랭킹 개발 연결점
POST /api/accuse 요청: caseId, suspectId, hintCount, elapsedSeconds(정수 초).
응답 data: correct, base, timePenalty, hintPenalty, penalty(총 차감), score, elapsedSeconds, hintCount, scoringVersion: 2.
last_case_result에 playerUid, caseId 및 위 점수 필드가 저장된다. 성공 여부 이름은 isCorrect다.
결과 화면과 카카오 공유는 공통 calculateScore 결과를 사용한다. 랭킹도 이 규칙의 score로 저장해야 한다.
기존 버전 점수는 scoringVersion으로 구분하거나 기록 시간/힌트로 재계산해야 새 점수와 공정하게 비교할 수 있다.
이 변경은 랭킹 저장/조회나 Firestore 보안 규칙을 추가하지 않는다. 현재 예시 랭킹만 새 점수에 맞춘다.
현재 API는 인증된 서버 플레이 세션이 없고 시간이 클라이언트 제공값이다. 60초 검사는 정상 UI의 조기 지목을 막지만 조작 요청을 완전히 방지하지는 않는다. 랭킹의 위변조 방지는 서버 세션·시간·힌트 검증이 추가로 필요하다.

## 검증
node --experimental-vm-modules --test test/scoring.test.mjs test/kakao-share.test.mjs test/signup.test.mjs
수동 확인: 새 게임 59초까지 잠금/60초 해제; 40초에 나갔다 이어서 20초 후 해제; 60초 이상 저장은 즉시 해제; 처음부터 다시는 잠금 복원; 결과와 공유 점수 일치.

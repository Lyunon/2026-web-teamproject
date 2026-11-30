import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateScore, canAccuse, createPlayClock, formatScore } from '../public/js/scoring.js';
import { createSharePayload } from '../public/js/kakao-share-data.js';
import accuse from '../api/accuse.js';
import { loadCase } from '../api/_lib/caseStore.js';
const points = (time, hints=0, correct=true, difficulty='보통') => calculateScore({isCorrect:correct,elapsedSeconds:time,hintCount:hints,difficulty});
for (const [difficulty, seconds, expected] of [
  ['쉬움',600,700],['쉬움',1200,400],['쉬움',61,969.5],
  ['보통',600,790],['보통',1200,580],['보통',505,823.25],['보통',601,789.65],
  ['어려움',600,850],['어려움',1800,550],['어려움',601,849.75],
]) {
  test(`${difficulty} ${seconds}초 → ${expected}점`, () => assert.equal(points(seconds,0,true,difficulty).score,expected));
}
test('1초 차이도 점수에 드러남 (동점 방지)', () => {
  assert.notEqual(points(300).score, points(301).score);
  assert.equal(points(300).scoreCents - points(301).scoreCents, 35);
});
test('힌트 회당 100점, 정답 최저 100점, 오답 0점', () => {
  assert.equal(points(505,1).score,723.25);
  assert.equal(points(600,3,true,'어려움').score,550);
  assert.equal(points(3000,0,true,'쉬움').score,100);
  assert.equal(points(60,20).score,100);
  assert.equal(points(60,0,false).score,0);
});
test('알 수 없는 난이도는 보통 속도', () => assert.equal(points(600,0,true,undefined).score,790));
test('점수 표시는 소수 둘째 자리 고정', () => {
  assert.equal(formatScore(1000),'1,000.00'); assert.equal(formatScore(823.5),'823.50');
});
test('지목 경계 59초 거절, 60초 허용 및 잘못된 시간 거절', () => {
  assert.equal(canAccuse(59),false);assert.equal(canAccuse(60),true);
  for(const n of [-1,NaN,Infinity,60.5,'60',undefined]) assert.equal(canAccuse(n),false);
});
test('40초 저장 후 이어서 20초: 오프라인 시간 제외, 60초에서 해금', () => {
  let now=900000;
  const clock=createPlayClock(40,()=>now);
  assert.equal(clock(),40);
  now+=19000;assert.equal(clock(),59);assert.equal(canAccuse(clock()),false);
  now+=1000;assert.equal(clock(),60);assert.equal(canAccuse(clock()),true);
  const saved=JSON.parse(JSON.stringify({elapsedSeconds:clock(),hintCount:2}));
  now+=3600000;
  const resumed=createPlayClock(saved.elapsedSeconds,()=>now);
  assert.equal(resumed(),60);assert.equal(points(resumed(),saved.hintCount).score,779);
});
test('탭 타이머 호출이 늦어져도 실제 경과 시간으로 시간 감점', () => {
  let now=0;const clock=createPlayClock(590,()=>now);
  now=11000;assert.equal(clock(),601);assert.equal(points(clock()).score,789.65);
});
test('새 게임은 저장된 시간과 별개로 0초부터 시작',()=>{
  const clock=createPlayClock(0,()=>1000);assert.equal(clock(),0);assert.equal(canAccuse(clock()),false);
});
const {casePublic,caseSecret}=loadCase('restaurant-006');
const proofId=caseSecret.proof[0];
async function request(body) {
  let status,payload;
  const res={setHeader(){},status(n){status=n;return this;},json(p){payload=p;}};
  await accuse({method:'POST',body:{caseId:'restaurant-006',suspectId:caseSecret.culprit,proofClueId:proofId,unlocked:[proofId],hintCount:0,...body}},res);
  return {status,...payload};
}
test('API는 1분 미만/시간 누락 요청을 거절하고 정답을 노출하지 않음',async()=>{
  for(const seconds of [undefined,0,59,-1,'60']) {
    const r=await request({elapsedSeconds:seconds});assert.equal(r.status,400);assert.equal(r.data,undefined);
  }
});
test('API·결과 공통 계산·카카오 공유 점수 일치 (보통 18분, 힌트 2회)',async()=>{
  const r=await request({elapsedSeconds:1080,hintCount:2});
  assert.equal(casePublic.difficulty,'보통');
  assert.equal(r.status,200);assert.equal(r.data.score,422);
  assert.equal(r.data.base,1000);assert.equal(r.data.timePenalty,378);assert.equal(r.data.hintPenalty,200);
  assert.equal(r.data.scoringVersion,4);
  assert.equal(r.data.proofCorrect,true);assert.equal(r.data.proofPenalty,0);
  const calculated=points(1080,2);assert.equal(r.data.score,calculated.score);
  const share=createSharePayload({nickname:'탐정',caseTitle:'사건',isCorrect:true,finalScore:calculated.score,elapsedSeconds:1080,hintCount:2});
  assert.match(share.text,/422\.00점/);
  const odd=createSharePayload({nickname:'탐정',caseTitle:'사건',isCorrect:true,finalScore:789.65,elapsedSeconds:601,hintCount:0});
  assert.match(odd.text,/789\.65점/);
});
test('결정적 증거가 틀리면 200점 감점, 최저 100점', () => {
  const base={isCorrect:true,elapsedSeconds:505,hintCount:1,difficulty:'보통'};
  assert.equal(calculateScore({...base,proofCorrect:false}).score,523.25);
  assert.equal(calculateScore({...base,proofCorrect:false}).proofPenalty,200);
  assert.equal(calculateScore({...base,proofCorrect:true}).score,723.25);
  assert.equal(calculateScore({...base,elapsedSeconds:5000,proofCorrect:false}).score,100);
  assert.equal(calculateScore({...base,isCorrect:false,proofCorrect:false}).score,0);
});
test('API: 확보하지 않은 증거는 거절, 틀린 증거는 감점', async () => {
  for (const extra of [{proofClueId:undefined},{proofClueId:'zzz'},{unlocked:[]}]) {
    const r=await request({elapsedSeconds:600,...extra});assert.equal(r.status,400);assert.equal(r.data,undefined);
  }
  const start=casePublic.clues[0].id;
  const r=await request({elapsedSeconds:600,proofClueId:start,unlocked:[]});
  assert.equal(r.status,200);assert.equal(r.data.proofCorrect,false);assert.equal(r.data.score,590);
});
test('API 오답 0점',async()=>{
  const wrong=casePublic.suspects.find(s=>s.id!==caseSecret.culprit).id;
  const r=await request({suspectId:wrong,elapsedSeconds:60,hintCount:1});
  assert.equal(r.data.correct,false);assert.equal(r.data.score,0);assert.equal(r.data.proofCorrect,null);
});

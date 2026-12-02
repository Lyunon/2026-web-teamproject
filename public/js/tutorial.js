// 수사 매뉴얼(튜토리얼) 코치.
// 화면의 한 곳만 밝게 비추고 설명 카드를 띄워, 플레이어가 직접 클릭하며 게임 방법을 배우게 한다.
// play.js 가 window.F5Game 으로 현재 상태(단서 보유, 화면, 선택한 용의자 등)를 읽기 전용으로 알려 준다.

const $ = (sel) => document.querySelector(sel);
const visible = (el) => Boolean(el && el.offsetParent !== null && el.getClientRects().length);
const gotoBtn = (key) => [...document.querySelectorAll(`[data-goto="${key}"]`)].find(visible) || null;
const spot = (id) => $(`.scene-hotspot[data-spot="${id}"]`);
const isOpen = (id) => document.getElementById(id)?.classList.contains('open');
const closeupCard = () => (isOpen('evidence-closeup-modal') ? $('#evidence-closeup-modal .evidence-closeup-card') : null);

function prefill(text) {
  const input = document.getElementById('chat-input');
  if (input && !input.value.trim()) input.value = text;
}


// screen: 이 단계를 보여 줄 게임 화면(scene·notebook·interrogate). 이전/다음으로 단계를 오갈 때 화면도 함께 옮긴다.
function buildSteps(G) {
  return [
    {
      name: 'welcome',
      title: '🕵️ 수사 매뉴얼에 오신 것을 환영합니다',
      html: `훈련 사건 <b>「사라진 생일 케이크」</b>로 수사 방법을 배워 봅시다.<br>
        화면에서 <b class="coach-em">밝게 빛나는 곳</b>을 따라 클릭하면 돼요.
        <ol class="coach-flow"><li>🔎 현장 조사</li><li>💬 용의자 심문</li><li>🔐 잠금 장치 풀기</li><li>📌 증거 제시</li><li>🚨 범인 지목</li></ol>`,
      next: '수사 시작하기',
    },
    {
      name: 'hud',
      target: () => $('.play-hud'),
      title: '⏱️ 수사 도구',
      html: `<b>경과 시간</b> — 1초마다 점수가 조금씩 깎여요.<br>
        <b>💡 힌트</b> — 막히면 쓰세요. 한 번에 −100점이에요.<br>
        <b>🚨 범인 지목</b> — 확신이 들면 누릅니다. 실전에서는 시작 1분 뒤부터 열려요.`,
      next: '다음',
    },
    {
      name: 'scene',
      screen: 'scene',
      target: () => $('#crime-scene-stage'),
      title: '🔍 사건 현장',
      html: `현장 속 물건을 클릭해 조사합니다.<br>
        <span class="coach-legend">🔎 조사 가능</span> <span class="coach-legend">🔐 잠겨 있음</span> <span class="coach-legend">✔ 조사 완료</span>`,
      next: '다음',
    },
    {
      name: 'fridge',
      screen: 'scene',
      target: () => spot('office_fridge'),
      title: '① 현장 조사',
      html: '케이크가 있던 <b>사무실 냉장고</b>를 클릭해 조사해 보세요.',
      done: () => G.has('k02'),
    },
    {
      name: 'clue1',
      screen: 'scene',
      target: closeupCard,
      title: '✨ 첫 단서 발견!',
      html: `찾은 단서는 <b>사건 수첩</b>에 자동으로 저장돼요.<br>
        <b>[📥 사건 수첩에 보관]</b>을 눌러 닫아 보세요.`,
      done: () => !isOpen('evidence-closeup-modal'),
    },
    {
      name: 'to-notebook',
      screen: 'scene',
      target: () => gotoBtn('notebook'),
      title: '📓 사건 수첩',
      html: '모은 단서와 용의자 정보는 사건 수첩에 정리돼요. <b>[📓 사건 수첩으로]</b>를 눌러 볼까요?',
      done: () => G.screen() === 'notebook',
    },
    {
      name: 'notebook',
      screen: 'notebook',
      target: () => $('#screen-notebook'),
      title: '📓 사건 수첩 보는 법',
      html: `위에는 <b>사건 개요</b>, 아래에는 <b>용의자 프로필</b>과 <b>확보한 단서</b>가 있어요.<br>
        항목을 누르면 자세한 내용을 볼 수 있어요. 용의자를 누르면 <b>심문 핵심</b>이 정리돼 있어요. 의미 있는 진술을 끌어냈을 때만 기록돼요.`,
      next: '다음',
    },
    {
      name: 'to-interro',
      screen: 'notebook',
      target: () => gotoBtn('interrogate'),
      title: '② 용의자 심문',
      html: '이제 용의자를 만나 볼 차례예요. <b>[💬 용의자 심문하러 가기]</b>를 누르세요.',
      done: () => G.screen() === 'interrogate',
    },
    {
      name: 'pick-janitor',
      screen: 'interrogate',
      target: () => $('#interrogate-suspect-list li[data-id="janitor"]'),
      title: '② 용의자 고르기',
      html: '밤마다 사무실을 도는 <b>청소 반장 박미화</b>를 선택하세요. 무언가 봤을지도 몰라요.',
      done: () => G.suspect() === 'janitor',
    },
    {
      name: 'ask',
      screen: 'interrogate',
      target: () => $('.chat-panel'),
      enter: () => prefill('혹시 오늘 밤 냉장고 근처에서 수상한 사람 보셨어요?'),
      title: '② 질문하기',
      html: `질문을 입력하고 <b>[전송]</b>을 누르세요. 예시 질문을 넣어 두었어요.<br>
        용의자는 AI가 실시간으로 연기해요. <b>핵심을 짚는 질문</b>을 하면 새 단서(진술)가 열려요.
        <small>단서가 안 나오면 "누구를 봤는지", "사물함 번호"를 물어보세요.</small>`,
      done: () => G.has('k03'),
      back: () => (G.screen() !== 'interrogate' ? 'to-interro' : G.suspect() !== 'janitor' ? 'pick-janitor' : null),
    },
    {
      name: 'got-testimony',
      screen: 'interrogate',
      target: () => $('#chat-messages'),
      title: '🎉 진술 단서 획득!',
      html: `청소 반장의 증언이 단서로 기록됐어요. 진술 속에 <b>사물함 번호</b>가 있었죠?<br>
        <small>대화 기록은 이 칸 안에서 스크롤해 다시 볼 수 있어요.</small>`,
      next: '다음',
    },
    {
      name: 'back-scene',
      screen: 'interrogate',
      target: () => gotoBtn('scene'),
      title: '③ 잠금 장치 풀기',
      html: '들은 번호로 신입 형사의 사물함을 열어 봅시다. <b>[🔍 사건 현장으로 가기]</b>를 누르세요.',
      done: () => G.screen() === 'scene',
    },
    {
      name: 'locker',
      screen: 'scene',
      target: () => spot('rookie_locker'),
      title: '③ 잠긴 물건',
      html: '<b>🔐 표시</b>가 붙은 물건은 비밀번호나 퍼즐을 풀어야 열려요. <b>신입 형사의 사물함</b>을 클릭하세요.',
      done: () => isOpen('lock-modal') || G.has('k04'),
    },
    {
      name: 'lock',
      screen: 'scene',
      target: () => $('#lock-modal .lock-card'),
      title: '③ 비밀번호 입력',
      html: `청소 반장이 말한 <b>네 자리 번호</b>를 누르고 <b>[🔓 열어 보기]</b>를 누르세요. 틀려도 다시 할 수 있어요.<br>
        <small>실전에는 🔢 번호 자물쇠 말고도 🎛️ 다이얼, 🧩 순서 퍼즐, 🔤 암호 해독이 나와요. 답은 늘 심문이나 현장 단서 속에 있어요.</small>`,
      done: () => G.has('k04'),
      back: () => (!isOpen('lock-modal') && !G.has('k04') ? 'locker' : null),
    },
    {
      name: 'clue2',
      screen: 'scene',
      target: closeupCard,
      title: '🔥 결정적 증거!',
      html: '<b>[📥 사건 수첩에 보관]</b>이나 오른쪽 위 <b>✕</b>로 창을 닫으세요. 이제 이 증거를 용의자에게 들이밀어 봅시다.',
      done: () => !isOpen('evidence-closeup-modal'),
    },
    {
      name: 'to-interro2',
      screen: 'scene',
      target: () => gotoBtn('interrogate'),
      title: '④ 증거 제시',
      html: '<b>[💬 용의자 심문하러 가기]</b>를 누르세요.',
      done: () => G.screen() === 'interrogate',
    },
    {
      name: 'pick-rookie',
      screen: 'interrogate',
      target: () => $('#interrogate-suspect-list li[data-id="rookie"]'),
      title: '④ 사물함 주인 부르기',
      html: '사물함 주인인 <b>신입 형사 나신입</b>을 선택하세요.',
      done: () => G.suspect() === 'rookie',
    },
    {
      name: 'pick-clue',
      screen: 'interrogate',
      target: () => $('#interrogate-clue-list li[data-id="k04"]'),
      title: '④ 제시할 단서 고르기',
      html: `<b>제시할 단서</b> 목록에서 <b>사물함 속 포크와 휴지</b>를 고르세요.<br>
        <small>옆의 🔍 버튼을 누르면 심문 중에도 단서 내용을 크게 볼 수 있어요.</small>`,
      done: () => G.selectedClue() === 'k04' || G.has('k05'),
      back: () => (G.suspect() !== 'rookie' ? 'pick-rookie' : null),
    },
    {
      name: 'present',
      screen: 'interrogate',
      target: () => $('.chat-panel'),
      enter: () => prefill('이 포크가 당신 사물함에서 나왔어요. 설명해 보시죠.'),
      title: '④ 증거 들이밀기',
      html: `단서를 고른 채로 질문을 보내면 용의자에게 <b>증거를 들이밀 수</b> 있어요.<br>
        알맞은 증거를 알맞은 사람에게 보여 주면 반응이 달라지고 새 단서가 열려요.`,
      done: () => G.has('k05'),
      back: () => (G.suspect() !== 'rookie' ? 'pick-rookie' : (!G.selectedClue() && !G.asking() ? 'pick-clue' : null)),
    },
    {
      name: 'hint',
      target: () => $('#btn-use-hint'),
      title: '💡 막힐 때는 힌트',
      html: '어디를 봐야 할지 모르겠다면 힌트를 쓰세요. 대신 <b>한 번에 −100점</b>이에요. 매뉴얼에서는 점수가 기록되지 않으니 눌러 봐도 괜찮아요.',
      next: '다음',
    },
    {
      name: 'accuse',
      target: () => $('#btn-open-accuse'),
      title: '⑤ 범인 지목',
      html: `증거가 모두 모였어요. <b>[🚨 범인 지목하기]</b>를 누르세요.<br>
        <small>⚠️ 실전에서는 <b>첫 번째 지목만</b> 랭킹에 반영돼요. 확신이 들 때 누르세요!</small>`,
      done: () => isOpen('accuse-modal'),
    },
    {
      name: 'accuse-pick',
      target: () => $('#accuse-modal .accuse-card'),
      title: '⑤ 최종 지목',
      html: `<b>범인이라고 생각하는 용의자</b>를 고르고 <b>[⚖️ 이 사람을 지목한다]</b>를 누르세요.<br>
        범인을 맞히면 사건 해결! 틀리면 0점이에요.
        <small>사라진 물건이 어디서 나왔는지, 그 사물함의 주인이 누구인지 떠올려 보세요.</small>`,
      done: () => false,
      back: () => (!isOpen('accuse-modal') ? 'accuse' : null),
    },
  ];
}

export function startTutorial() {
  const G = window.F5Game;
  if (!G || document.getElementById('coach-root')) return;
  const steps = buildSteps(G);
  const indexOf = (name) => steps.findIndex((s) => s.name === name);
  let i = 0;
  let entered = '';
  let maxReached = 0; // 지금까지 도달한 가장 먼 단계. 이보다 앞이면 '다시 보기' 중이다.
  const reviewing = () => i < maxReached;
  let collapsed = false;

  const root = document.createElement('div');
  root.id = 'coach-root';
  root.innerHTML = `
    <div class="coach-block" data-side="top"></div>
    <div class="coach-block" data-side="left"></div>
    <div class="coach-block" data-side="right"></div>
    <div class="coach-block" data-side="bottom"></div>
    <div class="coach-hole"></div>
    <div class="coach-pointer" aria-hidden="true">👆</div>
    <div class="coach-card" role="dialog" aria-live="polite">
      <div class="coach-top"><span class="coach-step"></span>
        <span class="coach-tools"><button type="button" class="coach-fold">접기</button><button type="button" class="coach-quit">매뉴얼 끝내기</button></span></div>
      <h4 class="coach-title"></h4>
      <div class="coach-body"></div>
      <div class="coach-actions"><button type="button" class="btn coach-prev">◀ 이전</button><button type="button" class="btn btn-primary coach-next"></button></div>
    </div>`;
  document.body.appendChild(root);
  document.body.classList.add('has-coach'); // 범인 지목 창이 안내 카드 자리를 비워 두게 한다 (play.css)
  const hole = root.querySelector('.coach-hole');
  const pointer = root.querySelector('.coach-pointer');
  const card = root.querySelector('.coach-card');
  const blocks = Object.fromEntries([...root.querySelectorAll('.coach-block')].map((b) => [b.dataset.side, b]));
  const nextBtn = root.querySelector('.coach-next');
  const prevBtn = root.querySelector('.coach-prev');

  root.querySelector('.coach-quit').addEventListener('click', () => {
    if (confirm('수사 매뉴얼을 끝내고 사건 목록으로 돌아갈까요?')) location.href = './cases.html';
  });
  root.querySelector('.coach-fold').addEventListener('click', () => {
    collapsed = !collapsed;
    card.classList.toggle('is-collapsed', collapsed);
    root.querySelector('.coach-fold').textContent = collapsed ? '펼치기' : '접기';
  });
  // 다시 보기 중이면 [다음]으로 한 단계씩 돌아오고, 지금 단계에서는 설명 단계만 [다음]으로 넘긴다.
  nextBtn.addEventListener('click', () => { if (reviewing() || steps[i].next) go(i + 1); });
  prevBtn.addEventListener('click', () => {
    if (i <= 0) return;
    // 열려 있는 게임 창(범인 지목, 단서, 잠금 장치)은 닫고 설명을 다시 보여 준다. 창은 다시 열면 되고 진행 상태는 그대로다.
    document.querySelectorAll('.modal-backdrop.open, .evidence-Popup-backdrop.open').forEach((m) => m.classList.remove('open'));
    go(i - 1);
  });

  function go(n) {
    i = Math.max(0, Math.min(n, steps.length - 1));
    tick();
  }

  function enter(step, review) {
    entered = `${i}:${review}`;
    // 이전/다음으로 오가면 설명만 바뀌고 게임 화면은 그대로여서, 단계가 가리키는 화면으로 함께 옮긴다.
    if (step.screen && G.screen() !== step.screen) G.goto(step.screen);
    if (!review) step.enter?.();
    card.classList.toggle('is-review', review);
    card.querySelector('.coach-step').textContent = `STEP ${i + 1} / ${steps.length}${review ? ' · 다시 보기' : ''}`;
    card.querySelector('.coach-title').textContent = step.title;
    card.querySelector('.coach-body').innerHTML = step.html; // 이 파일에 적힌 고정 문구만 넣는다
    prevBtn.hidden = i === 0;
    nextBtn.hidden = !(review || step.next);
    nextBtn.textContent = review ? (i + 1 === maxReached ? '지금 단계로 ▶' : '다음 ▶') : (step.next || '');
    card.classList.remove('pop'); void card.offsetWidth; card.classList.add('pop');
    const el = step.target?.();
    if (el && !el.closest('.modal-backdrop, .evidence-Popup-backdrop')) {
      const r = el.getBoundingClientRect();
      if (r.top < 90 || r.bottom > innerHeight - 40) el.scrollIntoView({ block: 'center', behavior: 'smooth' });
    }
  }

  function place(el, step, review) {
    const info = Boolean(step.next) || review; // 설명만 보는 단계: 화면 클릭은 막는다
    const W = innerWidth;
    const H = innerHeight;
    const pad = 8;
    let r = el ? el.getBoundingClientRect() : null;
    if (r && (r.width === 0 || r.height === 0)) r = null;
    // 구멍 + 바깥 클릭 막기. 구멍 둘레 네 판이 화면을 어둡게 하고 클릭을 막는다.
    // 설명만 보는 단계에서는 구멍 자체도 클릭을 막는다.
    if (r) {
      const x = Math.max(0, r.left - pad), y = Math.max(0, r.top - pad);
      const x2 = Math.min(W, r.right + pad), y2 = Math.min(H, r.bottom + pad);
      Object.assign(hole.style, { display: 'block', left: `${x}px`, top: `${y}px`, width: `${x2 - x}px`, height: `${y2 - y}px`, pointerEvents: info ? 'auto' : 'none' });
      Object.assign(blocks.top.style, { display: 'block', left: '0', top: '0', width: `${W}px`, height: `${y}px` });
      Object.assign(blocks.bottom.style, { display: 'block', left: '0', top: `${y2}px`, width: `${W}px`, height: `${Math.max(0, H - y2)}px` });
      Object.assign(blocks.left.style, { display: 'block', left: '0', top: `${y}px`, width: `${x}px`, height: `${y2 - y}px` });
      Object.assign(blocks.right.style, { display: 'block', left: `${x2}px`, top: `${y}px`, width: `${Math.max(0, W - x2)}px`, height: `${y2 - y}px` });
      root.classList.remove('is-dim');
    } else {
      hole.style.display = 'none';
      Object.assign(blocks.top.style, { display: 'block', left: '0', top: '0', width: `${W}px`, height: `${H}px` });
      ['bottom', 'left', 'right'].forEach((k) => { blocks[k].style.display = 'none'; });
      root.classList.add('is-dim');
    }

    // 손가락: 클릭해야 하는 작은 대상에만
    const small = r && !info && r.width < 420 && r.height < 260;
    pointer.style.display = small ? 'block' : 'none';
    if (small) {
      pointer.style.left = `${Math.min(W - 40, r.left + r.width / 2 - 14)}px`;
      pointer.style.top = `${Math.min(H - 44, r.bottom + 4)}px`;
    }

    // 설명 카드: 대상의 아래 → 위 → 오른쪽 → 왼쪽, 자리가 없으면 화면 아래
    const cw = card.offsetWidth;
    const ch = card.offsetHeight;
    let left = (W - cw) / 2;
    let top = (H - ch) / 2;
    if (r) {
      const gap = small ? 48 : 16;
      const cx = Math.min(Math.max(12, r.left + r.width / 2 - cw / 2), W - cw - 12);
      const cy = Math.min(Math.max(12, r.top + r.height / 2 - ch / 2), H - ch - 12);
      if (r.bottom + gap + ch < H - 8) { left = cx; top = r.bottom + gap; }
      else if (r.top - gap - ch > 8) { left = cx; top = r.top - gap - ch; }
      else if (r.right + 16 + cw < W - 8) { left = r.right + 16; top = cy; }
      else if (r.left - 16 - cw > 8) { left = r.left - 16 - cw; top = cy; }
      // 자리가 없으면 대상 안쪽 오른쪽 위 (입력칸·버튼이 있는 아래쪽은 가리지 않게)
      else { left = Math.max(12, Math.min(r.right - cw - 12, W - cw - 12)); top = Math.max(12, r.top + 12); }
    }
    card.style.left = `${Math.round(left)}px`;
    card.style.top = `${Math.round(top)}px`;
  }

  function tick() {
    let step = steps[i];
    const review = reviewing();
    if (!review) {
      // 되돌아가야 하는 경우 (예: 모달을 닫아 버림)
      const back = step.back?.();
      if (back) { i = indexOf(back); maxReached = i; step = steps[i]; }
      // 이미 끝난 단계는 건너뛴다 (예: 단서 창에서 바로 심문실로 간 경우)
      let guard = 0;
      while (!step.next && step.done?.() && i < steps.length - 1 && guard++ < steps.length) {
        i += 1; step = steps[i];
      }
      maxReached = Math.max(maxReached, i);
    }
    if (entered !== `${i}:${review}`) enter(step, review);
    let el = step.target?.() || null;
    // 창(모달)이 열려 있으면 그 뒤에 가려진 물건은 비추지 않는다 (다시 보기 중 헷갈리지 않게)
    const modal = document.querySelector('.modal-backdrop.open, .evidence-Popup-backdrop.open');
    if (el && modal && !modal.contains(el)) el = null;
    place(el, step, review);
  }

  setInterval(tick, 200);
  addEventListener('resize', tick);
  addEventListener('scroll', tick, { passive: true });
  tick();
}

// 확대 조사: 물건을 가까이에서 직접 만지며 흔적을 찾는다.
// 여기서는 "찾는 과정"만 만든다. 단서 내용은 찾은 뒤 서버(/api/investigate)에서 받는다.

const el = (tag, cls, text) => {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text != null) n.textContent = text;
  return n;
};
const button = (cls, text, onClick) => {
  const b = el('button', cls, text);
  b.type = 'button';
  if (onClick) b.addEventListener('click', onClick);
  return b;
};
const tick = () => window.GameSound?.sfx('click');

export function openInspector(kind, { title, onDone }) {
  const make = KINDS[kind];
  if (!make) { onDone(); return; }
  document.getElementById('inspect-modal')?.remove();

  const modal = el('div', 'modal-backdrop open');
  modal.id = 'inspect-modal';
  const card = el('div', 'modal-card inspect-card');
  card.setAttribute('role', 'dialog');
  card.setAttribute('aria-modal', 'true');
  const head = el('div', 'inspect-head');
  const names = el('div');
  names.append(el('span', 'login-badge', '확대 조사'), el('h3', null, title));
  const closeBtn = button('btn inspect-close', '✕ 닫기', () => close());
  head.append(names, closeBtn);
  const guide = el('p', 'inspect-guide');
  const stage = el('div', `inspect-stage inspect-${kind}`);
  const note = el('p', 'inspect-note');
  note.setAttribute('role', 'status');
  const actions = el('div', 'modal-actions');
  card.append(head, guide, stage, note, actions);
  modal.appendChild(card);
  document.body.appendChild(modal);

  const cleanups = [];
  let finished = false;
  function close() {
    cleanups.forEach((fn) => fn());
    document.removeEventListener('keydown', onKey);
    modal.remove();
  }
  function onKey(e) { if (e.key === 'Escape') close(); }
  document.addEventListener('keydown', onKey);

  const ui = {
    stage,
    actions,
    guide: (t) => { guide.textContent = t; },
    note: (t) => { note.textContent = t; },
    onClose: (fn) => cleanups.push(fn),
    // 흔적을 찾았다. 확인 버튼을 눌러야 단서로 기록한다.
    found(message) {
      if (finished) return;
      finished = true;
      note.textContent = `✨ ${message}`;
      note.classList.add('is-found');
      stage.classList.add('is-found');
      const take = button('btn btn-primary', '📌 단서로 기록하기', () => { close(); onDone(); });
      actions.replaceChildren(take);
      take.scrollIntoView({ block: 'nearest' }); // 낮은 화면에서도 확인 버튼이 보이게
      window.GameSound?.sfx('hint');
    },
  };
  make(ui);
}

// ===================== 1. 약장: 병을 골라 돌려 보기 =====================
const BOTTLES = [
  { name: '혈압약', odd: false, tilt: -0.05, cap: '#2a1c10' },
  { name: '소화제', odd: false, tilt: 0.04, cap: '#3a2414' },
  { name: '영양제', odd: false, tilt: -0.03, cap: '#1c2a1a' },
  { name: '심장약', odd: true, tilt: 0, cap: '#2a1c10' },
  { name: '수면 보조제', odd: false, tilt: 0.06, cap: '#241a2a' },
];
const LW = 720;
const LH = 220;
function labelTexture(b, index) {
  const c = document.createElement('canvas');
  c.width = LW; c.height = LH;
  const g = c.getContext('2d');
  g.save();
  g.translate(LW / 2, LH / 2);
  g.rotate(b.tilt * 0.55);
  g.translate(-LW / 2, -LH / 2);
  g.fillStyle = b.odd ? '#fbfbf8' : '#e4d3a8';
  g.fillRect(0, 14, LW, LH - 28);
  if (!b.odd) { // 오래 쓴 라벨: 얼룩과 손때
    for (let i = 0; i < 38; i += 1) {
      const x = (i * 197 + index * 61) % LW; const y = 20 + ((i * 89 + index * 23) % (LH - 44));
      g.fillStyle = `rgba(120, 80, 30, ${0.05 + (i % 4) * 0.025})`;
      g.beginPath(); g.ellipse(x, y, 6 + (i % 5) * 5, 4 + (i % 3) * 4, i, 0, Math.PI * 2); g.fill();
    }
  }
  g.fillStyle = '#1a1612';
  g.textAlign = 'center';
  g.font = '900 40px "Noto Sans KR", sans-serif';
  g.fillText(b.name, 180, 72);
  g.font = '500 22px "Noto Sans KR", sans-serif';
  g.fillText('강태산 님', 180, 112);
  g.fillText('1일 1회 · 취침 전 1정', 180, 148);
  g.fillText('직사광선을 피해 보관', 180, 182);
  if (b.odd) {
    // 앞과 똑같은 글씨가 뒤에는 아무것도 없다
    g.strokeStyle = 'rgba(0,0,0,0.08)';
    g.strokeRect(40, 30, 280, LH - 60);
  } else {
    // 뒷면: 약국 도장, 조제 번호, 복용 체크
    g.strokeStyle = '#8a1c20'; g.lineWidth = 4;
    g.beginPath(); g.arc(520, 80, 38, 0, Math.PI * 2); g.stroke();
    g.fillStyle = '#8a1c20'; g.font = '900 20px "Noto Sans KR", sans-serif';
    g.fillText('행복', 520, 76); g.fillText('약국', 520, 100);
    g.fillStyle = '#2a241c'; g.font = '500 20px ui-monospace, monospace';
    g.fillText(`조제번호 ${2024 + index}-${137 + index * 41}`, 520, 150);
    g.strokeStyle = '#24408a'; g.lineWidth = 3;
    for (let i = 0; i < 6; i += 1) { g.beginPath(); g.moveTo(450 + i * 26, 176); g.lineTo(458 + i * 26, 188); g.lineTo(472 + i * 26, 166); g.stroke(); }
  }
  g.restore();
  return c;
}
function drawBottle(canvas, b, tex, angle) {
  const g = canvas.getContext('2d');
  const W = canvas.width; const H = canvas.height;
  g.clearRect(0, 0, W, H);
  const cx = W / 2; const R = W * 0.34;
  const top = H * 0.22; const bottom = H * 0.93;
  // 바닥 그림자
  g.fillStyle = 'rgba(0,0,0,0.45)';
  g.beginPath(); g.ellipse(cx, bottom + 4, R * 1.15, H * 0.035, 0, 0, Math.PI * 2); g.fill();
  // 유리 몸통
  const body = new Path2D();
  body.moveTo(cx - R * 0.45, H * 0.13);
  body.lineTo(cx - R * 0.45, top - H * 0.04);
  body.quadraticCurveTo(cx - R, top, cx - R, top + H * 0.08);
  body.lineTo(cx - R, bottom - 12); body.quadraticCurveTo(cx - R, bottom, cx - R + 14, bottom);
  body.lineTo(cx + R - 14, bottom); body.quadraticCurveTo(cx + R, bottom, cx + R, bottom - 12);
  body.lineTo(cx + R, top + H * 0.08); body.quadraticCurveTo(cx + R, top, cx + R * 0.45, top - H * 0.04);
  body.lineTo(cx + R * 0.45, H * 0.13); body.closePath();
  const amber = g.createLinearGradient(cx - R, 0, cx + R, 0);
  [[0, '#2c1202'], [0.22, '#8a430c'], [0.34, '#c8781e'], [0.55, '#7a3808'], [1, '#1c0a02']].forEach(([s, c]) => amber.addColorStop(s, c));
  g.fillStyle = amber; g.fill(body);
  // 속의 알약
  g.save(); g.clip(body);
  g.fillStyle = 'rgba(245, 230, 200, 0.35)';
  for (let i = 0; i < 26; i += 1) { g.beginPath(); g.ellipse(cx - R + 16 + ((i * 53) % (R * 2 - 32)), bottom - 12 - (i % 5) * 9, 11, 7, i, 0, Math.PI * 2); g.fill(); }
  g.restore();
  // 원통에 감긴 라벨: 세로줄 단위로 잘라 붙인다
  const ly = H * 0.42; const lh = H * 0.34;
  for (let x = -R; x < R; x += 1) {
    const phi = Math.asin(Math.max(-1, Math.min(1, x / R)));
    const u = ((((phi + angle) / (Math.PI * 2) + 0.25) % 1) + 1) % 1;
    const bend = Math.cos(phi) * H * 0.018;
    g.drawImage(tex, u * (LW - 3), 0, 3, LH, cx + x, ly + bend, 1.4, lh);
  }
  // 둥근 면의 명암과 유리 반사
  const shade = g.createLinearGradient(cx - R, 0, cx + R, 0);
  [[0, 'rgba(0,0,0,0.75)'], [0.2, 'rgba(0,0,0,0.15)'], [0.35, 'rgba(255,255,255,0.12)'], [0.65, 'rgba(0,0,0,0.12)'], [1, 'rgba(0,0,0,0.8)']].forEach(([s, c]) => shade.addColorStop(s, c));
  g.fillStyle = shade; g.fill(body);
  g.fillStyle = 'rgba(255,255,255,0.22)';
  g.fillRect(cx - R * 0.66, top + H * 0.05, R * 0.09, bottom - top - H * 0.1);
  g.fillStyle = 'rgba(255,255,255,0.1)';
  g.fillRect(cx + R * 0.72, top + H * 0.09, R * 0.05, bottom - top - H * 0.18);
  // 뚜껑
  g.fillStyle = b.cap; g.fillRect(cx - R * 0.55, H * 0.045, R * 1.1, H * 0.1);
  g.fillStyle = 'rgba(255,255,255,0.14)';
  for (let i = 0; i < 12; i += 1) g.fillRect(cx - R * 0.52 + i * R * 0.09, H * 0.05, 3, H * 0.09);
}

function bottles(ui) {
  const textures = BOTTLES.map(labelTexture);
  const shelf = () => {
    ui.guide('약장 선반의 병들입니다. 하나를 골라 꼼꼼히 돌려 보세요. 평소에 쓰던 것과 다른 병이 있을지 모릅니다.');
    ui.note('');
    ui.actions.replaceChildren();
    const row = el('div', 'bottle-row');
    BOTTLES.forEach((b, i) => {
      const pick = button('bottle-pick', null, () => { tick(); closeUp(i); });
      pick.setAttribute('aria-label', `${b.name} 병 살펴보기`);
      const c = document.createElement('canvas');
      c.width = 150; c.height = 270;
      drawBottle(c, b, textures[i], 0);
      pick.append(c);
      row.appendChild(pick);
    });
    ui.stage.replaceChildren(row);
  };
  const closeUp = (i) => {
    const b = BOTTLES[i];
    ui.guide('병을 좌우로 끌거나 ◀ ▶ 버튼으로 돌려 앞뒤를 살펴보세요.');
    ui.note(`${b.name} 병을 들었습니다.`);
    const c = document.createElement('canvas');
    c.width = 340; c.height = 520;
    c.className = 'bottle-big';
    let angle = 0; let turned = 0; let lastX = null;
    const suspect = button('btn btn-primary', '🔎 이 라벨이 수상하다', () => {
      if (b.odd) ui.found('다른 병에는 있는 약국 도장과 조제 번호가 없습니다. 라벨도 혼자만 지나치게 반듯합니다.');
      else { tick(); ui.note('얼룩과 약국 도장이 있는 평범한 병입니다. 다른 병도 비교해 보세요.'); }
    });
    suspect.disabled = true;
    const rotate = (d) => {
      angle += d; turned += Math.abs(d);
      drawBottle(c, b, textures[i], angle);
      if (turned >= Math.PI * 0.9) suspect.disabled = false; // 뒤까지 돌려 본 다음에 판단한다
    };
    c.addEventListener('pointerdown', (e) => { lastX = e.clientX; c.setPointerCapture(e.pointerId); });
    c.addEventListener('pointermove', (e) => { if (lastX == null) return; rotate((lastX - e.clientX) / 90); lastX = e.clientX; });
    ['pointerup', 'pointercancel'].forEach((ev) => c.addEventListener(ev, () => { lastX = null; }));
    const left = button('bottle-turn', '◀', () => { tick(); rotate(-Math.PI / 4); });
    const right = button('bottle-turn', '▶', () => { tick(); rotate(Math.PI / 4); });
    left.setAttribute('aria-label', '왼쪽으로 돌리기');
    right.setAttribute('aria-label', '오른쪽으로 돌리기');
    const wrap = el('div', 'bottle-closeup');
    wrap.append(left, c, right);
    ui.stage.replaceChildren(wrap);
    drawBottle(c, b, textures[i], angle);
    ui.actions.replaceChildren(button('btn', '↩ 다른 병 보기', () => { tick(); shelf(); }), suspect);
  };
  shelf();
}

// ===================== 2. 책상: 서류 더미 헤치기 =====================
const SHEETS = [
  { cls: 'news', title: '○○일보', body: '밤사이 폭우… 산간 진입로 곳곳 통제', x: 20, y: 14, r: -7 },
  { cls: 'receipt', title: '영수증', body: '정원 관리비 · 수목 전지 · 합계 420,000원', x: 44, y: 22, r: 9 },
  { cls: 'memo', title: '메모', body: '월 10:00 이사회 자료 챙길 것', x: 33, y: 42, r: -4 },
  { cls: 'letter', title: '초대장', body: '가을 자선 골프 모임에 모십니다', x: 49, y: 45, r: 6 },
  { cls: 'order', title: '도서 주문서', body: '『고전 원예 도감』 전 3권', x: 24, y: 36, r: 11 },
  { cls: 'envelope', title: '우편 봉투', body: '송림 저택 서재 앞', x: 38, y: 10, r: -12 },
];
function papers(ui) {
  ui.guide('책상에 서류가 겹겹이 쌓여 있습니다. 끌어서(또는 눌러서) 치우고, 밑에 깔린 것을 확인하세요.');
  const desk = ui.stage;
  const will = button('desk-paper desk-will');
  will.append(el('strong', null, '유 언 장 (초안)'), el('span', null, '나의 재산을 다음과 같이 정리한다.'), el('i'), el('i'), el('i'), el('em', null, '서명 (\u00a0\u00a0\u00a0\u00a0\u00a0\u00a0\u00a0\u00a0\u00a0\u00a0)'));
  Object.assign(will.style, { left: '36%', top: '26%' });
  desk.appendChild(will);
  let top = 5;
  const sheets = SHEETS.map((s) => {
    const p = button(`desk-paper sheet-${s.cls}`);
    p.append(el('strong', null, s.title), el('span', null, s.body), el('i'), el('i'));
    p.style.left = `${s.x}%`; p.style.top = `${s.y}%`; p.style.rotate = `${s.r}deg`; p.style.zIndex = String(top += 1);
    desk.appendChild(p);
    return p;
  });
  // 유언장이 얼마나 가려져 있는지 점을 찍어 센다
  const covered = () => {
    const w = will.getBoundingClientRect();
    const rects = sheets.map((p) => p.getBoundingClientRect());
    let hit = 0; let all = 0;
    for (let i = 1; i < 8; i += 1) {
      for (let j = 1; j < 8; j += 1) {
        const x = w.left + (w.width * i) / 8; const y = w.top + (w.height * j) / 8;
        all += 1;
        if (rects.some((r) => x > r.left && x < r.right && y > r.top && y < r.bottom)) hit += 1;
      }
    }
    return hit / all;
  };
  const check = () => {
    const open = covered() < 0.15;
    will.classList.toggle('is-open', open);
    ui.note(open ? '맨 밑에 있던 서류가 드러났습니다. 눌러서 읽어 보세요.' : '아직 무언가에 가려져 있습니다.');
  };
  sheets.forEach((p) => {
    let start = null;
    p.addEventListener('pointerdown', (e) => {
      const r = desk.getBoundingClientRect();
      start = { x: e.clientX, y: e.clientY, left: parseFloat(p.style.left), top: parseFloat(p.style.top), w: r.width, h: r.height, moved: false };
      p.style.zIndex = String(top += 1);
      p.setPointerCapture(e.pointerId);
    });
    p.addEventListener('pointermove', (e) => {
      if (!start) return;
      const dx = e.clientX - start.x; const dy = e.clientY - start.y;
      if (Math.hypot(dx, dy) > 4) start.moved = true;
      if (!start.moved) return;
      p.style.left = `${Math.max(-4, Math.min(78, start.left + (dx / start.w) * 100))}%`;
      p.style.top = `${Math.max(-4, Math.min(66, start.top + (dy / start.h) * 100))}%`;
    });
    const end = (e) => {
      if (!start) return;
      if (!start.moved && e.type === 'pointerup') { aside(p); }
      start = null;
      tick();
      setTimeout(check, 260);
    };
    p.addEventListener('pointerup', end);
    p.addEventListener('pointercancel', end);
    p.addEventListener('transitionend', check); // 밀려난 서류가 멈춘 뒤 다시 확인
    p.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); aside(p); setTimeout(check, 260); } });
  });
  // 눌러서 치우기: 가까운 가장자리로 밀어 둔다
  function aside(p) {
    const left = sheets.indexOf(p) % 2 === 0;
    p.style.left = left ? '0%' : '77%';
    p.style.top = `${4 + (sheets.indexOf(p) * 12) % 60}%`;
  }
  will.addEventListener('click', () => {
    if (covered() >= 0.15) { ui.note('위에 놓인 서류에 가려 읽을 수 없습니다.'); return; }
    ui.found('서명란이 비어 있는 유언장 초안을 찾았습니다.');
  });
}

// ===================== 3. 의료 가방: 잠금쇠 열고 속 뒤지기 =====================
const svg = (w, h, body) => `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" focusable="false">${body}</svg>`;
function bag(ui) {
  ui.guide('가죽 의료 가방입니다. 잠금쇠를 풀어 열어 보세요.');
  let opened = 0;
  const closed = el('div', 'bag-closed');
  closed.innerHTML = svg(600, 360,
    '<defs><linearGradient id="bgL" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a4a26"/><stop offset="1" stop-color="#2c170a"/></linearGradient></defs>'
    + '<ellipse cx="300" cy="334" rx="250" ry="18" fill="rgba(0,0,0,0.55)"/>'
    + '<path d="M205 96q0-62 95-62t95 62" fill="none" stroke="#2a160a" stroke-width="22" stroke-linecap="round"/>'
    + '<path d="M74 118Q300 70 526 118L548 318Q300 344 52 318Z" fill="url(#bgL)" stroke="#170c05" stroke-width="4"/>'
    + '<path d="M80 150Q300 108 520 150" fill="none" stroke="#c89a40" stroke-width="12"/>'
    + '<path d="M88 168Q300 130 512 168M70 296Q300 322 530 296" fill="none" stroke="#d8b98a" stroke-width="2" stroke-dasharray="7 7" opacity="0.6"/>'
    + '<rect x="262" y="196" width="76" height="76" rx="8" fill="#e9e5da"/><path d="M290 208h20v16h16v20h-16v16h-20v-16h-16v-20h16z" fill="#a8161f"/>');
  [0, 1].forEach((i) => {
    const clasp = button(`bag-clasp clasp-${i}`, null, () => {
      if (clasp.classList.contains('is-open')) return;
      clasp.classList.add('is-open'); opened += 1; tick();
      ui.note(opened === 1 ? '철컥. 한쪽이 풀렸습니다.' : '가방이 열립니다.');
      if (opened === 2) setTimeout(inside, 550);
    });
    clasp.setAttribute('aria-label', `${i === 0 ? '왼쪽' : '오른쪽'} 잠금쇠 풀기`);
    closed.appendChild(clasp);
  });
  ui.stage.replaceChildren(closed);

  function inside() {
    ui.guide('가방 속 물건을 하나씩 살펴보세요.');
    ui.note('');
    const box = el('div', 'bag-inside');
    const item = (cls, label, art, onClick) => {
      const b = button(`bag-item ${cls}`, null, () => { tick(); onClick(b); });
      b.innerHTML = art;
      b.appendChild(el('span', null, label));
      box.appendChild(b);
      return b;
    };
    const pocket = item('item-pocket', '안쪽 지퍼 주머니',
      svg(180, 90, '<rect x="6" y="14" width="168" height="66" rx="8" fill="#3a2010" stroke="#170c05" stroke-width="3"/><path d="M18 34H162" stroke="#c89a40" stroke-width="6" stroke-dasharray="4 3"/><rect x="146" y="30" width="12" height="26" rx="4" fill="#e0b860"/>'),
      () => {
        pocket.innerHTML = svg(180, 110, '<rect x="6" y="40" width="168" height="62" rx="8" fill="#2a1608"/><g transform="rotate(-10 60 50)"><rect x="42" y="14" width="38" height="70" rx="8" fill="#8a4a14"/><rect x="52" y="4" width="18" height="14" fill="#241208"/><rect x="42" y="36" width="38" height="30" fill="#e4d3a8"/><circle cx="61" cy="51" r="9" fill="none" stroke="#8a1c20" stroke-width="2"/></g><g transform="rotate(7 126 56)"><rect x="96" y="20" width="62" height="74" fill="#fbfbf8"/><path d="M104 36h46M104 52h46M104 68h46" stroke="#c8c8c0" stroke-width="9"/></g>');
        pocket.classList.add('is-revealed');
        ui.found('주머니 속에서 낡은 라벨이 붙은 약병과 새 라벨 용지가 나왔습니다.');
      });
    pocket.hidden = true;
    item('item-scope', '청진기', svg(170, 120, '<path d="M30 14q0 56 40 62t40-62" fill="none" stroke="#1a1c20" stroke-width="9"/><path d="M70 76q4 36 44 30t30-30" fill="none" stroke="#1a1c20" stroke-width="9"/><circle cx="146" cy="68" r="20" fill="#c9ced4" stroke="#6a7078" stroke-width="5"/>'),
      () => ui.note('늘 쓰던 청진기입니다. 특별한 흔적은 없습니다.'));
    item('item-note', '진료 수첩', svg(130, 120, '<rect x="16" y="10" width="100" height="104" rx="5" fill="#1c2c44"/><rect x="30" y="26" width="72" height="22" fill="#e9e5da"/><path d="M30 66h72M30 82h56" stroke="#8a9ab8" stroke-width="3"/>'),
      () => ui.note('왕진 일정이 적혀 있습니다. 글씨를 알아보기 어렵습니다.'));
    item('item-thermo', '체온계', svg(170, 60, '<rect x="10" y="24" width="150" height="14" rx="7" fill="#e6eef0"/><rect x="14" y="28" width="84" height="6" rx="3" fill="#c3262e"/><circle cx="18" cy="31" r="12" fill="#c3262e"/>'),
      () => ui.note('평범한 체온계입니다.'));
    const cloth = item('item-cloth', '구겨진 손수건', svg(180, 110, '<path d="M12 30Q50 4 92 20t76 8q4 30-12 44t-4 28q-40 14-76-4t-66-10q14-24 2-56z" fill="#d8dde4" stroke="#9aa4b0" stroke-width="2"/><path d="M40 36q30 20 22 52M104 28q-4 30 36 48" stroke="#aab4c0" stroke-width="3" fill="none"/>'),
      () => {
        cloth.classList.add('is-moved');
        pocket.hidden = false;
        ui.note('손수건을 들추자 안쪽에 숨은 지퍼 주머니가 보입니다.');
      });
    ui.stage.replaceChildren(box);
  }
}

// ===================== 4. 안쪽 문: 손전등으로 흔적 찾기 =====================
const TRACES = [
  { id: 'floor', x: 330, y: 432, r: 62, text: '바닥의 먼지가 부채꼴로 밀려 있습니다. 문이 최근에 열렸습니다.' },
  { id: 'knob', x: 505, y: 268, r: 40, text: '손잡이 둘레만 먼지가 닦여 있습니다. 누군가 잡았습니다.' },
  { id: 'step', x: 590, y: 445, r: 46, text: '문턱 옆 먼지에 구두 자국이 눌려 있습니다.' },
];
function doorScene() {
  const c = document.createElement('canvas');
  c.width = 760; c.height = 500;
  const g = c.getContext('2d');
  const wall = g.createLinearGradient(0, 0, 0, 390);
  wall.addColorStop(0, '#46584e'); wall.addColorStop(1, '#33423a');
  g.fillStyle = wall; g.fillRect(0, 0, 760, 500);
  g.fillStyle = 'rgba(0,0,0,0.18)';
  for (let x = 0; x < 760; x += 44) g.fillRect(x, 0, 9, 390);
  // 바닥
  g.fillStyle = '#6a4226'; g.fillRect(0, 390, 760, 110);
  for (let x = -200; x < 960; x += 84) { g.strokeStyle = 'rgba(0,0,0,0.5)'; g.lineWidth = 3; g.beginPath(); g.moveTo(380 + (x - 380) * 0.72, 390); g.lineTo(x, 500); g.stroke(); }
  for (let i = 0; i < 2600; i += 1) { g.fillStyle = `rgba(210,200,180,${(i % 7) * 0.025})`; g.fillRect((i * 131) % 760, 392 + ((i * 53) % 106), 2, 2); }
  // 문틀과 문
  g.fillStyle = '#2c160a'; g.fillRect(212, 10, 356, 386);
  const door = g.createLinearGradient(236, 0, 540, 0);
  door.addColorStop(0, '#6a3416'); door.addColorStop(0.5, '#8a4a22'); door.addColorStop(1, '#4a2210');
  g.fillStyle = door; g.fillRect(236, 30, 306, 362);
  for (let i = 0; i < 120; i += 1) { g.strokeStyle = 'rgba(30,12,4,0.28)'; g.lineWidth = 1.4; g.beginPath(); const x = 240 + ((i * 47) % 300); g.moveTo(x, 32); g.bezierCurveTo(x + 8, 140, x - 9, 260, x + 4, 390); g.stroke(); }
  for (const [x, y] of [[262, 54], [396, 54], [262, 226], [396, 226]]) {
    g.strokeStyle = 'rgba(0,0,0,0.55)'; g.lineWidth = 6; g.strokeRect(x, y, 112, 142);
    g.strokeStyle = 'rgba(255,200,140,0.18)'; g.lineWidth = 2; g.strokeRect(x + 6, y + 6, 100, 130);
  }
  g.fillStyle = '#ffb060'; g.fillRect(542, 32, 5, 360); // 문틈 불빛
  // 흔적 2: 손잡이 둘레의 먼지와 닦인 자국
  g.fillStyle = 'rgba(220,215,200,0.28)'; g.beginPath(); g.arc(505, 268, 34, 0, Math.PI * 2); g.fill();
  g.save(); g.beginPath(); g.ellipse(505, 270, 24, 16, -0.5, 0, Math.PI * 2); g.clip(); g.fillStyle = '#7a3e1c'; g.fillRect(470, 240, 70, 60); g.restore();
  for (let i = 0; i < 3; i += 1) { g.strokeStyle = 'rgba(240,225,200,0.55)'; g.lineWidth = 3; g.beginPath(); g.ellipse(486 + i * 7, 288 - i * 3, 5, 9, 0.6, 0, Math.PI * 2); g.stroke(); }
  const knob = g.createRadialGradient(501, 263, 2, 505, 268, 15);
  knob.addColorStop(0, '#fff0b8'); knob.addColorStop(1, '#8a6418');
  g.fillStyle = knob; g.beginPath(); g.arc(505, 268, 14, 0, Math.PI * 2); g.fill();
  // 흔적 1: 문이 쓸고 간 부채꼴
  g.strokeStyle = 'rgba(235,225,200,0.75)'; g.lineWidth = 3;
  for (let k = 0; k < 4; k += 1) { g.beginPath(); g.ellipse(250, 392, 70 + k * 17, 24 + k * 9, 0, 0.1, 1.35); g.stroke(); }
  // 흔적 3: 구두 자국
  g.fillStyle = 'rgba(232,222,198,0.62)';
  g.save(); g.translate(590, 445); g.rotate(-0.5);
  g.beginPath(); g.ellipse(0, -10, 17, 27, 0, 0, Math.PI * 2); g.fill(); g.beginPath(); g.ellipse(0, 31, 13, 13, 0, 0, Math.PI * 2); g.fill();
  g.strokeStyle = '#5a3820'; g.lineWidth = 3; for (let y = -28; y < 8; y += 8) { g.beginPath(); g.moveTo(-14, y); g.lineTo(14, y + 3); g.stroke(); }
  g.restore();
  return c;
}
function flashlight(ui) {
  ui.guide('불 꺼진 구석의 안쪽 문입니다. 화면 위에서 손전등을 움직여, 이상한 흔적 3곳을 잠시 비춰 보세요.');
  const base = doorScene();
  const c = document.createElement('canvas');
  c.width = 760; c.height = 500;
  c.className = 'flash-canvas';
  c.tabIndex = 0;
  c.setAttribute('aria-label', '손전등: 방향키로도 움직일 수 있습니다');
  const g = c.getContext('2d');
  const dark = document.createElement('canvas');
  dark.width = 760; dark.height = 500;
  const d = dark.getContext('2d');
  const list = el('ul', 'trace-list');
  ui.stage.replaceChildren(c, list);
  const found = new Set();
  let pos = { x: 140, y: 150 };
  let dwell = { id: null, ms: 0 };
  let last = performance.now();
  const renderList = () => {
    list.replaceChildren(...TRACES.map((t, i) => el('li', found.has(t.id) ? 'is-found' : '', found.has(t.id) ? `✔ ${t.text}` : `· 흔적 ${i + 1} — 아직 못 찾음`)));
  };
  renderList();
  const draw = () => {
    g.drawImage(base, 0, 0);
    d.globalCompositeOperation = 'source-over';
    d.clearRect(0, 0, 760, 500);
    d.fillStyle = 'rgba(2,4,8,0.955)'; d.fillRect(0, 0, 760, 500);
    d.globalCompositeOperation = 'destination-out';
    const hole = d.createRadialGradient(pos.x, pos.y, 18, pos.x, pos.y, 120);
    hole.addColorStop(0, 'rgba(0,0,0,1)'); hole.addColorStop(0.55, 'rgba(0,0,0,0.85)'); hole.addColorStop(1, 'rgba(0,0,0,0)');
    d.fillStyle = hole; d.beginPath(); d.arc(pos.x, pos.y, 120, 0, Math.PI * 2); d.fill();
    g.drawImage(dark, 0, 0);
    const warm = g.createRadialGradient(pos.x, pos.y, 0, pos.x, pos.y, 110);
    warm.addColorStop(0, 'rgba(255,240,200,0.16)'); warm.addColorStop(1, 'rgba(255,240,200,0)');
    g.fillStyle = warm; g.beginPath(); g.arc(pos.x, pos.y, 110, 0, Math.PI * 2); g.fill();
    for (const t of TRACES) {
      const here = dwell.id === t.id;
      if (!found.has(t.id) && !here) continue;
      g.strokeStyle = found.has(t.id) ? '#6fc28e' : '#e8b923'; g.lineWidth = 3;
      g.beginPath(); g.arc(t.x, t.y, t.r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (found.has(t.id) ? 1 : Math.min(1, dwell.ms / 600))); g.stroke();
    }
  };
  const timer = setInterval(() => {
    const now = performance.now(); const dt = Math.min(200, now - last); last = now;
    const over = TRACES.find((t) => !found.has(t.id) && Math.hypot(pos.x - t.x, pos.y - t.y) < t.r * 0.85);
    if (!over) dwell = { id: null, ms: 0 };
    else if (dwell.id !== over.id) dwell = { id: over.id, ms: 0 };
    else {
      dwell.ms += dt;
      if (dwell.ms >= 600) {
        found.add(over.id); dwell = { id: null, ms: 0 }; tick(); renderList(); ui.note(over.text);
        if (found.size === TRACES.length) ui.found('CCTV에 잡히지 않는 이 문이 최근에 사용됐습니다.');
      }
    }
    draw();
  }, 40);
  ui.onClose(() => clearInterval(timer));
  const point = (e) => {
    const r = c.getBoundingClientRect();
    pos = { x: ((e.clientX - r.left) / r.width) * 760, y: ((e.clientY - r.top) / r.height) * 500 };
  };
  c.addEventListener('pointermove', point);
  c.addEventListener('pointerdown', (e) => { c.setPointerCapture(e.pointerId); point(e); });
  c.addEventListener('keydown', (e) => {
    const step = { ArrowLeft: [-18, 0], ArrowRight: [18, 0], ArrowUp: [0, -18], ArrowDown: [0, 18] }[e.key];
    if (!step) return;
    e.preventDefault();
    pos = { x: Math.max(0, Math.min(760, pos.x + step[0])), y: Math.max(0, Math.min(500, pos.y + step[1])) };
  });
  draw();
}

const KINDS = { bottles, papers, bag, flashlight };

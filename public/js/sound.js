// public/js/sound.js - 배경음과 효과음. 음원 파일 없이 Web Audio 로 그 자리에서 만들어 낸다 (저작권·용량 부담 없음).
// 사용: GameSound.startBgm('rain') / GameSound.stopBgm() / GameSound.sfx('clue', 'chime') / GameSound.setMuted(true)
// 브라우저 정책상 소리는 사용자가 한 번 클릭한 뒤에만 시작할 수 있다. 첫 클릭에서 unlock() 이 자동으로 불린다.
(function () {
  const AC = window.AudioContext || window.webkitAudioContext;
  let ctx = null;
  let master = null;
  let bgmBus = null;
  let sfxBus = null;
  let noiseBuf = null;
  let muted = false;
  let current = null; // 재생 중인 배경음 { name, timer, nodes, stop }

  function init() {
    if (ctx || !AC) return ctx;
    ctx = new AC();
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -18;
    comp.ratio.value = 4;
    master = ctx.createGain();
    master.gain.value = muted ? 0 : 0.9;
    master.connect(comp).connect(ctx.destination);
    bgmBus = ctx.createGain();
    bgmBus.gain.value = 0.55;
    bgmBus.connect(master);
    sfxBus = ctx.createGain();
    sfxBus.gain.value = 0.9;
    sfxBus.connect(master);
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    return ctx;
  }

  function unlock() {
    init();
    if (ctx && ctx.state === 'suspended') ctx.resume();
  }
  ['pointerdown', 'keydown'].forEach((ev) => window.addEventListener(ev, unlock, { capture: true }));

  // ---------- 작은 악기들 ----------
  const midi = (n) => 440 * Math.pow(2, (n - 69) / 12);

  function env(g, t, a, peak, d, end = 0.0001) {
    g.gain.cancelScheduledValues(t);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + a);
    g.gain.exponentialRampToValueAtTime(end, t + a + d);
  }

  function tone(dest, t, { freq, type = 'sine', a = 0.01, d = 0.4, peak = 0.3, detune = 0, glideTo = null }) {
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    if (glideTo) o.frequency.exponentialRampToValueAtTime(glideTo, t + a + d);
    o.detune.value = detune;
    env(g, t, a, peak, d);
    o.connect(g).connect(dest);
    o.start(t);
    o.stop(t + a + d + 0.05);
    return o;
  }

  function noise(dest, t, { type = 'bandpass', freq = 2000, q = 1, a = 0.002, d = 0.05, peak = 0.3, sweepTo = null }) {
    const s = ctx.createBufferSource();
    s.buffer = noiseBuf;
    const f = ctx.createBiquadFilter();
    f.type = type;
    f.frequency.setValueAtTime(freq, t);
    if (sweepTo) f.frequency.exponentialRampToValueAtTime(sweepTo, t + a + d);
    f.Q.value = q;
    const g = ctx.createGain();
    env(g, t, a, peak, d);
    s.connect(f).connect(g).connect(dest);
    s.start(t, Math.random() * 1.5);
    s.stop(t + a + d + 0.05);
  }

  // 간단한 공간감 (피드백 딜레이)
  function makeEcho(dest, time = 0.32, fb = 0.35, wet = 0.35) {
    const inG = ctx.createGain();
    const dl = ctx.createDelay(1.5);
    dl.delayTime.value = time;
    const f = ctx.createGain();
    f.gain.value = fb;
    const w = ctx.createGain();
    w.gain.value = wet;
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 2500;
    inG.connect(dest);
    inG.connect(dl);
    dl.connect(lp).connect(f).connect(dl);
    lp.connect(w).connect(dest);
    return inG;
  }

  // 계속 이어지는 소리(빗소리, 드론)
  function loopNoise(dest, { type, freq, q = 0.7, gain }) {
    const s = ctx.createBufferSource();
    s.buffer = noiseBuf;
    s.loop = true;
    const f = ctx.createBiquadFilter();
    f.type = type;
    f.frequency.value = freq;
    f.Q.value = q;
    const g = ctx.createGain();
    g.gain.value = gain;
    s.connect(f).connect(g).connect(dest);
    s.start();
    return { stop: () => { try { s.stop(); } catch { /* 이미 멈춤 */ } }, filter: f, gain: g };
  }

  function drone(dest, notes, { type = 'sawtooth', cutoff = 320, gain = 0.05, lfo = 0.07 }) {
    const out = ctx.createGain();
    out.gain.value = gain;
    const f = ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.value = cutoff;
    f.Q.value = 1.2;
    const l = ctx.createOscillator();
    const lg = ctx.createGain();
    l.frequency.value = lfo;
    lg.gain.value = cutoff * 0.45;
    l.connect(lg).connect(f.frequency);
    l.start();
    const oscs = notes.flatMap((n) => [-6, 6].map((dt) => {
      const o = ctx.createOscillator();
      o.type = type;
      o.frequency.value = midi(n);
      o.detune.value = dt;
      o.connect(f);
      o.start();
      return o;
    }));
    f.connect(out).connect(dest);
    return { stop: () => [...oscs, l].forEach((o) => { try { o.stop(); } catch { /* */ } }) };
  }

  // 일정 간격으로 이벤트를 미리 예약하는 스케줄러 (setInterval 지연에 흔들리지 않게)
  function scheduler(step, interval) {
    let next = ctx.currentTime + 0.1;
    let n = 0;
    const timer = setInterval(() => {
      while (next < ctx.currentTime + 0.25) {
        step(next, n++);
        next += typeof interval === 'function' ? interval(n) : interval;
      }
    }, 40);
    return { stop: () => clearInterval(timer) };
  }

  // ---------- 배경음 후보 ----------
  const BGM = {
    // A. 빗속의 서재: 빗소리 + 낮은 드론 + 먼 천둥
    rain(bus) {
      const parts = [];
      parts.push(loopNoise(bus, { type: 'highpass', freq: 1200, gain: 0.07 }));
      parts.push(loopNoise(bus, { type: 'lowpass', freq: 500, gain: 0.05 }));
      parts.push(drone(bus, [38, 45], { cutoff: 260, gain: 0.05, lfo: 0.05 }));
      parts.push(scheduler((t) => {
        if (Math.random() < 0.6) noise(bus, t + Math.random() * 0.05, { freq: 2500 + Math.random() * 3000, q: 4, d: 0.015, peak: 0.05 + Math.random() * 0.05 });
      }, 0.03));
      parts.push(scheduler((t, i) => {
        if (i === 0) return;
        noise(bus, t, { type: 'lowpass', freq: 160, q: 0.5, a: 0.6, d: 4.5, peak: 0.45 });
        noise(bus, t + 0.2, { type: 'lowpass', freq: 90, q: 0.5, a: 0.3, d: 3.5, peak: 0.35 });
      }, () => 14 + Math.random() * 12));
      return parts;
    },

    // B. 취조실의 시계: 시계 초침 + 심장 박동 + 드문드문 울리는 단조 피아노
    clock(bus) {
      const parts = [];
      const echo = makeEcho(bus, 0.42, 0.4, 0.4);
      parts.push(drone(bus, [33], { type: 'triangle', cutoff: 200, gain: 0.06, lfo: 0.04 }));
      parts.push(scheduler((t, i) => noise(bus, t, { freq: i % 2 ? 2300 : 3200, q: 8, d: 0.03, peak: 0.16 }), 1));
      parts.push(scheduler((t) => {
        tone(bus, t, { freq: 62, d: 0.18, peak: 0.5, glideTo: 40 });
        tone(bus, t + 0.22, { freq: 55, d: 0.16, peak: 0.32, glideTo: 38 });
      }, 1.3));
      const scale = [57, 60, 62, 64, 67, 69, 72];
      parts.push(scheduler((t, i) => {
        if (i === 0) return;
        const n = scale[Math.floor(Math.random() * scale.length)];
        tone(echo, t, { freq: midi(n), type: 'triangle', a: 0.005, d: 2.6, peak: 0.12 });
        tone(echo, t, { freq: midi(n + 12), d: 1.2, peak: 0.04 });
      }, () => 2.2 + Math.random() * 2.8));
      return parts;
    },

    // C. 느와르 재즈: 워킹 베이스 + 브러시 드럼 + 일렉트릭 피아노 코드 (D 단조)
    noir(bus) {
      const parts = [];
      const beat = 60 / 84;
      const bass = [38, 41, 45, 48, 43, 46, 50, 53, 40, 43, 46, 49, 45, 44, 43, 41];
      const chords = [[50, 53, 57, 60], [55, 58, 62, 65], [52, 55, 58, 62], [49, 53, 55, 59]];
      const echo = makeEcho(bus, beat * 0.75, 0.25, 0.25);
      parts.push(scheduler((t, i) => {
        tone(bus, t, { freq: midi(bass[i % 16]), type: 'triangle', a: 0.01, d: beat * 0.9, peak: 0.28 });
        noise(bus, t + beat * 0.66, { type: 'highpass', freq: 7000, d: 0.04, peak: 0.06 });
        if (i % 2 === 1) noise(bus, t, { type: 'bandpass', freq: 3000, q: 0.6, a: 0.02, d: 0.25, peak: 0.12 });
        if (i % 4 === 0) {
          chords[Math.floor(i / 4) % 4].forEach((n, k) => {
            tone(echo, t + k * 0.012, { freq: midi(n), a: 0.01, d: beat * 3.2, peak: 0.05 });
            tone(echo, t + k * 0.012, { freq: midi(n) * 2.01, a: 0.005, d: 0.4, peak: 0.02 });
          });
        }
      }, beat));
      return parts;
    },

    // D. 서스펜스 신스: 16분 아르페지오 + 서브 베이스 + 주기적으로 차오르는 긴장음 (예능 추리물 느낌)
    suspense(bus) {
      const parts = [];
      const step = 60 / 100 / 4;
      const arp = [45, 48, 52, 57, 52, 48, 45, 52];
      const roots = [45, 45, 41, 43];
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.Q.value = 6;
      lp.frequency.value = 900;
      const l = ctx.createOscillator();
      const lg = ctx.createGain();
      l.frequency.value = 0.06;
      lg.gain.value = 700;
      l.connect(lg).connect(lp.frequency);
      l.start();
      lp.connect(bus);
      parts.push({ stop: () => { try { l.stop(); } catch { /* */ } } });
      parts.push(scheduler((t, i) => {
        const bar = Math.floor(i / 16) % 4;
        const shift = roots[bar] - 45;
        tone(lp, t, { freq: midi(arp[i % 8] + shift), type: 'square', a: 0.003, d: step * 0.9, peak: 0.06 });
        if (i % 4 === 0) tone(bus, t, { freq: midi(roots[bar] - 12), a: 0.01, d: step * 3.5, peak: 0.3 });
        if (i % 64 === 48) noise(bus, t, { type: 'bandpass', freq: 300, q: 2, a: step * 15, d: 0.2, peak: 0.12, sweepTo: 6000 });
        if (i % 64 === 0 && i > 0) noise(bus, t, { type: 'lowpass', freq: 200, a: 0.005, d: 1.2, peak: 0.35 });
      }, step));
      return parts;
    },

    // E. 설원의 별빛: 몰아치는 눈보라 바람 + 별빛 같은 신비로운 화음 + 얼음처럼 맑은 종소리 + 낮은 긴장 박동
    blizzard(bus) {
      const parts = [];
      // 바람: 대역 필터 중심을 천천히 흔들어 '휘잉' 하고 오르내리게 한다
      const wind = loopNoise(bus, { type: 'bandpass', freq: 500, q: 1.4, gain: 0.16 });
      const wl = ctx.createOscillator();
      const wlg = ctx.createGain();
      wl.frequency.value = 0.09;
      wlg.gain.value = 320;
      wl.connect(wlg).connect(wind.filter.frequency);
      wl.start();
      const gl = ctx.createOscillator();
      const glg = ctx.createGain();
      gl.frequency.value = 0.13;
      glg.gain.value = 0.08;
      gl.connect(glg).connect(wind.gain.gain);
      gl.start();
      parts.push(wind, { stop: () => [wl, gl].forEach((o) => { try { o.stop(); } catch { /* */ } }) });
      parts.push(loopNoise(bus, { type: 'highpass', freq: 5000, gain: 0.025 }));
      // 별빛 화음: 천천히 부풀었다 사라지는 높은 사인파 화음 (E 단조 계열)
      const pads = [[64, 67, 71, 76], [62, 66, 69, 74], [60, 64, 67, 71], [59, 62, 66, 71]];
      const shimmer = makeEcho(bus, 0.55, 0.45, 0.45);
      parts.push(scheduler((t, i) => {
        pads[i % 4].forEach((n, k) => {
          tone(shimmer, t + k * 0.15, { freq: midi(n), a: 2.5, d: 4.5, peak: 0.035 });
          tone(shimmer, t + k * 0.15, { freq: midi(n + 12), a: 3, d: 3.5, peak: 0.012, detune: 7 });
        });
      }, 7));
      // 얼음 종: 드문드문 아주 높은 음
      const bells = [83, 86, 88, 90, 95];
      parts.push(scheduler((t, i) => {
        if (i === 0) return;
        const n = bells[Math.floor(Math.random() * bells.length)];
        tone(shimmer, t, { freq: midi(n), a: 0.003, d: 2.2, peak: 0.06 });
        tone(shimmer, t, { freq: midi(n) * 2.76, a: 0.003, d: 0.8, peak: 0.015 });
      }, () => 3 + Math.random() * 4));
      // 바닥에 깔리는 낮은 긴장 박동 (어려움 사건의 무게감)
      parts.push(drone(bus, [28], { type: 'triangle', cutoff: 140, gain: 0.07, lfo: 0.03 }));
      parts.push(scheduler((t) => tone(bus, t, { freq: 49, a: 0.02, d: 0.9, peak: 0.22, glideTo: 36 }), 2.4));
      return parts;
    },

    // F. 촛불 왈츠: 쓸쓸한 단조 피아노 왈츠(3/4) + 옅은 현악 화음 + 멀리서 들리는 주방 식기 소리
    candle(bus) {
      const parts = [];
      const beat = 60 / 96;
      const echo = makeEcho(bus, beat * 0.5, 0.25, 0.3);
      const bars = [[45, [57, 60, 64]], [41, [57, 60, 65]], [43, [55, 59, 62]], [40, [56, 59, 64]]];
      const melody = [76, 74, 72, 71, 72, 69, 71, 68, 69, 72, 71, 69];
      parts.push(scheduler((t, i) => {
        const bar = bars[Math.floor(i / 3) % 4];
        if (i % 3 === 0) tone(bus, t, { freq: midi(bar[0]), type: 'triangle', a: 0.01, d: beat * 2.6, peak: 0.16 });
        else bar[1].forEach((n) => tone(echo, t, { freq: midi(n), a: 0.01, d: beat * 0.8, peak: 0.035 }));
        if (i % 2 === 0) tone(echo, t, { freq: midi(melody[(i / 2) % melody.length]), a: 0.006, d: beat * 1.8, peak: 0.07 });
        if (i % 12 === 0) bar[1].forEach((n) => tone(bus, t, { freq: midi(n - 12), type: 'sawtooth', a: 1.5, d: beat * 9, peak: 0.012 }));
      }, beat));
      parts.push(scheduler((t, i) => {
        if (i === 0) return;
        noise(bus, t, { freq: 4200 + Math.random() * 1500, q: 12, d: 0.08, peak: 0.05 });
        if (Math.random() < 0.5) noise(bus, t + 0.09, { freq: 3600, q: 10, d: 0.06, peak: 0.03 });
      }, () => 5 + Math.random() * 6));
      return parts;
    },

    // G. 해무의 등대: 밀려왔다 빠지는 파도 + 멀리서 우는 무적(안개 경적) + 삐걱이는 철계단 + 낮은 긴장음
    fog(bus) {
      const parts = [];
      const sea = loopNoise(bus, { type: 'lowpass', freq: 700, q: 0.6, gain: 0.12 });
      const sl = ctx.createOscillator();
      const slg = ctx.createGain();
      sl.frequency.value = 0.11;
      slg.gain.value = 0.1;
      sl.connect(slg).connect(sea.gain.gain);
      sl.start();
      parts.push(sea, { stop: () => { try { sl.stop(); } catch { /* */ } } });
      parts.push(loopNoise(bus, { type: 'bandpass', freq: 2200, q: 0.8, gain: 0.02 }));
      parts.push(scheduler((t, i) => {
        if (i === 0) return;
        [0, 0.04].forEach((dt) => {
          tone(bus, t + dt, { freq: 92, type: 'sawtooth', a: 0.8, d: 3.2, peak: 0.07 });
          tone(bus, t + dt, { freq: 138, type: 'sawtooth', a: 0.8, d: 3.0, peak: 0.04 });
        });
      }, () => 16 + Math.random() * 8));
      parts.push(scheduler((t, i) => {
        if (i === 0) return;
        tone(bus, t, { freq: 340 + Math.random() * 120, type: 'square', a: 0.05, d: 0.5, peak: 0.012, glideTo: 220 });
      }, () => 7 + Math.random() * 9));
      parts.push(drone(bus, [31, 38], { type: 'sawtooth', cutoff: 180, gain: 0.04, lfo: 0.04 }));
      return parts;
    },
    // H. 조용한 서고: 느린 괘종시계 + 드문 피아노 아르페지오 + 책장 넘기는 소리
    library(bus) {
      const parts = [];
      const echo = makeEcho(bus, 0.5, 0.35, 0.4);
      parts.push(loopNoise(bus, { type: 'lowpass', freq: 300, gain: 0.025 }));
      parts.push(scheduler((t, i) => noise(bus, t, { freq: i % 2 ? 1400 : 1900, q: 9, d: 0.035, peak: 0.09 }), 1.1));
      const chords = [[60, 64, 67, 71], [57, 60, 64, 67], [53, 57, 60, 64], [55, 59, 62, 66]];
      parts.push(scheduler((t, i) => {
        const chord = chords[Math.floor(i / 8) % 4];
        const step = i % 8;
        if (step < 4) tone(echo, t, { freq: midi(chord[step] + 12), type: 'triangle', a: 0.008, d: 1.8, peak: 0.075 });
        if (step === 0) tone(bus, t, { freq: midi(chord[0] - 12), a: 0.05, d: 4, peak: 0.08 });
      }, 0.6));
      parts.push(scheduler((t, i) => {
        if (i === 0) return;
        noise(bus, t, { type: 'highpass', freq: 2600, a: 0.08, d: 0.22, peak: 0.07, sweepTo: 5200 });
      }, () => 9 + Math.random() * 8));
      return parts;
    },

    // I. 서커스 회전목마: 살짝 어긋난 오르골 왈츠 + 천막을 흔드는 바람
    carousel(bus) {
      const parts = [];
      const beat = 60 / 108;
      const echo = makeEcho(bus, beat * 0.66, 0.3, 0.35);
      const bass = [45, 40, 41, 40, 38, 45, 40, 45];
      const mel = [81, 84, 88, 87, 84, 80, 81, 77, 76, 77, 81, 80, 76, 74, 72, 71, 72, 76, 75, 76, 80, 81, 76, 69];
      parts.push(scheduler((t, i) => {
        const bar = Math.floor(i / 3) % 8;
        if (i % 3 === 0) tone(bus, t, { freq: midi(bass[bar]), type: 'triangle', a: 0.01, d: beat * 1.4, peak: 0.13 });
        else [57, 60].forEach((n) => tone(bus, t, { freq: midi(n + (bar % 2 ? -1 : 0)), a: 0.01, d: beat * 0.5, peak: 0.028 }));
        const n = mel[i % mel.length];
        tone(echo, t, { freq: midi(n), a: 0.004, d: beat * 1.1, peak: 0.06, detune: Math.random() * 28 - 14 });
        tone(echo, t, { freq: midi(n + 12), a: 0.004, d: beat * 0.4, peak: 0.015 });
      }, beat));
      parts.push(loopNoise(bus, { type: 'bandpass', freq: 420, q: 0.7, gain: 0.035 }));
      parts.push(drone(bus, [33], { type: 'sawtooth', cutoff: 150, gain: 0.035, lfo: 0.09 }));
      return parts;
    },

    // J. 심해 기지: 수압의 낮은 울림 + 소나 + 올라가는 기포 + 선체 삐걱임
    abyss(bus) {
      const parts = [];
      const echo = makeEcho(bus, 0.7, 0.5, 0.5);
      parts.push(drone(bus, [28, 35], { type: 'sawtooth', cutoff: 160, gain: 0.07, lfo: 0.03 }));
      parts.push(loopNoise(bus, { type: 'lowpass', freq: 240, q: 0.8, gain: 0.09 }));
      parts.push(scheduler((t) => tone(echo, t + 0.5, { freq: 1180, a: 0.01, d: 1.6, peak: 0.075, glideTo: 1150 }), 6.5));
      parts.push(scheduler((t, i) => {
        if (i === 0) return;
        const n = 3 + Math.floor(Math.random() * 6);
        for (let k = 0; k < n; k++) {
          const f = 300 + Math.random() * 500;
          tone(bus, t + k * 0.07, { freq: f, a: 0.005, d: 0.08, peak: 0.035, glideTo: f * 2.1 });
        }
      }, () => 3.5 + Math.random() * 5));
      parts.push(scheduler((t, i) => {
        if (i === 0) return;
        tone(echo, t, { freq: 70 + Math.random() * 40, type: 'square', a: 0.4, d: 1.6, peak: 0.025, glideTo: 48 });
      }, () => 11 + Math.random() * 10));
      return parts;
    },

    // K. 야간열차: 덜컹-덜컹 바퀴 소리 + 객차의 낮은 울림 + 먼 기적 + 느린 화음
    train(bus) {
      const parts = [];
      const echo = makeEcho(bus, 0.6, 0.4, 0.4);
      parts.push(loopNoise(bus, { type: 'lowpass', freq: 380, q: 0.5, gain: 0.09 }));
      parts.push(scheduler((t) => {
        [[0, 0.3], [0.17, 0.22], [0.62, 0.26], [0.79, 0.18]].forEach(([dt, p]) => {
          noise(bus, t + dt, { freq: 900, q: 2.5, d: 0.07, peak: p * 0.6 });
          tone(bus, t + dt, { freq: 95, d: 0.09, peak: p * 0.55, glideTo: 55 });
        });
      }, 1.45));
      const chords = [[50, 57, 60, 64], [46, 53, 58, 62], [48, 55, 60, 63], [45, 52, 57, 61]];
      parts.push(scheduler((t, i) => {
        chords[i % 4].forEach((n, k) => tone(echo, t + k * 0.12, { freq: midi(n + 12), type: 'triangle', a: 0.8, d: 4.6, peak: 0.028 }));
      }, 5.8));
      parts.push(scheduler((t, i) => {
        if (i === 0) return;
        [311, 370].forEach((f) => tone(echo, t, { freq: f, type: 'sawtooth', a: 0.25, d: 1.7, peak: 0.03, glideTo: f * 0.95 }));
      }, () => 17 + Math.random() * 12));
      return parts;
    },
  };

  // ---------- 효과음 후보 ----------
  const SFX = {
    clue: {
      chime: (b, t) => { tone(b, t, { freq: midi(88), d: 0.5, peak: 0.25 }); tone(b, t + 0.12, { freq: midi(95), d: 0.9, peak: 0.25 }); },
      shutter: (b, t) => { noise(b, t, { freq: 4000, q: 1, d: 0.03, peak: 0.5 }); noise(b, t + 0.07, { freq: 2500, q: 1, d: 0.06, peak: 0.4 }); tone(b, t + 0.15, { freq: midi(84), d: 0.6, peak: 0.12 }); },
      typewriter: (b, t) => { [0, 0.07, 0.13].forEach((dt) => noise(b, t + dt, { freq: 3500, q: 3, d: 0.02, peak: 0.4 })); tone(b, t + 0.24, { freq: midi(96), d: 1.1, peak: 0.18 }); },
    },
    locked: {
      thud: (b, t) => { tone(b, t, { freq: 90, type: 'square', d: 0.18, peak: 0.12, glideTo: 60 }); noise(b, t, { type: 'lowpass', freq: 300, d: 0.12, peak: 0.3 }); },
      buzz: (b, t) => { tone(b, t, { freq: 110, type: 'sawtooth', d: 0.12, peak: 0.1 }); tone(b, t + 0.16, { freq: 98, type: 'sawtooth', d: 0.2, peak: 0.1 }); },
    },
    message: {
      blip: (b, t) => tone(b, t, { freq: midi(81), d: 0.12, peak: 0.12 }),
      keys: (b, t) => { [0, 0.05, 0.11, 0.16].forEach((dt) => noise(b, t + dt, { freq: 3000 + Math.random() * 1500, q: 4, d: 0.015, peak: 0.25 })); },
    },
    hint: {
      paper: (b, t) => noise(b, t, { type: 'bandpass', freq: 1800, q: 0.7, a: 0.05, d: 0.35, peak: 0.25, sweepTo: 4000 }),
      sparkle: (b, t) => [76, 81, 88, 93].forEach((n, k) => tone(b, t + k * 0.06, { freq: midi(n), d: 0.4, peak: 0.1 })),
    },
    accuse: {
      boom: (b, t) => { tone(b, t, { freq: 70, d: 1.8, peak: 0.8, glideTo: 28 }); noise(b, t, { type: 'lowpass', freq: 400, d: 1.0, peak: 0.5 }); [50, 53, 57].forEach((n) => tone(b, t, { freq: midi(n), type: 'sawtooth', d: 1.2, peak: 0.07 })); },
      gavel: (b, t) => { [0, 0.28].forEach((dt) => { noise(b, t + dt, { type: 'bandpass', freq: 900, q: 2, d: 0.08, peak: 0.7 }); tone(b, t + dt, { freq: 180, d: 0.15, peak: 0.3, glideTo: 90 }); }); },
    },
    success: {
      fanfare: (b, t) => [60, 64, 67, 72].forEach((n, k) => tone(b, t + k * 0.12, { freq: midi(n), type: 'triangle', d: k === 3 ? 1.4 : 0.3, peak: 0.25 })),
      stamp: (b, t) => { noise(b, t, { type: 'lowpass', freq: 500, d: 0.15, peak: 0.6 }); tone(b, t, { freq: 100, d: 0.2, peak: 0.5, glideTo: 60 }); [64, 67, 72].forEach((n) => tone(b, t + 0.25, { freq: midi(n), d: 1.2, peak: 0.1 })); },
    },
    fail: {
      descend: (b, t) => [64, 62, 60, 59].forEach((n, k) => tone(b, t + k * 0.22, { freq: midi(n), type: 'triangle', d: k === 3 ? 1.2 : 0.3, peak: 0.2 })),
      drone: (b, t) => { [40, 41].forEach((n) => tone(b, t, { freq: midi(n), type: 'sawtooth', a: 0.3, d: 2, peak: 0.08 })); },
    },
    click: {
      soft: (b, t) => noise(b, t, { freq: 2500, q: 2, d: 0.012, peak: 0.15 }),
    },
  };

  function startBgm(name) {
    if (!init()) return;
    unlock();
    if (current?.name === name) return;
    stopBgm();
    const make = BGM[name];
    if (!make) return;
    const bus = ctx.createGain();
    bus.gain.setValueAtTime(0.0001, ctx.currentTime);
    bus.gain.exponentialRampToValueAtTime(1, ctx.currentTime + 1.5); // 서서히 시작
    bus.connect(bgmBus);
    current = { name, bus, parts: make(bus) };
  }

  function stopBgm() {
    if (!current) return;
    const { bus, parts } = current;
    current = null;
    const t = ctx.currentTime;
    bus.gain.cancelScheduledValues(t);
    bus.gain.setValueAtTime(bus.gain.value, t);
    bus.gain.exponentialRampToValueAtTime(0.0001, t + 0.8); // 서서히 끝
    setTimeout(() => { parts.forEach((p) => p.stop()); bus.disconnect(); }, 900);
  }

  function sfx(kind, variant) {
    if (!init() || muted) return;
    unlock();
    const set = SFX[kind];
    if (!set) return;
    const fn = set[variant] || Object.values(set)[0];
    fn(sfxBus, ctx.currentTime + 0.01);
  }

  function setMuted(v) {
    muted = Boolean(v);
    if (master) master.gain.setTargetAtTime(muted ? 0 : 0.9, ctx.currentTime, 0.05);
  }

  function setVolume(kind, v) {
    init();
    const bus = kind === 'bgm' ? bgmBus : sfxBus;
    if (bus) bus.gain.setTargetAtTime(Math.max(0, Math.min(1, v)), ctx.currentTime, 0.05);
  }

  window.GameSound = {
    startBgm, stopBgm, sfx, setMuted, setVolume, unlock,
    get muted() { return muted; },
    get playing() { return current?.name || null; },
    bgmList: Object.keys(BGM),
    sfxList: Object.fromEntries(Object.entries(SFX).map(([k, v]) => [k, Object.keys(v)])),
  };
})();

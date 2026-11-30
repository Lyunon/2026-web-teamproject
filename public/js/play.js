// detective-visual-scene-v5/public/js/play.js
// 에피소드 JSON(scene.theme + scene.hotspots)에 따라 사건 현장 배경 일러스트와 온클릭 증거 오브젝트가 동적으로 변경되는 엔진

// 1. 배경 테마별 방 일러스트 SVG 템플릿 (저택 서재 / 미술관 전시실 / 특급열차 객실)
const SCENE_THEME_BACKGROUNDS = {
  // 튜토리얼: F5 수사본부 사무실의 밤
  hq_office: `      <svg class="crime-scene-bg-svg" viewBox="0 0 1280 680" preserveAspectRatio="xMidYMid slice">
      <defs>
<linearGradient id="hqWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f3a44"/><stop offset="1" stop-color="#1f272f"/></linearGradient>
<linearGradient id="hqFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2622"/><stop offset="1" stop-color="#171411"/></linearGradient>
<linearGradient id="hqNight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1424"/><stop offset="1" stop-color="#1c2a40"/></linearGradient>
<linearGradient id="hqDesk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6b5a45"/><stop offset="1" stop-color="#3f3427"/></linearGradient>
<linearGradient id="hqMetal" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5d6770"/><stop offset="0.5" stop-color="#7b858e"/><stop offset="1" stop-color="#4b545c"/></linearGradient>
<linearGradient id="hqFridge" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#cfd5d8"/><stop offset="1" stop-color="#9aa3a8"/></linearGradient>
<radialGradient id="hqLamp" cx="640" cy="0" r="720" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="rgba(255,236,190,0.22)"/><stop offset="1" stop-color="rgba(0,0,0,0)"/></radialGradient>
<radialGradient id="hqVig" cx="0.5" cy="0.45" r="0.75"><stop offset="0.55" stop-color="rgba(0,0,0,0)"/><stop offset="1" stop-color="rgba(0,0,0,0.55)"/></radialGradient>
<pattern id="hqTile" width="80" height="40" patternUnits="userSpaceOnUse"><rect width="80" height="40" fill="none" stroke="rgba(0,0,0,0.35)" stroke-width="1.2"/></pattern>
      </defs>
<rect width="1280" height="680" fill="url(#hqWall)"/>
<rect y="455" width="1280" height="225" fill="url(#hqFloor)"/>
<rect y="455" width="1280" height="225" fill="url(#hqTile)"/>
<rect y="448" width="1280" height="9" fill="#11161b"/>
<!-- 밤 창문 -->
<rect x="40" y="70" width="230" height="250" fill="#1a2027"/>
<rect x="52" y="82" width="206" height="226" fill="url(#hqNight)"/>
<g fill="#ffd98a" opacity="0.7"><rect x="70" y="250" width="10" height="14"/><rect x="92" y="232" width="10" height="14"/><rect x="130" y="262" width="10" height="14"/><rect x="190" y="240" width="10" height="14"/><rect x="220" y="270" width="10" height="14"/></g>
<path d="M52 300 L80 230 L110 300 Z M100 300 L150 210 L200 300 Z M180 300 L225 240 L258 300 Z" fill="#0a0f18"/>
<circle cx="210" cy="120" r="16" fill="#f3ead0" opacity="0.85"/>
<path d="M155 82V308M52 195H258" stroke="#1a2027" stroke-width="6"/>
<g stroke="rgba(0,0,0,0.35)" stroke-width="3"><path d="M52 100H258M52 130H258M52 160H258"/></g>
<!-- 화이트보드 -->
<rect x="318" y="60" width="330" height="200" rx="4" fill="#6f7a82"/>
<rect x="328" y="70" width="310" height="180" fill="#e9ecec"/>
<text x="345" y="102" font-family="Nanum Pen Script, cursive" font-size="28" fill="#c3262e">반장님 생일 D-1 🎂</text>
<text x="345" y="140" font-family="Nanum Pen Script, cursive" font-size="22" fill="#24418a">20:00 케이크 냉장고 보관</text>
<text x="345" y="170" font-family="Nanum Pen Script, cursive" font-size="22" fill="#24418a">22:00 사라짐?!</text>
<text x="345" y="205" font-family="Nanum Pen Script, cursive" font-size="22" fill="#222">남은 사람: 신입 · 청소반장 · 선임</text>
<circle cx="600" cy="110" r="18" fill="none" stroke="#c3262e" stroke-width="3"/>
<rect x="328" y="250" width="310" height="8" fill="#555f66"/>
<!-- 시계 -->
<circle cx="745" cy="95" r="34" fill="#151a1f"/><circle cx="745" cy="95" r="29" fill="#e8e3d4"/>
<path d="M745 95V74M745 95L758 101" stroke="#111" stroke-width="3" stroke-linecap="round"/>
<!-- 냉장고 -->
<rect x="728" y="180" width="150" height="275" rx="8" fill="url(#hqFridge)"/>
<path d="M728 285H878" stroke="#7f878c" stroke-width="3"/>
<rect x="852" y="210" width="8" height="55" rx="3" fill="#6b7378"/><rect x="852" y="300" width="8" height="70" rx="3" fill="#6b7378"/>
<rect x="752" y="205" width="40" height="30" fill="#ffe27a" transform="rotate(-6 772 220)"/>
<text x="757" y="226" font-family="Nanum Pen Script, cursive" font-size="14" fill="#333" transform="rotate(-6 772 220)">손대지 마!</text>
<ellipse cx="803" cy="458" rx="90" ry="10" fill="rgba(0,0,0,0.4)"/>
<!-- 사물함 -->
<g>
<rect x="935" y="140" width="300" height="315" fill="#262d33"/>
<g fill="url(#hqMetal)" stroke="#2b3238" stroke-width="2">
<rect x="942" y="148" width="68" height="300"/><rect x="1015" y="148" width="68" height="300"/><rect x="1088" y="148" width="68" height="300"/><rect x="1161" y="148" width="68" height="300"/>
</g>
<g fill="#2b3238"><rect x="955" y="170" width="42" height="4"/><rect x="955" y="180" width="42" height="4"/><rect x="1028" y="170" width="42" height="4"/><rect x="1028" y="180" width="42" height="4"/><rect x="1101" y="170" width="42" height="4"/><rect x="1101" y="180" width="42" height="4"/><rect x="1174" y="170" width="42" height="4"/><rect x="1174" y="180" width="42" height="4"/></g>
<g fill="#d9c48e"><rect x="960" y="210" width="32" height="14"/><rect x="1033" y="210" width="32" height="14"/><rect x="1106" y="210" width="32" height="14"/><rect x="1179" y="210" width="32" height="14"/></g>
<g fill="#1b1f23"><rect x="996" y="290" width="8" height="26" rx="2"/><rect x="1069" y="290" width="8" height="26" rx="2"/><rect x="1142" y="290" width="8" height="26" rx="2"/><rect x="1215" y="290" width="8" height="26" rx="2"/></g>
</g>
<!-- 책상들 -->
<rect x="70" y="395" width="420" height="22" fill="url(#hqDesk)"/>
<rect x="85" y="417" width="14" height="110" fill="#2e261d"/><rect x="460" y="417" width="14" height="110" fill="#2e261d"/>
<rect x="330" y="417" width="130" height="95" fill="#4a3d2e"/><path d="M330 450H460M330 482H460" stroke="#2e261d" stroke-width="3"/>
<rect x="120" y="330" width="120" height="70" rx="4" fill="#15191d"/><rect x="128" y="337" width="104" height="54" fill="#2c4a5e"/>
<rect x="172" y="400" width="16" height="0" fill="#15191d"/>
<g fill="#e7dfcb"><rect x="270" y="380" width="60" height="14" transform="rotate(-4 300 387)"/><rect x="275" y="372" width="60" height="12" transform="rotate(3 305 378)"/></g>
<rect x="400" y="368" width="22" height="28" rx="3" fill="#a8161f"/>
<rect x="540" y="430" width="160" height="18" fill="url(#hqDesk)"/>
<rect x="552" y="448" width="12" height="90" fill="#2e261d"/><rect x="676" y="448" width="12" height="90" fill="#2e261d"/>
<rect x="580" y="395" width="70" height="36" rx="3" fill="#1b2025"/>
<rect width="1280" height="680" fill="url(#hqLamp)"/>
<rect width="1280" height="680" fill="url(#hqVig)"/>
      </svg>`,
  mansion_study: `
      <svg class="crime-scene-bg-svg" viewBox="0 0 1280 680" preserveAspectRatio="xMidYMid slice">
      <defs>
<linearGradient id="bgWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b2523"/><stop offset="1" stop-color="#111715"/></linearGradient>
<linearGradient id="bgSideL" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0a0e0d"/><stop offset="1" stop-color="#161e1c"/></linearGradient>
<linearGradient id="bgSideR" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#0a0e0d"/><stop offset="1" stop-color="#161e1c"/></linearGradient>
<pattern id="bgPaper" width="26" height="26" patternUnits="userSpaceOnUse"><path d="M13 0V26" stroke="rgba(255,255,255,0.03)" stroke-width="1"/><path d="M13 9l4 4-4 4-4-4z" fill="rgba(255,255,255,0.025)"/></pattern>
<linearGradient id="bgPanel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2e1d13"/><stop offset="1" stop-color="#170e09"/></linearGradient>
<linearGradient id="bgFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1a10"/><stop offset="1" stop-color="#0b0705"/></linearGradient>
<linearGradient id="bgRug" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#40141a"/><stop offset="1" stop-color="#22090d"/></linearGradient>
<linearGradient id="bgDeskTop" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4e2e1b"/><stop offset="1" stop-color="#6a3f25"/></linearGradient>
<linearGradient id="bgDeskFront" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2315"/><stop offset="1" stop-color="#1b0f08"/></linearGradient>
<linearGradient id="bgCurtain" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2a080c"/><stop offset="0.5" stop-color="#4c1016"/><stop offset="1" stop-color="#22060a"/></linearGradient>
<linearGradient id="bgBeam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="rgba(150,190,220,0.16)"/><stop offset="1" stop-color="rgba(150,190,220,0)"/></linearGradient>
<linearGradient id="bgBrass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f3d58e"/><stop offset="1" stop-color="#7a5418"/></linearGradient>
<linearGradient id="bgShade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f7a52"/><stop offset="1" stop-color="#123b25"/></linearGradient>
<radialGradient id="bgLamp" cx="645" cy="330" r="430" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="rgba(255,200,120,0.34)"/><stop offset="0.45" stop-color="rgba(255,170,90,0.10)"/><stop offset="1" stop-color="rgba(0,0,0,0)"/></radialGradient>
<radialGradient id="bgWin" cx="295" cy="140" r="330" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="rgba(120,170,205,0.22)"/><stop offset="1" stop-color="rgba(0,0,0,0)"/></radialGradient>
<radialGradient id="bgBulb" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="rgba(255,236,190,0.95)"/><stop offset="1" stop-color="rgba(255,200,120,0)"/></radialGradient>
</defs>
      <rect width="1280" height="680" fill="#090c0b"/>
      <polygon points="0,0 1280,0 1060,40 190,40" fill="#0c100f"/>
      <rect x="190" y="40" width="870" height="390" fill="url(#bgWall)"/><rect x="190" y="40" width="870" height="390" fill="url(#bgPaper)"/>
      <polygon points="0,0 190,40 190,430 0,540" fill="url(#bgSideL)"/><polygon points="0,0 190,40 190,430 0,540" fill="url(#bgPaper)" opacity="0.6"/>
      <polygon points="1280,0 1060,40 1060,430 1280,540" fill="url(#bgSideR)"/><polygon points="1280,0 1060,40 1060,430 1280,540" fill="url(#bgPaper)" opacity="0.6"/>
      <rect x="190" y="40" width="870" height="10" fill="#22160e"/>
      <rect x="190" y="300" width="870" height="130" fill="url(#bgPanel)"/>
      <rect x="200" y="316" width="128" height="98" fill="rgba(0,0,0,0.18)" stroke="rgba(255,220,180,0.06)" stroke-width="2"/>
      <rect x="343" y="316" width="128" height="98" fill="rgba(0,0,0,0.18)" stroke="rgba(255,220,180,0.06)" stroke-width="2"/>
      <rect x="486" y="316" width="128" height="98" fill="rgba(0,0,0,0.18)" stroke="rgba(255,220,180,0.06)" stroke-width="2"/>
      <rect x="629" y="316" width="128" height="98" fill="rgba(0,0,0,0.18)" stroke="rgba(255,220,180,0.06)" stroke-width="2"/>
      <rect x="772" y="316" width="128" height="98" fill="rgba(0,0,0,0.18)" stroke="rgba(255,220,180,0.06)" stroke-width="2"/>
      <rect x="915" y="316" width="128" height="98" fill="rgba(0,0,0,0.18)" stroke="rgba(255,220,180,0.06)" stroke-width="2"/>
      <rect x="190" y="296" width="870" height="7" fill="#4a2f1d"/><rect x="190" y="296" width="870" height="2" fill="rgba(255,220,170,0.12)"/>
      <polygon points="0,410 190,300 190,430 0,540" fill="#1a100a"/><polygon points="1280,410 1060,300 1060,430 1280,540" fill="#1a100a"/>
      <polygon points="0,404 190,296 190,303 0,412" fill="#3a2416"/><polygon points="1280,404 1060,296 1060,303 1280,412" fill="#3a2416"/>
      <polygon points="0,540 190,430 1060,430 1280,540 1280,680 0,680" fill="url(#bgFloor)"/>
      <line x1="-63" y1="430" x2="-700" y2="680" stroke="rgba(0,0,0,0.38)" stroke-width="1.4"/>
      <line x1="-29.8" y1="430" x2="-636" y2="680" stroke="rgba(0,0,0,0.38)" stroke-width="1.4"/>
      <line x1="3.5" y1="430" x2="-572" y2="680" stroke="rgba(0,0,0,0.38)" stroke-width="1.4"/>
      <line x1="36.7" y1="430" x2="-508" y2="680" stroke="rgba(0,0,0,0.38)" stroke-width="1.4"/>
      <line x1="69.9" y1="430" x2="-444" y2="680" stroke="rgba(0,0,0,0.38)" stroke-width="1.4"/>
      <line x1="103.2" y1="430" x2="-380" y2="680" stroke="rgba(0,0,0,0.38)" stroke-width="1.4"/>
      <line x1="136.4" y1="430" x2="-316" y2="680" stroke="rgba(0,0,0,0.38)" stroke-width="1.4"/>
      <line x1="169.6" y1="430" x2="-252" y2="680" stroke="rgba(0,0,0,0.38)" stroke-width="1.4"/>
      <line x1="202.9" y1="430" x2="-188" y2="680" stroke="rgba(0,0,0,0.38)" stroke-width="1.4"/>
      <line x1="236.1" y1="430" x2="-124" y2="680" stroke="rgba(0,0,0,0.38)" stroke-width="1.4"/>
      <line x1="269.3" y1="430" x2="-60" y2="680" stroke="rgba(0,0,0,0.38)" stroke-width="1.4"/>
      <line x1="302.6" y1="430" x2="4" y2="680" stroke="rgba(0,0,0,0.38)" stroke-width="1.4"/>
      <line x1="335.8" y1="430" x2="68" y2="680" stroke="rgba(0,0,0,0.38)" stroke-width="1.4"/>
      <line x1="369" y1="430" x2="132" y2="680" stroke="rgba(0,0,0,0.38)" stroke-width="1.4"/>
      <line x1="402.2" y1="430" x2="196" y2="680" stroke="rgba(0,0,0,0.38)" stroke-width="1.4"/>
      <line x1="435.5" y1="430" x2="260" y2="680" stroke="rgba(0,0,0,0.38)" stroke-width="1.4"/>
      <line x1="468.7" y1="430" x2="324" y2="680" stroke="rgba(0,0,0,0.38)" stroke-width="1.4"/>
      <line x1="501.9" y1="430" x2="388" y2="680" stroke="rgba(0,0,0,0.38)" stroke-width="1.4"/>
      <line x1="535.2" y1="430" x2="452" y2="680" stroke="rgba(0,0,0,0.38)" stroke-width="1.4"/>
      <line x1="568.4" y1="430" x2="516" y2="680" stroke="rgba(0,0,0,0.38)" stroke-width="1.4"/>
      <line x1="601.6" y1="430" x2="580" y2="680" stroke="rgba(0,0,0,0.38)" stroke-width="1.4"/>
      <line x1="634.9" y1="430" x2="644" y2="680" stroke="rgba(0,0,0,0.38)" stroke-width="1.4"/>
      <line x1="668.1" y1="430" x2="708" y2="680" stroke="rgba(0,0,0,0.38)" stroke-width="1.4"/>
      <line x1="701.3" y1="430" x2="772" y2="680" stroke="rgba(0,0,0,0.38)" stroke-width="1.4"/>
      <line x1="734.6" y1="430" x2="836" y2="680" stroke="rgba(0,0,0,0.38)" stroke-width="1.4"/>
      <line x1="767.8" y1="430" x2="900" y2="680" stroke="rgba(0,0,0,0.38)" stroke-width="1.4"/>
      <line x1="801" y1="430" x2="964" y2="680" stroke="rgba(0,0,0,0.38)" stroke-width="1.4"/>
      <line x1="834.2" y1="430" x2="1028" y2="680" stroke="rgba(0,0,0,0.38)" stroke-width="1.4"/>
      <line x1="867.5" y1="430" x2="1092" y2="680" stroke="rgba(0,0,0,0.38)" stroke-width="1.4"/>
      <line x1="900.7" y1="430" x2="1156" y2="680" stroke="rgba(0,0,0,0.38)" stroke-width="1.4"/>
      <line x1="933.9" y1="430" x2="1220" y2="680" stroke="rgba(0,0,0,0.38)" stroke-width="1.4"/>
      <line x1="967.2" y1="430" x2="1284" y2="680" stroke="rgba(0,0,0,0.38)" stroke-width="1.4"/>
      <line x1="1000.4" y1="430" x2="1348" y2="680" stroke="rgba(0,0,0,0.38)" stroke-width="1.4"/>
      <line x1="1033.6" y1="430" x2="1412" y2="680" stroke="rgba(0,0,0,0.38)" stroke-width="1.4"/>
      <line x1="1066.9" y1="430" x2="1476" y2="680" stroke="rgba(0,0,0,0.38)" stroke-width="1.4"/>
      <line x1="1100.1" y1="430" x2="1540" y2="680" stroke="rgba(0,0,0,0.38)" stroke-width="1.4"/>
      <line x1="1133.3" y1="430" x2="1604" y2="680" stroke="rgba(0,0,0,0.38)" stroke-width="1.4"/>
      <line x1="1166.6" y1="430" x2="1668" y2="680" stroke="rgba(0,0,0,0.38)" stroke-width="1.4"/>
      <line x1="1199.8" y1="430" x2="1732" y2="680" stroke="rgba(0,0,0,0.38)" stroke-width="1.4"/>
      <line x1="1233" y1="430" x2="1796" y2="680" stroke="rgba(0,0,0,0.38)" stroke-width="1.4"/>
      <line x1="1266.2" y1="430" x2="1860" y2="680" stroke="rgba(0,0,0,0.38)" stroke-width="1.4"/>
      <line x1="1299.5" y1="430" x2="1924" y2="680" stroke="rgba(0,0,0,0.38)" stroke-width="1.4"/>
      <line x1="1332.7" y1="430" x2="1988" y2="680" stroke="rgba(0,0,0,0.38)" stroke-width="1.4"/>
      <line x1="0" y1="462" x2="1280" y2="462" stroke="rgba(0,0,0,0.22)" stroke-width="1"/>
      <line x1="0" y1="505" x2="1280" y2="505" stroke="rgba(0,0,0,0.22)" stroke-width="1"/>
      <line x1="0" y1="565" x2="1280" y2="565" stroke="rgba(0,0,0,0.22)" stroke-width="1"/>
      <line x1="0" y1="640" x2="1280" y2="640" stroke="rgba(0,0,0,0.22)" stroke-width="1"/>
      <polygon points="236,218 358,218 520,520 120,520" fill="url(#bgBeam)"/>
      <polygon points="230,468 1000,468 1140,662 100,662" fill="url(#bgRug)"/>
      <polygon points="248,478 982,478 1112,652 128,652" fill="none" stroke="#8a5c2c" stroke-width="3"/>
      <polygon points="268,490 962,490 1082,640 158,640" fill="none" stroke="rgba(200,150,80,0.35)" stroke-width="1.5" stroke-dasharray="10 6"/>
      <ellipse cx="620" cy="566" rx="170" ry="44" fill="rgba(0,0,0,0.18)" stroke="rgba(200,150,80,0.35)" stroke-width="2"/>
      <ellipse cx="620" cy="566" rx="95" ry="22" fill="none" stroke="rgba(200,150,80,0.25)" stroke-width="1.5"/>
      <circle cx="752" cy="566" r="3" fill="rgba(200,150,80,0.35)"/>
      <circle cx="734.3" cy="582.5" r="3" fill="rgba(200,150,80,0.35)"/>
      <circle cx="686" cy="594.6" r="3" fill="rgba(200,150,80,0.35)"/>
      <circle cx="620" cy="599" r="3" fill="rgba(200,150,80,0.35)"/>
      <circle cx="554" cy="594.6" r="3" fill="rgba(200,150,80,0.35)"/>
      <circle cx="505.7" cy="582.5" r="3" fill="rgba(200,150,80,0.35)"/>
      <circle cx="488" cy="566" r="3" fill="rgba(200,150,80,0.35)"/>
      <circle cx="505.7" cy="549.5" r="3" fill="rgba(200,150,80,0.35)"/>
      <circle cx="554" cy="537.4" r="3" fill="rgba(200,150,80,0.35)"/>
      <circle cx="620" cy="533" r="3" fill="rgba(200,150,80,0.35)"/>
      <circle cx="686" cy="537.4" r="3" fill="rgba(200,150,80,0.35)"/>
      <circle cx="734.3" cy="549.5" r="3" fill="rgba(200,150,80,0.35)"/>
      <rect x="198" y="46" width="196" height="5" rx="2" fill="url(#bgBrass)"/>
      <path d="M202,50 L238,50 L244,300 Q220.0,310 198,300 Z" fill="url(#bgCurtain)"/>
      <line x1="211" y1="54" x2="213" y2="298" stroke="rgba(0,0,0,0.35)" stroke-width="2"/>
      <line x1="220" y1="54" x2="222" y2="298" stroke="rgba(0,0,0,0.35)" stroke-width="2"/>
      <line x1="229" y1="54" x2="231" y2="298" stroke="rgba(0,0,0,0.35)" stroke-width="2"/>
      <path d="M352,50 L390,50 L384,300 Q371.0,310 356,300 Z" fill="url(#bgCurtain)"/>
      <line x1="361.5" y1="54" x2="359.5" y2="298" stroke="rgba(0,0,0,0.35)" stroke-width="2"/>
      <line x1="371" y1="54" x2="369" y2="298" stroke="rgba(0,0,0,0.35)" stroke-width="2"/>
      <line x1="380.5" y1="54" x2="378.5" y2="298" stroke="rgba(0,0,0,0.35)" stroke-width="2"/>
      <rect x="596" y="52" width="348" height="250" fill="#140c07" stroke="#3a2617" stroke-width="7"/>
      <rect x="604" y="71" width="9" height="41" fill="#4a1d1d"/>
      <rect x="604" y="77" width="9" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="604" y="71" width="1.5" height="41" fill="rgba(255,255,255,0.06)"/>
      <rect x="614" y="63" width="7" height="49" fill="#2a1e16"/>
      <rect x="614" y="69" width="7" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="614" y="63" width="1.5" height="49" fill="rgba(255,255,255,0.06)"/>
      <rect x="621" y="74" width="8" height="38" fill="#1d3833"/>
      <rect x="621" y="80" width="8" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="621" y="74" width="1.5" height="38" fill="rgba(255,255,255,0.06)"/>
      <rect x="629" y="74" width="8" height="38" fill="#4a4030"/>
      <rect x="629" y="80" width="8" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="629" y="74" width="1.5" height="38" fill="rgba(255,255,255,0.06)"/>
      <rect x="638" y="74" width="7" height="38" fill="#4a1d1d"/>
      <rect x="638" y="80" width="7" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="638" y="74" width="1.5" height="38" fill="rgba(255,255,255,0.06)"/>
      <rect x="645" y="69" width="9" height="43" fill="#1d3833"/>
      <rect x="645" y="75" width="9" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="645" y="69" width="1.5" height="43" fill="rgba(255,255,255,0.06)"/>
      <rect x="655" y="76" width="9" height="36" fill="#4a4030"/>
      <rect x="655" y="82" width="9" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="655" y="76" width="1.5" height="36" fill="rgba(255,255,255,0.06)"/>
      <rect x="664" y="66" width="15" height="46" fill="#1d3833"/>
      <rect x="664" y="72" width="15" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="664" y="66" width="1.5" height="46" fill="rgba(255,255,255,0.06)"/>
      <rect x="680" y="71" width="15" height="41" fill="#6a5a3c"/>
      <rect x="680" y="77" width="15" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="680" y="71" width="1.5" height="41" fill="rgba(255,255,255,0.06)"/>
      <rect x="695" y="65" width="10" height="47" fill="#2c2948"/>
      <rect x="695" y="71" width="10" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="695" y="65" width="1.5" height="47" fill="rgba(255,255,255,0.06)"/>
      <rect x="705" y="69" width="11" height="43" fill="#552a1a"/>
      <rect x="705" y="75" width="11" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="705" y="69" width="1.5" height="43" fill="rgba(255,255,255,0.06)"/>
      <rect x="717" y="76" width="8" height="36" fill="#2a1e16"/>
      <rect x="717" y="82" width="8" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="717" y="76" width="1.5" height="36" fill="rgba(255,255,255,0.06)"/>
      <rect x="725" y="71" width="14" height="41" fill="#4a1d1d"/>
      <rect x="725" y="77" width="14" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="725" y="71" width="1.5" height="41" fill="rgba(255,255,255,0.06)"/>
      <rect x="739" y="72" width="12" height="40" fill="#6a5a3c"/>
      <rect x="739" y="78" width="12" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="739" y="72" width="1.5" height="40" fill="rgba(255,255,255,0.06)"/>
      <rect x="752" y="64" width="8" height="48" fill="#1d3833"/>
      <rect x="752" y="70" width="8" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="752" y="64" width="1.5" height="48" fill="rgba(255,255,255,0.06)"/>
      <rect x="760" y="77" width="8" height="35" fill="#3a281b"/>
      <rect x="760" y="83" width="8" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="760" y="77" width="1.5" height="35" fill="rgba(255,255,255,0.06)"/>
      <rect x="769" y="66" width="11" height="46" fill="#1f2f2c"/>
      <rect x="769" y="72" width="11" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="769" y="66" width="1.5" height="46" fill="rgba(255,255,255,0.06)"/>
      <rect x="797" y="70" width="8" height="42" fill="#4a1d1d"/>
      <rect x="797" y="76" width="8" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="797" y="70" width="1.5" height="42" fill="rgba(255,255,255,0.06)"/>
      <rect x="805" y="71" width="10" height="41" fill="#1f2f2c"/>
      <rect x="805" y="77" width="10" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="805" y="71" width="1.5" height="41" fill="rgba(255,255,255,0.06)"/>
      <rect x="815" y="71" width="14" height="41" fill="#2a1e16"/>
      <rect x="815" y="77" width="14" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="815" y="71" width="1.5" height="41" fill="rgba(255,255,255,0.06)"/>
      <rect x="829" y="73" width="15" height="39" fill="#1f2f2c"/>
      <rect x="829" y="79" width="15" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="829" y="73" width="1.5" height="39" fill="rgba(255,255,255,0.06)"/>
      <rect x="845" y="75" width="10" height="37" fill="#1d3833"/>
      <rect x="845" y="81" width="10" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="845" y="75" width="1.5" height="37" fill="rgba(255,255,255,0.06)"/>
      <rect x="855" y="70" width="7" height="42" fill="#4a4030"/>
      <rect x="855" y="76" width="7" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="855" y="70" width="1.5" height="42" fill="rgba(255,255,255,0.06)"/>
      <rect x="878" y="75" width="12" height="37" fill="#2a1e16"/>
      <rect x="878" y="81" width="12" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="878" y="75" width="1.5" height="37" fill="rgba(255,255,255,0.06)"/>
      <rect x="891" y="70" width="7" height="42" fill="#2a1e16"/>
      <rect x="891" y="76" width="7" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="891" y="70" width="1.5" height="42" fill="rgba(255,255,255,0.06)"/>
      <rect x="898" y="67" width="14" height="45" fill="#1f2f2c"/>
      <rect x="898" y="73" width="14" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="898" y="67" width="1.5" height="45" fill="rgba(255,255,255,0.06)"/>
      <rect x="912" y="75" width="14" height="37" fill="#1d3833"/>
      <rect x="912" y="81" width="14" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="912" y="75" width="1.5" height="37" fill="rgba(255,255,255,0.06)"/>
      <rect x="596" y="112" width="348" height="6" fill="#3a2617"/>
      <rect x="604" y="136" width="12" height="36" fill="#1d3833"/>
      <rect x="604" y="142" width="12" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="604" y="136" width="1.5" height="36" fill="rgba(255,255,255,0.06)"/>
      <rect x="617" y="125" width="11" height="47" fill="#4a4030"/>
      <rect x="617" y="131" width="11" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="617" y="125" width="1.5" height="47" fill="rgba(255,255,255,0.06)"/>
      <rect x="628" y="122" width="14" height="50" fill="#552a1a"/>
      <rect x="628" y="128" width="14" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="628" y="122" width="1.5" height="50" fill="rgba(255,255,255,0.06)"/>
      <rect x="642" y="128" width="12" height="44" fill="#552a1a"/>
      <rect x="642" y="134" width="12" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="642" y="128" width="1.5" height="44" fill="rgba(255,255,255,0.06)"/>
      <rect x="654" y="125" width="10" height="47" fill="#2c2948"/>
      <rect x="654" y="131" width="10" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="654" y="125" width="1.5" height="47" fill="rgba(255,255,255,0.06)"/>
      <rect x="664" y="134" width="11" height="38" fill="#3a281b"/>
      <rect x="664" y="140" width="11" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="664" y="134" width="1.5" height="38" fill="rgba(255,255,255,0.06)"/>
      <rect x="675" y="126" width="10" height="46" fill="#5a4827"/>
      <rect x="675" y="132" width="10" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="675" y="126" width="1.5" height="46" fill="rgba(255,255,255,0.06)"/>
      <rect x="685" y="129" width="13" height="43" fill="#5a4827"/>
      <rect x="685" y="135" width="13" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="685" y="129" width="1.5" height="43" fill="rgba(255,255,255,0.06)"/>
      <rect x="698" y="128" width="7" height="44" fill="#552a1a"/>
      <rect x="698" y="134" width="7" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="698" y="128" width="1.5" height="44" fill="rgba(255,255,255,0.06)"/>
      <rect x="706" y="122" width="12" height="50" fill="#6a5a3c"/>
      <rect x="706" y="128" width="12" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="706" y="122" width="1.5" height="50" fill="rgba(255,255,255,0.06)"/>
      <rect x="718" y="129" width="8" height="43" fill="#552a1a"/>
      <rect x="718" y="135" width="8" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="718" y="129" width="1.5" height="43" fill="rgba(255,255,255,0.06)"/>
      <rect x="726" y="121" width="7" height="51" fill="#6a5a3c"/>
      <rect x="726" y="127" width="7" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="726" y="121" width="1.5" height="51" fill="rgba(255,255,255,0.06)"/>
      <rect x="733" y="124" width="8" height="48" fill="#5a4827"/>
      <rect x="733" y="130" width="8" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="733" y="124" width="1.5" height="48" fill="rgba(255,255,255,0.06)"/>
      <rect x="741" y="134" width="12" height="38" fill="#1f2f2c"/>
      <rect x="741" y="140" width="12" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="741" y="134" width="1.5" height="38" fill="rgba(255,255,255,0.06)"/>
      <rect x="754" y="131" width="9" height="41" fill="#2c2948" transform="rotate(12 763 172)"/>
      <rect x="771" y="132" width="14" height="40" fill="#4a4030"/>
      <rect x="771" y="138" width="14" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="771" y="132" width="1.5" height="40" fill="rgba(255,255,255,0.06)"/>
      <rect x="785" y="132" width="12" height="40" fill="#2a1e16"/>
      <rect x="785" y="138" width="12" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="785" y="132" width="1.5" height="40" fill="rgba(255,255,255,0.06)"/>
      <rect x="818" y="132" width="15" height="40" fill="#1f2f2c"/>
      <rect x="818" y="138" width="15" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="818" y="132" width="1.5" height="40" fill="rgba(255,255,255,0.06)"/>
      <rect x="833" y="136" width="10" height="36" fill="#3a281b"/>
      <rect x="833" y="142" width="10" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="833" y="136" width="1.5" height="36" fill="rgba(255,255,255,0.06)"/>
      <rect x="844" y="128" width="12" height="44" fill="#2a1e16"/>
      <rect x="844" y="134" width="12" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="844" y="128" width="1.5" height="44" fill="rgba(255,255,255,0.06)"/>
      <rect x="877" y="123" width="14" height="49" fill="#2a1e16"/>
      <rect x="877" y="129" width="14" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="877" y="123" width="1.5" height="49" fill="rgba(255,255,255,0.06)"/>
      <rect x="891" y="122" width="7" height="50" fill="#2c2948"/>
      <rect x="891" y="128" width="7" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="891" y="122" width="1.5" height="50" fill="rgba(255,255,255,0.06)"/>
      <rect x="898" y="133" width="14" height="39" fill="#2a1e16"/>
      <rect x="898" y="139" width="14" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="898" y="133" width="1.5" height="39" fill="rgba(255,255,255,0.06)"/>
      <rect x="913" y="121" width="15" height="51" fill="#1d3833"/>
      <rect x="913" y="127" width="15" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="913" y="121" width="1.5" height="51" fill="rgba(255,255,255,0.06)"/>
      <rect x="596" y="172" width="348" height="6" fill="#3a2617"/>
      <rect x="604" y="182" width="15" height="50" fill="#2a1e16" transform="rotate(12 619 232)"/>
      <rect x="627" y="182" width="8" height="50" fill="#6a5a3c"/>
      <rect x="627" y="188" width="8" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="627" y="182" width="1.5" height="50" fill="rgba(255,255,255,0.06)"/>
      <rect x="636" y="188" width="10" height="44" fill="#552a1a"/>
      <rect x="636" y="194" width="10" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="636" y="188" width="1.5" height="44" fill="rgba(255,255,255,0.06)"/>
      <rect x="646" y="188" width="10" height="44" fill="#2a1e16"/>
      <rect x="646" y="194" width="10" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="646" y="188" width="1.5" height="44" fill="rgba(255,255,255,0.06)"/>
      <rect x="656" y="183" width="9" height="49" fill="#1d3833"/>
      <rect x="656" y="189" width="9" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="656" y="183" width="1.5" height="49" fill="rgba(255,255,255,0.06)"/>
      <rect x="665" y="183" width="10" height="49" fill="#1d3833"/>
      <rect x="665" y="189" width="10" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="665" y="183" width="1.5" height="49" fill="rgba(255,255,255,0.06)"/>
      <rect x="675" y="185" width="9" height="47" fill="#2c2948"/>
      <rect x="675" y="191" width="9" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="675" y="185" width="1.5" height="47" fill="rgba(255,255,255,0.06)"/>
      <rect x="684" y="193" width="10" height="39" fill="#1f2f2c"/>
      <rect x="684" y="199" width="10" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="684" y="193" width="1.5" height="39" fill="rgba(255,255,255,0.06)"/>
      <rect x="694" y="191" width="10" height="41" fill="#1f2f2c"/>
      <rect x="694" y="197" width="10" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="694" y="191" width="1.5" height="41" fill="rgba(255,255,255,0.06)"/>
      <rect x="704" y="185" width="10" height="47" fill="#6a5a3c"/>
      <rect x="704" y="191" width="10" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="704" y="185" width="1.5" height="47" fill="rgba(255,255,255,0.06)"/>
      <rect x="732" y="184" width="7" height="48" fill="#6a5a3c"/>
      <rect x="732" y="190" width="7" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="732" y="184" width="1.5" height="48" fill="rgba(255,255,255,0.06)"/>
      <rect x="739" y="193" width="8" height="39" fill="#5a4827"/>
      <rect x="739" y="199" width="8" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="739" y="193" width="1.5" height="39" fill="rgba(255,255,255,0.06)"/>
      <rect x="747" y="195" width="11" height="37" fill="#2c2948"/>
      <rect x="747" y="201" width="11" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="747" y="195" width="1.5" height="37" fill="rgba(255,255,255,0.06)"/>
      <rect x="758" y="184" width="11" height="48" fill="#2c2948"/>
      <rect x="758" y="190" width="11" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="758" y="184" width="1.5" height="48" fill="rgba(255,255,255,0.06)"/>
      <rect x="770" y="194" width="12" height="38" fill="#3a281b"/>
      <rect x="770" y="200" width="12" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="770" y="194" width="1.5" height="38" fill="rgba(255,255,255,0.06)"/>
      <rect x="783" y="188" width="8" height="44" fill="#4a1d1d"/>
      <rect x="783" y="194" width="8" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="783" y="188" width="1.5" height="44" fill="rgba(255,255,255,0.06)"/>
      <rect x="791" y="194" width="10" height="38" fill="#3a281b"/>
      <rect x="791" y="200" width="10" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="791" y="194" width="1.5" height="38" fill="rgba(255,255,255,0.06)"/>
      <rect x="819" y="192" width="11" height="40" fill="#4a1d1d"/>
      <rect x="819" y="198" width="11" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="819" y="192" width="1.5" height="40" fill="rgba(255,255,255,0.06)"/>
      <rect x="830" y="188" width="9" height="44" fill="#4a1d1d"/>
      <rect x="830" y="194" width="9" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="830" y="188" width="1.5" height="44" fill="rgba(255,255,255,0.06)"/>
      <rect x="839" y="190" width="15" height="42" fill="#3a281b"/>
      <rect x="839" y="196" width="15" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="839" y="190" width="1.5" height="42" fill="rgba(255,255,255,0.06)"/>
      <rect x="855" y="196" width="12" height="36" fill="#3a281b" transform="rotate(12 867 232)"/>
      <rect x="893" y="181" width="10" height="51" fill="#5a4827"/>
      <rect x="893" y="187" width="10" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="893" y="181" width="1.5" height="51" fill="rgba(255,255,255,0.06)"/>
      <rect x="903" y="181" width="13" height="51" fill="#2a1e16"/>
      <rect x="903" y="187" width="13" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="903" y="181" width="1.5" height="51" fill="rgba(255,255,255,0.06)"/>
      <rect x="916" y="190" width="11" height="42" fill="#5a4827"/>
      <rect x="916" y="196" width="11" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="916" y="190" width="1.5" height="42" fill="rgba(255,255,255,0.06)"/>
      <rect x="596" y="232" width="348" height="6" fill="#3a2617"/>
      <rect x="604" y="253" width="7" height="43" fill="#4a1d1d"/>
      <rect x="604" y="259" width="7" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="604" y="253" width="1.5" height="43" fill="rgba(255,255,255,0.06)"/>
      <rect x="612" y="252" width="13" height="44" fill="#4a1d1d"/>
      <rect x="612" y="258" width="13" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="612" y="252" width="1.5" height="44" fill="rgba(255,255,255,0.06)"/>
      <rect x="625" y="250" width="11" height="46" fill="#3a281b" transform="rotate(12 636 296)"/>
      <rect x="644" y="243" width="11" height="53" fill="#4a1d1d"/>
      <rect x="644" y="249" width="11" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="644" y="243" width="1.5" height="53" fill="rgba(255,255,255,0.06)"/>
      <rect x="655" y="247" width="15" height="49" fill="#5a4827" transform="rotate(12 670 296)"/>
      <rect x="678" y="246" width="10" height="50" fill="#2c2948" transform="rotate(12 688 296)"/>
      <rect x="696" y="249" width="14" height="47" fill="#2a1e16"/>
      <rect x="696" y="255" width="14" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="696" y="249" width="1.5" height="47" fill="rgba(255,255,255,0.06)"/>
      <rect x="710" y="255" width="7" height="41" fill="#3a281b"/>
      <rect x="710" y="261" width="7" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="710" y="255" width="1.5" height="41" fill="rgba(255,255,255,0.06)"/>
      <rect x="717" y="245" width="7" height="51" fill="#4a1d1d"/>
      <rect x="717" y="251" width="7" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="717" y="245" width="1.5" height="51" fill="rgba(255,255,255,0.06)"/>
      <rect x="725" y="253" width="15" height="43" fill="#4a4030"/>
      <rect x="725" y="259" width="15" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="725" y="253" width="1.5" height="43" fill="rgba(255,255,255,0.06)"/>
      <rect x="740" y="253" width="14" height="43" fill="#3a281b"/>
      <rect x="740" y="259" width="14" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="740" y="253" width="1.5" height="43" fill="rgba(255,255,255,0.06)"/>
      <rect x="755" y="244" width="15" height="52" fill="#2a1e16"/>
      <rect x="755" y="250" width="15" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="755" y="244" width="1.5" height="52" fill="rgba(255,255,255,0.06)"/>
      <rect x="771" y="250" width="7" height="46" fill="#1d3833" transform="rotate(12 778 296)"/>
      <rect x="786" y="254" width="12" height="42" fill="#1f2f2c"/>
      <rect x="786" y="260" width="12" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="786" y="254" width="1.5" height="42" fill="rgba(255,255,255,0.06)"/>
      <rect x="809" y="242" width="10" height="54" fill="#3a281b" transform="rotate(12 819 296)"/>
      <rect x="827" y="255" width="15" height="41" fill="#2a1e16"/>
      <rect x="827" y="261" width="15" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="827" y="255" width="1.5" height="41" fill="rgba(255,255,255,0.06)"/>
      <rect x="843" y="249" width="8" height="47" fill="#5a4827"/>
      <rect x="843" y="255" width="8" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="843" y="249" width="1.5" height="47" fill="rgba(255,255,255,0.06)"/>
      <rect x="851" y="242" width="14" height="54" fill="#1f2f2c"/>
      <rect x="851" y="248" width="14" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="851" y="242" width="1.5" height="54" fill="rgba(255,255,255,0.06)"/>
      <rect x="866" y="251" width="7" height="45" fill="#1d3833"/>
      <rect x="866" y="257" width="7" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="866" y="251" width="1.5" height="45" fill="rgba(255,255,255,0.06)"/>
      <rect x="873" y="253" width="11" height="43" fill="#4a1d1d"/>
      <rect x="873" y="259" width="11" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="873" y="253" width="1.5" height="43" fill="rgba(255,255,255,0.06)"/>
      <rect x="884" y="251" width="8" height="45" fill="#552a1a"/>
      <rect x="884" y="257" width="8" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="884" y="251" width="1.5" height="45" fill="rgba(255,255,255,0.06)"/>
      <rect x="893" y="243" width="14" height="53" fill="#1d3833"/>
      <rect x="893" y="249" width="14" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="893" y="243" width="1.5" height="53" fill="rgba(255,255,255,0.06)"/>
      <rect x="908" y="242" width="8" height="54" fill="#4a1d1d"/>
      <rect x="908" y="248" width="8" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="908" y="242" width="1.5" height="54" fill="rgba(255,255,255,0.06)"/>
      <rect x="916" y="249" width="14" height="47" fill="#1f2f2c"/>
      <rect x="916" y="255" width="14" height="2" fill="rgba(220,180,110,0.28)"/>
      <rect x="916" y="249" width="1.5" height="47" fill="rgba(255,255,255,0.06)"/>
      <rect x="596" y="296" width="348" height="6" fill="#3a2617"/>
      <polygon points="952,192 1136,186 1142,316 948,316" fill="#1c120b" stroke="#3a2617" stroke-width="3"/>
      <rect x="960" y="206" width="84" height="98" fill="rgba(0,0,0,0.2)" stroke="rgba(255,220,180,0.07)"/><rect x="1052" y="204" width="80" height="100" fill="rgba(0,0,0,0.2)" stroke="rgba(255,220,180,0.07)"/>
      <circle cx="1038" cy="256" r="2.5" fill="url(#bgBrass)"/><circle cx="1058" cy="256" r="2.5" fill="url(#bgBrass)"/>
      <rect x="1112" y="328" width="26" height="150" rx="4" fill="#24160e"/><rect x="1118" y="340" width="14" height="120" fill="#3a1418"/>
      <polygon points="962,476 1150,476 1172,506 940,506" fill="#4a1418" stroke="#24160e" stroke-width="2"/>
      <rect x="940" y="506" width="232" height="12" fill="#24160e"/>
      <rect x="952" y="518" width="8" height="78" fill="#1a0f09"/>
      <rect x="1158" y="518" width="8" height="78" fill="#1a0f09"/>
      <ellipse cx="1056" cy="600" rx="120" ry="10" fill="rgba(0,0,0,0.45)"/>
      <ellipse cx="650" cy="574" rx="300" ry="20" fill="rgba(0,0,0,0.55)"/>
      <polygon points="440,346 860,346 902,388 398,388" fill="url(#bgDeskTop)" stroke="#2a180e" stroke-width="2"/>
      <polygon points="398,388 902,388 902,396 398,396" fill="#7a4a2c"/>
      <rect x="398" y="396" width="504" height="172" fill="url(#bgDeskFront)"/>
      <rect x="412" y="408" width="150" height="44" rx="2" fill="#2a190f" stroke="#120a05" stroke-width="2"/>
      <rect x="420" y="414" width="134" height="32" fill="none" stroke="rgba(255,220,180,0.08)"/>
      <path d="M472,430 Q487,438 502,430" fill="none" stroke="url(#bgBrass)" stroke-width="3"/>
      <rect x="412" y="460" width="150" height="44" rx="2" fill="#2a190f" stroke="#120a05" stroke-width="2"/>
      <rect x="420" y="466" width="134" height="32" fill="none" stroke="rgba(255,220,180,0.08)"/>
      <path d="M472,482 Q487,490 502,482" fill="none" stroke="url(#bgBrass)" stroke-width="3"/>
      <rect x="412" y="512" width="150" height="44" rx="2" fill="#2a190f" stroke="#120a05" stroke-width="2"/>
      <rect x="420" y="518" width="134" height="32" fill="none" stroke="rgba(255,220,180,0.08)"/>
      <path d="M472,534 Q487,542 502,534" fill="none" stroke="url(#bgBrass)" stroke-width="3"/>
      <rect x="572" y="404" width="128" height="164" fill="#0d0805"/>
      <rect x="708" y="512" width="182" height="46" rx="2" fill="#2a190f" stroke="#120a05" stroke-width="2"/><path d="M784,534 Q799,542 814,534" fill="none" stroke="url(#bgBrass)" stroke-width="3"/>
      <ellipse cx="645" cy="362" rx="190" ry="22" fill="rgba(255,200,120,0.22)"/>
      <ellipse cx="645" cy="352" rx="22" ry="6" fill="url(#bgBrass)"/><rect x="642.5" y="318" width="5" height="34" fill="url(#bgBrass)"/>
      <ellipse cx="645" cy="330" rx="60" ry="16" fill="url(#bgBulb)"/>
      <path d="M607,322 Q645,296 683,322 L676,330 Q645,318 614,330 Z" fill="url(#bgShade)" stroke="#0b2416" stroke-width="1.5"/>
      <path d="M618,316 Q645,302 668,314" fill="none" stroke="rgba(255,255,255,0.25)" stroke-width="1.5"/>
      <rect width="1280" height="680" fill="url(#bgLamp)"/><rect width="1280" height="680" fill="url(#bgWin)"/>
      <circle cx="734.1" cy="205" r="1" fill="rgba(255,230,180,0.3)"/>
      <circle cx="694.8" cy="208.7" r="0.7" fill="rgba(255,230,180,0.2)"/>
      <circle cx="649.3" cy="334" r="1" fill="rgba(255,230,180,0.2)"/>
      <circle cx="803" cy="293.1" r="1" fill="rgba(255,230,180,0.3)"/>
      <circle cx="621.5" cy="229" r="0.7" fill="rgba(255,230,180,0.2)"/>
      <circle cx="590.3" cy="221" r="1" fill="rgba(255,230,180,0.3)"/>
      <circle cx="546.6" cy="152.5" r="1.3" fill="rgba(255,230,180,0.2)"/>
      <circle cx="502.1" cy="231.9" r="1.5" fill="rgba(255,230,180,0.1)"/>
      <circle cx="794.6" cy="308.7" r="1.5" fill="rgba(255,230,180,0.2)"/>
      <circle cx="497.5" cy="289" r="1.2" fill="rgba(255,230,180,0.2)"/>
      <circle cx="810.2" cy="241.6" r="0.9" fill="rgba(255,230,180,0.3)"/>
      <circle cx="746.9" cy="239.8" r="0.6" fill="rgba(255,230,180,0.3)"/>
      <circle cx="616" cy="333.9" r="1.2" fill="rgba(255,230,180,0.2)"/>
      <circle cx="507.4" cy="346" r="1" fill="rgba(255,230,180,0.3)"/>
      <circle cx="527.1" cy="332.6" r="1.1" fill="rgba(255,230,180,0.3)"/>
      <circle cx="667" cy="185.9" r="1" fill="rgba(255,230,180,0.2)"/>
      <circle cx="567" cy="305.1" r="1.3" fill="rgba(255,230,180,0.2)"/>
      <circle cx="561.1" cy="251.5" r="1.3" fill="rgba(255,230,180,0.1)"/>
      <circle cx="698.7" cy="165.8" r="1.1" fill="rgba(255,230,180,0.3)"/>
      <circle cx="667.1" cy="245.1" r="0.9" fill="rgba(255,230,180,0.3)"/>
      <circle cx="625.3" cy="265" r="0.8" fill="rgba(255,230,180,0.2)"/>
      <circle cx="669" cy="217.1" r="1" fill="rgba(255,230,180,0.3)"/>
      <circle cx="548.7" cy="154.2" r="1.5" fill="rgba(255,230,180,0.2)"/>
      <circle cx="733.6" cy="194.1" r="0.9" fill="rgba(255,230,180,0.3)"/>
      <circle cx="649.4" cy="270.6" r="1" fill="rgba(255,230,180,0.3)"/>
      <circle cx="659.9" cy="316" r="1.4" fill="rgba(255,230,180,0.1)"/>
      </svg>
  `,
  radio_studio: `
      <svg class="crime-scene-bg-svg" viewBox="0 0 1280 680" preserveAspectRatio="xMidYMid slice">
      <defs>
<linearGradient id="rsWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c2226"/><stop offset="1" stop-color="#11161a"/></linearGradient>
<pattern id="rsFoam" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="40" height="40" fill="#1a2024"/><path d="M0 0L20 10L40 0V40L20 30L0 40Z" fill="#20272c"/><path d="M0 0L20 10L40 0" stroke="rgba(0,0,0,0.45)" stroke-width="1" fill="none"/><path d="M20 10V30" stroke="rgba(255,255,255,0.03)" stroke-width="1"/></pattern>
<linearGradient id="rsSide" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0a0d0f"/><stop offset="1" stop-color="#161c20"/></linearGradient>
<linearGradient id="rsSideR" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#0a0d0f"/><stop offset="1" stop-color="#161c20"/></linearGradient>
<linearGradient id="rsGlass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0d1a1c"/><stop offset="1" stop-color="#081012"/></linearGradient>
<linearGradient id="rsFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b1f24"/><stop offset="1" stop-color="#08090b"/></linearGradient>
<linearGradient id="rsDeskTop" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a3f45"/><stop offset="1" stop-color="#565c63"/></linearGradient>
<linearGradient id="rsDeskFront" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2016"/><stop offset="1" stop-color="#140f0a"/></linearGradient>
<linearGradient id="rsMetal" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9aa1a8"/><stop offset="1" stop-color="#3c4249"/></linearGradient>
<radialGradient id="rsOnAirGlow" cx="760" cy="62" r="260" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="rgba(255,60,60,0.28)"/><stop offset="1" stop-color="rgba(0,0,0,0)"/></radialGradient>
<radialGradient id="rsLamp" cx="560" cy="360" r="420" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="rgba(255,210,140,0.26)"/><stop offset="1" stop-color="rgba(0,0,0,0)"/></radialGradient>
<radialGradient id="rsScreen" cx="900" cy="200" r="300" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="rgba(90,200,220,0.14)"/><stop offset="1" stop-color="rgba(0,0,0,0)"/></radialGradient>
</defs>
      <rect width="1280" height="680" fill="#07090b"/>
      <polygon points="0,0 1280,0 1110,36 170,36" fill="#0b0e10"/>
      <rect x="170" y="36" width="940" height="8" fill="#15191c"/>
      <rect x="240" y="38" width="44" height="6" rx="2" fill="#2a3035"/>
      <rect x="400" y="38" width="44" height="6" rx="2" fill="#2a3035"/>
      <rect x="560" y="38" width="44" height="6" rx="2" fill="#2a3035"/>
      <rect x="720" y="38" width="44" height="6" rx="2" fill="#2a3035"/>
      <rect x="880" y="38" width="44" height="6" rx="2" fill="#2a3035"/>
      <rect x="1040" y="38" width="44" height="6" rx="2" fill="#2a3035"/>
      <rect x="170" y="44" width="940" height="356" fill="url(#rsFoam)"/>
      <polygon points="0,0 170,36 170,400 0,520" fill="url(#rsSide)"/>
      <polygon points="1280,0 1110,36 1110,400 1280,520" fill="url(#rsSideR)"/>
      <polygon points="0,0 170,36 170,400 0,520" fill="url(#rsFoam)" opacity="0.35"/>
      <rect x="472" y="96" width="600" height="214" rx="4" fill="#2a3034"/>
      <rect x="482" y="106" width="580" height="194" fill="url(#rsGlass)"/>
      <rect x="500" y="210" width="544" height="90" fill="#0b1214"/>
      <rect x="512" y="222" width="30" height="14" rx="2" fill="#141c1f"/>
      <circle cx="518" cy="229" r="1.8" fill="#4fb3a1"/>
      <circle cx="527" cy="229" r="1.8" fill="#2a3a3a"/>
      <circle cx="536" cy="229" r="1.8" fill="#4fb3a1"/>
      <rect x="550" y="222" width="30" height="14" rx="2" fill="#141c1f"/>
      <circle cx="556" cy="229" r="1.8" fill="#4fb3a1"/>
      <circle cx="565" cy="229" r="1.8" fill="#2a3a3a"/>
      <circle cx="574" cy="229" r="1.8" fill="#2a3a3a"/>
      <rect x="588" y="222" width="30" height="14" rx="2" fill="#141c1f"/>
      <circle cx="594" cy="229" r="1.8" fill="#e8b923"/>
      <circle cx="603" cy="229" r="1.8" fill="#e8b923"/>
      <circle cx="612" cy="229" r="1.8" fill="#2a3a3a"/>
      <rect x="626" y="222" width="30" height="14" rx="2" fill="#141c1f"/>
      <circle cx="632" cy="229" r="1.8" fill="#4fb3a1"/>
      <circle cx="641" cy="229" r="1.8" fill="#2a3a3a"/>
      <circle cx="650" cy="229" r="1.8" fill="#e8b923"/>
      <rect x="664" y="222" width="30" height="14" rx="2" fill="#141c1f"/>
      <circle cx="670" cy="229" r="1.8" fill="#3fe39a"/>
      <circle cx="679" cy="229" r="1.8" fill="#4fb3a1"/>
      <circle cx="688" cy="229" r="1.8" fill="#ff5a5a"/>
      <rect x="702" y="222" width="30" height="14" rx="2" fill="#141c1f"/>
      <circle cx="708" cy="229" r="1.8" fill="#e8b923"/>
      <circle cx="717" cy="229" r="1.8" fill="#3fe39a"/>
      <circle cx="726" cy="229" r="1.8" fill="#2a3a3a"/>
      <rect x="740" y="222" width="30" height="14" rx="2" fill="#141c1f"/>
      <circle cx="746" cy="229" r="1.8" fill="#3fe39a"/>
      <circle cx="755" cy="229" r="1.8" fill="#2a3a3a"/>
      <circle cx="764" cy="229" r="1.8" fill="#4fb3a1"/>
      <rect x="778" y="222" width="30" height="14" rx="2" fill="#141c1f"/>
      <circle cx="784" cy="229" r="1.8" fill="#4fb3a1"/>
      <circle cx="793" cy="229" r="1.8" fill="#2a3a3a"/>
      <circle cx="802" cy="229" r="1.8" fill="#e8b923"/>
      <rect x="816" y="222" width="30" height="14" rx="2" fill="#141c1f"/>
      <circle cx="822" cy="229" r="1.8" fill="#2a3a3a"/>
      <circle cx="831" cy="229" r="1.8" fill="#3fe39a"/>
      <circle cx="840" cy="229" r="1.8" fill="#2a3a3a"/>
      <rect x="854" y="222" width="30" height="14" rx="2" fill="#141c1f"/>
      <circle cx="860" cy="229" r="1.8" fill="#3fe39a"/>
      <circle cx="869" cy="229" r="1.8" fill="#3fe39a"/>
      <circle cx="878" cy="229" r="1.8" fill="#3fe39a"/>
      <rect x="892" y="222" width="30" height="14" rx="2" fill="#141c1f"/>
      <circle cx="898" cy="229" r="1.8" fill="#e8b923"/>
      <circle cx="907" cy="229" r="1.8" fill="#e8b923"/>
      <circle cx="916" cy="229" r="1.8" fill="#2a3a3a"/>
      <rect x="930" y="222" width="30" height="14" rx="2" fill="#141c1f"/>
      <circle cx="936" cy="229" r="1.8" fill="#3fe39a"/>
      <circle cx="945" cy="229" r="1.8" fill="#4fb3a1"/>
      <circle cx="954" cy="229" r="1.8" fill="#ff5a5a"/>
      <rect x="968" y="222" width="30" height="14" rx="2" fill="#141c1f"/>
      <circle cx="974" cy="229" r="1.8" fill="#4fb3a1"/>
      <circle cx="983" cy="229" r="1.8" fill="#2a3a3a"/>
      <circle cx="992" cy="229" r="1.8" fill="#e8b923"/>
      <rect x="1006" y="222" width="30" height="14" rx="2" fill="#141c1f"/>
      <circle cx="1012" cy="229" r="1.8" fill="#2a3a3a"/>
      <circle cx="1021" cy="229" r="1.8" fill="#e8b923"/>
      <circle cx="1030" cy="229" r="1.8" fill="#ff5a5a"/>
      <rect x="520" y="244" width="70" height="40" rx="2" fill="#0f1a1d" stroke="#1f2b2e"/>
      <rect x="528" y="259" width="6" height="21" fill="rgba(79,179,161,0.55)"/>
      <rect x="540" y="274" width="6" height="6" fill="rgba(79,179,161,0.55)"/>
      <rect x="552" y="253" width="6" height="27" fill="rgba(79,179,161,0.55)"/>
      <rect x="564" y="272" width="6" height="8" fill="rgba(79,179,161,0.55)"/>
      <rect x="576" y="260" width="6" height="20" fill="rgba(79,179,161,0.55)"/>
      <rect x="610" y="244" width="70" height="40" rx="2" fill="#0f1a1d" stroke="#1f2b2e"/>
      <rect x="618" y="254" width="6" height="26" fill="rgba(79,179,161,0.55)"/>
      <rect x="630" y="266" width="6" height="14" fill="rgba(79,179,161,0.55)"/>
      <rect x="642" y="261" width="6" height="19" fill="rgba(79,179,161,0.55)"/>
      <rect x="654" y="257" width="6" height="23" fill="rgba(79,179,161,0.55)"/>
      <rect x="666" y="272" width="6" height="8" fill="rgba(79,179,161,0.55)"/>
      <rect x="700" y="244" width="70" height="40" rx="2" fill="#0f1a1d" stroke="#1f2b2e"/>
      <rect x="708" y="252" width="6" height="28" fill="rgba(79,179,161,0.55)"/>
      <rect x="720" y="266" width="6" height="14" fill="rgba(79,179,161,0.55)"/>
      <rect x="732" y="264" width="6" height="16" fill="rgba(79,179,161,0.55)"/>
      <rect x="744" y="250" width="6" height="30" fill="rgba(79,179,161,0.55)"/>
      <rect x="756" y="267" width="6" height="13" fill="rgba(79,179,161,0.55)"/>
      <rect x="790" y="244" width="70" height="40" rx="2" fill="#0f1a1d" stroke="#1f2b2e"/>
      <rect x="798" y="258" width="6" height="22" fill="rgba(79,179,161,0.55)"/>
      <rect x="810" y="265" width="6" height="15" fill="rgba(79,179,161,0.55)"/>
      <rect x="822" y="274" width="6" height="6" fill="rgba(79,179,161,0.55)"/>
      <rect x="834" y="272" width="6" height="8" fill="rgba(79,179,161,0.55)"/>
      <rect x="846" y="256" width="6" height="24" fill="rgba(79,179,161,0.55)"/>
      <rect x="880" y="244" width="70" height="40" rx="2" fill="#0f1a1d" stroke="#1f2b2e"/>
      <rect x="888" y="250" width="6" height="30" fill="rgba(79,179,161,0.55)"/>
      <rect x="900" y="271" width="6" height="9" fill="rgba(79,179,161,0.55)"/>
      <rect x="912" y="262" width="6" height="18" fill="rgba(79,179,161,0.55)"/>
      <rect x="924" y="271" width="6" height="9" fill="rgba(79,179,161,0.55)"/>
      <rect x="936" y="265" width="6" height="15" fill="rgba(79,179,161,0.55)"/>
      <rect x="970" y="244" width="70" height="40" rx="2" fill="#0f1a1d" stroke="#1f2b2e"/>
      <rect x="978" y="262" width="6" height="18" fill="rgba(79,179,161,0.55)"/>
      <rect x="990" y="272" width="6" height="8" fill="rgba(79,179,161,0.55)"/>
      <rect x="1002" y="274" width="6" height="6" fill="rgba(79,179,161,0.55)"/>
      <rect x="1014" y="253" width="6" height="27" fill="rgba(79,179,161,0.55)"/>
      <rect x="1026" y="274" width="6" height="6" fill="rgba(79,179,161,0.55)"/>
      <rect x="560" y="140" width="130" height="66" rx="3" fill="#0c1416" stroke="#22302f"/><rect x="566" y="146" width="118" height="54" fill="rgba(90,200,220,0.18)"/>
      <path d="M570 190 L590 176 L606 184 L626 160 L646 172 L668 154 L680 166" stroke="rgba(150,230,240,0.7)" stroke-width="1.5" fill="none"/>
      <rect x="860" y="140" width="150" height="66" rx="3" fill="#0c1416" stroke="#22302f"/><rect x="866" y="146" width="138" height="54" fill="rgba(90,200,220,0.14)"/>
      <rect x="874" y="152" width="67" height="3" fill="rgba(150,230,240,0.45)"/>
      <rect x="874" y="160" width="66" height="3" fill="rgba(150,230,240,0.45)"/>
      <rect x="874" y="168" width="46" height="3" fill="rgba(150,230,240,0.45)"/>
      <rect x="874" y="176" width="100" height="3" fill="rgba(150,230,240,0.45)"/>
      <rect x="874" y="184" width="88" height="3" fill="rgba(150,230,240,0.45)"/>
      <rect x="874" y="192" width="90" height="3" fill="rgba(150,230,240,0.45)"/>
      <path d="M760 300 Q760 236 800 232 Q840 236 840 300 Z" fill="#0a0f10"/>
      <polygon points="500,106 590,106 520,300 482,300 482,170" fill="rgba(255,255,255,0.05)"/>
      <polygon points="640,106 680,106 600,300 566,300" fill="rgba(255,255,255,0.03)"/>
      <rect x="472" y="306" width="600" height="6" fill="#3a4044"/>
      <rect x="700" y="50" width="120" height="34" rx="4" fill="#2a0a0a" stroke="#000" stroke-width="2"/>
      <rect x="706" y="56" width="108" height="22" rx="2" fill="#d42a2a"/>
      <text x="760" y="72" font-family="Arial Black, Arial, sans-serif" font-size="15" font-weight="900" fill="#ffe2e2" text-anchor="middle" letter-spacing="2">ON AIR</text>
      <rect width="1280" height="680" fill="url(#rsOnAirGlow)"/>
      <rect x="250" y="70" width="120" height="40" rx="4" fill="#0c0e0f" stroke="#2a3035"/>
      <text x="310" y="98" font-family="monospace" font-size="22" font-weight="700" fill="#ff4a4a" text-anchor="middle">23:30</text>
      <rect x="300" y="150" width="92" height="124" fill="#2a1a2e" stroke="#0b0b0b" stroke-width="3" transform="rotate(-2 346 212)"/>
      <circle cx="346" cy="196" r="22" fill="#e8b923" opacity="0.85" transform="rotate(-2 346 212)"/>
      <rect x="314" y="236" width="64" height="5" fill="#d9c9e6" transform="rotate(-2 346 212)"/><rect x="322" y="246" width="48" height="4" fill="#9a88aa" transform="rotate(-2 346 212)"/>
      <polygon points="0,520 170,400 1110,400 1280,520 1280,680 0,680" fill="url(#rsFloor)"/>
      <line x1="-39.2" y1="400" x2="-800" y2="680" stroke="rgba(0,0,0,0.35)" stroke-width="1.2"/>
      <line x1="3.2" y1="400" x2="-710" y2="680" stroke="rgba(0,0,0,0.35)" stroke-width="1.2"/>
      <line x1="45.7" y1="400" x2="-620" y2="680" stroke="rgba(0,0,0,0.35)" stroke-width="1.2"/>
      <line x1="88.1" y1="400" x2="-530" y2="680" stroke="rgba(0,0,0,0.35)" stroke-width="1.2"/>
      <line x1="130.6" y1="400" x2="-440" y2="680" stroke="rgba(0,0,0,0.35)" stroke-width="1.2"/>
      <line x1="173" y1="400" x2="-350" y2="680" stroke="rgba(0,0,0,0.35)" stroke-width="1.2"/>
      <line x1="215.5" y1="400" x2="-260" y2="680" stroke="rgba(0,0,0,0.35)" stroke-width="1.2"/>
      <line x1="257.9" y1="400" x2="-170" y2="680" stroke="rgba(0,0,0,0.35)" stroke-width="1.2"/>
      <line x1="300.4" y1="400" x2="-80" y2="680" stroke="rgba(0,0,0,0.35)" stroke-width="1.2"/>
      <line x1="342.8" y1="400" x2="10" y2="680" stroke="rgba(0,0,0,0.35)" stroke-width="1.2"/>
      <line x1="385.3" y1="400" x2="100" y2="680" stroke="rgba(0,0,0,0.35)" stroke-width="1.2"/>
      <line x1="427.7" y1="400" x2="190" y2="680" stroke="rgba(0,0,0,0.35)" stroke-width="1.2"/>
      <line x1="470.2" y1="400" x2="280" y2="680" stroke="rgba(0,0,0,0.35)" stroke-width="1.2"/>
      <line x1="512.6" y1="400" x2="370" y2="680" stroke="rgba(0,0,0,0.35)" stroke-width="1.2"/>
      <line x1="555.1" y1="400" x2="460" y2="680" stroke="rgba(0,0,0,0.35)" stroke-width="1.2"/>
      <line x1="597.5" y1="400" x2="550" y2="680" stroke="rgba(0,0,0,0.35)" stroke-width="1.2"/>
      <line x1="640" y1="400" x2="640" y2="680" stroke="rgba(0,0,0,0.35)" stroke-width="1.2"/>
      <line x1="682.5" y1="400" x2="730" y2="680" stroke="rgba(0,0,0,0.35)" stroke-width="1.2"/>
      <line x1="724.9" y1="400" x2="820" y2="680" stroke="rgba(0,0,0,0.35)" stroke-width="1.2"/>
      <line x1="767.4" y1="400" x2="910" y2="680" stroke="rgba(0,0,0,0.35)" stroke-width="1.2"/>
      <line x1="809.8" y1="400" x2="1000" y2="680" stroke="rgba(0,0,0,0.35)" stroke-width="1.2"/>
      <line x1="852.3" y1="400" x2="1090" y2="680" stroke="rgba(0,0,0,0.35)" stroke-width="1.2"/>
      <line x1="894.7" y1="400" x2="1180" y2="680" stroke="rgba(0,0,0,0.35)" stroke-width="1.2"/>
      <line x1="937.2" y1="400" x2="1270" y2="680" stroke="rgba(0,0,0,0.35)" stroke-width="1.2"/>
      <line x1="979.6" y1="400" x2="1360" y2="680" stroke="rgba(0,0,0,0.35)" stroke-width="1.2"/>
      <line x1="1022.1" y1="400" x2="1450" y2="680" stroke="rgba(0,0,0,0.35)" stroke-width="1.2"/>
      <line x1="1064.5" y1="400" x2="1540" y2="680" stroke="rgba(0,0,0,0.35)" stroke-width="1.2"/>
      <line x1="1107" y1="400" x2="1630" y2="680" stroke="rgba(0,0,0,0.35)" stroke-width="1.2"/>
      <line x1="1149.4" y1="400" x2="1720" y2="680" stroke="rgba(0,0,0,0.35)" stroke-width="1.2"/>
      <line x1="1191.9" y1="400" x2="1810" y2="680" stroke="rgba(0,0,0,0.35)" stroke-width="1.2"/>
      <line x1="1234.3" y1="400" x2="1900" y2="680" stroke="rgba(0,0,0,0.35)" stroke-width="1.2"/>
      <line x1="1276.8" y1="400" x2="1990" y2="680" stroke="rgba(0,0,0,0.35)" stroke-width="1.2"/>
      <line x1="1319.2" y1="400" x2="2080" y2="680" stroke="rgba(0,0,0,0.35)" stroke-width="1.2"/>
      <line x1="0" y1="430" x2="1280" y2="430" stroke="rgba(0,0,0,0.3)" stroke-width="1"/>
      <line x1="0" y1="470" x2="1280" y2="470" stroke="rgba(0,0,0,0.3)" stroke-width="1"/>
      <line x1="0" y1="525" x2="1280" y2="525" stroke="rgba(0,0,0,0.3)" stroke-width="1"/>
      <line x1="0" y1="600" x2="1280" y2="600" stroke="rgba(0,0,0,0.3)" stroke-width="1"/>
      <path d="M520,36 L520,120 L590,250" stroke="#2a2f34" stroke-width="7" fill="none" stroke-linecap="round"/>
      <path d="M520,36 L520,120 L590,250" stroke="rgba(255,255,255,0.1)" stroke-width="2" fill="none"/>
      <rect x="574" y="250" width="32" height="60" rx="15" fill="#15181b" stroke="#000"/>
      <rect x="578" y="256" width="24" height="30" rx="11" fill="url(#rsMetal)" opacity="0.55"/>
      <line x1="579" y1="260" x2="601" y2="260" stroke="rgba(0,0,0,0.45)" stroke-width="1"/>
      <line x1="579" y1="265" x2="601" y2="265" stroke="rgba(0,0,0,0.45)" stroke-width="1"/>
      <line x1="579" y1="270" x2="601" y2="270" stroke="rgba(0,0,0,0.45)" stroke-width="1"/>
      <line x1="579" y1="275" x2="601" y2="275" stroke="rgba(0,0,0,0.45)" stroke-width="1"/>
      <line x1="579" y1="280" x2="601" y2="280" stroke="rgba(0,0,0,0.45)" stroke-width="1"/>
      <circle cx="590" cy="282" r="22" fill="none" stroke="rgba(30,30,30,0.85)" stroke-width="3"/>
      <path d="M930,36 L930,120 L870,250" stroke="#2a2f34" stroke-width="7" fill="none" stroke-linecap="round"/>
      <path d="M930,36 L930,120 L870,250" stroke="rgba(255,255,255,0.1)" stroke-width="2" fill="none"/>
      <rect x="854" y="250" width="32" height="60" rx="15" fill="#15181b" stroke="#000"/>
      <rect x="858" y="256" width="24" height="30" rx="11" fill="url(#rsMetal)" opacity="0.55"/>
      <line x1="859" y1="260" x2="881" y2="260" stroke="rgba(0,0,0,0.45)" stroke-width="1"/>
      <line x1="859" y1="265" x2="881" y2="265" stroke="rgba(0,0,0,0.45)" stroke-width="1"/>
      <line x1="859" y1="270" x2="881" y2="270" stroke="rgba(0,0,0,0.45)" stroke-width="1"/>
      <line x1="859" y1="275" x2="881" y2="275" stroke="rgba(0,0,0,0.45)" stroke-width="1"/>
      <line x1="859" y1="280" x2="881" y2="280" stroke="rgba(0,0,0,0.45)" stroke-width="1"/>
      <circle cx="870" cy="282" r="22" fill="none" stroke="rgba(30,30,30,0.85)" stroke-width="3"/>
      <ellipse cx="655" cy="572" rx="420" ry="18" fill="rgba(0,0,0,0.6)"/>
      <polygon points="300,350 1010,350 1052,394 258,394" fill="url(#rsDeskTop)" stroke="#1d2125" stroke-width="2"/>
      <polygon points="258,394 1052,394 1052,402 258,402" fill="#6a7178"/>
      <rect x="258" y="402" width="794" height="164" fill="url(#rsDeskFront)"/>
      <line x1="300" y1="402" x2="300" y2="566" stroke="rgba(0,0,0,0.35)" stroke-width="2"/>
      <line x1="470" y1="402" x2="470" y2="566" stroke="rgba(0,0,0,0.35)" stroke-width="2"/>
      <line x1="640" y1="402" x2="640" y2="566" stroke="rgba(0,0,0,0.35)" stroke-width="2"/>
      <line x1="810" y1="402" x2="810" y2="566" stroke="rgba(0,0,0,0.35)" stroke-width="2"/>
      <line x1="980" y1="402" x2="980" y2="566" stroke="rgba(0,0,0,0.35)" stroke-width="2"/>
      <rect x="258" y="402" width="794" height="4" fill="rgba(255,220,170,0.08)"/>
      <path d="M444,372 Q470,334 496,372" stroke="#111" stroke-width="5" fill="none"/>
      <ellipse cx="444" cy="376" rx="10" ry="12" fill="#1a1d20"/><ellipse cx="496" cy="376" rx="10" ry="12" fill="#1a1d20"/>
      <path d="M934,372 Q960,334 986,372" stroke="#111" stroke-width="5" fill="none"/>
      <ellipse cx="934" cy="376" rx="10" ry="12" fill="#1a1d20"/><ellipse cx="986" cy="376" rx="10" ry="12" fill="#1a1d20"/>
      <rect x="980" y="330" width="24" height="26" rx="3" fill="#d8d2c4"/><path d="M1004 336 q10 4 0 14" stroke="#d8d2c4" stroke-width="3" fill="none"/>
      <rect x="1132" y="330" width="24" height="168" rx="4" fill="#15181b"/>
      <polygon points="990,500 1160,500 1180,528 970,528" fill="#22272c" stroke="#0d0f11" stroke-width="2"/>
      <rect x="1066" y="528" width="10" height="70" fill="#111"/><path d="M1020 606 L1071 596 L1122 606" stroke="#111" stroke-width="6" fill="none"/>
      <rect width="1280" height="680" fill="url(#rsLamp)"/><rect width="1280" height="680" fill="url(#rsScreen)"/>
      </svg>
  `,
  observatory_dome: `
      <svg class="crime-scene-bg-svg" viewBox="0 0 1280 680" preserveAspectRatio="xMidYMid slice">
      <defs>
<radialGradient id="obWall" cx="640" cy="120" r="760" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#1f2733"/><stop offset="1" stop-color="#0a0d12"/></radialGradient>
<linearGradient id="obSlit" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#151a22"/><stop offset="0.5" stop-color="#2a313b"/><stop offset="1" stop-color="#151a22"/></linearGradient>
<linearGradient id="obFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d2026"/><stop offset="1" stop-color="#07080a"/></linearGradient>
<linearGradient id="obDeskTop" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2c3036"/><stop offset="1" stop-color="#3c4148"/></linearGradient>
<linearGradient id="obDeskFront" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1e2126"/><stop offset="1" stop-color="#0c0d10"/></linearGradient>
<radialGradient id="obRed" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="rgba(255,40,40,0.55)"/><stop offset="1" stop-color="rgba(255,40,40,0)"/></radialGradient>
<radialGradient id="obRedWash" cx="640" cy="80" r="700" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="rgba(200,30,30,0.16)"/><stop offset="1" stop-color="rgba(0,0,0,0)"/></radialGradient>
<radialGradient id="obScreen" cx="300" cy="420" r="300" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="rgba(90,170,255,0.16)"/><stop offset="1" stop-color="rgba(0,0,0,0)"/></radialGradient>
<radialGradient id="obExit" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="rgba(60,255,140,0.5)"/><stop offset="1" stop-color="rgba(60,255,140,0)"/></radialGradient>
</defs>
      <rect width="1280" height="680" fill="#06080b"/>
      <path d="M0,500 L0,240 Q0,-40 640,-40 Q1280,-40 1280,240 L1280,500 Z" fill="url(#obWall)"/>
      <path d="M-20,500 Q220,120 640,-40" stroke="rgba(0,0,0,0.45)" stroke-width="3" fill="none"/>
      <path d="M-17,500 Q223,120 643,-40" stroke="rgba(120,140,170,0.07)" stroke-width="1.5" fill="none"/>
      <path d="M90,500 Q290,120 640,-40" stroke="rgba(0,0,0,0.45)" stroke-width="3" fill="none"/>
      <path d="M93,500 Q293,120 643,-40" stroke="rgba(120,140,170,0.07)" stroke-width="1.5" fill="none"/>
      <path d="M200,500 Q360,120 640,-40" stroke="rgba(0,0,0,0.45)" stroke-width="3" fill="none"/>
      <path d="M203,500 Q363,120 643,-40" stroke="rgba(120,140,170,0.07)" stroke-width="1.5" fill="none"/>
      <path d="M310,500 Q430,120 640,-40" stroke="rgba(0,0,0,0.45)" stroke-width="3" fill="none"/>
      <path d="M313,500 Q433,120 643,-40" stroke="rgba(120,140,170,0.07)" stroke-width="1.5" fill="none"/>
      <path d="M420,500 Q500,120 640,-40" stroke="rgba(0,0,0,0.45)" stroke-width="3" fill="none"/>
      <path d="M423,500 Q503,120 643,-40" stroke="rgba(120,140,170,0.07)" stroke-width="1.5" fill="none"/>
      <path d="M530,500 Q570,120 640,-40" stroke="rgba(0,0,0,0.45)" stroke-width="3" fill="none"/>
      <path d="M533,500 Q573,120 643,-40" stroke="rgba(120,140,170,0.07)" stroke-width="1.5" fill="none"/>
      <path d="M640,500 Q640,120 640,-40" stroke="rgba(0,0,0,0.45)" stroke-width="3" fill="none"/>
      <path d="M643,500 Q643,120 643,-40" stroke="rgba(120,140,170,0.07)" stroke-width="1.5" fill="none"/>
      <path d="M750,500 Q710,120 640,-40" stroke="rgba(0,0,0,0.45)" stroke-width="3" fill="none"/>
      <path d="M753,500 Q713,120 643,-40" stroke="rgba(120,140,170,0.07)" stroke-width="1.5" fill="none"/>
      <path d="M860,500 Q780,120 640,-40" stroke="rgba(0,0,0,0.45)" stroke-width="3" fill="none"/>
      <path d="M863,500 Q783,120 643,-40" stroke="rgba(120,140,170,0.07)" stroke-width="1.5" fill="none"/>
      <path d="M970,500 Q850,120 640,-40" stroke="rgba(0,0,0,0.45)" stroke-width="3" fill="none"/>
      <path d="M973,500 Q853,120 643,-40" stroke="rgba(120,140,170,0.07)" stroke-width="1.5" fill="none"/>
      <path d="M1080,500 Q920,120 640,-40" stroke="rgba(0,0,0,0.45)" stroke-width="3" fill="none"/>
      <path d="M1083,500 Q923,120 643,-40" stroke="rgba(120,140,170,0.07)" stroke-width="1.5" fill="none"/>
      <path d="M1190,500 Q990,120 640,-40" stroke="rgba(0,0,0,0.45)" stroke-width="3" fill="none"/>
      <path d="M1193,500 Q993,120 643,-40" stroke="rgba(120,140,170,0.07)" stroke-width="1.5" fill="none"/>
      <path d="M1300,500 Q1060,120 640,-40" stroke="rgba(0,0,0,0.45)" stroke-width="3" fill="none"/>
      <path d="M1303,500 Q1063,120 643,-40" stroke="rgba(120,140,170,0.07)" stroke-width="1.5" fill="none"/>
      <path d="M0,200 Q640,50 1280,200" stroke="rgba(0,0,0,0.35)" stroke-width="2" fill="none"/>
      <path d="M0,310 Q640,160 1280,310" stroke="rgba(0,0,0,0.35)" stroke-width="2" fill="none"/>
      <path d="M0,420 Q640,270 1280,420" stroke="rgba(0,0,0,0.35)" stroke-width="2" fill="none"/>
      <path d="M585,-40 L695,-40 L700,330 L580,330 Z" fill="url(#obSlit)" stroke="#0a0c10" stroke-width="3"/>
      <line x1="584" y1="0" x2="698" y2="0" stroke="rgba(0,0,0,0.5)" stroke-width="2"/>
      <line x1="584" y1="26" x2="698" y2="26" stroke="rgba(0,0,0,0.5)" stroke-width="2"/>
      <line x1="584" y1="52" x2="698" y2="52" stroke="rgba(0,0,0,0.5)" stroke-width="2"/>
      <line x1="584" y1="78" x2="698" y2="78" stroke="rgba(0,0,0,0.5)" stroke-width="2"/>
      <line x1="584" y1="104" x2="698" y2="104" stroke="rgba(0,0,0,0.5)" stroke-width="2"/>
      <line x1="584" y1="130" x2="698" y2="130" stroke="rgba(0,0,0,0.5)" stroke-width="2"/>
      <line x1="584" y1="156" x2="698" y2="156" stroke="rgba(0,0,0,0.5)" stroke-width="2"/>
      <line x1="584" y1="182" x2="698" y2="182" stroke="rgba(0,0,0,0.5)" stroke-width="2"/>
      <line x1="584" y1="208" x2="698" y2="208" stroke="rgba(0,0,0,0.5)" stroke-width="2"/>
      <line x1="584" y1="234" x2="698" y2="234" stroke="rgba(0,0,0,0.5)" stroke-width="2"/>
      <line x1="584" y1="260" x2="698" y2="260" stroke="rgba(0,0,0,0.5)" stroke-width="2"/>
      <line x1="584" y1="286" x2="698" y2="286" stroke="rgba(0,0,0,0.5)" stroke-width="2"/>
      <line x1="584" y1="312" x2="698" y2="312" stroke="rgba(0,0,0,0.5)" stroke-width="2"/>
      <line x1="640" y1="-40" x2="640" y2="330" stroke="rgba(0,0,0,0.6)" stroke-width="3"/>
      <text x="640" y="318" font-family="monospace" font-size="11" fill="rgba(255,120,120,0.55)" text-anchor="middle">SLIT CLOSED</text>
      <circle cx="150" cy="150" r="40" fill="url(#obRed)"/><circle cx="150" cy="150" r="5" fill="#ff5050"/>
      <circle cx="1130" cy="150" r="40" fill="url(#obRed)"/><circle cx="1130" cy="150" r="5" fill="#ff5050"/>
      <circle cx="360" cy="60" r="40" fill="url(#obRed)"/><circle cx="360" cy="60" r="5" fill="#ff5050"/>
      <circle cx="920" cy="60" r="40" fill="url(#obRed)"/><circle cx="920" cy="60" r="5" fill="#ff5050"/>
      <rect width="1280" height="680" fill="url(#obRedWash)"/>
      <path d="M1080,470 L1080,250 Q1080,236 1094,236 L1196,236 Q1210,236 1210,250 L1210,470 Z" fill="#14181e" stroke="#0a0c10" stroke-width="3"/>
      <rect x="1092" y="250" width="106" height="210" fill="#1b2028"/><rect x="1186" y="350" width="8" height="26" rx="2" fill="#5a6168"/>
      <circle cx="1145" cy="214" r="34" fill="url(#obExit)"/><rect x="1118" y="204" width="54" height="20" rx="2" fill="#0e3a22"/><text x="1145" y="219" font-family="Arial, sans-serif" font-size="12" font-weight="700" fill="#7dffb4" text-anchor="middle">EXIT</text>
      <rect x="960" y="186" width="200" height="10" fill="#2a2f36"/><path d="M980,196 L1000,226 M1140,196 L1120,226" stroke="#2a2f36" stroke-width="5"/>
      <rect x="250" y="210" width="110" height="80" fill="#0f1830" stroke="#05070c" stroke-width="3" transform="rotate(-3 305 250)"/>
      <circle cx="344.9" cy="280.5" r="1.5" fill="#dfe8ff" transform="rotate(-3 305 250)"/>
      <circle cx="265.9" cy="256.3" r="1" fill="#dfe8ff" transform="rotate(-3 305 250)"/>
      <circle cx="307.8" cy="224.9" r="0.8" fill="#dfe8ff" transform="rotate(-3 305 250)"/>
      <circle cx="299.8" cy="231" r="1.1" fill="#dfe8ff" transform="rotate(-3 305 250)"/>
      <circle cx="260.3" cy="221.8" r="1.3" fill="#dfe8ff" transform="rotate(-3 305 250)"/>
      <circle cx="297.6" cy="250.9" r="1.3" fill="#dfe8ff" transform="rotate(-3 305 250)"/>
      <circle cx="291.7" cy="219.9" r="1.4" fill="#dfe8ff" transform="rotate(-3 305 250)"/>
      <circle cx="313.4" cy="260.7" r="1.2" fill="#dfe8ff" transform="rotate(-3 305 250)"/>
      <circle cx="349.2" cy="240.7" r="1.4" fill="#dfe8ff" transform="rotate(-3 305 250)"/>
      <circle cx="292.7" cy="254.9" r="1.3" fill="#dfe8ff" transform="rotate(-3 305 250)"/>
      <circle cx="287.6" cy="221.8" r="1.1" fill="#dfe8ff" transform="rotate(-3 305 250)"/>
      <circle cx="325.5" cy="256.2" r="1" fill="#dfe8ff" transform="rotate(-3 305 250)"/>
      <circle cx="318.4" cy="228.4" r="0.8" fill="#dfe8ff" transform="rotate(-3 305 250)"/>
      <circle cx="288.4" cy="271.5" r="0.8" fill="#dfe8ff" transform="rotate(-3 305 250)"/>
      <circle cx="268.7" cy="222.7" r="0.6" fill="#dfe8ff" transform="rotate(-3 305 250)"/>
      <circle cx="283.9" cy="255" r="1.4" fill="#dfe8ff" transform="rotate(-3 305 250)"/>
      <circle cx="289.1" cy="241.1" r="0.9" fill="#dfe8ff" transform="rotate(-3 305 250)"/>
      <circle cx="286.7" cy="268.9" r="1.1" fill="#dfe8ff" transform="rotate(-3 305 250)"/>
      <circle cx="282.3" cy="223.3" r="1.4" fill="#dfe8ff" transform="rotate(-3 305 250)"/>
      <circle cx="324.5" cy="272.3" r="0.8" fill="#dfe8ff" transform="rotate(-3 305 250)"/>
      <circle cx="309.3" cy="278.5" r="1.2" fill="#dfe8ff" transform="rotate(-3 305 250)"/>
      <circle cx="346.9" cy="227.4" r="1.6" fill="#dfe8ff" transform="rotate(-3 305 250)"/>
      <circle cx="263.3" cy="244.3" r="0.6" fill="#dfe8ff" transform="rotate(-3 305 250)"/>
      <circle cx="334.1" cy="262.7" r="1.6" fill="#dfe8ff" transform="rotate(-3 305 250)"/>
      <circle cx="333.7" cy="280.5" r="1.1" fill="#dfe8ff" transform="rotate(-3 305 250)"/>
      <circle cx="350.9" cy="266.9" r="0.9" fill="#dfe8ff" transform="rotate(-3 305 250)"/>
      <path d="M270 270 L292 246 L318 254 L340 228" stroke="rgba(223,232,255,0.45)" stroke-width="1" fill="none" transform="rotate(-3 305 250)"/>
      <path d="M0,500 L1280,500 L1280,680 L0,680 Z" fill="url(#obFloor)"/>
      <ellipse cx="640" cy="560" rx="700" ry="90" fill="none" stroke="#2a2f36" stroke-width="5"/>
      <ellipse cx="640" cy="560" rx="700" ry="90" fill="none" stroke="rgba(255,255,255,0.05)" stroke-width="1"/>
      <ellipse cx="640" cy="540" rx="420" ry="54" fill="rgba(0,0,0,0.25)" stroke="#1d2127" stroke-width="2"/>
      <line x1="1060" y1="540" x2="1340" y2="560" stroke="rgba(0,0,0,0.3)" stroke-width="1.2"/>
      <line x1="1034.7" y1="558.5" x2="1297.8" y2="590.8" stroke="rgba(0,0,0,0.3)" stroke-width="1.2"/>
      <line x1="961.7" y1="574.7" x2="1176.2" y2="617.9" stroke="rgba(0,0,0,0.3)" stroke-width="1.2"/>
      <line x1="850" y1="586.8" x2="990" y2="637.9" stroke="rgba(0,0,0,0.3)" stroke-width="1.2"/>
      <line x1="712.9" y1="593.2" x2="761.6" y2="648.6" stroke="rgba(0,0,0,0.3)" stroke-width="1.2"/>
      <line x1="567.1" y1="593.2" x2="518.4" y2="648.6" stroke="rgba(0,0,0,0.3)" stroke-width="1.2"/>
      <line x1="430" y1="586.8" x2="290" y2="637.9" stroke="rgba(0,0,0,0.3)" stroke-width="1.2"/>
      <line x1="318.3" y1="574.7" x2="103.8" y2="617.9" stroke="rgba(0,0,0,0.3)" stroke-width="1.2"/>
      <line x1="245.3" y1="558.5" x2="-17.8" y2="590.8" stroke="rgba(0,0,0,0.3)" stroke-width="1.2"/>
      <line x1="220" y1="540" x2="-60" y2="560" stroke="rgba(0,0,0,0.3)" stroke-width="1.2"/>
      <line x1="245.3" y1="521.5" x2="-17.8" y2="529.2" stroke="rgba(0,0,0,0.3)" stroke-width="1.2"/>
      <line x1="318.3" y1="505.3" x2="103.8" y2="502.1" stroke="rgba(0,0,0,0.3)" stroke-width="1.2"/>
      <line x1="430" y1="493.2" x2="290" y2="482.1" stroke="rgba(0,0,0,0.3)" stroke-width="1.2"/>
      <line x1="567.1" y1="486.8" x2="518.4" y2="471.4" stroke="rgba(0,0,0,0.3)" stroke-width="1.2"/>
      <line x1="712.9" y1="486.8" x2="761.6" y2="471.4" stroke="rgba(0,0,0,0.3)" stroke-width="1.2"/>
      <line x1="850" y1="493.2" x2="990" y2="482.1" stroke="rgba(0,0,0,0.3)" stroke-width="1.2"/>
      <line x1="961.7" y1="505.3" x2="1176.2" y2="502.1" stroke="rgba(0,0,0,0.3)" stroke-width="1.2"/>
      <line x1="1034.7" y1="521.5" x2="1297.8" y2="529.2" stroke="rgba(0,0,0,0.3)" stroke-width="1.2"/>
      <rect x="610" y="270" width="250" height="14" fill="#2c3138" stroke="#0a0c10" stroke-width="2"/><rect x="610" y="270" width="250" height="3" fill="rgba(255,255,255,0.1)"/>
      <line x1="620" y1="240" x2="620" y2="270" stroke="#3a4048" stroke-width="2"/>
      <line x1="650" y1="240" x2="650" y2="270" stroke="#3a4048" stroke-width="2"/>
      <line x1="680" y1="240" x2="680" y2="270" stroke="#3a4048" stroke-width="2"/>
      <line x1="710" y1="240" x2="710" y2="270" stroke="#3a4048" stroke-width="2"/>
      <line x1="740" y1="240" x2="740" y2="270" stroke="#3a4048" stroke-width="2"/>
      <line x1="770" y1="240" x2="770" y2="270" stroke="#3a4048" stroke-width="2"/>
      <line x1="800" y1="240" x2="800" y2="270" stroke="#3a4048" stroke-width="2"/>
      <line x1="830" y1="240" x2="830" y2="270" stroke="#3a4048" stroke-width="2"/>
      <line x1="610" y1="240" x2="860" y2="240" stroke="#3a4048" stroke-width="3"/>
      <rect x="840" y="284" width="10" height="230" fill="#22262c"/>
      <ellipse cx="370" cy="600" rx="260" ry="16" fill="rgba(0,0,0,0.6)"/>
      <polygon points="150,452 600,452 632,486 120,486" fill="url(#obDeskTop)" stroke="#0a0c10" stroke-width="2"/>
      <rect x="120" y="486" width="512" height="104" fill="url(#obDeskFront)"/>
      <rect x="120" y="486" width="512" height="3" fill="rgba(255,255,255,0.06)"/>
      <line x1="250" y1="489" x2="250" y2="590" stroke="rgba(0,0,0,0.4)" stroke-width="2"/>
      <line x1="380" y1="489" x2="380" y2="590" stroke="rgba(0,0,0,0.4)" stroke-width="2"/>
      <line x1="510" y1="489" x2="510" y2="590" stroke="rgba(0,0,0,0.4)" stroke-width="2"/>
      <rect x="540" y="430" width="44" height="22" fill="#5a1e1e"/><rect x="544" y="420" width="40" height="12" fill="#1e3a5a"/>
      <rect x="600" y="430" width="18" height="22" rx="2" fill="#d8d2c4"/>
      <rect width="1280" height="680" fill="url(#obScreen)"/>
      <ellipse cx="760" cy="600" rx="200" ry="20" fill="rgba(150,190,230,0.05)"/>
      </svg>
  `,
  school_council: `
      <svg class="crime-scene-bg-svg" viewBox="0 0 1280 680" preserveAspectRatio="xMidYMid slice">
      <defs>
<linearGradient id="scWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a4a3e"/><stop offset="1" stop-color="#26322a"/></linearGradient>
<linearGradient id="scWain" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a3826"/><stop offset="1" stop-color="#2e2116"/></linearGradient>
<linearGradient id="scBoard" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1f3a2c"/><stop offset="1" stop-color="#162a20"/></linearGradient>
<linearGradient id="scFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a4128"/><stop offset="1" stop-color="#22170d"/></linearGradient>
<linearGradient id="scSideL" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1a221c"/><stop offset="1" stop-color="#2c3a30"/></linearGradient>
<linearGradient id="scSideR" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#1a221c"/><stop offset="1" stop-color="#2c3a30"/></linearGradient>
<linearGradient id="scLocker" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3a5a7a"/><stop offset="1" stop-color="#26405a"/></linearGradient>
<radialGradient id="scFluo" cx="640" cy="40" r="700" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="rgba(220,240,255,0.18)"/><stop offset="1" stop-color="rgba(0,0,0,0)"/></radialGradient>
<radialGradient id="scNight" cx="60" cy="200" r="380" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="rgba(90,130,200,0.14)"/><stop offset="1" stop-color="rgba(0,0,0,0)"/></radialGradient>
</defs>
      <rect width="1280" height="680" fill="#0f1410"/>
      <polygon points="0,0 1280,0 1110,40 170,40" fill="#1a201b"/>
      <rect x="240" y="8" width="180" height="12" rx="3" fill="#dfe9ef"/><rect x="240" y="18" width="180" height="4" fill="rgba(255,255,255,0.4)"/>
      <rect x="550" y="8" width="180" height="12" rx="3" fill="#dfe9ef"/><rect x="550" y="18" width="180" height="4" fill="rgba(255,255,255,0.4)"/>
      <rect x="860" y="8" width="180" height="12" rx="3" fill="#dfe9ef"/><rect x="860" y="18" width="180" height="4" fill="rgba(255,255,255,0.4)"/>
      <rect x="170" y="40" width="940" height="360" fill="url(#scWall)"/>
      <polygon points="0,0 170,40 170,400 0,520" fill="url(#scSideL)"/><polygon points="1280,0 1110,40 1110,400 1280,520" fill="url(#scSideR)"/>
      <rect x="170" y="300" width="940" height="100" fill="url(#scWain)"/><rect x="170" y="296" width="940" height="6" fill="#6a5034"/>
      <polygon points="0,410 170,300 170,400 0,520" fill="#2e2116"/><polygon points="1280,410 1110,300 1110,400 1280,520" fill="#2e2116"/>
      <rect x="300" y="78" width="560" height="200" fill="#5a4128" rx="3"/><rect x="310" y="86" width="540" height="182" fill="url(#scBoard)"/>
      <rect x="300" y="274" width="560" height="8" fill="#6a5034"/><rect x="420" y="268" width="26" height="6" fill="#f2f2f2"/><rect x="460" y="268" width="18" height="6" fill="#f2d24a"/>
      <text x="580" y="118" font-family="sans-serif" font-size="22" font-weight="700" fill="rgba(240,240,230,0.85)" text-anchor="middle">D-1 축제 준비!!</text>
      <path d="M330 150 q40 -20 80 0 M720 140 l40 20 l-40 20" stroke="rgba(240,240,230,0.5)" stroke-width="3" fill="none"/>
      <text x="760" y="250" font-family="sans-serif" font-size="14" fill="rgba(240,220,120,0.7)">밴드부 화이팅 ♪</text>
      <rect x="900" y="150" width="180" height="10" fill="#6a5034"/>
      <rect x="915" y="120" width="18" height="20" rx="4" fill="#d8b45a"/><rect x="911" y="140" width="26" height="10" fill="#3a2c1a"/>
      <rect x="960" y="106" width="18" height="34" rx="4" fill="#d8b45a"/><rect x="956" y="140" width="26" height="10" fill="#3a2c1a"/>
      <rect x="1005" y="120" width="18" height="20" rx="4" fill="#d8b45a"/><rect x="1001" y="140" width="26" height="10" fill="#3a2c1a"/>
      <rect x="1045" y="106" width="18" height="34" rx="4" fill="#d8b45a"/><rect x="1041" y="140" width="26" height="10" fill="#3a2c1a"/>
      <polygon points="1118,78 1156,80 1156,396 1118,394" fill="url(#scLocker)" stroke="#16263a" stroke-width="2"/>
      <rect x="1126" y="120" width="22" height="4" fill="rgba(0,0,0,0.4)"/><rect x="1126" y="128" width="22" height="4" fill="rgba(0,0,0,0.4)"/>
      <polygon points="1158,84 1196,87 1196,414 1158,410" fill="url(#scLocker)" stroke="#16263a" stroke-width="2"/>
      <rect x="1166" y="127" width="22" height="4" fill="rgba(0,0,0,0.4)"/><rect x="1166" y="135" width="22" height="4" fill="rgba(0,0,0,0.4)"/>
      <polygon points="1198,90 1236,94 1236,432 1198,426" fill="url(#scLocker)" stroke="#16263a" stroke-width="2"/>
      <rect x="1206" y="134" width="22" height="4" fill="rgba(0,0,0,0.4)"/><rect x="1206" y="142" width="22" height="4" fill="rgba(0,0,0,0.4)"/>
      <polygon points="1238,96 1276,101 1276,450 1238,442" fill="url(#scLocker)" stroke="#16263a" stroke-width="2"/>
      <rect x="1246" y="141" width="22" height="4" fill="rgba(0,0,0,0.4)"/><rect x="1246" y="149" width="22" height="4" fill="rgba(0,0,0,0.4)"/>
      <polygon points="0,520 170,400 1110,400 1280,520 1280,680 0,680" fill="url(#scFloor)"/>
      <line x1="-24.6" y1="400" x2="-800" y2="680" stroke="rgba(0,0,0,0.3)" stroke-width="1.2"/>
      <line x1="3.1" y1="400" x2="-740" y2="680" stroke="rgba(0,0,0,0.3)" stroke-width="1.2"/>
      <line x1="30.8" y1="400" x2="-680" y2="680" stroke="rgba(0,0,0,0.3)" stroke-width="1.2"/>
      <line x1="58.5" y1="400" x2="-620" y2="680" stroke="rgba(0,0,0,0.3)" stroke-width="1.2"/>
      <line x1="86.2" y1="400" x2="-560" y2="680" stroke="rgba(0,0,0,0.3)" stroke-width="1.2"/>
      <line x1="113.8" y1="400" x2="-500" y2="680" stroke="rgba(0,0,0,0.3)" stroke-width="1.2"/>
      <line x1="141.5" y1="400" x2="-440" y2="680" stroke="rgba(0,0,0,0.3)" stroke-width="1.2"/>
      <line x1="169.2" y1="400" x2="-380" y2="680" stroke="rgba(0,0,0,0.3)" stroke-width="1.2"/>
      <line x1="196.9" y1="400" x2="-320" y2="680" stroke="rgba(0,0,0,0.3)" stroke-width="1.2"/>
      <line x1="224.6" y1="400" x2="-260" y2="680" stroke="rgba(0,0,0,0.3)" stroke-width="1.2"/>
      <line x1="252.3" y1="400" x2="-200" y2="680" stroke="rgba(0,0,0,0.3)" stroke-width="1.2"/>
      <line x1="280" y1="400" x2="-140" y2="680" stroke="rgba(0,0,0,0.3)" stroke-width="1.2"/>
      <line x1="307.7" y1="400" x2="-80" y2="680" stroke="rgba(0,0,0,0.3)" stroke-width="1.2"/>
      <line x1="335.4" y1="400" x2="-20" y2="680" stroke="rgba(0,0,0,0.3)" stroke-width="1.2"/>
      <line x1="363.1" y1="400" x2="40" y2="680" stroke="rgba(0,0,0,0.3)" stroke-width="1.2"/>
      <line x1="390.8" y1="400" x2="100" y2="680" stroke="rgba(0,0,0,0.3)" stroke-width="1.2"/>
      <line x1="418.5" y1="400" x2="160" y2="680" stroke="rgba(0,0,0,0.3)" stroke-width="1.2"/>
      <line x1="446.2" y1="400" x2="220" y2="680" stroke="rgba(0,0,0,0.3)" stroke-width="1.2"/>
      <line x1="473.8" y1="400" x2="280" y2="680" stroke="rgba(0,0,0,0.3)" stroke-width="1.2"/>
      <line x1="501.5" y1="400" x2="340" y2="680" stroke="rgba(0,0,0,0.3)" stroke-width="1.2"/>
      <line x1="529.2" y1="400" x2="400" y2="680" stroke="rgba(0,0,0,0.3)" stroke-width="1.2"/>
      <line x1="556.9" y1="400" x2="460" y2="680" stroke="rgba(0,0,0,0.3)" stroke-width="1.2"/>
      <line x1="584.6" y1="400" x2="520" y2="680" stroke="rgba(0,0,0,0.3)" stroke-width="1.2"/>
      <line x1="612.3" y1="400" x2="580" y2="680" stroke="rgba(0,0,0,0.3)" stroke-width="1.2"/>
      <line x1="640" y1="400" x2="640" y2="680" stroke="rgba(0,0,0,0.3)" stroke-width="1.2"/>
      <line x1="667.7" y1="400" x2="700" y2="680" stroke="rgba(0,0,0,0.3)" stroke-width="1.2"/>
      <line x1="695.4" y1="400" x2="760" y2="680" stroke="rgba(0,0,0,0.3)" stroke-width="1.2"/>
      <line x1="723.1" y1="400" x2="820" y2="680" stroke="rgba(0,0,0,0.3)" stroke-width="1.2"/>
      <line x1="750.8" y1="400" x2="880" y2="680" stroke="rgba(0,0,0,0.3)" stroke-width="1.2"/>
      <line x1="778.5" y1="400" x2="940" y2="680" stroke="rgba(0,0,0,0.3)" stroke-width="1.2"/>
      <line x1="806.2" y1="400" x2="1000" y2="680" stroke="rgba(0,0,0,0.3)" stroke-width="1.2"/>
      <line x1="833.8" y1="400" x2="1060" y2="680" stroke="rgba(0,0,0,0.3)" stroke-width="1.2"/>
      <line x1="861.5" y1="400" x2="1120" y2="680" stroke="rgba(0,0,0,0.3)" stroke-width="1.2"/>
      <line x1="889.2" y1="400" x2="1180" y2="680" stroke="rgba(0,0,0,0.3)" stroke-width="1.2"/>
      <line x1="916.9" y1="400" x2="1240" y2="680" stroke="rgba(0,0,0,0.3)" stroke-width="1.2"/>
      <line x1="944.6" y1="400" x2="1300" y2="680" stroke="rgba(0,0,0,0.3)" stroke-width="1.2"/>
      <line x1="972.3" y1="400" x2="1360" y2="680" stroke="rgba(0,0,0,0.3)" stroke-width="1.2"/>
      <line x1="1000" y1="400" x2="1420" y2="680" stroke="rgba(0,0,0,0.3)" stroke-width="1.2"/>
      <line x1="1027.7" y1="400" x2="1480" y2="680" stroke="rgba(0,0,0,0.3)" stroke-width="1.2"/>
      <line x1="1055.4" y1="400" x2="1540" y2="680" stroke="rgba(0,0,0,0.3)" stroke-width="1.2"/>
      <line x1="1083.1" y1="400" x2="1600" y2="680" stroke="rgba(0,0,0,0.3)" stroke-width="1.2"/>
      <line x1="1110.8" y1="400" x2="1660" y2="680" stroke="rgba(0,0,0,0.3)" stroke-width="1.2"/>
      <line x1="1138.5" y1="400" x2="1720" y2="680" stroke="rgba(0,0,0,0.3)" stroke-width="1.2"/>
      <line x1="1166.2" y1="400" x2="1780" y2="680" stroke="rgba(0,0,0,0.3)" stroke-width="1.2"/>
      <line x1="1193.8" y1="400" x2="1840" y2="680" stroke="rgba(0,0,0,0.3)" stroke-width="1.2"/>
      <line x1="1221.5" y1="400" x2="1900" y2="680" stroke="rgba(0,0,0,0.3)" stroke-width="1.2"/>
      <line x1="1249.2" y1="400" x2="1960" y2="680" stroke="rgba(0,0,0,0.3)" stroke-width="1.2"/>
      <line x1="1276.9" y1="400" x2="2020" y2="680" stroke="rgba(0,0,0,0.3)" stroke-width="1.2"/>
      <line x1="1304.6" y1="400" x2="2080" y2="680" stroke="rgba(0,0,0,0.3)" stroke-width="1.2"/>
      <line x1="0" y1="440" x2="1280" y2="440" stroke="rgba(0,0,0,0.2)" stroke-width="1"/>
      <line x1="0" y1="495" x2="1280" y2="495" stroke="rgba(0,0,0,0.2)" stroke-width="1"/>
      <line x1="0" y1="570" x2="1280" y2="570" stroke="rgba(0,0,0,0.2)" stroke-width="1"/>
      <polygon points="760,420 870,420 880,436 750,436" fill="#c9a36a"/><rect x="756" y="436" width="6" height="60" fill="#3a3f45"/><rect x="868" y="436" width="6" height="60" fill="#3a3f45"/>
      <polygon points="900,430 1010,430 1020,446 890,446" fill="#c9a36a"/><rect x="896" y="446" width="6" height="60" fill="#3a3f45"/><rect x="1008" y="446" width="6" height="60" fill="#3a3f45"/>
      <rect width="1280" height="680" fill="url(#scFluo)"/><rect width="1280" height="680" fill="url(#scNight)"/>
      </svg>
  `,
  lighthouse_base: `
      <svg class="crime-scene-bg-svg" viewBox="0 0 1280 680" preserveAspectRatio="xMidYMid slice">
      <defs>
<radialGradient id="lhWall" cx="640" cy="200" r="760" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#cfcfc6"/><stop offset="1" stop-color="#5a5c58"/></radialGradient>
<linearGradient id="lhFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a4a46"/><stop offset="1" stop-color="#1a1a18"/></linearGradient>
<linearGradient id="lhIron" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1e3a2e"/><stop offset="1" stop-color="#0e1e16"/></linearGradient>
<radialGradient id="lhFog" cx="0.5" cy="0.5" r="0.6"><stop offset="0" stop-color="#c9d3d6"/><stop offset="1" stop-color="#7a8a90"/></radialGradient>
<radialGradient id="lhLamp" cx="380" cy="360" r="380" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="rgba(255,210,140,0.32)"/><stop offset="1" stop-color="rgba(0,0,0,0)"/></radialGradient>
<linearGradient id="lhDark" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="rgba(10,16,20,0.55)"/><stop offset="1" stop-color="rgba(10,16,20,0.2)"/></linearGradient>
</defs>
      <rect width="1280" height="680" fill="#1a1c1c"/>
      <path d="M0,520 L0,0 L1280,0 L1280,520 Q640,430 0,520Z" fill="url(#lhWall)"/>
      <path d="M0,60 Q640,-10 1280,60" stroke="rgba(0,0,0,0.1)" stroke-width="2" fill="none"/>
      <path d="M0,104 Q640,34 1280,104" stroke="rgba(0,0,0,0.1)" stroke-width="2" fill="none"/>
      <path d="M0,148 Q640,78 1280,148" stroke="rgba(0,0,0,0.1)" stroke-width="2" fill="none"/>
      <path d="M0,192 Q640,122 1280,192" stroke="rgba(0,0,0,0.1)" stroke-width="2" fill="none"/>
      <path d="M0,236 Q640,166 1280,236" stroke="rgba(0,0,0,0.1)" stroke-width="2" fill="none"/>
      <path d="M0,280 Q640,210 1280,280" stroke="rgba(0,0,0,0.1)" stroke-width="2" fill="none"/>
      <path d="M0,324 Q640,254 1280,324" stroke="rgba(0,0,0,0.1)" stroke-width="2" fill="none"/>
      <path d="M0,368 Q640,298 1280,368" stroke="rgba(0,0,0,0.1)" stroke-width="2" fill="none"/>
      <path d="M0,412 Q640,342 1280,412" stroke="rgba(0,0,0,0.1)" stroke-width="2" fill="none"/>
      <path d="M0,456 Q640,386 1280,456" stroke="rgba(0,0,0,0.1)" stroke-width="2" fill="none"/>
      <path d="M0,500 Q640,430 1280,500" stroke="rgba(0,0,0,0.1)" stroke-width="2" fill="none"/>
      <path d="M789.9,411.7 l11.5,1.3" stroke="rgba(0,0,0,0.12)" stroke-width="1.2"/>
      <path d="M1199.3,249 l14.8,1.4" stroke="rgba(0,0,0,0.12)" stroke-width="1.2"/>
      <path d="M1098.5,36.2 l8,3" stroke="rgba(0,0,0,0.12)" stroke-width="1.2"/>
      <path d="M955.9,134.8 l14.9,-2" stroke="rgba(0,0,0,0.12)" stroke-width="1.2"/>
      <path d="M461.1,214 l8.7,-2.2" stroke="rgba(0,0,0,0.12)" stroke-width="1.2"/>
      <path d="M649.7,304.7 l9.8,1" stroke="rgba(0,0,0,0.12)" stroke-width="1.2"/>
      <path d="M1256.9,44.2 l9.3,-2.5" stroke="rgba(0,0,0,0.12)" stroke-width="1.2"/>
      <path d="M866.9,201.5 l11.3,-1.5" stroke="rgba(0,0,0,0.12)" stroke-width="1.2"/>
      <path d="M994.6,353.9 l11.4,1.9" stroke="rgba(0,0,0,0.12)" stroke-width="1.2"/>
      <path d="M295.9,171.5 l17.5,-1.6" stroke="rgba(0,0,0,0.12)" stroke-width="1.2"/>
      <path d="M184.3,34.1 l14.1,1.9" stroke="rgba(0,0,0,0.12)" stroke-width="1.2"/>
      <path d="M66.2,230.4 l10.8,-1" stroke="rgba(0,0,0,0.12)" stroke-width="1.2"/>
      <path d="M300.7,189.1 l7.7,2.5" stroke="rgba(0,0,0,0.12)" stroke-width="1.2"/>
      <path d="M254.9,255.5 l13.7,0.9" stroke="rgba(0,0,0,0.12)" stroke-width="1.2"/>
      <path d="M607.1,250.2 l17.2,-2" stroke="rgba(0,0,0,0.12)" stroke-width="1.2"/>
      <path d="M256.8,152.9 l14.9,-0.5" stroke="rgba(0,0,0,0.12)" stroke-width="1.2"/>
      <path d="M499,54.1 l7.5,0.9" stroke="rgba(0,0,0,0.12)" stroke-width="1.2"/>
      <path d="M293,222.6 l8.9,-1.1" stroke="rgba(0,0,0,0.12)" stroke-width="1.2"/>
      <path d="M245,419.5 l13.5,-0.1" stroke="rgba(0,0,0,0.12)" stroke-width="1.2"/>
      <path d="M293.1,388.1 l12.7,-2.2" stroke="rgba(0,0,0,0.12)" stroke-width="1.2"/>
      <path d="M231.2,438 l9.9,-0.5" stroke="rgba(0,0,0,0.12)" stroke-width="1.2"/>
      <path d="M123.3,404.4 l8.9,0.4" stroke="rgba(0,0,0,0.12)" stroke-width="1.2"/>
      <path d="M925.7,256.7 l10.5,-1.4" stroke="rgba(0,0,0,0.12)" stroke-width="1.2"/>
      <path d="M887.9,133.2 l13.4,2.7" stroke="rgba(0,0,0,0.12)" stroke-width="1.2"/>
      <path d="M1181.3,315.4 l13.1,-2.1" stroke="rgba(0,0,0,0.12)" stroke-width="1.2"/>
      <path d="M1040.8,420.5 l10.2,-2.6" stroke="rgba(0,0,0,0.12)" stroke-width="1.2"/>
      <path d="M681.3,209.9 l16.2,1.5" stroke="rgba(0,0,0,0.12)" stroke-width="1.2"/>
      <path d="M552.2,254.1 l11.8,1" stroke="rgba(0,0,0,0.12)" stroke-width="1.2"/>
      <path d="M818.8,310.2 l8.6,1.8" stroke="rgba(0,0,0,0.12)" stroke-width="1.2"/>
      <path d="M68.3,135.6 l12.7,-2.8" stroke="rgba(0,0,0,0.12)" stroke-width="1.2"/>
      <path d="M771.3,161.4 l10,-2.5" stroke="rgba(0,0,0,0.12)" stroke-width="1.2"/>
      <path d="M486.3,274 l6.6,2" stroke="rgba(0,0,0,0.12)" stroke-width="1.2"/>
      <path d="M1258.1,249.3 l12.6,1.9" stroke="rgba(0,0,0,0.12)" stroke-width="1.2"/>
      <path d="M836.4,312.9 l11.7,0.1" stroke="rgba(0,0,0,0.12)" stroke-width="1.2"/>
      <path d="M465.7,66.1 l15.3,1" stroke="rgba(0,0,0,0.12)" stroke-width="1.2"/>
      <path d="M5.3,362.4 l17.8,-0.5" stroke="rgba(0,0,0,0.12)" stroke-width="1.2"/>
      <path d="M1175.7,115.4 l13.6,1.8" stroke="rgba(0,0,0,0.12)" stroke-width="1.2"/>
      <path d="M519.7,147.7 l7.6,0.3" stroke="rgba(0,0,0,0.12)" stroke-width="1.2"/>
      <path d="M392.5,229.6 l13.4,-1.6" stroke="rgba(0,0,0,0.12)" stroke-width="1.2"/>
      <path d="M520.5,38.2 l14,1.4" stroke="rgba(0,0,0,0.12)" stroke-width="1.2"/>
      <rect width="1280" height="680" fill="url(#lhDark)"/>
      <path d="M0,520 Q640,430 1280,520 L1280,680 L0,680Z" fill="url(#lhFloor)"/>
      <line x1="220" y1="494" x2="-620" y2="680" stroke="rgba(0,0,0,0.3)" stroke-width="1.2"/>
      <line x1="290" y1="490" x2="-410" y2="680" stroke="rgba(0,0,0,0.3)" stroke-width="1.2"/>
      <line x1="360" y1="486" x2="-200" y2="680" stroke="rgba(0,0,0,0.3)" stroke-width="1.2"/>
      <line x1="430" y1="482" x2="10" y2="680" stroke="rgba(0,0,0,0.3)" stroke-width="1.2"/>
      <line x1="500" y1="478" x2="220" y2="680" stroke="rgba(0,0,0,0.3)" stroke-width="1.2"/>
      <line x1="570" y1="474" x2="430" y2="680" stroke="rgba(0,0,0,0.3)" stroke-width="1.2"/>
      <line x1="640" y1="470" x2="640" y2="680" stroke="rgba(0,0,0,0.3)" stroke-width="1.2"/>
      <line x1="710" y1="474" x2="850" y2="680" stroke="rgba(0,0,0,0.3)" stroke-width="1.2"/>
      <line x1="780" y1="478" x2="1060" y2="680" stroke="rgba(0,0,0,0.3)" stroke-width="1.2"/>
      <line x1="850" y1="482" x2="1270" y2="680" stroke="rgba(0,0,0,0.3)" stroke-width="1.2"/>
      <line x1="920" y1="486" x2="1480" y2="680" stroke="rgba(0,0,0,0.3)" stroke-width="1.2"/>
      <line x1="990" y1="490" x2="1690" y2="680" stroke="rgba(0,0,0,0.3)" stroke-width="1.2"/>
      <line x1="1060" y1="494" x2="1900" y2="680" stroke="rgba(0,0,0,0.3)" stroke-width="1.2"/>
      <path d="M0,560 Q640,500 1280,560" stroke="rgba(0,0,0,0.25)" stroke-width="1" fill="none"/>
      <path d="M0,610 Q640,550 1280,610" stroke="rgba(0,0,0,0.25)" stroke-width="1" fill="none"/>
      <path d="M0,670 Q640,610 1280,670" stroke="rgba(0,0,0,0.25)" stroke-width="1" fill="none"/>
      <rect x="854" y="0" width="32" height="560" fill="url(#lhIron)"/>
      <polygon points="870,540 1020,532 1020,540 870,548" fill="#2a3a32" stroke="#0e1e16" stroke-width="1.5"/>
      <line x1="1020" y1="532" x2="1020" y2="492" stroke="#2f6a4a" stroke-width="3"/>
      <polygon points="870,506 991.4,498 991.4,506 870,514" fill="#2a3a32" stroke="#0e1e16" stroke-width="1.5"/>
      <line x1="991.4" y1="498" x2="991.4" y2="458" stroke="#2f6a4a" stroke-width="3"/>
      <polygon points="870,472 803.7,464 803.7,472 870,480" fill="#2a3a32" stroke="#0e1e16" stroke-width="1.5"/>
      <line x1="803.7" y1="464" x2="803.7" y2="424" stroke="#2f6a4a" stroke-width="3"/>
      <polygon points="870,438 740.1,430 740.1,438 870,446" fill="#2a3a32" stroke="#0e1e16" stroke-width="1.5"/>
      <line x1="740.1" y1="430" x2="740.1" y2="390" stroke="#2f6a4a" stroke-width="3"/>
      <polygon points="870,404 720.9,396 720.9,404 870,412" fill="#2a3a32" stroke="#0e1e16" stroke-width="1.5"/>
      <line x1="720.9" y1="396" x2="720.9" y2="356" stroke="#2f6a4a" stroke-width="3"/>
      <polygon points="870,370 758.4,362 758.4,370 870,378" fill="#2a3a32" stroke="#0e1e16" stroke-width="1.5"/>
      <line x1="758.4" y1="362" x2="758.4" y2="322" stroke="#2f6a4a" stroke-width="3"/>
      <polygon points="870,336 948.7,328 948.7,336 870,344" fill="#2a3a32" stroke="#0e1e16" stroke-width="1.5"/>
      <line x1="948.7" y1="328" x2="948.7" y2="288" stroke="#2f6a4a" stroke-width="3"/>
      <polygon points="870,302 1007.1,294 1007.1,302 870,310" fill="#2a3a32" stroke="#0e1e16" stroke-width="1.5"/>
      <line x1="1007.1" y1="294" x2="1007.1" y2="254" stroke="#2f6a4a" stroke-width="3"/>
      <polygon points="870,268 1016.5,260 1016.5,268 870,276" fill="#2a3a32" stroke="#0e1e16" stroke-width="1.5"/>
      <line x1="1016.5" y1="260" x2="1016.5" y2="220" stroke="#2f6a4a" stroke-width="3"/>
      <polygon points="870,234 970.9,226 970.9,234 870,242" fill="#2a3a32" stroke="#0e1e16" stroke-width="1.5"/>
      <line x1="970.9" y1="226" x2="970.9" y2="186" stroke="#2f6a4a" stroke-width="3"/>
      <polygon points="870,200 779.2,192 779.2,200 870,208" fill="#2a3a32" stroke="#0e1e16" stroke-width="1.5"/>
      <line x1="779.2" y1="192" x2="779.2" y2="152" stroke="#2f6a4a" stroke-width="3"/>
      <polygon points="870,166 727.2,158 727.2,166 870,174" fill="#2a3a32" stroke="#0e1e16" stroke-width="1.5"/>
      <line x1="727.2" y1="158" x2="727.2" y2="118" stroke="#2f6a4a" stroke-width="3"/>
      <polygon points="870,132 727.8,124 727.8,132 870,140" fill="#2a3a32" stroke="#0e1e16" stroke-width="1.5"/>
      <line x1="727.8" y1="124" x2="727.8" y2="84" stroke="#2f6a4a" stroke-width="3"/>
      <polygon points="870,98 780.7,90 780.7,98 870,106" fill="#2a3a32" stroke="#0e1e16" stroke-width="1.5"/>
      <line x1="780.7" y1="90" x2="780.7" y2="50" stroke="#2f6a4a" stroke-width="3"/>
      <polygon points="870,64 972.3,56 972.3,64 870,72" fill="#2a3a32" stroke="#0e1e16" stroke-width="1.5"/>
      <line x1="972.3" y1="56" x2="972.3" y2="16" stroke="#2f6a4a" stroke-width="3"/>
      <polygon points="870,30 1016.9,22 1016.9,30 870,38" fill="#2a3a32" stroke="#0e1e16" stroke-width="1.5"/>
      <line x1="1016.9" y1="22" x2="1016.9" y2="-18" stroke="#2f6a4a" stroke-width="3"/>
      <path d="M1020,500 Q932.5,446 877.9,462 Q804.9,412 765.8,428 Q718.7,378 720,394 Q728.7,344 769.6,360 Q828.6,310 883.1,326 Q954.8,276 988.2,292 Q1027.1,242 1018.2,258 Q999.4,208 953.9,224 Q889.5,174 836.3,190 Q767.2,140 740.1,156 Q710.2,106 726.6,122 Q754.9,72 804.2,88 Q872.8,38 923.8,54" stroke="#3a8a5a" stroke-width="4" fill="none"/>
      <ellipse cx="870" cy="560" rx="70" ry="12" fill="rgba(0,0,0,0.5)"/>
      <path d="M1100,470 L1100,250 Q1100,200 1160,200 Q1220,200 1220,250 L1220,470Z" fill="#2a2016" stroke="#140e08" stroke-width="3"/>
      <path d="M1112,466 L1112,256 Q1112,214 1160,214 Q1208,214 1208,256 L1208,466Z" fill="url(#lhFog)" opacity="0.85"/>
      <ellipse cx="420" cy="590" rx="210" ry="14" fill="rgba(0,0,0,0.55)"/>
      <polygon points="300,452 640,452 664,478 276,478" fill="#5a4026" stroke="#2a1c10" stroke-width="2"/>
      <rect x="276" y="478" width="388" height="10" fill="#3a2a18"/>
      <rect x="290" y="488" width="10" height="100" fill="#2a1c10"/><rect x="640" y="488" width="10" height="100" fill="#2a1c10"/>
      <rect x="470" y="180" width="110" height="80" fill="#2a1c10" stroke="#c9a24a" stroke-width="3"/><rect x="478" y="188" width="94" height="64" fill="#5a7a8a"/>
      <path d="M492 236 l60 0 l-8 10 l-44 0z" fill="#3a2a18"/><path d="M520 236 v-36 l18 30z" fill="#efe6d2"/><text x="525" y="275" font-family="serif" font-size="8" fill="#2a2420" text-anchor="middle">해성호 1998</text>
      <circle cx="380" cy="300" r="10" fill="#fff3c9"/><circle cx="380" cy="300" r="40" fill="rgba(255,220,150,0.25)"/>
      <path d="M372 280 h16 l-4 -14 h-8z" fill="#3a3f45"/>
      <rect width="1280" height="680" fill="url(#lhLamp)"/>
      </svg>
  `,
  restaurant_kitchen: `
      <svg class="crime-scene-bg-svg" viewBox="0 0 1280 680" preserveAspectRatio="xMidYMid slice">
      <defs>
<linearGradient id="rtDining" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a1e18"/><stop offset="1" stop-color="#1e0e0a"/></linearGradient>
<linearGradient id="rtKitchen" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a4248"/><stop offset="1" stop-color="#20262a"/></linearGradient>
<pattern id="rtTile" width="40" height="30" patternUnits="userSpaceOnUse"><rect width="40" height="30" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="1.2"/></pattern>
<linearGradient id="rtFloorD" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2416"/><stop offset="1" stop-color="#140a06"/></linearGradient>
<linearGradient id="rtFloorK" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2f33"/><stop offset="1" stop-color="#0e1012"/></linearGradient>
<linearGradient id="rtSteel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c9ced3"/><stop offset="0.5" stop-color="#8a9198"/><stop offset="1" stop-color="#5a6168"/></linearGradient>
<radialGradient id="rtCandle" cx="300" cy="420" r="420" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="rgba(255,190,110,0.28)"/><stop offset="1" stop-color="rgba(0,0,0,0)"/></radialGradient>
<radialGradient id="rtCold" cx="980" cy="200" r="460" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="rgba(170,210,240,0.16)"/><stop offset="1" stop-color="rgba(0,0,0,0)"/></radialGradient>
<radialGradient id="rtFlame" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="rgba(255,220,150,1)"/><stop offset="1" stop-color="rgba(255,160,60,0)"/></radialGradient>
</defs>
      <rect width="1280" height="680" fill="#0b0807"/>
      <polygon points="0,0 1280,0 1110,40 170,40" fill="#120c0a"/>
      <rect x="170" y="40" width="460" height="360" fill="url(#rtDining)"/>
      <rect x="190" y="60" width="44" height="220" fill="rgba(0,0,0,0.18)" stroke="rgba(255,200,150,0.06)"/>
      <rect x="250" y="60" width="44" height="220" fill="rgba(0,0,0,0.18)" stroke="rgba(255,200,150,0.06)"/>
      <rect x="310" y="60" width="44" height="220" fill="rgba(0,0,0,0.18)" stroke="rgba(255,200,150,0.06)"/>
      <rect x="370" y="60" width="44" height="220" fill="rgba(0,0,0,0.18)" stroke="rgba(255,200,150,0.06)"/>
      <rect x="430" y="60" width="44" height="220" fill="rgba(0,0,0,0.18)" stroke="rgba(255,200,150,0.06)"/>
      <rect x="490" y="60" width="44" height="220" fill="rgba(0,0,0,0.18)" stroke="rgba(255,200,150,0.06)"/>
      <rect x="550" y="60" width="44" height="220" fill="rgba(0,0,0,0.18)" stroke="rgba(255,200,150,0.06)"/>
      <rect x="610" y="60" width="44" height="220" fill="rgba(0,0,0,0.18)" stroke="rgba(255,200,150,0.06)"/>
      <rect x="630" y="40" width="480" height="360" fill="url(#rtKitchen)"/><rect x="630" y="40" width="480" height="360" fill="url(#rtTile)"/>
      <rect x="618" y="40" width="20" height="360" fill="#140e0c"/>
      <polygon points="0,0 170,40 170,400 0,520" fill="#1e0e0a"/><polygon points="1280,0 1110,40 1110,400 1280,520" fill="#1c2226"/>
      <polygon points="0,520 170,400 628,400 600,680 0,680" fill="url(#rtFloorD)"/>
      <polygon points="628,400 1110,400 1280,520 1280,680 600,680" fill="url(#rtFloorK)"/>
      <line x1="640" y1="400" x2="640.0" y2="680" stroke="rgba(255,255,255,0.05)" stroke-width="1"/>
      <line x1="690" y1="400" x2="707.5" y2="680" stroke="rgba(255,255,255,0.05)" stroke-width="1"/>
      <line x1="740" y1="400" x2="775.0" y2="680" stroke="rgba(255,255,255,0.05)" stroke-width="1"/>
      <line x1="790" y1="400" x2="842.5" y2="680" stroke="rgba(255,255,255,0.05)" stroke-width="1"/>
      <line x1="840" y1="400" x2="910.0" y2="680" stroke="rgba(255,255,255,0.05)" stroke-width="1"/>
      <line x1="890" y1="400" x2="977.5" y2="680" stroke="rgba(255,255,255,0.05)" stroke-width="1"/>
      <line x1="940" y1="400" x2="1045.0" y2="680" stroke="rgba(255,255,255,0.05)" stroke-width="1"/>
      <line x1="990" y1="400" x2="1112.5" y2="680" stroke="rgba(255,255,255,0.05)" stroke-width="1"/>
      <line x1="1040" y1="400" x2="1180.0" y2="680" stroke="rgba(255,255,255,0.05)" stroke-width="1"/>
      <line x1="1090" y1="400" x2="1247.5" y2="680" stroke="rgba(255,255,255,0.05)" stroke-width="1"/>
      <line x1="1140" y1="400" x2="1315.0" y2="680" stroke="rgba(255,255,255,0.05)" stroke-width="1"/>
      <line x1="1190" y1="400" x2="1382.5" y2="680" stroke="rgba(255,255,255,0.05)" stroke-width="1"/>
      <line x1="1240" y1="400" x2="1450.0" y2="680" stroke="rgba(255,255,255,0.05)" stroke-width="1"/>
      <line x1="1290" y1="400" x2="1517.5" y2="680" stroke="rgba(255,255,255,0.05)" stroke-width="1"/>
      <line x1="620" y1="440" x2="1280" y2="440" stroke="rgba(255,255,255,0.05)" stroke-width="1"/>
      <line x1="620" y1="500" x2="1280" y2="500" stroke="rgba(255,255,255,0.05)" stroke-width="1"/>
      <line x1="620" y1="580" x2="1280" y2="580" stroke="rgba(255,255,255,0.05)" stroke-width="1"/>
      <polygon points="680,60 1060,60 1030,110 710,110" fill="url(#rtSteel)" stroke="#2a2f33"/>
      <rect x="660" y="300" width="420" height="16" fill="url(#rtSteel)"/><rect x="660" y="316" width="420" height="84" fill="#4a5258" stroke="#2a2f33"/>
      <line x1="700" y1="110" x2="700" y2="150" stroke="#5a6168" stroke-width="2"/><ellipse cx="700" cy="160" rx="18" ry="10" fill="#8a9198"/>
      <line x1="760" y1="110" x2="760" y2="150" stroke="#5a6168" stroke-width="2"/><ellipse cx="760" cy="160" rx="18" ry="10" fill="#8a9198"/>
      <line x1="820" y1="110" x2="820" y2="150" stroke="#5a6168" stroke-width="2"/><ellipse cx="820" cy="160" rx="18" ry="10" fill="#8a9198"/>
      <ellipse cx="240" cy="450" rx="90" ry="22" fill="#f2ece0"/><ellipse cx="240" cy="454" rx="90" ry="22" fill="none" stroke="rgba(0,0,0,0.15)"/>
      <rect x="236" y="410" width="8" height="34" fill="#efe6d2"/><ellipse cx="240" cy="404" rx="20" ry="26" fill="url(#rtFlame)"/><ellipse cx="240" cy="406" rx="3" ry="7" fill="#fff3c9"/>
      <path d="M270,420 q-8 14 0 20 q8 -6 0 -20z" fill="rgba(160,30,40,0.6)" stroke="rgba(255,255,255,0.5)"/><rect x="269" y="440" width="2" height="8" fill="rgba(255,255,255,0.6)"/>
      <rect x="170" y="468" width="140" height="60" fill="rgba(0,0,0,0.25)"/>
      <ellipse cx="430" cy="470" rx="90" ry="22" fill="#f2ece0"/><ellipse cx="430" cy="474" rx="90" ry="22" fill="none" stroke="rgba(0,0,0,0.15)"/>
      <rect x="426" y="430" width="8" height="34" fill="#efe6d2"/><ellipse cx="430" cy="424" rx="20" ry="26" fill="url(#rtFlame)"/><ellipse cx="430" cy="426" rx="3" ry="7" fill="#fff3c9"/>
      <path d="M460,440 q-8 14 0 20 q8 -6 0 -20z" fill="rgba(160,30,40,0.6)" stroke="rgba(255,255,255,0.5)"/><rect x="459" y="460" width="2" height="8" fill="rgba(255,255,255,0.6)"/>
      <rect x="360" y="488" width="140" height="60" fill="rgba(0,0,0,0.25)"/>
      <rect width="1280" height="680" fill="url(#rtCandle)"/><rect width="1280" height="680" fill="url(#rtCold)"/>
      </svg>
  `,
  library_hall: `
      <svg class="crime-scene-bg-svg" viewBox="0 0 1280 680" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="lbWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2c22"/><stop offset="1" stop-color="#241a14"/></linearGradient><linearGradient id="lbFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a3220"/><stop offset="1" stop-color="#1c1209"/></linearGradient><radialGradient id="lbLamp" cx="300" cy="380" r="520" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="rgba(255,200,120,0.18)"/><stop offset="1" stop-color="rgba(0,0,0,0)"/></radialGradient><radialGradient id="lbVig" cx="0.5" cy="0.45" r="0.75"><stop offset="0.55" stop-color="rgba(0,0,0,0)"/><stop offset="1" stop-color="rgba(0,0,0,0.55)"/></radialGradient></defs><rect x="0" y="0" width="1280" height="680" fill="url(#lbWall)" /><rect x="0" y="470" width="1280" height="210" fill="url(#lbFloor)" /><path d="M0 470L-288 680" fill="none" stroke="rgba(0,0,0,0.35)" stroke-width="2"/><path d="M90 470L-158 680" fill="none" stroke="rgba(0,0,0,0.35)" stroke-width="2"/><path d="M180 470L-27 680" fill="none" stroke="rgba(0,0,0,0.35)" stroke-width="2"/><path d="M270 470L104 680" fill="none" stroke="rgba(0,0,0,0.35)" stroke-width="2"/><path d="M360 470L234 680" fill="none" stroke="rgba(0,0,0,0.35)" stroke-width="2"/><path d="M450 470L364 680" fill="none" stroke="rgba(0,0,0,0.35)" stroke-width="2"/><path d="M540 470L495 680" fill="none" stroke="rgba(0,0,0,0.35)" stroke-width="2"/><path d="M630 470L626 680" fill="none" stroke="rgba(0,0,0,0.35)" stroke-width="2"/><path d="M720 470L756 680" fill="none" stroke="rgba(0,0,0,0.35)" stroke-width="2"/><path d="M810 470L886 680" fill="none" stroke="rgba(0,0,0,0.35)" stroke-width="2"/><path d="M900 470L1017 680" fill="none" stroke="rgba(0,0,0,0.35)" stroke-width="2"/><path d="M990 470L1148 680" fill="none" stroke="rgba(0,0,0,0.35)" stroke-width="2"/><path d="M1080 470L1278 680" fill="none" stroke="rgba(0,0,0,0.35)" stroke-width="2"/><path d="M1170 470L1408 680" fill="none" stroke="rgba(0,0,0,0.35)" stroke-width="2"/><path d="M1260 470L1539 680" fill="none" stroke="rgba(0,0,0,0.35)" stroke-width="2"/><rect x="20" y="50" width="215" height="410" fill="#2a1a10" stroke="#120a06" stroke-width="4"/><rect x="28" y="73" width="10" height="57" fill="#8a6a2a" opacity="0.78"/><rect x="39" y="78" width="9" height="52" fill="#a8864a" opacity="0.78"/><rect x="49" y="82" width="7" height="48" fill="#2f4f6a" opacity="0.78"/><rect x="57" y="68" width="10" height="62" fill="#2f4f6a" opacity="0.78"/><rect x="68" y="64" width="13" height="66" fill="#7a2e2a" opacity="0.78"/><rect x="82" y="69" width="14" height="61" fill="#8a6a2a" opacity="0.78"/><rect x="97" y="69" width="13" height="61" fill="#5a3a6a" opacity="0.78"/><rect x="111" y="72" width="10" height="58" fill="#7a2e2a" opacity="0.78"/><rect x="122" y="77" width="14" height="53" fill="#33525a" opacity="0.78"/><rect x="137" y="62" width="7" height="68" fill="#4a6a3a" opacity="0.78"/><rect x="145" y="71" width="15" height="59" fill="#8a6a2a" opacity="0.78"/><rect x="161" y="81" width="13" height="49" fill="#a8864a" opacity="0.78"/><rect x="175" y="81" width="11" height="49" fill="#33525a" opacity="0.78"/><rect x="187" y="72" width="8" height="58" fill="#5a3a6a" opacity="0.78"/><rect x="196" y="81" width="13" height="49" fill="#a8864a" opacity="0.78"/><rect x="210" y="74" width="7" height="56" fill="#2f4f6a" opacity="0.78"/><rect x="218" y="69" width="8" height="61" fill="#a8864a" opacity="0.78"/><rect x="24" y="130" width="207" height="8" fill="#3e2a18" /><rect x="28" y="158" width="15" height="52" fill="#5a3a6a" opacity="0.78"/><rect x="44" y="145" width="9" height="65" fill="#7a2e2a" opacity="0.78"/><rect x="54" y="163" width="15" height="47" fill="#8a6a2a" opacity="0.78"/><rect x="70" y="160" width="10" height="50" fill="#33525a" opacity="0.78"/><rect x="81" y="150" width="16" height="60" fill="#a8864a" opacity="0.78"/><rect x="98" y="150" width="16" height="60" fill="#4a6a3a" opacity="0.78"/><rect x="115" y="153" width="15" height="57" fill="#33525a" opacity="0.78"/><rect x="131" y="160" width="13" height="50" fill="#2f4f6a" opacity="0.78"/><rect x="145" y="161" width="16" height="49" fill="#5a3a6a" opacity="0.78"/><rect x="162" y="142" width="12" height="68" fill="#4a6a3a" opacity="0.78"/><rect x="175" y="148" width="14" height="62" fill="#5a3a6a" opacity="0.78"/><rect x="190" y="155" width="10" height="55" fill="#2f4f6a" opacity="0.78"/><rect x="201" y="148" width="12" height="62" fill="#4a6a3a" opacity="0.78"/><rect x="214" y="143" width="15" height="67" fill="#7a2e2a" opacity="0.78"/><rect x="24" y="210" width="207" height="8" fill="#3e2a18" /><rect x="28" y="222" width="15" height="68" fill="#5a3a6a" opacity="0.78"/><rect x="44" y="233" width="10" height="57" fill="#2f4f6a" opacity="0.78"/><rect x="55" y="235" width="7" height="55" fill="#4a6a3a" opacity="0.78"/><rect x="63" y="236" width="10" height="54" fill="#7a2e2a" opacity="0.78"/><rect x="74" y="236" width="13" height="54" fill="#8a6a2a" opacity="0.78"/><rect x="88" y="222" width="11" height="68" fill="#8a6a2a" opacity="0.78"/><rect x="100" y="223" width="9" height="67" fill="#8a6a2a" opacity="0.78"/><rect x="110" y="239" width="8" height="51" fill="#a8864a" opacity="0.78"/><rect x="119" y="238" width="7" height="52" fill="#33525a" opacity="0.78"/><rect x="127" y="235" width="9" height="55" fill="#7a2e2a" opacity="0.78"/><rect x="137" y="232" width="7" height="58" fill="#4a6a3a" opacity="0.78"/><rect x="145" y="226" width="9" height="64" fill="#8a6a2a" opacity="0.78"/><rect x="155" y="240" width="10" height="50" fill="#8a6a2a" opacity="0.78"/><rect x="166" y="230" width="16" height="60" fill="#8a6a2a" opacity="0.78"/><rect x="183" y="242" width="13" height="48" fill="#5a3a6a" opacity="0.78"/><rect x="197" y="235" width="8" height="55" fill="#a8864a" opacity="0.78"/><rect x="206" y="243" width="8" height="47" fill="#7a2e2a" opacity="0.78"/><rect x="215" y="228" width="8" height="62" fill="#5a3a6a" opacity="0.78"/><rect x="24" y="290" width="207" height="8" fill="#3e2a18" /><rect x="28" y="320" width="12" height="50" fill="#33525a" opacity="0.78"/><rect x="41" y="309" width="15" height="61" fill="#a8864a" opacity="0.78"/><rect x="57" y="305" width="9" height="65" fill="#7a2e2a" opacity="0.78"/><rect x="67" y="324" width="10" height="46" fill="#2f4f6a" opacity="0.78"/><rect x="78" y="312" width="12" height="58" fill="#a8864a" opacity="0.78"/><rect x="91" y="321" width="16" height="49" fill="#a8864a" opacity="0.78"/><rect x="108" y="313" width="11" height="57" fill="#4a6a3a" opacity="0.78"/><rect x="120" y="324" width="12" height="46" fill="#a8864a" opacity="0.78"/><rect x="133" y="318" width="14" height="52" fill="#7a2e2a" opacity="0.78"/><rect x="148" y="323" width="16" height="47" fill="#33525a" opacity="0.78"/><rect x="165" y="319" width="16" height="51" fill="#2f4f6a" opacity="0.78"/><rect x="182" y="311" width="12" height="59" fill="#8a6a2a" opacity="0.78"/><rect x="195" y="322" width="8" height="48" fill="#2f4f6a" opacity="0.78"/><rect x="204" y="317" width="16" height="53" fill="#8a6a2a" opacity="0.78"/><rect x="24" y="370" width="207" height="8" fill="#3e2a18" /><rect x="28" y="400" width="14" height="50" fill="#8a6a2a" opacity="0.78"/><rect x="43" y="401" width="8" height="49" fill="#5a3a6a" opacity="0.78"/><rect x="52" y="384" width="14" height="66" fill="#2f4f6a" opacity="0.78"/><rect x="67" y="388" width="14" height="62" fill="#a8864a" opacity="0.78"/><rect x="82" y="382" width="8" height="68" fill="#8a6a2a" opacity="0.78"/><rect x="91" y="392" width="16" height="58" fill="#33525a" opacity="0.78"/><rect x="108" y="390" width="12" height="60" fill="#2f4f6a" opacity="0.78"/><rect x="121" y="398" width="7" height="52" fill="#7a2e2a" opacity="0.78"/><rect x="129" y="401" width="14" height="49" fill="#7a2e2a" opacity="0.78"/><rect x="144" y="404" width="10" height="46" fill="#a8864a" opacity="0.78"/><rect x="155" y="385" width="16" height="65" fill="#7a2e2a" opacity="0.78"/><rect x="172" y="391" width="12" height="59" fill="#5a3a6a" opacity="0.78"/><rect x="185" y="385" width="8" height="65" fill="#5a3a6a" opacity="0.78"/><rect x="194" y="398" width="16" height="52" fill="#5a3a6a" opacity="0.78"/><rect x="211" y="394" width="10" height="56" fill="#5a3a6a" opacity="0.78"/><rect x="24" y="450" width="207" height="8" fill="#3e2a18" /><rect x="250" y="50" width="215" height="410" fill="#2a1a10" stroke="#120a06" stroke-width="4"/><rect x="258" y="68" width="13" height="62" fill="#a8864a" opacity="0.78"/><rect x="272" y="84" width="10" height="46" fill="#4a6a3a" opacity="0.78"/><rect x="283" y="75" width="16" height="55" fill="#7a2e2a" opacity="0.78"/><rect x="300" y="72" width="12" height="58" fill="#2f4f6a" opacity="0.78"/><rect x="313" y="82" width="11" height="48" fill="#5a3a6a" opacity="0.78"/><rect x="325" y="73" width="13" height="57" fill="#33525a" opacity="0.78"/><rect x="339" y="68" width="12" height="62" fill="#4a6a3a" opacity="0.78"/><rect x="352" y="75" width="12" height="55" fill="#a8864a" opacity="0.78"/><rect x="365" y="78" width="8" height="52" fill="#8a6a2a" opacity="0.78"/><rect x="374" y="72" width="12" height="58" fill="#5a3a6a" opacity="0.78"/><rect x="387" y="78" width="11" height="52" fill="#4a6a3a" opacity="0.78"/><rect x="399" y="65" width="13" height="65" fill="#8a6a2a" opacity="0.78"/><rect x="413" y="62" width="15" height="68" fill="#a8864a" opacity="0.78"/><rect x="429" y="63" width="12" height="67" fill="#5a3a6a" opacity="0.78"/><rect x="442" y="73" width="16" height="57" fill="#a8864a" opacity="0.78"/><rect x="254" y="130" width="207" height="8" fill="#3e2a18" /><rect x="258" y="158" width="13" height="52" fill="#8a6a2a" opacity="0.78"/><rect x="272" y="148" width="15" height="62" fill="#33525a" opacity="0.78"/><rect x="288" y="156" width="8" height="54" fill="#2f4f6a" opacity="0.78"/><rect x="297" y="149" width="8" height="61" fill="#a8864a" opacity="0.78"/><rect x="306" y="151" width="11" height="59" fill="#33525a" opacity="0.78"/><rect x="318" y="145" width="8" height="65" fill="#33525a" opacity="0.78"/><rect x="327" y="155" width="11" height="55" fill="#4a6a3a" opacity="0.78"/><rect x="339" y="156" width="15" height="54" fill="#4a6a3a" opacity="0.78"/><rect x="355" y="157" width="13" height="53" fill="#4a6a3a" opacity="0.78"/><rect x="369" y="157" width="10" height="53" fill="#33525a" opacity="0.78"/><rect x="380" y="150" width="15" height="60" fill="#2f4f6a" opacity="0.78"/><rect x="396" y="145" width="10" height="65" fill="#5a3a6a" opacity="0.78"/><rect x="407" y="153" width="10" height="57" fill="#8a6a2a" opacity="0.78"/><rect x="418" y="161" width="8" height="49" fill="#8a6a2a" opacity="0.78"/><rect x="427" y="144" width="8" height="66" fill="#2f4f6a" opacity="0.78"/><rect x="436" y="151" width="16" height="59" fill="#7a2e2a" opacity="0.78"/><rect x="254" y="210" width="207" height="8" fill="#3e2a18" /><rect x="258" y="244" width="9" height="46" fill="#5a3a6a" opacity="0.78"/><rect x="268" y="223" width="10" height="67" fill="#4a6a3a" opacity="0.78"/><rect x="279" y="241" width="8" height="49" fill="#8a6a2a" opacity="0.78"/><rect x="288" y="223" width="14" height="67" fill="#4a6a3a" opacity="0.78"/><rect x="303" y="242" width="16" height="48" fill="#2f4f6a" opacity="0.78"/><rect x="320" y="233" width="16" height="57" fill="#33525a" opacity="0.78"/><rect x="337" y="234" width="8" height="56" fill="#33525a" opacity="0.78"/><rect x="346" y="242" width="7" height="48" fill="#33525a" opacity="0.78"/><rect x="354" y="224" width="9" height="66" fill="#33525a" opacity="0.78"/><rect x="364" y="242" width="12" height="48" fill="#33525a" opacity="0.78"/><rect x="377" y="243" width="10" height="47" fill="#5a3a6a" opacity="0.78"/><rect x="388" y="237" width="12" height="53" fill="#4a6a3a" opacity="0.78"/><rect x="401" y="234" width="12" height="56" fill="#7a2e2a" opacity="0.78"/><rect x="414" y="241" width="15" height="49" fill="#a8864a" opacity="0.78"/><rect x="430" y="233" width="16" height="57" fill="#8a6a2a" opacity="0.78"/><rect x="447" y="239" width="9" height="51" fill="#4a6a3a" opacity="0.78"/><rect x="254" y="290" width="207" height="8" fill="#3e2a18" /><rect x="258" y="320" width="13" height="50" fill="#8a6a2a" opacity="0.78"/><rect x="272" y="321" width="8" height="49" fill="#5a3a6a" opacity="0.78"/><rect x="281" y="322" width="10" height="48" fill="#4a6a3a" opacity="0.78"/><rect x="292" y="314" width="9" height="56" fill="#a8864a" opacity="0.78"/><rect x="302" y="321" width="10" height="49" fill="#7a2e2a" opacity="0.78"/><rect x="313" y="307" width="7" height="63" fill="#33525a" opacity="0.78"/><rect x="321" y="319" width="9" height="51" fill="#5a3a6a" opacity="0.78"/><rect x="331" y="315" width="12" height="55" fill="#2f4f6a" opacity="0.78"/><rect x="344" y="309" width="15" height="61" fill="#7a2e2a" opacity="0.78"/><rect x="360" y="302" width="16" height="68" fill="#7a2e2a" opacity="0.78"/><rect x="377" y="320" width="9" height="50" fill="#2f4f6a" opacity="0.78"/><rect x="387" y="318" width="12" height="52" fill="#8a6a2a" opacity="0.78"/><rect x="400" y="319" width="9" height="51" fill="#2f4f6a" opacity="0.78"/><rect x="410" y="323" width="14" height="47" fill="#a8864a" opacity="0.78"/><rect x="425" y="306" width="14" height="64" fill="#a8864a" opacity="0.78"/><rect x="440" y="315" width="16" height="55" fill="#8a6a2a" opacity="0.78"/><rect x="254" y="370" width="207" height="8" fill="#3e2a18" /><rect x="258" y="386" width="13" height="64" fill="#a8864a" opacity="0.78"/><rect x="272" y="382" width="12" height="68" fill="#5a3a6a" opacity="0.78"/><rect x="285" y="393" width="14" height="57" fill="#a8864a" opacity="0.78"/><rect x="300" y="399" width="15" height="51" fill="#4a6a3a" opacity="0.78"/><rect x="316" y="383" width="11" height="67" fill="#8a6a2a" opacity="0.78"/><rect x="328" y="396" width="9" height="54" fill="#8a6a2a" opacity="0.78"/><rect x="338" y="387" width="15" height="63" fill="#33525a" opacity="0.78"/><rect x="354" y="395" width="15" height="55" fill="#33525a" opacity="0.78"/><rect x="370" y="386" width="10" height="64" fill="#5a3a6a" opacity="0.78"/><rect x="381" y="400" width="13" height="50" fill="#33525a" opacity="0.78"/><rect x="395" y="384" width="14" height="66" fill="#8a6a2a" opacity="0.78"/><rect x="410" y="395" width="8" height="55" fill="#8a6a2a" opacity="0.78"/><rect x="419" y="403" width="7" height="47" fill="#33525a" opacity="0.78"/><rect x="427" y="388" width="12" height="62" fill="#4a6a3a" opacity="0.78"/><rect x="440" y="392" width="12" height="58" fill="#a8864a" opacity="0.78"/><rect x="254" y="450" width="207" height="8" fill="#3e2a18" /><rect x="800" y="50" width="215" height="410" fill="#2a1a10" stroke="#120a06" stroke-width="4"/><rect x="808" y="65" width="7" height="65" fill="#2f4f6a" opacity="0.78"/><rect x="816" y="82" width="7" height="48" fill="#33525a" opacity="0.78"/><rect x="824" y="70" width="9" height="60" fill="#5a3a6a" opacity="0.78"/><rect x="834" y="71" width="9" height="59" fill="#5a3a6a" opacity="0.78"/><rect x="844" y="81" width="16" height="49" fill="#4a6a3a" opacity="0.78"/><rect x="861" y="83" width="15" height="47" fill="#5a3a6a" opacity="0.78"/><rect x="877" y="73" width="12" height="57" fill="#7a2e2a" opacity="0.78"/><rect x="890" y="64" width="12" height="66" fill="#7a2e2a" opacity="0.78"/><rect x="903" y="79" width="14" height="51" fill="#a8864a" opacity="0.78"/><rect x="918" y="69" width="10" height="61" fill="#4a6a3a" opacity="0.78"/><rect x="929" y="73" width="16" height="57" fill="#4a6a3a" opacity="0.78"/><rect x="946" y="73" width="13" height="57" fill="#a8864a" opacity="0.78"/><rect x="960" y="80" width="7" height="50" fill="#a8864a" opacity="0.78"/><rect x="968" y="83" width="12" height="47" fill="#7a2e2a" opacity="0.78"/><rect x="981" y="68" width="10" height="62" fill="#4a6a3a" opacity="0.78"/><rect x="992" y="73" width="14" height="57" fill="#8a6a2a" opacity="0.78"/><rect x="804" y="130" width="207" height="8" fill="#3e2a18" /><rect x="808" y="159" width="15" height="51" fill="#4a6a3a" opacity="0.78"/><rect x="824" y="144" width="9" height="66" fill="#4a6a3a" opacity="0.78"/><rect x="834" y="150" width="7" height="60" fill="#a8864a" opacity="0.78"/><rect x="842" y="146" width="11" height="64" fill="#a8864a" opacity="0.78"/><rect x="854" y="150" width="11" height="60" fill="#33525a" opacity="0.78"/><rect x="866" y="155" width="11" height="55" fill="#8a6a2a" opacity="0.78"/><rect x="878" y="150" width="14" height="60" fill="#a8864a" opacity="0.78"/><rect x="893" y="149" width="8" height="61" fill="#a8864a" opacity="0.78"/><rect x="902" y="154" width="14" height="56" fill="#2f4f6a" opacity="0.78"/><rect x="917" y="161" width="16" height="49" fill="#4a6a3a" opacity="0.78"/><rect x="934" y="143" width="16" height="67" fill="#8a6a2a" opacity="0.78"/><rect x="951" y="149" width="12" height="61" fill="#5a3a6a" opacity="0.78"/><rect x="964" y="158" width="13" height="52" fill="#5a3a6a" opacity="0.78"/><rect x="978" y="142" width="15" height="68" fill="#5a3a6a" opacity="0.78"/><rect x="994" y="160" width="9" height="50" fill="#5a3a6a" opacity="0.78"/><rect x="804" y="210" width="207" height="8" fill="#3e2a18" /><rect x="808" y="242" width="7" height="48" fill="#5a3a6a" opacity="0.78"/><rect x="816" y="238" width="11" height="52" fill="#2f4f6a" opacity="0.78"/><rect x="828" y="236" width="13" height="54" fill="#33525a" opacity="0.78"/><rect x="842" y="241" width="10" height="49" fill="#7a2e2a" opacity="0.78"/><rect x="853" y="230" width="7" height="60" fill="#a8864a" opacity="0.78"/><rect x="861" y="234" width="10" height="56" fill="#4a6a3a" opacity="0.78"/><rect x="872" y="244" width="7" height="46" fill="#a8864a" opacity="0.78"/><rect x="880" y="240" width="7" height="50" fill="#5a3a6a" opacity="0.78"/><rect x="888" y="224" width="11" height="66" fill="#4a6a3a" opacity="0.78"/><rect x="900" y="243" width="7" height="47" fill="#33525a" opacity="0.78"/><rect x="908" y="234" width="10" height="56" fill="#4a6a3a" opacity="0.78"/><rect x="919" y="231" width="8" height="59" fill="#2f4f6a" opacity="0.78"/><rect x="928" y="223" width="7" height="67" fill="#7a2e2a" opacity="0.78"/><rect x="936" y="228" width="15" height="62" fill="#2f4f6a" opacity="0.78"/><rect x="952" y="222" width="14" height="68" fill="#33525a" opacity="0.78"/><rect x="967" y="241" width="13" height="49" fill="#8a6a2a" opacity="0.78"/><rect x="981" y="240" width="15" height="50" fill="#7a2e2a" opacity="0.78"/><rect x="997" y="223" width="9" height="67" fill="#a8864a" opacity="0.78"/><rect x="804" y="290" width="207" height="8" fill="#3e2a18" /><rect x="808" y="305" width="12" height="65" fill="#8a6a2a" opacity="0.78"/><rect x="821" y="316" width="7" height="54" fill="#8a6a2a" opacity="0.78"/><rect x="829" y="324" width="10" height="46" fill="#4a6a3a" opacity="0.78"/><rect x="840" y="309" width="8" height="61" fill="#4a6a3a" opacity="0.78"/><rect x="849" y="317" width="9" height="53" fill="#7a2e2a" opacity="0.78"/><rect x="859" y="302" width="13" height="68" fill="#4a6a3a" opacity="0.78"/><rect x="873" y="315" width="11" height="55" fill="#5a3a6a" opacity="0.78"/><rect x="885" y="305" width="11" height="65" fill="#7a2e2a" opacity="0.78"/><rect x="897" y="318" width="13" height="52" fill="#a8864a" opacity="0.78"/><rect x="911" y="318" width="10" height="52" fill="#7a2e2a" opacity="0.78"/><rect x="922" y="320" width="14" height="50" fill="#a8864a" opacity="0.78"/><rect x="937" y="317" width="12" height="53" fill="#a8864a" opacity="0.78"/><rect x="950" y="311" width="8" height="59" fill="#4a6a3a" opacity="0.78"/><rect x="959" y="307" width="15" height="63" fill="#a8864a" opacity="0.78"/><rect x="975" y="310" width="14" height="60" fill="#33525a" opacity="0.78"/><rect x="990" y="313" width="16" height="57" fill="#5a3a6a" opacity="0.78"/><rect x="804" y="370" width="207" height="8" fill="#3e2a18" /><rect x="808" y="385" width="9" height="65" fill="#2f4f6a" opacity="0.78"/><rect x="818" y="401" width="14" height="49" fill="#2f4f6a" opacity="0.78"/><rect x="833" y="394" width="15" height="56" fill="#5a3a6a" opacity="0.78"/><rect x="849" y="387" width="9" height="63" fill="#2f4f6a" opacity="0.78"/><rect x="859" y="391" width="10" height="59" fill="#a8864a" opacity="0.78"/><rect x="870" y="398" width="16" height="52" fill="#4a6a3a" opacity="0.78"/><rect x="887" y="386" width="9" height="64" fill="#33525a" opacity="0.78"/><rect x="897" y="402" width="11" height="48" fill="#8a6a2a" opacity="0.78"/><rect x="909" y="386" width="12" height="64" fill="#2f4f6a" opacity="0.78"/><rect x="922" y="385" width="10" height="65" fill="#8a6a2a" opacity="0.78"/><rect x="933" y="394" width="7" height="56" fill="#8a6a2a" opacity="0.78"/><rect x="941" y="395" width="12" height="55" fill="#7a2e2a" opacity="0.78"/><rect x="954" y="392" width="8" height="58" fill="#a8864a" opacity="0.78"/><rect x="963" y="391" width="14" height="59" fill="#5a3a6a" opacity="0.78"/><rect x="978" y="389" width="7" height="61" fill="#4a6a3a" opacity="0.78"/><rect x="986" y="382" width="15" height="68" fill="#33525a" opacity="0.78"/><rect x="804" y="450" width="207" height="8" fill="#3e2a18" /><rect x="1040" y="50" width="215" height="410" fill="#2a1a10" stroke="#120a06" stroke-width="4"/><rect x="1048" y="84" width="10" height="46" fill="#33525a" opacity="0.78"/><rect x="1059" y="62" width="7" height="68" fill="#5a3a6a" opacity="0.78"/><rect x="1067" y="74" width="15" height="56" fill="#4a6a3a" opacity="0.78"/><rect x="1083" y="66" width="14" height="64" fill="#7a2e2a" opacity="0.78"/><rect x="1098" y="79" width="16" height="51" fill="#7a2e2a" opacity="0.78"/><rect x="1115" y="70" width="7" height="60" fill="#4a6a3a" opacity="0.78"/><rect x="1123" y="67" width="8" height="63" fill="#7a2e2a" opacity="0.78"/><rect x="1132" y="77" width="10" height="53" fill="#a8864a" opacity="0.78"/><rect x="1143" y="83" width="8" height="47" fill="#4a6a3a" opacity="0.78"/><rect x="1152" y="72" width="12" height="58" fill="#a8864a" opacity="0.78"/><rect x="1165" y="69" width="12" height="61" fill="#5a3a6a" opacity="0.78"/><rect x="1178" y="69" width="9" height="61" fill="#a8864a" opacity="0.78"/><rect x="1188" y="64" width="11" height="66" fill="#7a2e2a" opacity="0.78"/><rect x="1200" y="70" width="14" height="60" fill="#5a3a6a" opacity="0.78"/><rect x="1215" y="67" width="10" height="63" fill="#a8864a" opacity="0.78"/><rect x="1226" y="68" width="7" height="62" fill="#33525a" opacity="0.78"/><rect x="1234" y="64" width="15" height="66" fill="#8a6a2a" opacity="0.78"/><rect x="1044" y="130" width="207" height="8" fill="#3e2a18" /><rect x="1048" y="148" width="14" height="62" fill="#8a6a2a" opacity="0.78"/><rect x="1063" y="161" width="9" height="49" fill="#5a3a6a" opacity="0.78"/><rect x="1073" y="148" width="16" height="62" fill="#33525a" opacity="0.78"/><rect x="1090" y="154" width="9" height="56" fill="#a8864a" opacity="0.78"/><rect x="1100" y="146" width="11" height="64" fill="#5a3a6a" opacity="0.78"/><rect x="1112" y="145" width="13" height="65" fill="#7a2e2a" opacity="0.78"/><rect x="1126" y="147" width="14" height="63" fill="#2f4f6a" opacity="0.78"/><rect x="1141" y="159" width="11" height="51" fill="#a8864a" opacity="0.78"/><rect x="1153" y="153" width="12" height="57" fill="#5a3a6a" opacity="0.78"/><rect x="1166" y="143" width="7" height="67" fill="#8a6a2a" opacity="0.78"/><rect x="1174" y="156" width="16" height="54" fill="#7a2e2a" opacity="0.78"/><rect x="1191" y="147" width="10" height="63" fill="#33525a" opacity="0.78"/><rect x="1202" y="150" width="14" height="60" fill="#4a6a3a" opacity="0.78"/><rect x="1217" y="149" width="10" height="61" fill="#5a3a6a" opacity="0.78"/><rect x="1228" y="144" width="8" height="66" fill="#7a2e2a" opacity="0.78"/><rect x="1237" y="162" width="11" height="48" fill="#2f4f6a" opacity="0.78"/><rect x="1044" y="210" width="207" height="8" fill="#3e2a18" /><rect x="1048" y="241" width="13" height="49" fill="#5a3a6a" opacity="0.78"/><rect x="1062" y="239" width="8" height="51" fill="#2f4f6a" opacity="0.78"/><rect x="1071" y="234" width="14" height="56" fill="#5a3a6a" opacity="0.78"/><rect x="1086" y="222" width="10" height="68" fill="#2f4f6a" opacity="0.78"/><rect x="1097" y="237" width="14" height="53" fill="#33525a" opacity="0.78"/><rect x="1112" y="244" width="13" height="46" fill="#5a3a6a" opacity="0.78"/><rect x="1126" y="235" width="12" height="55" fill="#7a2e2a" opacity="0.78"/><rect x="1139" y="228" width="15" height="62" fill="#8a6a2a" opacity="0.78"/><rect x="1155" y="243" width="16" height="47" fill="#5a3a6a" opacity="0.78"/><rect x="1172" y="230" width="8" height="60" fill="#a8864a" opacity="0.78"/><rect x="1181" y="236" width="12" height="54" fill="#4a6a3a" opacity="0.78"/><rect x="1194" y="241" width="8" height="49" fill="#2f4f6a" opacity="0.78"/><rect x="1203" y="231" width="14" height="59" fill="#5a3a6a" opacity="0.78"/><rect x="1218" y="241" width="14" height="49" fill="#a8864a" opacity="0.78"/><rect x="1233" y="244" width="9" height="46" fill="#4a6a3a" opacity="0.78"/><rect x="1044" y="290" width="207" height="8" fill="#3e2a18" /><rect x="1048" y="312" width="9" height="58" fill="#8a6a2a" opacity="0.78"/><rect x="1058" y="303" width="12" height="67" fill="#5a3a6a" opacity="0.78"/><rect x="1071" y="305" width="13" height="65" fill="#7a2e2a" opacity="0.78"/><rect x="1085" y="309" width="13" height="61" fill="#a8864a" opacity="0.78"/><rect x="1099" y="320" width="13" height="50" fill="#33525a" opacity="0.78"/><rect x="1113" y="319" width="8" height="51" fill="#2f4f6a" opacity="0.78"/><rect x="1122" y="318" width="14" height="52" fill="#4a6a3a" opacity="0.78"/><rect x="1137" y="307" width="16" height="63" fill="#33525a" opacity="0.78"/><rect x="1154" y="318" width="9" height="52" fill="#5a3a6a" opacity="0.78"/><rect x="1164" y="314" width="7" height="56" fill="#4a6a3a" opacity="0.78"/><rect x="1172" y="319" width="8" height="51" fill="#5a3a6a" opacity="0.78"/><rect x="1181" y="307" width="12" height="63" fill="#33525a" opacity="0.78"/><rect x="1194" y="315" width="13" height="55" fill="#2f4f6a" opacity="0.78"/><rect x="1208" y="312" width="10" height="58" fill="#7a2e2a" opacity="0.78"/><rect x="1219" y="321" width="16" height="49" fill="#2f4f6a" opacity="0.78"/><rect x="1236" y="322" width="10" height="48" fill="#33525a" opacity="0.78"/><rect x="1044" y="370" width="207" height="8" fill="#3e2a18" /><rect x="1048" y="384" width="9" height="66" fill="#2f4f6a" opacity="0.78"/><rect x="1058" y="395" width="14" height="55" fill="#33525a" opacity="0.78"/><rect x="1073" y="392" width="15" height="58" fill="#7a2e2a" opacity="0.78"/><rect x="1089" y="382" width="14" height="68" fill="#4a6a3a" opacity="0.78"/><rect x="1104" y="392" width="8" height="58" fill="#8a6a2a" opacity="0.78"/><rect x="1113" y="391" width="14" height="59" fill="#4a6a3a" opacity="0.78"/><rect x="1128" y="397" width="14" height="53" fill="#4a6a3a" opacity="0.78"/><rect x="1143" y="386" width="7" height="64" fill="#a8864a" opacity="0.78"/><rect x="1151" y="404" width="8" height="46" fill="#5a3a6a" opacity="0.78"/><rect x="1160" y="393" width="16" height="57" fill="#a8864a" opacity="0.78"/><rect x="1177" y="404" width="13" height="46" fill="#a8864a" opacity="0.78"/><rect x="1191" y="382" width="11" height="68" fill="#4a6a3a" opacity="0.78"/><rect x="1203" y="384" width="7" height="66" fill="#a8864a" opacity="0.78"/><rect x="1211" y="385" width="9" height="65" fill="#7a2e2a" opacity="0.78"/><rect x="1221" y="389" width="15" height="61" fill="#7a2e2a" opacity="0.78"/><rect x="1237" y="404" width="15" height="46" fill="#7a2e2a" opacity="0.78"/><rect x="1044" y="450" width="207" height="8" fill="#3e2a18" /><path d="M505 300V150Q505 60 640 60Q775 60 775 150V300Z" fill="#0e1c36" stroke="#3e2a18" stroke-width="10"/><circle cx="700" cy="130" r="30" fill="#f3ead0" /><circle cx="688" cy="122" r="26" fill="#0e1c36" /><circle cx="704" cy="115" r="1.3" fill="#dfe8ff" /><circle cx="601" cy="125" r="1.3" fill="#dfe8ff" /><circle cx="583" cy="182" r="1.3" fill="#dfe8ff" /><circle cx="736" cy="180" r="1.3" fill="#dfe8ff" /><circle cx="725" cy="218" r="1.3" fill="#dfe8ff" /><circle cx="689" cy="227" r="1.3" fill="#dfe8ff" /><circle cx="611" cy="111" r="1.3" fill="#dfe8ff" /><circle cx="581" cy="254" r="1.3" fill="#dfe8ff" /><circle cx="754" cy="138" r="1.3" fill="#dfe8ff" /><circle cx="650" cy="151" r="1.3" fill="#dfe8ff" /><circle cx="591" cy="115" r="1.3" fill="#dfe8ff" /><circle cx="680" cy="197" r="1.3" fill="#dfe8ff" /><circle cx="527" cy="139" r="1.3" fill="#dfe8ff" /><circle cx="525" cy="118" r="1.3" fill="#dfe8ff" /><circle cx="715" cy="194" r="1.3" fill="#dfe8ff" /><circle cx="600" cy="127" r="1.3" fill="#dfe8ff" /><circle cx="648" cy="158" r="1.3" fill="#dfe8ff" /><circle cx="577" cy="104" r="1.3" fill="#dfe8ff" /><circle cx="759" cy="173" r="1.3" fill="#dfe8ff" /><circle cx="746" cy="181" r="1.3" fill="#dfe8ff" /><circle cx="651" cy="187" r="1.3" fill="#dfe8ff" /><circle cx="715" cy="225" r="1.3" fill="#dfe8ff" /><circle cx="561" cy="248" r="1.3" fill="#dfe8ff" /><circle cx="602" cy="252" r="1.3" fill="#dfe8ff" /><circle cx="680" cy="268" r="1.3" fill="#dfe8ff" /><path d="M640 62V300M505 190H775" fill="none" stroke="#3e2a18" stroke-width="6"/><path d="M520 300L400 560H880L760 300Z" fill="rgba(170,200,255,0.07)" /><ellipse cx="640" cy="600" rx="260" ry="46" fill="#4a1c20" opacity="0.75"/><ellipse cx="640" cy="600" rx="230" ry="36" fill="none" stroke="#c9a24a" stroke-width="2" opacity="0.6"/><rect x="0" y="462" width="1280" height="10" fill="#1c100a" /><rect x="0" y="0" width="1280" height="680" fill="url(#lbLamp)" /><rect x="0" y="0" width="1280" height="680" fill="url(#lbVig)" /></svg>
  `,
  circus_tent: `
      <svg class="crime-scene-bg-svg" viewBox="0 0 1280 680" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="ccSand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a6a42"/><stop offset="1" stop-color="#3a2a18"/></linearGradient><linearGradient id="ccDark" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="rgba(10,4,8,0.62)"/><stop offset="1" stop-color="rgba(10,4,8,0.35)"/></linearGradient><radialGradient id="ccVig" cx="0.5" cy="0.45" r="0.75"><stop offset="0.5" stop-color="rgba(0,0,0,0)"/><stop offset="1" stop-color="rgba(0,0,0,0.6)"/></radialGradient></defs><rect x="0" y="0" width="1280" height="680" fill="#2a0c10" /><path d="M640 -40L-120 470L-25 470Z" fill="#8e1f27" /><path d="M640 -40L-25 470L70 470Z" fill="#d8c39a" /><path d="M640 -40L70 470L165 470Z" fill="#8e1f27" /><path d="M640 -40L165 470L260 470Z" fill="#d8c39a" /><path d="M640 -40L260 470L355 470Z" fill="#8e1f27" /><path d="M640 -40L355 470L450 470Z" fill="#d8c39a" /><path d="M640 -40L450 470L545 470Z" fill="#8e1f27" /><path d="M640 -40L545 470L640 470Z" fill="#d8c39a" /><path d="M640 -40L640 470L735 470Z" fill="#8e1f27" /><path d="M640 -40L735 470L830 470Z" fill="#d8c39a" /><path d="M640 -40L830 470L925 470Z" fill="#8e1f27" /><path d="M640 -40L925 470L1020 470Z" fill="#d8c39a" /><path d="M640 -40L1020 470L1115 470Z" fill="#8e1f27" /><path d="M640 -40L1115 470L1210 470Z" fill="#d8c39a" /><path d="M640 -40L1210 470L1305 470Z" fill="#8e1f27" /><path d="M640 -40L1305 470L1400 470Z" fill="#d8c39a" /><path d="M640 -40L1400 470L1495 470Z" fill="#8e1f27" /><rect x="0" y="0" width="1280" height="680" fill="url(#ccDark)" /><rect x="0" y="470" width="1280" height="210" fill="url(#ccSand)" /><circle cx="948" cy="636" r="1.5972990902320672" fill="rgba(255,230,180,0.16)" /><circle cx="283" cy="527" r="2.3864989599781463" fill="rgba(255,230,180,0.16)" /><circle cx="13" cy="566" r="1.8044513280835335" fill="rgba(255,230,180,0.16)" /><circle cx="1238" cy="500" r="1.5344384140285308" fill="rgba(255,230,180,0.16)" /><circle cx="1262" cy="659" r="1.0654332247756986" fill="rgba(255,230,180,0.16)" /><circle cx="776" cy="523" r="2.1255686276699954" fill="rgba(255,230,180,0.16)" /><circle cx="925" cy="665" r="1.6761386890072485" fill="rgba(255,230,180,0.16)" /><circle cx="344" cy="540" r="1.0821344388836327" fill="rgba(255,230,180,0.16)" /><circle cx="271" cy="609" r="2.3947606792906497" fill="rgba(255,230,180,0.16)" /><circle cx="1209" cy="496" r="2.2387351475768176" fill="rgba(255,230,180,0.16)" /><circle cx="785" cy="671" r="2.41962233903014" fill="rgba(255,230,180,0.16)" /><circle cx="596" cy="532" r="2.0787776020085937" fill="rgba(255,230,180,0.16)" /><circle cx="863" cy="502" r="2.2361283810941406" fill="rgba(255,230,180,0.16)" /><circle cx="429" cy="581" r="1.44989506413531" fill="rgba(255,230,180,0.16)" /><circle cx="88" cy="531" r="2.1340811596679656" fill="rgba(255,230,180,0.16)" /><circle cx="10" cy="585" r="1.0876629697777356" fill="rgba(255,230,180,0.16)" /><circle cx="775" cy="605" r="1.2226285102782626" fill="rgba(255,230,180,0.16)" /><circle cx="484" cy="588" r="2.1779737580586747" fill="rgba(255,230,180,0.16)" /><circle cx="229" cy="632" r="1.0061993971017889" fill="rgba(255,230,180,0.16)" /><circle cx="1185" cy="530" r="2.432485519077735" fill="rgba(255,230,180,0.16)" /><circle cx="415" cy="564" r="1.0132040964660074" fill="rgba(255,230,180,0.16)" /><circle cx="171" cy="514" r="1.863631104441374" fill="rgba(255,230,180,0.16)" /><circle cx="35" cy="608" r="1.1357384988424557" fill="rgba(255,230,180,0.16)" /><circle cx="1017" cy="617" r="2.473482110478585" fill="rgba(255,230,180,0.16)" /><circle cx="860" cy="497" r="1.6370157145519793" fill="rgba(255,230,180,0.16)" /><circle cx="191" cy="659" r="1.9276802437944078" fill="rgba(255,230,180,0.16)" /><circle cx="353" cy="635" r="2.1514164204397908" fill="rgba(255,230,180,0.16)" /><circle cx="84" cy="493" r="1.4319912142164792" fill="rgba(255,230,180,0.16)" /><circle cx="1241" cy="518" r="2.1922395857371155" fill="rgba(255,230,180,0.16)" /><circle cx="1178" cy="488" r="1.1941369994719033" fill="rgba(255,230,180,0.16)" /><circle cx="824" cy="540" r="1.2587835503951006" fill="rgba(255,230,180,0.16)" /><circle cx="1034" cy="491" r="2.1775931401961666" fill="rgba(255,230,180,0.16)" /><circle cx="1069" cy="631" r="1.904370305235684" fill="rgba(255,230,180,0.16)" /><circle cx="177" cy="568" r="1.1759454591755396" fill="rgba(255,230,180,0.16)" /><circle cx="1196" cy="573" r="1.7220800067190005" fill="rgba(255,230,180,0.16)" /><circle cx="823" cy="530" r="2.577714657150546" fill="rgba(255,230,180,0.16)" /><circle cx="1176" cy="670" r="1.0293865845077543" fill="rgba(255,230,180,0.16)" /><circle cx="1244" cy="564" r="1.0009838990398943" fill="rgba(255,230,180,0.16)" /><circle cx="228" cy="534" r="1.3547294550420577" fill="rgba(255,230,180,0.16)" /><circle cx="552" cy="563" r="2.303518272505004" fill="rgba(255,230,180,0.16)" /><circle cx="629" cy="641" r="1.455819095409744" fill="rgba(255,230,180,0.16)" /><circle cx="1059" cy="494" r="1.0406257436440207" fill="rgba(255,230,180,0.16)" /><circle cx="1147" cy="589" r="1.7957289617786247" fill="rgba(255,230,180,0.16)" /><circle cx="508" cy="624" r="2.1801868088994043" fill="rgba(255,230,180,0.16)" /><circle cx="870" cy="645" r="1.3695253145191073" fill="rgba(255,230,180,0.16)" /><circle cx="821" cy="610" r="1.5967511052589558" fill="rgba(255,230,180,0.16)" /><circle cx="1147" cy="574" r="1.2226171930730982" fill="rgba(255,230,180,0.16)" /><circle cx="594" cy="523" r="2.108232889691278" fill="rgba(255,230,180,0.16)" /><circle cx="530" cy="487" r="1.0808060042795078" fill="rgba(255,230,180,0.16)" /><circle cx="353" cy="547" r="2.514430727532083" fill="rgba(255,230,180,0.16)" /><circle cx="246" cy="635" r="1.2373108984455434" fill="rgba(255,230,180,0.16)" /><circle cx="99" cy="495" r="1.7207005287242156" fill="rgba(255,230,180,0.16)" /><circle cx="796" cy="555" r="1.9784778835152856" fill="rgba(255,230,180,0.16)" /><circle cx="726" cy="552" r="1.2250312147249764" fill="rgba(255,230,180,0.16)" /><circle cx="1150" cy="551" r="1.2196793670865493" fill="rgba(255,230,180,0.16)" /><circle cx="177" cy="671" r="1.8895355736733714" fill="rgba(255,230,180,0.16)" /><circle cx="241" cy="496" r="1.671883659975534" fill="rgba(255,230,180,0.16)" /><circle cx="291" cy="660" r="1.8990807743569642" fill="rgba(255,230,180,0.16)" /><circle cx="784" cy="630" r="2.41948266986305" fill="rgba(255,230,180,0.16)" /><circle cx="346" cy="649" r="2.1447463783521084" fill="rgba(255,230,180,0.16)" /><circle cx="1223" cy="635" r="1.791097299443137" fill="rgba(255,230,180,0.16)" /><circle cx="203" cy="492" r="1.4429621282677378" fill="rgba(255,230,180,0.16)" /><circle cx="262" cy="524" r="2.277457971926734" fill="rgba(255,230,180,0.16)" /><circle cx="172" cy="521" r="2.2482384895044394" fill="rgba(255,230,180,0.16)" /><circle cx="455" cy="483" r="1.324630548666126" fill="rgba(255,230,180,0.16)" /><circle cx="970" cy="596" r="1.9464371271043457" fill="rgba(255,230,180,0.16)" /><circle cx="1117" cy="579" r="1.1331144949561327" fill="rgba(255,230,180,0.16)" /><circle cx="1123" cy="603" r="1.9486906164459852" fill="rgba(255,230,180,0.16)" /><circle cx="537" cy="617" r="1.1065331452046319" fill="rgba(255,230,180,0.16)" /><circle cx="58" cy="628" r="2.5890462110670294" fill="rgba(255,230,180,0.16)" /><circle cx="892" cy="619" r="1.4940181317746093" fill="rgba(255,230,180,0.16)" /><circle cx="1079" cy="617" r="2.0265848625842864" fill="rgba(255,230,180,0.16)" /><circle cx="134" cy="644" r="1.9182006662148394" fill="rgba(255,230,180,0.16)" /><circle cx="615" cy="496" r="2.1598835256611375" fill="rgba(255,230,180,0.16)" /><circle cx="281" cy="506" r="1.1593898975792" fill="rgba(255,230,180,0.16)" /><circle cx="1006" cy="596" r="1.0967149554516757" fill="rgba(255,230,180,0.16)" /><circle cx="108" cy="653" r="1.9646686199808552" fill="rgba(255,230,180,0.16)" /><circle cx="764" cy="542" r="2.4059744412737123" fill="rgba(255,230,180,0.16)" /><circle cx="473" cy="575" r="2.3169944758716494" fill="rgba(255,230,180,0.16)" /><circle cx="1173" cy="639" r="1.7934732541543172" fill="rgba(255,230,180,0.16)" /><circle cx="497" cy="489" r="1.9959195804233458" fill="rgba(255,230,180,0.16)" /><circle cx="173" cy="636" r="1.0750570258862489" fill="rgba(255,230,180,0.16)" /><circle cx="839" cy="584" r="1.9416904696102706" fill="rgba(255,230,180,0.16)" /><circle cx="165" cy="528" r="1.0545775009169096" fill="rgba(255,230,180,0.16)" /><circle cx="371" cy="501" r="1.1038024786694403" fill="rgba(255,230,180,0.16)" /><circle cx="726" cy="639" r="1.752386755311692" fill="rgba(255,230,180,0.16)" /><circle cx="1096" cy="601" r="1.041554650110537" fill="rgba(255,230,180,0.16)" /><circle cx="154" cy="565" r="1.1353605125286674" fill="rgba(255,230,180,0.16)" /><circle cx="658" cy="482" r="1.7421589369063315" fill="rgba(255,230,180,0.16)" /><circle cx="919" cy="631" r="1.2377276894612912" fill="rgba(255,230,180,0.16)" /><circle cx="790" cy="602" r="2.332455016826479" fill="rgba(255,230,180,0.16)" /><circle cx="217" cy="569" r="2.0739789632715757" fill="rgba(255,230,180,0.16)" /><circle cx="924" cy="513" r="1.3074604149899947" fill="rgba(255,230,180,0.16)" /><circle cx="452" cy="507" r="1.176970160636076" fill="rgba(255,230,180,0.16)" /><circle cx="245" cy="499" r="2.501009388510221" fill="rgba(255,230,180,0.16)" /><circle cx="169" cy="575" r="1.1657921998626732" fill="rgba(255,230,180,0.16)" /><circle cx="48" cy="599" r="2.0024871769191446" fill="rgba(255,230,180,0.16)" /><circle cx="410" cy="574" r="2.3989235238398754" fill="rgba(255,230,180,0.16)" /><circle cx="166" cy="540" r="1.008754482941206" fill="rgba(255,230,180,0.16)" /><circle cx="1060" cy="654" r="1.3157721402106417" fill="rgba(255,230,180,0.16)" /><circle cx="899" cy="544" r="2.5102431012482107" fill="rgba(255,230,180,0.16)" /><circle cx="45" cy="506" r="1.8311113452907835" fill="rgba(255,230,180,0.16)" /><circle cx="854" cy="494" r="2.4382494121937297" fill="rgba(255,230,180,0.16)" /><circle cx="973" cy="560" r="1.9684050306659504" fill="rgba(255,230,180,0.16)" /><circle cx="451" cy="643" r="1.093774875178251" fill="rgba(255,230,180,0.16)" /><circle cx="563" cy="513" r="1.480237961279053" fill="rgba(255,230,180,0.16)" /><circle cx="382" cy="570" r="2.2580619452190334" fill="rgba(255,230,180,0.16)" /><circle cx="825" cy="481" r="2.402520739762984" fill="rgba(255,230,180,0.16)" /><circle cx="619" cy="504" r="1.0471476235112953" fill="rgba(255,230,180,0.16)" /><circle cx="899" cy="543" r="1.6665242147942836" fill="rgba(255,230,180,0.16)" /><circle cx="658" cy="605" r="1.9014243524902066" fill="rgba(255,230,180,0.16)" /><circle cx="817" cy="590" r="1.3342918166942093" fill="rgba(255,230,180,0.16)" /><circle cx="566" cy="557" r="1.7387994345022477" fill="rgba(255,230,180,0.16)" /><circle cx="1250" cy="625" r="1.7294554882041604" fill="rgba(255,230,180,0.16)" /><circle cx="788" cy="527" r="1.5271615314741829" fill="rgba(255,230,180,0.16)" /><circle cx="120" cy="563" r="1.1469210406609496" fill="rgba(255,230,180,0.16)" /><circle cx="650" cy="619" r="1.0429810069628014" fill="rgba(255,230,180,0.16)" /><circle cx="432" cy="662" r="1.583367140993626" fill="rgba(255,230,180,0.16)" /><circle cx="281" cy="640" r="1.1374640981894313" fill="rgba(255,230,180,0.16)" /><circle cx="915" cy="635" r="1.9592176170540303" fill="rgba(255,230,180,0.16)" /><circle cx="788" cy="534" r="2.115212089323272" fill="rgba(255,230,180,0.16)" /><circle cx="686" cy="499" r="1.0305946906777994" fill="rgba(255,230,180,0.16)" /><circle cx="1131" cy="587" r="1.7529553321283875" fill="rgba(255,230,180,0.16)" /><circle cx="662" cy="611" r="1.8037575018297964" fill="rgba(255,230,180,0.16)" /><circle cx="948" cy="663" r="1.005115440901019" fill="rgba(255,230,180,0.16)" /><circle cx="1092" cy="532" r="1.1142800357787608" fill="rgba(255,230,180,0.16)" /><circle cx="22" cy="560" r="1.067232085364955" fill="rgba(255,230,180,0.16)" /><circle cx="305" cy="564" r="1.2612779103948886" fill="rgba(255,230,180,0.16)" /><circle cx="196" cy="610" r="2.3185070251200215" fill="rgba(255,230,180,0.16)" /><circle cx="826" cy="646" r="2.3436087178642646" fill="rgba(255,230,180,0.16)" /><circle cx="797" cy="630" r="1.8099317534969326" fill="rgba(255,230,180,0.16)" /><circle cx="276" cy="610" r="2.1043390197445406" fill="rgba(255,230,180,0.16)" /><circle cx="735" cy="549" r="1.323179284577909" fill="rgba(255,230,180,0.16)" /><circle cx="788" cy="625" r="1.2918893313349833" fill="rgba(255,230,180,0.16)" /><circle cx="1254" cy="525" r="1.9132353683894152" fill="rgba(255,230,180,0.16)" /><circle cx="19" cy="558" r="2.0947332368795153" fill="rgba(255,230,180,0.16)" /><circle cx="41" cy="551" r="1.7660602393453613" fill="rgba(255,230,180,0.16)" /><circle cx="874" cy="503" r="1.4364923868769535" fill="rgba(255,230,180,0.16)" /><circle cx="294" cy="612" r="1.7223637041903626" fill="rgba(255,230,180,0.16)" /><circle cx="475" cy="525" r="1.5296786802610183" fill="rgba(255,230,180,0.16)" /><circle cx="711" cy="670" r="1.9614303594928142" fill="rgba(255,230,180,0.16)" /><circle cx="1117" cy="551" r="2.4861960571327657" fill="rgba(255,230,180,0.16)" /><circle cx="53" cy="628" r="1.2982528393001365" fill="rgba(255,230,180,0.16)" /><circle cx="197" cy="596" r="1.215280238875537" fill="rgba(255,230,180,0.16)" /><circle cx="431" cy="671" r="1.8690159336848415" fill="rgba(255,230,180,0.16)" /><circle cx="865" cy="535" r="1.824580242667419" fill="rgba(255,230,180,0.16)" /><circle cx="1164" cy="588" r="1.0160228949389332" fill="rgba(255,230,180,0.16)" /><circle cx="1136" cy="492" r="2.4978637549107034" fill="rgba(255,230,180,0.16)" /><circle cx="726" cy="607" r="1.5953155167210555" fill="rgba(255,230,180,0.16)" /><circle cx="762" cy="582" r="2.41869134263517" fill="rgba(255,230,180,0.16)" /><circle cx="895" cy="641" r="2.162522685099456" fill="rgba(255,230,180,0.16)" /><circle cx="390" cy="622" r="1.1580006351218357" fill="rgba(255,230,180,0.16)" /><circle cx="340" cy="630" r="1.1358189569824273" fill="rgba(255,230,180,0.16)" /><circle cx="726" cy="546" r="2.421637955273582" fill="rgba(255,230,180,0.16)" /><circle cx="961" cy="614" r="1.2981330008617429" fill="rgba(255,230,180,0.16)" /><circle cx="1087" cy="483" r="2.492586406019222" fill="rgba(255,230,180,0.16)" /><circle cx="1105" cy="565" r="2.0726397183294085" fill="rgba(255,230,180,0.16)" /><circle cx="354" cy="487" r="1.0903875317146396" fill="rgba(255,230,180,0.16)" /><circle cx="1201" cy="628" r="2.5531133437198994" fill="rgba(255,230,180,0.16)" /><circle cx="693" cy="552" r="2.1314556256505024" fill="rgba(255,230,180,0.16)" /><ellipse cx="640" cy="590" rx="470" ry="70" fill="none" stroke="#a8261f" stroke-width="16"/><ellipse cx="640" cy="590" rx="470" ry="70" fill="none" stroke="#f0d9a0" stroke-width="3" stroke-dasharray="26 22"/><rect x="300" y="0" width="14" height="480" fill="#4a4e54" /><rect x="296" y="40" width="22" height="5" fill="#6a7078" /><rect x="296" y="100" width="22" height="5" fill="#6a7078" /><rect x="296" y="160" width="22" height="5" fill="#6a7078" /><rect x="296" y="220" width="22" height="5" fill="#6a7078" /><rect x="296" y="280" width="22" height="5" fill="#6a7078" /><rect x="296" y="340" width="22" height="5" fill="#6a7078" /><rect x="296" y="400" width="22" height="5" fill="#6a7078" /><rect x="296" y="460" width="22" height="5" fill="#6a7078" /><rect x="960" y="0" width="14" height="480" fill="#4a4e54" /><rect x="956" y="40" width="22" height="5" fill="#6a7078" /><rect x="956" y="100" width="22" height="5" fill="#6a7078" /><rect x="956" y="160" width="22" height="5" fill="#6a7078" /><rect x="956" y="220" width="22" height="5" fill="#6a7078" /><rect x="956" y="280" width="22" height="5" fill="#6a7078" /><rect x="956" y="340" width="22" height="5" fill="#6a7078" /><rect x="956" y="400" width="22" height="5" fill="#6a7078" /><rect x="956" y="460" width="22" height="5" fill="#6a7078" /><path d="M307 22H967" fill="none" stroke="#8a8f96" stroke-width="5"/><path d="M390 22L220 470L510 470Z" fill="rgba(255,225,140,0.09)" /><circle cx="390" cy="26" r="17" fill="#2a2a2e" /><circle cx="390" cy="32" r="9" fill="#ffe7a0" /><path d="M890 22L720 470L1010 470Z" fill="rgba(255,225,140,0.09)" /><circle cx="890" cy="26" r="17" fill="#2a2a2e" /><circle cx="890" cy="32" r="9" fill="#ffe7a0" /><path d="M0 0Q32 38 64 0Z" fill="#e8b923" /><path d="M64 0Q96 46 128 0Z" fill="#c3262e" /><path d="M128 0Q160 38 192 0Z" fill="#e8b923" /><path d="M192 0Q224 46 256 0Z" fill="#c3262e" /><path d="M256 0Q288 38 320 0Z" fill="#e8b923" /><path d="M320 0Q352 46 384 0Z" fill="#c3262e" /><path d="M384 0Q416 38 448 0Z" fill="#e8b923" /><path d="M448 0Q480 46 512 0Z" fill="#c3262e" /><path d="M512 0Q544 38 576 0Z" fill="#e8b923" /><path d="M576 0Q608 46 640 0Z" fill="#c3262e" /><path d="M640 0Q672 38 704 0Z" fill="#e8b923" /><path d="M704 0Q736 46 768 0Z" fill="#c3262e" /><path d="M768 0Q800 38 832 0Z" fill="#e8b923" /><path d="M832 0Q864 46 896 0Z" fill="#c3262e" /><path d="M896 0Q928 38 960 0Z" fill="#e8b923" /><path d="M960 0Q992 46 1024 0Z" fill="#c3262e" /><path d="M1024 0Q1056 38 1088 0Z" fill="#e8b923" /><path d="M1088 0Q1120 46 1152 0Z" fill="#c3262e" /><path d="M1152 0Q1184 38 1216 0Z" fill="#e8b923" /><path d="M1216 0Q1248 46 1280 0Z" fill="#c3262e" /><rect x="0" y="0" width="1280" height="680" fill="url(#ccVig)" /></svg>
  `,
  deepsea_lab: `
      <svg class="crime-scene-bg-svg" viewBox="0 0 1280 680" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="dsWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#23424a"/><stop offset="1" stop-color="#142a30"/></linearGradient><linearGradient id="dsFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a3a3e"/><stop offset="1" stop-color="#0b1416"/></linearGradient><linearGradient id="dsSea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0f6a86"/><stop offset="1" stop-color="#032434"/></linearGradient><radialGradient id="dsGlow" cx="640" cy="0" r="700" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="rgba(120,230,255,0.14)"/><stop offset="1" stop-color="rgba(0,0,0,0)"/></radialGradient><radialGradient id="dsVig" cx="0.5" cy="0.45" r="0.75"><stop offset="0.55" stop-color="rgba(0,0,0,0)"/><stop offset="1" stop-color="rgba(0,0,0,0.6)"/></radialGradient></defs><rect x="0" y="0" width="1280" height="680" fill="url(#dsWall)" /><path d="M0 0V470" fill="none" stroke="#0c181c" stroke-width="6"/><circle cx="12" cy="24" r="3" fill="#5a747a" /><circle cx="12" cy="76" r="3" fill="#5a747a" /><circle cx="12" cy="128" r="3" fill="#5a747a" /><circle cx="12" cy="180" r="3" fill="#5a747a" /><circle cx="12" cy="232" r="3" fill="#5a747a" /><circle cx="12" cy="284" r="3" fill="#5a747a" /><circle cx="12" cy="336" r="3" fill="#5a747a" /><circle cx="12" cy="388" r="3" fill="#5a747a" /><circle cx="12" cy="440" r="3" fill="#5a747a" /><path d="M213 0V470" fill="none" stroke="#0c181c" stroke-width="6"/><circle cx="225" cy="24" r="3" fill="#5a747a" /><circle cx="225" cy="76" r="3" fill="#5a747a" /><circle cx="225" cy="128" r="3" fill="#5a747a" /><circle cx="225" cy="180" r="3" fill="#5a747a" /><circle cx="225" cy="232" r="3" fill="#5a747a" /><circle cx="225" cy="284" r="3" fill="#5a747a" /><circle cx="225" cy="336" r="3" fill="#5a747a" /><circle cx="225" cy="388" r="3" fill="#5a747a" /><circle cx="225" cy="440" r="3" fill="#5a747a" /><path d="M426 0V470" fill="none" stroke="#0c181c" stroke-width="6"/><circle cx="438" cy="24" r="3" fill="#5a747a" /><circle cx="438" cy="76" r="3" fill="#5a747a" /><circle cx="438" cy="128" r="3" fill="#5a747a" /><circle cx="438" cy="180" r="3" fill="#5a747a" /><circle cx="438" cy="232" r="3" fill="#5a747a" /><circle cx="438" cy="284" r="3" fill="#5a747a" /><circle cx="438" cy="336" r="3" fill="#5a747a" /><circle cx="438" cy="388" r="3" fill="#5a747a" /><circle cx="438" cy="440" r="3" fill="#5a747a" /><path d="M639 0V470" fill="none" stroke="#0c181c" stroke-width="6"/><circle cx="651" cy="24" r="3" fill="#5a747a" /><circle cx="651" cy="76" r="3" fill="#5a747a" /><circle cx="651" cy="128" r="3" fill="#5a747a" /><circle cx="651" cy="180" r="3" fill="#5a747a" /><circle cx="651" cy="232" r="3" fill="#5a747a" /><circle cx="651" cy="284" r="3" fill="#5a747a" /><circle cx="651" cy="336" r="3" fill="#5a747a" /><circle cx="651" cy="388" r="3" fill="#5a747a" /><circle cx="651" cy="440" r="3" fill="#5a747a" /><path d="M852 0V470" fill="none" stroke="#0c181c" stroke-width="6"/><circle cx="864" cy="24" r="3" fill="#5a747a" /><circle cx="864" cy="76" r="3" fill="#5a747a" /><circle cx="864" cy="128" r="3" fill="#5a747a" /><circle cx="864" cy="180" r="3" fill="#5a747a" /><circle cx="864" cy="232" r="3" fill="#5a747a" /><circle cx="864" cy="284" r="3" fill="#5a747a" /><circle cx="864" cy="336" r="3" fill="#5a747a" /><circle cx="864" cy="388" r="3" fill="#5a747a" /><circle cx="864" cy="440" r="3" fill="#5a747a" /><path d="M1065 0V470" fill="none" stroke="#0c181c" stroke-width="6"/><circle cx="1077" cy="24" r="3" fill="#5a747a" /><circle cx="1077" cy="76" r="3" fill="#5a747a" /><circle cx="1077" cy="128" r="3" fill="#5a747a" /><circle cx="1077" cy="180" r="3" fill="#5a747a" /><circle cx="1077" cy="232" r="3" fill="#5a747a" /><circle cx="1077" cy="284" r="3" fill="#5a747a" /><circle cx="1077" cy="336" r="3" fill="#5a747a" /><circle cx="1077" cy="388" r="3" fill="#5a747a" /><circle cx="1077" cy="440" r="3" fill="#5a747a" /><path d="M1278 0V470" fill="none" stroke="#0c181c" stroke-width="6"/><circle cx="1290" cy="24" r="3" fill="#5a747a" /><circle cx="1290" cy="76" r="3" fill="#5a747a" /><circle cx="1290" cy="128" r="3" fill="#5a747a" /><circle cx="1290" cy="180" r="3" fill="#5a747a" /><circle cx="1290" cy="232" r="3" fill="#5a747a" /><circle cx="1290" cy="284" r="3" fill="#5a747a" /><circle cx="1290" cy="336" r="3" fill="#5a747a" /><circle cx="1290" cy="388" r="3" fill="#5a747a" /><circle cx="1290" cy="440" r="3" fill="#5a747a" /><circle cx="225" cy="230" r="92" fill="#3a5056" /><circle cx="225" cy="230" r="76" fill="url(#dsSea)" /><circle cx="225" cy="230" r="76" fill="none" stroke="#0c181c" stroke-width="5"/><circle cx="243" cy="179" r="1.8577781093502292" fill="rgba(180,230,255,0.5)" /><circle cx="243" cy="176" r="1.4121964642790035" fill="rgba(180,230,255,0.5)" /><circle cx="274" cy="237" r="2.647177745066891" fill="rgba(180,230,255,0.5)" /><circle cx="253" cy="278" r="1.3204591130376393" fill="rgba(180,230,255,0.5)" /><circle cx="236" cy="237" r="1.6555456232441863" fill="rgba(180,230,255,0.5)" /><circle cx="201" cy="270" r="2.99311398507891" fill="rgba(180,230,255,0.5)" /><circle cx="175" cy="228" r="2.7203220745725822" fill="rgba(180,230,255,0.5)" /><circle cx="247" cy="220" r="1.7632119718382357" fill="rgba(180,230,255,0.5)" /><circle cx="206" cy="280" r="2.349929694269912" fill="rgba(180,230,255,0.5)" /><circle cx="228" cy="197" r="2.3717229709491896" fill="rgba(180,230,255,0.5)" /><circle cx="254" cy="221" r="1.2659562894244256" fill="rgba(180,230,255,0.5)" /><circle cx="268" cy="285" r="2.964826498022382" fill="rgba(180,230,255,0.5)" /><circle cx="226" cy="253" r="1.7504859871307108" fill="rgba(180,230,255,0.5)" /><circle cx="244" cy="175" r="1.4713078608210761" fill="rgba(180,230,255,0.5)" /><circle cx="194" cy="213" r="2.0726903284511806" fill="rgba(180,230,255,0.5)" /><circle cx="268" cy="205" r="1.6287276099129013" fill="rgba(180,230,255,0.5)" /><circle cx="240" cy="232" r="1.8720619152482445" fill="rgba(180,230,255,0.5)" /><circle cx="178" cy="258" r="2.16909245140386" fill="rgba(180,230,255,0.5)" /><path d="M195 245q16 -12 34 0l12 -8v18l-12 -8q-18 12 -34 -2z" fill="rgba(10,30,40,0.8)" /><circle cx="317.0" cy="230.0" r="4" fill="#9ab0b6" /><circle cx="290.0538238691624" cy="295.0538238691624" r="4" fill="#9ab0b6" /><circle cx="225.0" cy="322.0" r="4" fill="#9ab0b6" /><circle cx="159.9461761308376" cy="295.0538238691624" r="4" fill="#9ab0b6" /><circle cx="133.0" cy="230.0" r="4" fill="#9ab0b6" /><circle cx="159.9461761308376" cy="164.9461761308376" r="4" fill="#9ab0b6" /><circle cx="224.99999999999997" cy="138.0" r="4" fill="#9ab0b6" /><circle cx="290.05382386916233" cy="164.9461761308376" r="4" fill="#9ab0b6" /><circle cx="640" cy="230" r="92" fill="#3a5056" /><circle cx="640" cy="230" r="76" fill="url(#dsSea)" /><circle cx="640" cy="230" r="76" fill="none" stroke="#0c181c" stroke-width="5"/><circle cx="693" cy="239" r="1.3128378367748128" fill="rgba(180,230,255,0.5)" /><circle cx="613" cy="227" r="1.4767480051059256" fill="rgba(180,230,255,0.5)" /><circle cx="589" cy="238" r="1.602328506380064" fill="rgba(180,230,255,0.5)" /><circle cx="662" cy="259" r="1.1440695454699357" fill="rgba(180,230,255,0.5)" /><circle cx="694" cy="185" r="1.299376269942803" fill="rgba(180,230,255,0.5)" /><circle cx="657" cy="222" r="2.825925165434249" fill="rgba(180,230,255,0.5)" /><circle cx="604" cy="189" r="2.9275930788444384" fill="rgba(180,230,255,0.5)" /><circle cx="683" cy="187" r="1.8831016446108182" fill="rgba(180,230,255,0.5)" /><circle cx="688" cy="199" r="2.8953878484469815" fill="rgba(180,230,255,0.5)" /><circle cx="640" cy="228" r="1.891214538298277" fill="rgba(180,230,255,0.5)" /><circle cx="672" cy="210" r="1.2870264294334168" fill="rgba(180,230,255,0.5)" /><circle cx="651" cy="197" r="2.7297651785534995" fill="rgba(180,230,255,0.5)" /><circle cx="619" cy="233" r="1.6051400626441508" fill="rgba(180,230,255,0.5)" /><circle cx="669" cy="258" r="2.8860509666957803" fill="rgba(180,230,255,0.5)" /><circle cx="607" cy="274" r="1.3521788787861673" fill="rgba(180,230,255,0.5)" /><circle cx="683" cy="219" r="1.656127861659386" fill="rgba(180,230,255,0.5)" /><circle cx="613" cy="175" r="2.0897011118020594" fill="rgba(180,230,255,0.5)" /><circle cx="590" cy="217" r="2.793852751246441" fill="rgba(180,230,255,0.5)" /><path d="M610 245q16 -12 34 0l12 -8v18l-12 -8q-18 12 -34 -2z" fill="rgba(10,30,40,0.8)" /><circle cx="732.0" cy="230.0" r="4" fill="#9ab0b6" /><circle cx="705.0538238691623" cy="295.0538238691624" r="4" fill="#9ab0b6" /><circle cx="640.0" cy="322.0" r="4" fill="#9ab0b6" /><circle cx="574.9461761308377" cy="295.0538238691624" r="4" fill="#9ab0b6" /><circle cx="548.0" cy="230.0" r="4" fill="#9ab0b6" /><circle cx="574.9461761308376" cy="164.9461761308376" r="4" fill="#9ab0b6" /><circle cx="640.0" cy="138.0" r="4" fill="#9ab0b6" /><circle cx="705.0538238691623" cy="164.9461761308376" r="4" fill="#9ab0b6" /><circle cx="1055" cy="230" r="92" fill="#3a5056" /><circle cx="1055" cy="230" r="76" fill="url(#dsSea)" /><circle cx="1055" cy="230" r="76" fill="none" stroke="#0c181c" stroke-width="5"/><circle cx="1031" cy="185" r="1.523534557939409" fill="rgba(180,230,255,0.5)" /><circle cx="1051" cy="249" r="1.316464087226792" fill="rgba(180,230,255,0.5)" /><circle cx="1063" cy="261" r="2.7869539147825275" fill="rgba(180,230,255,0.5)" /><circle cx="1094" cy="242" r="2.984542592026797" fill="rgba(180,230,255,0.5)" /><circle cx="1034" cy="241" r="1.965189093382729" fill="rgba(180,230,255,0.5)" /><circle cx="1063" cy="183" r="1.3326180948225574" fill="rgba(180,230,255,0.5)" /><circle cx="1086" cy="234" r="2.795976719277052" fill="rgba(180,230,255,0.5)" /><circle cx="1017" cy="228" r="2.0825849858661747" fill="rgba(180,230,255,0.5)" /><circle cx="1044" cy="243" r="1.7756405396743975" fill="rgba(180,230,255,0.5)" /><circle cx="1089" cy="196" r="2.1174400663576547" fill="rgba(180,230,255,0.5)" /><circle cx="1012" cy="228" r="2.658133045365182" fill="rgba(180,230,255,0.5)" /><circle cx="1000" cy="231" r="2.0708369026324256" fill="rgba(180,230,255,0.5)" /><circle cx="1006" cy="219" r="1.1854868106843834" fill="rgba(180,230,255,0.5)" /><circle cx="1013" cy="252" r="1.9081566606976395" fill="rgba(180,230,255,0.5)" /><circle cx="1102" cy="237" r="1.2785993137753051" fill="rgba(180,230,255,0.5)" /><circle cx="1110" cy="230" r="2.5492029115723396" fill="rgba(180,230,255,0.5)" /><circle cx="1057" cy="218" r="2.452430401133322" fill="rgba(180,230,255,0.5)" /><circle cx="1100" cy="264" r="1.9164919320242195" fill="rgba(180,230,255,0.5)" /><path d="M1025 245q16 -12 34 0l12 -8v18l-12 -8q-18 12 -34 -2z" fill="rgba(10,30,40,0.8)" /><circle cx="1147.0" cy="230.0" r="4" fill="#9ab0b6" /><circle cx="1120.0538238691624" cy="295.0538238691624" r="4" fill="#9ab0b6" /><circle cx="1055.0" cy="322.0" r="4" fill="#9ab0b6" /><circle cx="989.9461761308377" cy="295.0538238691624" r="4" fill="#9ab0b6" /><circle cx="963.0" cy="230.0" r="4" fill="#9ab0b6" /><circle cx="989.9461761308376" cy="164.9461761308376" r="4" fill="#9ab0b6" /><circle cx="1055.0" cy="138.0" r="4" fill="#9ab0b6" /><circle cx="1120.0538238691624" cy="164.9461761308376" r="4" fill="#9ab0b6" /><rect x="0" y="26" width="1280" height="14" fill="#b98a3a" rx="7"/><rect x="60" y="22" width="16" height="22" fill="#2a3a40" rx="3"/><rect x="250" y="22" width="16" height="22" fill="#2a3a40" rx="3"/><rect x="440" y="22" width="16" height="22" fill="#2a3a40" rx="3"/><rect x="630" y="22" width="16" height="22" fill="#2a3a40" rx="3"/><rect x="820" y="22" width="16" height="22" fill="#2a3a40" rx="3"/><rect x="1010" y="22" width="16" height="22" fill="#2a3a40" rx="3"/><rect x="1200" y="22" width="16" height="22" fill="#2a3a40" rx="3"/><rect x="0" y="52" width="1280" height="14" fill="#4a8a7a" rx="7"/><rect x="60" y="48" width="16" height="22" fill="#2a3a40" rx="3"/><rect x="250" y="48" width="16" height="22" fill="#2a3a40" rx="3"/><rect x="440" y="48" width="16" height="22" fill="#2a3a40" rx="3"/><rect x="630" y="48" width="16" height="22" fill="#2a3a40" rx="3"/><rect x="820" y="48" width="16" height="22" fill="#2a3a40" rx="3"/><rect x="1010" y="48" width="16" height="22" fill="#2a3a40" rx="3"/><rect x="1200" y="48" width="16" height="22" fill="#2a3a40" rx="3"/><rect x="0" y="405" width="1280" height="14" fill="#8a3a34" rx="7"/><rect x="60" y="401" width="16" height="22" fill="#2a3a40" rx="3"/><rect x="250" y="401" width="16" height="22" fill="#2a3a40" rx="3"/><rect x="440" y="401" width="16" height="22" fill="#2a3a40" rx="3"/><rect x="630" y="401" width="16" height="22" fill="#2a3a40" rx="3"/><rect x="820" y="401" width="16" height="22" fill="#2a3a40" rx="3"/><rect x="1010" y="401" width="16" height="22" fill="#2a3a40" rx="3"/><rect x="1200" y="401" width="16" height="22" fill="#2a3a40" rx="3"/><rect x="0" y="470" width="1280" height="210" fill="url(#dsFloor)" /><path d="M-26 470L-1160 680" fill="none" stroke="rgba(0,0,0,0.45)" stroke-width="2"/><path d="M48 470L-960 680" fill="none" stroke="rgba(0,0,0,0.45)" stroke-width="2"/><path d="M122 470L-760 680" fill="none" stroke="rgba(0,0,0,0.45)" stroke-width="2"/><path d="M196 470L-560 680" fill="none" stroke="rgba(0,0,0,0.45)" stroke-width="2"/><path d="M270 470L-360 680" fill="none" stroke="rgba(0,0,0,0.45)" stroke-width="2"/><path d="M344 470L-160 680" fill="none" stroke="rgba(0,0,0,0.45)" stroke-width="2"/><path d="M418 470L40 680" fill="none" stroke="rgba(0,0,0,0.45)" stroke-width="2"/><path d="M492 470L240 680" fill="none" stroke="rgba(0,0,0,0.45)" stroke-width="2"/><path d="M566 470L440 680" fill="none" stroke="rgba(0,0,0,0.45)" stroke-width="2"/><path d="M640 470L640 680" fill="none" stroke="rgba(0,0,0,0.45)" stroke-width="2"/><path d="M714 470L840 680" fill="none" stroke="rgba(0,0,0,0.45)" stroke-width="2"/><path d="M788 470L1040 680" fill="none" stroke="rgba(0,0,0,0.45)" stroke-width="2"/><path d="M862 470L1240 680" fill="none" stroke="rgba(0,0,0,0.45)" stroke-width="2"/><path d="M936 470L1440 680" fill="none" stroke="rgba(0,0,0,0.45)" stroke-width="2"/><path d="M1010 470L1640 680" fill="none" stroke="rgba(0,0,0,0.45)" stroke-width="2"/><path d="M1084 470L1840 680" fill="none" stroke="rgba(0,0,0,0.45)" stroke-width="2"/><path d="M1158 470L2040 680" fill="none" stroke="rgba(0,0,0,0.45)" stroke-width="2"/><path d="M1232 470L2240 680" fill="none" stroke="rgba(0,0,0,0.45)" stroke-width="2"/><path d="M1306 470L2440 680" fill="none" stroke="rgba(0,0,0,0.45)" stroke-width="2"/><path d="M0 505H1280" fill="none" stroke="rgba(0,0,0,0.4)" stroke-width="2"/><path d="M0 555H1280" fill="none" stroke="rgba(0,0,0,0.4)" stroke-width="2"/><path d="M0 625H1280" fill="none" stroke="rgba(0,0,0,0.4)" stroke-width="2"/><rect x="0" y="462" width="1280" height="12" fill="#081114" /><path d="M80 470h60l-18 -12h-60z" fill="#e8b923" opacity="0.5"/><path d="M250 470h60l-18 -12h-60z" fill="#e8b923" opacity="0.5"/><path d="M420 470h60l-18 -12h-60z" fill="#e8b923" opacity="0.5"/><path d="M590 470h60l-18 -12h-60z" fill="#e8b923" opacity="0.5"/><path d="M760 470h60l-18 -12h-60z" fill="#e8b923" opacity="0.5"/><path d="M930 470h60l-18 -12h-60z" fill="#e8b923" opacity="0.5"/><path d="M1100 470h60l-18 -12h-60z" fill="#e8b923" opacity="0.5"/><path d="M1270 470h60l-18 -12h-60z" fill="#e8b923" opacity="0.5"/><rect x="0" y="0" width="1280" height="680" fill="url(#dsGlow)" /><rect x="0" y="0" width="1280" height="680" fill="url(#dsVig)" /></svg>
  `,
  art_gallery: `
    <svg class="crime-scene-bg-svg" viewBox="0 0 1280 680" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="gWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0f172a" /><stop offset="100%" stop-color="#1e293b" />
        </linearGradient>
        <linearGradient id="gFloor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#1e293b" /><stop offset="100%" stop-color="#090d16" />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="1280" height="440" fill="url(#gWall)" />
      <polygon points="0,0 200,80 200,440 0,540" fill="#131c31" stroke="#334155" stroke-width="2" />
      <polygon points="1280,0 1080,80 1080,440 1280,540" fill="#131c31" stroke="#334155" stroke-width="2" />
      <!-- 대리석 바닥 타일 -->
      <polygon points="0,540 200,440 1080,440 1280,540 1280,680 0,680" fill="url(#gFloor)" stroke="#475569" stroke-width="2" />
      <!-- 미술관 벽면 액자들 -->
      <rect x="270" y="130" width="140" height="180" fill="#172554" stroke="#e0a96d" stroke-width="4" />
      <rect x="870" y="130" width="140" height="180" fill="#31102f" stroke="#e0a96d" stroke-width="4" />
      <!-- 천장 스포트라이트 빔 -->
      <polygon points="640,0 490,560 790,560" fill="rgba(56, 189, 248, 0.10)" />
      <!-- 붉은 보안 레이저 라인 연출 -->
      <line x1="200" y1="390" x2="1080" y2="390" stroke="rgba(239, 68, 68, 0.45)" stroke-width="2" stroke-dasharray="8,6" />
      <line x1="200" y1="240" x2="1080" y2="490" stroke="rgba(239, 68, 68, 0.35)" stroke-width="1.5" stroke-dasharray="6,6" />
    </svg>
  `,
  luxury_train: `
    <svg class="crime-scene-bg-svg" viewBox="0 0 1280 680" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="tWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#1f1614" /><stop offset="100%" stop-color="#33221d" />
        </linearGradient>
      </defs>
      <!-- 열차 원목 객실 벽면 -->
      <rect x="0" y="0" width="1280" height="460" fill="url(#tWall)" />
      <!-- 열차 천장 아치 몰딩 -->
      <path d="M0,70 Q640,10 1280,70" fill="none" stroke="#c89654" stroke-width="4" />
      <rect x="0" y="340" width="1280" height="120" fill="#241713" stroke="#784f37" stroke-width="2" />
      <!-- 열차 카펫 바닥 -->
      <polygon points="0,460 1280,460 1280,680 0,680" fill="#1b263b" stroke="#c89654" stroke-width="3" />
      <!-- 좌측 침대칸 소파 구조물 -->
      <rect x="90" y="350" width="360" height="150" rx="14" fill="#4a1525" stroke="#8c3b4f" stroke-width="3" />
    </svg>
  `
};

// 2. 재사용 가능한 오브젝트 아이콘 SVG 프리셋 라이브러리 (Gemini가 iconType만 지정하면 자동 렌더링)
const OBJECT_SVG_LIBRARY = {
  door: `<svg width="90" height="170" viewBox="0 0 92 185"><defs><linearGradient id="odW" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5a3520"/><stop offset="1" stop-color="#2c1910"/></linearGradient><radialGradient id="odK" cx="0.35" cy="0.35" r="0.7"><stop offset="0" stop-color="#ffe7a8"/><stop offset="1" stop-color="#7a5418"/></radialGradient></defs><polygon points="2,9 90,1 90,176 2,184" fill="#1a0f09" stroke="#3a2416" stroke-width="3"/><polygon points="7,13 85,6 85,172 7,180" fill="#040202"/><polygon points="66,8 85,6 85,172 66,173" fill="rgba(255,196,120,0.32)"/><polygon points="7,13 68,4 68,177 7,180" fill="url(#odW)"/><polygon points="7,13 68,4 68,7 7,16" fill="rgba(255,220,170,0.15)"/><polygon points="15,23 60,16 60,82 15,86" fill="rgba(0,0,0,0.22)" stroke="rgba(255,220,180,0.14)" stroke-width="1.5"/><polygon points="15,98 60,95 60,166 15,169" fill="rgba(0,0,0,0.22)" stroke="rgba(255,220,180,0.14)" stroke-width="1.5"/><path d="M20,30 Q30,50 22,80 M44,22 Q50,60 46,80 M24,104 Q34,130 26,160" stroke="rgba(0,0,0,0.18)" stroke-width="1.2" fill="none"/><rect x="55" y="89" width="7" height="18" rx="2" fill="#6a4a18"/><circle cx="58.5" cy="98" r="4.6" fill="url(#odK)"/><circle cx="57" cy="96.5" r="1.4" fill="rgba(255,255,255,0.7)"/><ellipse cx="56" cy="99" rx="6" ry="4" fill="rgba(255,255,255,0.08)"/><polygon points="68,177 85,172 92,185 56,185" fill="rgba(255,196,120,0.16)"/></svg>`,
  window: `<svg width="130" height="155" viewBox="0 0 135 175"><defs><linearGradient id="owN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1824"/><stop offset="0.6" stop-color="#173246"/><stop offset="1" stop-color="#0a141c"/></linearGradient><linearGradient id="owF" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4a2e1b"/><stop offset="1" stop-color="#22140c"/></linearGradient><clipPath id="owC"><rect x="12" y="12" width="111" height="152"/></clipPath></defs><rect x="3" y="3" width="129" height="168" rx="2" fill="url(#owF)" stroke="#120a05" stroke-width="2"/><rect x="12" y="12" width="111" height="152" fill="url(#owN)"/><g clip-path="url(#owC)"><path d="M12,128 Q34,112 52,120 Q76,104 98,118 Q112,110 123,116 L123,164 L12,164 Z" fill="#050b10"/><path d="M84,108 L88,114 L74,124" stroke="#04080b" stroke-width="3" fill="none"/><polyline points="98,14 92,34 99,36 88,62" fill="none" stroke="rgba(215,230,255,0.85)" stroke-width="1.3"/><ellipse cx="94" cy="36" rx="30" ry="22" fill="rgba(170,200,255,0.12)"/><line x1="110" y1="70.1" x2="107.4" y2="80.3" stroke="rgba(180,210,235,0.3)" stroke-width="0.8"/><line x1="47.4" y1="132.9" x2="44.2" y2="145.6" stroke="rgba(180,210,235,0.2)" stroke-width="0.8"/><line x1="59.5" y1="125.5" x2="56.6" y2="136.9" stroke="rgba(180,210,235,0.5)" stroke-width="0.8"/><line x1="66.4" y1="24.7" x2="63.3" y2="37.1" stroke="rgba(180,210,235,0.5)" stroke-width="0.8"/><line x1="70.5" y1="82.4" x2="68.3" y2="90.9" stroke="rgba(180,210,235,0.4)" stroke-width="0.8"/><line x1="37.9" y1="36.2" x2="34.8" y2="49" stroke="rgba(180,210,235,0.2)" stroke-width="0.8"/><line x1="102.3" y1="116.3" x2="99.4" y2="128.1" stroke="rgba(180,210,235,0.5)" stroke-width="0.8"/><line x1="23.1" y1="127.4" x2="21.8" y2="132.4" stroke="rgba(180,210,235,0.2)" stroke-width="0.8"/><line x1="74.9" y1="19.5" x2="72.2" y2="30.2" stroke="rgba(180,210,235,0.5)" stroke-width="0.8"/><line x1="81" y1="91.1" x2="78.9" y2="99.6" stroke="rgba(180,210,235,0.4)" stroke-width="0.8"/><line x1="24.6" y1="57.9" x2="21.5" y2="70.4" stroke="rgba(180,210,235,0.2)" stroke-width="0.8"/><line x1="41.9" y1="129.4" x2="40.7" y2="134.4" stroke="rgba(180,210,235,0.4)" stroke-width="0.8"/><line x1="120.6" y1="54.7" x2="118.7" y2="62.2" stroke="rgba(180,210,235,0.4)" stroke-width="0.8"/><line x1="39.9" y1="90.8" x2="37.6" y2="100.2" stroke="rgba(180,210,235,0.2)" stroke-width="0.8"/><line x1="58.1" y1="108.8" x2="56.7" y2="114.3" stroke="rgba(180,210,235,0.2)" stroke-width="0.8"/><line x1="108.7" y1="108.5" x2="107.3" y2="114.1" stroke="rgba(180,210,235,0.3)" stroke-width="0.8"/><line x1="59.4" y1="68.1" x2="57.2" y2="77" stroke="rgba(180,210,235,0.4)" stroke-width="0.8"/><line x1="90.9" y1="66.9" x2="88.8" y2="75.1" stroke="rgba(180,210,235,0.2)" stroke-width="0.8"/><line x1="45.3" y1="137.4" x2="43.9" y2="142.9" stroke="rgba(180,210,235,0.3)" stroke-width="0.8"/><line x1="35.4" y1="125.8" x2="33.8" y2="132.4" stroke="rgba(180,210,235,0.3)" stroke-width="0.8"/><line x1="42.4" y1="143.8" x2="40.9" y2="149.7" stroke="rgba(180,210,235,0.4)" stroke-width="0.8"/><line x1="79.3" y1="144.9" x2="77.1" y2="153.8" stroke="rgba(180,210,235,0.5)" stroke-width="0.8"/><line x1="20" y1="100.8" x2="16.9" y2="113.2" stroke="rgba(180,210,235,0.2)" stroke-width="0.8"/><line x1="16.5" y1="101" x2="14.4" y2="109.4" stroke="rgba(180,210,235,0.4)" stroke-width="0.8"/><line x1="33.7" y1="79.6" x2="31" y2="90.3" stroke="rgba(180,210,235,0.3)" stroke-width="0.8"/><line x1="26.1" y1="25.6" x2="24.5" y2="31.9" stroke="rgba(180,210,235,0.2)" stroke-width="0.8"/><line x1="83.8" y1="90.6" x2="81.6" y2="99.4" stroke="rgba(180,210,235,0.3)" stroke-width="0.8"/><line x1="91.6" y1="136.5" x2="88.4" y2="149.4" stroke="rgba(180,210,235,0.3)" stroke-width="0.8"/><line x1="25.7" y1="25.4" x2="24.2" y2="31.1" stroke="rgba(180,210,235,0.3)" stroke-width="0.8"/><line x1="108.7" y1="95.9" x2="105.9" y2="107" stroke="rgba(180,210,235,0.3)" stroke-width="0.8"/><line x1="96.3" y1="59.1" x2="93.4" y2="70.5" stroke="rgba(180,210,235,0.2)" stroke-width="0.8"/><line x1="89.5" y1="42.6" x2="87.1" y2="51.9" stroke="rgba(180,210,235,0.3)" stroke-width="0.8"/><line x1="48.6" y1="121.6" x2="46.4" y2="130.4" stroke="rgba(180,210,235,0.4)" stroke-width="0.8"/><line x1="40.5" y1="105.3" x2="38.5" y2="113.5" stroke="rgba(180,210,235,0.3)" stroke-width="0.8"/><line x1="63.7" y1="131.3" x2="62.3" y2="136.8" stroke="rgba(180,210,235,0.2)" stroke-width="0.8"/><line x1="20.7" y1="102.4" x2="18.7" y2="110.3" stroke="rgba(180,210,235,0.3)" stroke-width="0.8"/><line x1="116.1" y1="20.4" x2="113.3" y2="31.3" stroke="rgba(180,210,235,0.4)" stroke-width="0.8"/><line x1="112.9" y1="57.4" x2="110.2" y2="68.2" stroke="rgba(180,210,235,0.4)" stroke-width="0.8"/><line x1="100.2" y1="152.2" x2="98.8" y2="157.7" stroke="rgba(180,210,235,0.4)" stroke-width="0.8"/><line x1="25.5" y1="118.5" x2="23.3" y2="127.2" stroke="rgba(180,210,235,0.4)" stroke-width="0.8"/><line x1="98.5" y1="147.4" x2="95.6" y2="158.9" stroke="rgba(180,210,235,0.2)" stroke-width="0.8"/><line x1="67.1" y1="15.3" x2="64" y2="27.7" stroke="rgba(180,210,235,0.3)" stroke-width="0.8"/><line x1="88.1" y1="36.1" x2="86.3" y2="43" stroke="rgba(180,210,235,0.5)" stroke-width="0.8"/><line x1="63.3" y1="128.4" x2="60.9" y2="138.2" stroke="rgba(180,210,235,0.3)" stroke-width="0.8"/><line x1="55.9" y1="37.4" x2="53.8" y2="45.6" stroke="rgba(180,210,235,0.4)" stroke-width="0.8"/><line x1="65.5" y1="93.5" x2="64" y2="99.8" stroke="rgba(180,210,235,0.3)" stroke-width="0.8"/><line x1="25.3" y1="24.5" x2="22.8" y2="34.5" stroke="rgba(180,210,235,0.2)" stroke-width="0.8"/><line x1="59.1" y1="158.3" x2="55.9" y2="171.1" stroke="rgba(180,210,235,0.2)" stroke-width="0.8"/><line x1="28.2" y1="81.3" x2="25.2" y2="93.4" stroke="rgba(180,210,235,0.3)" stroke-width="0.8"/><line x1="71.6" y1="127" x2="68.9" y2="138.1" stroke="rgba(180,210,235,0.4)" stroke-width="0.8"/><line x1="45.4" y1="54.8" x2="43.7" y2="61.9" stroke="rgba(180,210,235,0.3)" stroke-width="0.8"/><line x1="41.9" y1="78.2" x2="40.2" y2="84.6" stroke="rgba(180,210,235,0.3)" stroke-width="0.8"/><line x1="44.1" y1="146.5" x2="42.5" y2="153" stroke="rgba(180,210,235,0.2)" stroke-width="0.8"/><line x1="40.9" y1="49.9" x2="38.6" y2="59.1" stroke="rgba(180,210,235,0.4)" stroke-width="0.8"/><line x1="24.8" y1="81.7" x2="23.4" y2="87" stroke="rgba(180,210,235,0.2)" stroke-width="0.8"/><line x1="108.5" y1="47.7" x2="106.3" y2="56.3" stroke="rgba(180,210,235,0.3)" stroke-width="0.8"/><line x1="107.8" y1="48" x2="106.5" y2="53.4" stroke="rgba(180,210,235,0.4)" stroke-width="0.8"/><line x1="102.6" y1="42.3" x2="101.2" y2="47.9" stroke="rgba(180,210,235,0.3)" stroke-width="0.8"/><line x1="33" y1="102" x2="30.2" y2="113.2" stroke="rgba(180,210,235,0.4)" stroke-width="0.8"/><line x1="14.7" y1="107.1" x2="12" y2="117.7" stroke="rgba(180,210,235,0.3)" stroke-width="0.8"/><line x1="18" y1="63.6" x2="16.7" y2="69" stroke="rgba(180,210,235,0.5)" stroke-width="0.8"/><line x1="18.1" y1="120.9" x2="15" y2="133.2" stroke="rgba(180,210,235,0.4)" stroke-width="0.8"/><line x1="101.6" y1="73.7" x2="99.6" y2="81.7" stroke="rgba(180,210,235,0.4)" stroke-width="0.8"/><line x1="22.3" y1="18.6" x2="20.1" y2="27.6" stroke="rgba(180,210,235,0.3)" stroke-width="0.8"/><line x1="57.7" y1="130.2" x2="55.1" y2="140.5" stroke="rgba(180,210,235,0.2)" stroke-width="0.8"/><line x1="71.1" y1="109.3" x2="69.1" y2="117.5" stroke="rgba(180,210,235,0.3)" stroke-width="0.8"/><line x1="119.7" y1="111.5" x2="117.7" y2="119.8" stroke="rgba(180,210,235,0.2)" stroke-width="0.8"/><line x1="93.8" y1="143" x2="91.7" y2="151.3" stroke="rgba(180,210,235,0.2)" stroke-width="0.8"/><line x1="96" y1="131.1" x2="93.5" y2="141.3" stroke="rgba(180,210,235,0.3)" stroke-width="0.8"/><line x1="57.3" y1="151.5" x2="55.2" y2="160" stroke="rgba(180,210,235,0.2)" stroke-width="0.8"/><circle cx="26.1" cy="27.2" r="1.3" fill="rgba(210,230,245,0.45)"/><circle cx="53" cy="126.9" r="0.8" fill="rgba(210,230,245,0.45)"/><circle cx="19.5" cy="34.8" r="1.6" fill="rgba(210,230,245,0.45)"/><circle cx="56.4" cy="97.6" r="1.7" fill="rgba(210,230,245,0.45)"/><circle cx="92.9" cy="39.1" r="1.1" fill="rgba(210,230,245,0.45)"/><circle cx="31.3" cy="39.1" r="0.8" fill="rgba(210,230,245,0.45)"/><circle cx="55.1" cy="124" r="1.6" fill="rgba(210,230,245,0.45)"/><circle cx="100.1" cy="58" r="1.6" fill="rgba(210,230,245,0.45)"/><circle cx="18.7" cy="147.3" r="1" fill="rgba(210,230,245,0.45)"/><circle cx="79" cy="106.9" r="0.8" fill="rgba(210,230,245,0.45)"/><circle cx="90.2" cy="114.5" r="1.7" fill="rgba(210,230,245,0.45)"/><circle cx="82.5" cy="139.1" r="1.4" fill="rgba(210,230,245,0.45)"/><circle cx="79.8" cy="42.6" r="1.2" fill="rgba(210,230,245,0.45)"/><circle cx="74.5" cy="20.1" r="1.7" fill="rgba(210,230,245,0.45)"/><circle cx="30.7" cy="66.4" r="0.9" fill="rgba(210,230,245,0.45)"/><circle cx="117.9" cy="133.1" r="0.9" fill="rgba(210,230,245,0.45)"/><circle cx="108.6" cy="137" r="1.4" fill="rgba(210,230,245,0.45)"/><circle cx="85.5" cy="61.3" r="1.1" fill="rgba(210,230,245,0.45)"/><circle cx="62.8" cy="138" r="1.6" fill="rgba(210,230,245,0.45)"/><circle cx="83.4" cy="59" r="1" fill="rgba(210,230,245,0.45)"/><circle cx="55.6" cy="67.6" r="1.3" fill="rgba(210,230,245,0.45)"/><circle cx="33.1" cy="14.5" r="1.8" fill="rgba(210,230,245,0.45)"/><circle cx="63.8" cy="79.2" r="1.4" fill="rgba(210,230,245,0.45)"/><circle cx="101.6" cy="136.1" r="1.6" fill="rgba(210,230,245,0.45)"/><circle cx="56.8" cy="23.8" r="1.1" fill="rgba(210,230,245,0.45)"/><circle cx="53.1" cy="131.1" r="1.3" fill="rgba(210,230,245,0.45)"/><polygon points="12,12 60,12 12,70" fill="rgba(255,255,255,0.05)"/></g><rect x="64" y="12" width="7" height="152" fill="url(#owF)"/><rect x="12" y="84" width="111" height="8" fill="url(#owF)"/><rect x="58" y="85" width="18" height="5" rx="1" fill="#c9a24a"/><circle cx="74" cy="87.5" r="2.4" fill="#e8c56a"/><rect x="0" y="166" width="135" height="9" fill="#3a2416"/><rect x="0" y="166" width="135" height="2" fill="rgba(255,220,170,0.15)"/></svg>`,
  medicine_cabinet: `<svg width="112" height="130" viewBox="0 0 115 135"><defs><linearGradient id="omcW" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5a3520"/><stop offset="1" stop-color="#26150c"/></linearGradient><linearGradient id="omcA" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e09a3a"/><stop offset="0.5" stop-color="#9a5a14"/><stop offset="1" stop-color="#4a2806"/></linearGradient><linearGradient id="omcB" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e6e2d6"/><stop offset="1" stop-color="#9a958a"/></linearGradient></defs><rect x="5" y="7" width="105" height="123" rx="3" fill="url(#omcW)" stroke="#120a05" stroke-width="2"/><rect x="1" y="2" width="113" height="9" rx="2" fill="#3a2214"/><rect x="1" y="2" width="113" height="2" fill="rgba(255,220,170,0.2)"/><rect x="14" y="17" width="87" height="104" fill="#100a06"/><rect x="14" y="52" width="87" height="4" fill="#3a2416"/><rect x="14" y="88" width="87" height="4" fill="#3a2416"/><rect x="18" y="30" width="11" height="22" rx="2" fill="url(#omcA)"/><rect x="19" y="26" width="9" height="5" rx="1" fill="#1a1a1a"/><rect x="19" y="38.36" width="9" height="7.5" fill="#e7d8b5"/><rect x="19.5" y="31" width="1.6" height="19" fill="rgba(255,255,255,0.35)"/><rect x="32" y="34" width="10" height="18" rx="2" fill="url(#omcA)"/><rect x="33" y="30" width="8" height="5" rx="1" fill="#1a1a1a"/><rect x="33" y="40.84" width="8" height="6.1" fill="#e7d8b5"/><rect x="33.5" y="35" width="1.6" height="15" fill="rgba(255,255,255,0.35)"/><rect x="46" y="28" width="12" height="24" rx="2" fill="url(#omcA)"/><rect x="47" y="24" width="10" height="5" rx="1" fill="#1a1a1a"/><rect x="47" y="37.120000000000005" width="10" height="8.2" fill="#e7d8b5"/><rect x="47.5" y="29" width="1.6" height="21" fill="rgba(255,255,255,0.35)"/><rect x="68" y="26" width="15" height="26" rx="2" fill="url(#omcA)"/><rect x="69" y="21" width="13" height="6" rx="1" fill="#f4f1e8"/><rect x="68.5" y="33" width="14" height="11" fill="#fbfaf5" stroke="#d8d4c8" stroke-width="0.5"/><rect x="71" y="36" width="9" height="1.2" fill="#555"/><rect x="71" y="39" width="6" height="1" fill="#888"/><rect x="69.5" y="27" width="1.8" height="23" fill="rgba(255,255,255,0.45)"/><rect x="18" y="68" width="13" height="20" rx="2" fill="url(#omcA)"/><rect x="19" y="64" width="11" height="5" rx="1" fill="#1a1a1a"/><rect x="19" y="75.6" width="11" height="6.8" fill="#cfc3a2"/><rect x="19.5" y="69" width="1.6" height="17" fill="rgba(255,255,255,0.35)"/><rect x="36" y="74" width="24" height="14" fill="#c9c2b1"/><rect x="36" y="74" width="24" height="3" fill="#a8160f"/><rect x="66" y="62" width="10" height="26" rx="2" fill="url(#omcA)"/><rect x="67" y="58" width="8" height="5" rx="1" fill="#7a1414"/><rect x="67" y="71.88" width="8" height="8.8" fill="#e7d8b5"/><rect x="67.5" y="63" width="1.6" height="23" fill="rgba(255,255,255,0.35)"/><rect x="20" y="103" width="9" height="16" rx="2" fill="url(#omcA)"/><rect x="21" y="99" width="7" height="5" rx="1" fill="#1a1a1a"/><rect x="21" y="109.08" width="7" height="5.4" fill="#e7d8b5"/><rect x="21.5" y="104" width="1.6" height="13" fill="rgba(255,255,255,0.35)"/><rect x="34" y="107" width="14" height="12" rx="2" fill="url(#omcB)"/><rect x="35" y="103" width="12" height="5" rx="1" fill="#1a1a1a"/><rect x="35" y="111.56" width="12" height="4.1" fill="#a8160f"/><rect x="35.5" y="108" width="1.6" height="9" fill="rgba(255,255,255,0.35)"/><rect x="56" y="97" width="11" height="22" rx="2" fill="url(#omcA)"/><rect x="57" y="93" width="9" height="5" rx="1" fill="#1a1a1a"/><rect x="57" y="105.36" width="9" height="7.5" fill="#e7d8b5"/><rect x="57.5" y="98" width="1.6" height="19" fill="rgba(255,255,255,0.35)"/><rect x="74" y="101" width="12" height="18" rx="2" fill="url(#omcA)"/><rect x="75" y="97" width="10" height="5" rx="1" fill="#1a1a1a"/><rect x="75" y="107.84" width="10" height="6.1" fill="#e7d8b5"/><rect x="75.5" y="102" width="1.6" height="15" fill="rgba(255,255,255,0.35)"/><rect x="11" y="14" width="93" height="110" fill="rgba(170,205,225,0.07)" stroke="#5a3a22" stroke-width="3"/><polygon points="16,18 46,18 18,70" fill="rgba(255,255,255,0.07)"/><polygon points="70,120 100,80 100,120" fill="rgba(255,255,255,0.04)"/><circle cx="99" cy="68" r="2.6" fill="#e0b85a"/></svg>`,
  armchair: `<svg width="140" height="150" viewBox="0 0 150 165"><defs><linearGradient id="oaL" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7a2424"/><stop offset="1" stop-color="#330b0d"/></linearGradient><linearGradient id="oaS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a2e2a"/><stop offset="1" stop-color="#4a1214"/></linearGradient><pattern id="oaP" width="10" height="10" patternUnits="userSpaceOnUse"><rect width="10" height="10" fill="#5c5440"/><path d="M0 5H10M5 0V10" stroke="#7a1e1e" stroke-width="1.6"/><path d="M0 2H10" stroke="rgba(255,240,200,0.18)" stroke-width="0.8"/></pattern></defs><ellipse cx="78" cy="158" rx="64" ry="6" fill="rgba(0,0,0,0.55)"/><path d="M32,104 L30,30 Q32,6 76,4 Q120,6 122,30 L120,104 Z" fill="url(#oaL)"/><path d="M34,26 L118,26 M34,44 L118,44 M34,62 L118,62 M34,80 L118,80" stroke="rgba(0,0,0,0.25)" stroke-width="1"/><path d="M42,26 L50,44 L42,62 L50,80 M58,26 L66,44 L58,62 L66,80 M75,26 L83,44 L75,62 L83,80 M91,26 L99,44 L91,62 L99,80 M108,26 L116,44 L108,62" stroke="rgba(0,0,0,0.22)" stroke-width="1" fill="none"/><circle cx="42" cy="26" r="1.8" fill="#1e0607"/><circle cx="58.5" cy="26" r="1.8" fill="#1e0607"/><circle cx="75" cy="26" r="1.8" fill="#1e0607"/><circle cx="91.5" cy="26" r="1.8" fill="#1e0607"/><circle cx="108" cy="26" r="1.8" fill="#1e0607"/><circle cx="50" cy="44" r="1.8" fill="#1e0607"/><circle cx="66.5" cy="44" r="1.8" fill="#1e0607"/><circle cx="83" cy="44" r="1.8" fill="#1e0607"/><circle cx="99.5" cy="44" r="1.8" fill="#1e0607"/><circle cx="42" cy="62" r="1.8" fill="#1e0607"/><circle cx="58.5" cy="62" r="1.8" fill="#1e0607"/><circle cx="75" cy="62" r="1.8" fill="#1e0607"/><circle cx="91.5" cy="62" r="1.8" fill="#1e0607"/><circle cx="108" cy="62" r="1.8" fill="#1e0607"/><circle cx="50" cy="80" r="1.8" fill="#1e0607"/><circle cx="66.5" cy="80" r="1.8" fill="#1e0607"/><circle cx="83" cy="80" r="1.8" fill="#1e0607"/><circle cx="99.5" cy="80" r="1.8" fill="#1e0607"/><path d="M36,10 Q76,0 116,10" stroke="rgba(255,200,180,0.25)" stroke-width="2" fill="none"/><path d="M24,40 Q12,46 15,98 L34,100 L32,34 Z" fill="#4a1012"/><path d="M128,40 Q140,46 137,98 L118,100 L120,34 Z" fill="#4a1012"/><path d="M30,98 Q76,88 122,98 L127,120 Q76,128 25,120 Z" fill="url(#oaS)"/><ellipse cx="76" cy="108" rx="30" ry="6" fill="rgba(0,0,0,0.22)"/><rect x="11" y="78" width="27" height="58" rx="13" fill="url(#oaL)"/><rect x="112" y="78" width="27" height="58" rx="13" fill="url(#oaL)"/><circle cx="24.5" cy="90" r="9" fill="none" stroke="rgba(0,0,0,0.3)" stroke-width="1.5"/><circle cx="125.5" cy="90" r="9" fill="none" stroke="rgba(0,0,0,0.3)" stroke-width="1.5"/><rect x="26" y="119" width="100" height="22" fill="#3a0c0e"/><rect x="30" y="141" width="7" height="13" rx="2" fill="#2a170c"/><rect x="114" y="141" width="7" height="13" rx="2" fill="#2a170c"/><path d="M6,82 Q26,74 42,92 L40,148 Q22,162 2,156 Z" fill="url(#oaP)"/><path d="M6,82 Q26,74 42,92" stroke="rgba(0,0,0,0.35)" stroke-width="2" fill="none"/><path d="M14,100 Q20,130 12,154 M28,96 Q32,126 26,156" stroke="rgba(0,0,0,0.25)" stroke-width="2" fill="none"/><g stroke="#d8d2c2" stroke-width="1.4" fill="rgba(200,220,235,0.15)"><ellipse cx="118" cy="80" rx="6" ry="4"/><ellipse cx="132" cy="80" rx="6" ry="4"/></g><path d="M124,80 Q125,78 126,80" stroke="#d8d2c2" stroke-width="1.2" fill="none"/></svg>`,
  tray: `<svg width="112" height="80" viewBox="0 0 115 82"><defs><linearGradient id="otS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eef1f3"/><stop offset="1" stop-color="#6e757d"/></linearGradient><linearGradient id="otI" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5f666e"/><stop offset="0.5" stop-color="#c4c9ce"/><stop offset="1" stop-color="#4c535a"/></linearGradient></defs><ellipse cx="58" cy="70" rx="54" ry="9" fill="rgba(0,0,0,0.55)"/><ellipse cx="57" cy="62" rx="53" ry="14" fill="url(#otS)"/><ellipse cx="57" cy="61" rx="46" ry="10" fill="url(#otI)"/><path d="M14,58 Q57,46 100,58" stroke="rgba(255,255,255,0.6)" stroke-width="1" fill="none"/><ellipse cx="40" cy="64" rx="10" ry="2.8" fill="rgba(0,0,0,0.3)"/><ellipse cx="40" cy="63.5" rx="9" ry="2.4" fill="rgba(220,235,245,0.35)" stroke="rgba(255,255,255,0.7)" stroke-width="0.8"/><rect x="39" y="55" width="2.2" height="8" fill="rgba(230,240,248,0.7)"/><path d="M28,22 C14,40 22,56 40,56 C58,56 66,40 52,22 Z" fill="rgba(210,225,238,0.16)" stroke="rgba(255,255,255,0.75)" stroke-width="1.1"/><ellipse cx="40" cy="22" rx="12" ry="2.6" fill="none" stroke="rgba(255,255,255,0.7)" stroke-width="0.9"/><ellipse cx="40" cy="51" rx="9" ry="2.6" fill="rgba(170,90,25,0.55)"/><path d="M27,30 C22,40 25,48 31,52" stroke="rgba(255,255,255,0.65)" stroke-width="1.6" fill="none"/><polygon points="66,53 93,48 97,60 90,62 87,58 82,63 78,59 70,64" fill="#c9ccd2" stroke="#7d828a" stroke-width="0.8"/><ellipse cx="76" cy="55" rx="3.2" ry="2.2" fill="#9aa0a7" stroke="#e8eaee" stroke-width="0.6"/><ellipse cx="86" cy="53" rx="3.2" ry="2.2" fill="#9aa0a7" stroke="#e8eaee" stroke-width="0.6"/><path d="M76,55 l2,-1" stroke="#555" stroke-width="0.6"/></svg>`,
  document: `<svg width="115" height="84" viewBox="0 0 120 86"><ellipse cx="60" cy="76" rx="48" ry="6" fill="rgba(0,0,0,0.5)"/><rect x="16" y="14" width="72" height="58" fill="#ddd4bd" transform="rotate(-5 52 43)"/><rect x="19" y="12" width="72" height="58" fill="#e8e0c9" transform="rotate(-2 55 41)"/><g transform="rotate(4 58 40)"><rect x="22" y="9" width="74" height="60" fill="#f7f2e4" stroke="#cbbf9f" stroke-width="0.8"/><rect x="30" y="15" width="40" height="3.4" fill="#2a2420"/><rect x="74" y="14" width="16" height="6" fill="none" stroke="#a8161f" stroke-width="1"/><rect x="76" y="16" width="12" height="2" fill="#a8161f" opacity="0.7"/><rect x="30" y="28" width="46" height="1.6" fill="#8a8272"/><rect x="30" y="33" width="50" height="1.6" fill="#8a8272"/><rect x="30" y="38" width="40" height="1.6" fill="#8a8272"/><rect x="30" y="43" width="48" height="1.6" fill="#8a8272"/><rect x="30" y="48" width="36" height="1.6" fill="#8a8272"/><rect x="58" y="60" width="30" height="0.9" fill="#4a4238"/><rect x="58" y="62" width="10" height="1" fill="#9a9284"/><path d="M26,10 L26,22 Q26,25 29,25 Q32,25 32,22 L32,13" fill="none" stroke="#9aa0a7" stroke-width="1.4"/></g><g transform="rotate(-32 92 58)"><rect x="70" y="55" width="44" height="6.5" rx="3" fill="#121212"/><rect x="70" y="55" width="44" height="1.6" rx="1" fill="rgba(255,255,255,0.25)"/><rect x="98" y="55" width="3" height="6.5" fill="#d8b45a"/><polygon points="70,55 62,58.2 70,61.5" fill="#c9a24a"/></g></svg>`,
  drawer: `<svg width="138" height="74" viewBox="0 0 145 78"><defs><linearGradient id="odrW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a3520"/><stop offset="1" stop-color="#2a180e"/></linearGradient><linearGradient id="odrB" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f3d58e"/><stop offset="1" stop-color="#7a5418"/></linearGradient></defs><rect x="0" y="0" width="145" height="78" fill="#1e120a"/><rect x="6" y="3" width="133" height="12" fill="#030201"/><polygon points="4,12 141,12 137,25 8,25" fill="#2e1c11"/><polygon points="32,14 74,13 76,23 34,24" fill="#4a2a17"/><polygon points="34,14 74,13 74,14.5 34,15.5" fill="#e8e0c8"/><line x1="54" y1="13.5" x2="55" y2="23.5" stroke="#2a170c" stroke-width="1"/><polygon points="90,15 118,14 119,22 91,23" fill="#d9d0b6"/><path d="M94,17 L114,16.5 M94,19.5 L110,19" stroke="#6a6254" stroke-width="0.7"/><rect x="6" y="24" width="133" height="47" rx="2" fill="url(#odrW)" stroke="#120a05" stroke-width="1.5"/><rect x="6" y="24" width="133" height="2" fill="rgba(255,220,170,0.2)"/><rect x="14" y="31" width="117" height="33" fill="rgba(0,0,0,0.14)" stroke="rgba(255,220,180,0.12)" stroke-width="1"/><circle cx="57" cy="46" r="3" fill="url(#odrB)"/><circle cx="88" cy="46" r="3" fill="url(#odrB)"/><path d="M57,46 Q72.5,58 88,46" fill="none" stroke="url(#odrB)" stroke-width="3"/><path d="M70,38 l2.5,0 l0,4 l-2.5,0 z" fill="#0a0503"/></svg>`,
  cctv: `<svg width="155" height="115" viewBox="0 0 165 125"><defs><linearGradient id="ocF" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#16241e"/><stop offset="1" stop-color="#0a120e"/></linearGradient><pattern id="ocL" width="4" height="2" patternUnits="userSpaceOnUse"><rect width="4" height="1" fill="rgba(0,0,0,0.35)"/></pattern><linearGradient id="ocB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2c2f33"/><stop offset="1" stop-color="#121315"/></linearGradient></defs><polygon points="70,104 95,104 104,118 61,118" fill="#141517"/><rect x="52" y="117" width="61" height="5" rx="2" fill="#1d1e21"/><rect x="5" y="5" width="155" height="101" rx="7" fill="url(#ocB)" stroke="#050505" stroke-width="1.5"/><rect x="12" y="12" width="141" height="86" fill="#040706"/><rect x="14" y="14" width="68" height="40" fill="url(#ocF)"/><polygon points="14,14 40,28 40,42 14,54" fill="rgba(140,170,150,0.16)"/><polygon points="82,14 56,28 56,42 82,54" fill="rgba(140,170,150,0.10)"/><rect x="40" y="28" width="16" height="14" fill="rgba(0,0,0,0.5)"/><polygon points="14,54 40,42 56,42 82,54" fill="rgba(160,190,170,0.12)"/><text x="17" y="21" font-family="monospace" font-size="5.5" fill="#9fe0bc">CAM 01</text><rect x="84" y="14" width="68" height="40" fill="url(#ocF)"/><polygon points="84,14 110,28 110,42 84,54" fill="rgba(140,170,150,0.16)"/><polygon points="152,14 126,28 126,42 152,54" fill="rgba(140,170,150,0.10)"/><rect x="110" y="28" width="16" height="14" fill="rgba(0,0,0,0.5)"/><polygon points="84,54 110,42 126,42 152,54" fill="rgba(160,190,170,0.12)"/><text x="87" y="21" font-family="monospace" font-size="5.5" fill="#9fe0bc">CAM 02</text><rect x="14" y="56" width="68" height="40" fill="url(#ocF)"/><polygon points="14,56 40,70 40,84 14,96" fill="rgba(140,170,150,0.16)"/><polygon points="82,56 56,70 56,84 82,96" fill="rgba(140,170,150,0.10)"/><rect x="40" y="70" width="16" height="14" fill="rgba(0,0,0,0.5)"/><polygon points="14,96 40,84 56,84 82,96" fill="rgba(160,190,170,0.12)"/><text x="17" y="63" font-family="monospace" font-size="5.5" fill="#9fe0bc">CAM 03</text><rect x="84" y="56" width="68" height="40" fill="url(#ocF)"/><polygon points="84,56 110,70 110,84 84,96" fill="rgba(140,170,150,0.16)"/><polygon points="152,56 126,70 126,84 152,96" fill="rgba(140,170,150,0.10)"/><rect x="110" y="70" width="16" height="14" fill="rgba(0,0,0,0.5)"/><polygon points="84,96 110,84 126,84 152,96" fill="rgba(160,190,170,0.12)"/><text x="87" y="63" font-family="monospace" font-size="5.5" fill="#9fe0bc">CAM 04</text><rect x="82" y="12" width="2" height="86" fill="#040706"/><rect x="12" y="54" width="141" height="2" fill="#040706"/><rect x="12" y="12" width="141" height="86" fill="url(#ocL)"/><rect x="12" y="12" width="141" height="86" fill="rgba(120,255,180,0.04)"/><polygon points="12,12 70,12 12,50" fill="rgba(255,255,255,0.05)"/><circle cx="151" cy="102" r="1.8" fill="#4dff8a"/><circle cx="151" cy="102" r="4" fill="rgba(77,255,138,0.25)"/></svg>`,
  bag: `<svg width="138" height="115" viewBox="0 0 145 120"><defs><linearGradient id="obL" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3a3a3d"/><stop offset="0.5" stop-color="#18181a"/><stop offset="1" stop-color="#060607"/></linearGradient><linearGradient id="obB" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f3d58e"/><stop offset="1" stop-color="#7a5418"/></linearGradient></defs><ellipse cx="73" cy="112" rx="66" ry="7" fill="rgba(0,0,0,0.55)"/><path d="M48,32 C48,6 97,6 97,32" stroke="#0b0b0c" stroke-width="8" fill="none"/><path d="M51,30 C52,11 93,11 94,30" stroke="rgba(255,255,255,0.14)" stroke-width="1.5" fill="none"/><path d="M11,46 Q13,32 30,30 L115,30 Q132,32 134,46 L137,100 Q137,111 124,111 L21,111 Q8,111 8,100 Z" fill="url(#obL)"/><path d="M14,48 Q15,36 30,35 L115,35 Q129,36 130,48 L133,99 Q133,106 124,106 L21,106 Q12,106 12,99 Z" fill="none" stroke="rgba(255,255,255,0.14)" stroke-width="1" stroke-dasharray="3 3"/><rect x="16" y="26" width="113" height="9" rx="4" fill="#2a2a2c" stroke="#050505" stroke-width="1"/><rect x="16" y="26" width="113" height="2" rx="1" fill="rgba(255,255,255,0.18)"/><path d="M30,31 Q40,34 46,31" stroke="#060606" stroke-width="2.5" fill="none"/><path d="M34,30 C30,14 44,10 50,20" stroke="#202022" stroke-width="3" fill="none"/><circle cx="51" cy="21" r="4.5" fill="#b9bec4" stroke="#6a6f75" stroke-width="1"/><circle cx="51" cy="21" r="2" fill="#e9ecef"/><rect x="63" y="22" width="19" height="14" rx="2" fill="url(#obB)" stroke="#5a3a10" stroke-width="0.8"/><rect x="69" y="27" width="7" height="4" rx="1" fill="#5a3a10"/><path d="M20,46 Q22,70 18,98" stroke="rgba(255,255,255,0.12)" stroke-width="4" fill="none"/><rect x="58" y="70" width="30" height="16" rx="2" fill="url(#obB)" opacity="0.85"/><path d="M73,73 v10 M68,78 h10" stroke="#7a1414" stroke-width="2.4"/></svg>`,
  key_box: `<svg width="92" height="112" viewBox="0 0 92 112"><defs><linearGradient id="okB" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4a5158"/><stop offset="1" stop-color="#1e2226"/></linearGradient></defs><ellipse cx="46" cy="108" rx="40" ry="4" fill="rgba(0,0,0,0.5)"/><rect x="4" y="6" width="84" height="98" rx="4" fill="url(#okB)" stroke="#0b0d0f" stroke-width="2"/><rect x="10" y="22" width="72" height="76" fill="#14181b"/><path d="M18 34 v6" stroke="#9aa1a8" stroke-width="2"/><path d="M36 34 v6" stroke="#9aa1a8" stroke-width="2"/><path d="M54 34 v6" stroke="#9aa1a8" stroke-width="2"/><path d="M72 34 v6" stroke="#9aa1a8" stroke-width="2"/><path d="M18 64 v6" stroke="#9aa1a8" stroke-width="2"/><path d="M36 64 v6" stroke="#9aa1a8" stroke-width="2"/><path d="M54 64 v6" stroke="#9aa1a8" stroke-width="2"/><path d="M72 64 v6" stroke="#9aa1a8" stroke-width="2"/><circle cx="18" cy="44" r="3.5" fill="none" stroke="#d8b45a" stroke-width="1.6"/><rect x="17" y="47" width="2.4" height="10" fill="#d8b45a"/><rect x="18" y="53" width="3" height="2" fill="#d8b45a"/><circle cx="36" cy="44" r="3.5" fill="none" stroke="#d8b45a" stroke-width="1.6"/><rect x="35" y="47" width="2.4" height="10" fill="#d8b45a"/><rect x="36" y="53" width="3" height="2" fill="#d8b45a"/><circle cx="54" cy="44" r="3.5" fill="none" stroke="#d8b45a" stroke-width="1.6"/><rect x="53" y="47" width="2.4" height="10" fill="#d8b45a"/><rect x="54" y="53" width="3" height="2" fill="#d8b45a"/><circle cx="72" cy="44" r="3.5" fill="none" stroke="#d8b45a" stroke-width="1.6"/><rect x="71" y="47" width="2.4" height="10" fill="#d8b45a"/><rect x="72" y="53" width="3" height="2" fill="#d8b45a"/><circle cx="18" cy="74" r="3.5" fill="none" stroke="#d8b45a" stroke-width="1.6"/><rect x="17" y="77" width="2.4" height="10" fill="#d8b45a"/><rect x="18" y="83" width="3" height="2" fill="#d8b45a"/><circle cx="54" cy="74" r="3.5" fill="none" stroke="#d8b45a" stroke-width="1.6"/><rect x="53" y="77" width="2.4" height="10" fill="#d8b45a"/><rect x="54" y="83" width="3" height="2" fill="#d8b45a"/><circle cx="72" cy="74" r="3.5" fill="none" stroke="#d8b45a" stroke-width="1.6"/><rect x="71" y="77" width="2.4" height="10" fill="#d8b45a"/><rect x="72" y="83" width="3" height="2" fill="#d8b45a"/><rect x="10" y="22" width="72" height="76" fill="rgba(160,200,220,0.08)" stroke="#5a6168" stroke-width="2"/><polygon points="12,24 40,24 14,70" fill="rgba(255,255,255,0.07)"/><rect x="30" y="9" width="32" height="10" rx="2" fill="#0c0e10"/><circle cx="56" cy="14" r="2" fill="#3fe39a"/><rect x="34" y="12" width="16" height="4" rx="1" fill="#2a3035"/><text x="46" y="94" font-family="monospace" font-size="6" fill="#8a9298" text-anchor="middle">KEY · CARD ONLY</text></svg>`,
  studio_console: `<svg width="200" height="92" viewBox="0 0 200 92"><defs><linearGradient id="ocsB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a3f45"/><stop offset="1" stop-color="#1a1d21"/></linearGradient></defs><ellipse cx="100" cy="88" rx="94" ry="4" fill="rgba(0,0,0,0.5)"/><polygon points="8,6 192,6 198,84 2,84" fill="url(#ocsB)" stroke="#0b0d0f" stroke-width="2"/><rect x="22" y="40" width="3" height="34" rx="1" fill="#0a0b0c"/><rect x="18" y="59" width="11" height="7" rx="1.5" fill="#c9ccd1"/><circle cx="23.5" cy="14" r="3" fill="#1a1d20" stroke="#5a6168" stroke-width="0.8"/><circle cx="23.5" cy="22" r="3" fill="#1a1d20" stroke="#5a6168" stroke-width="0.8"/><circle cx="23.5" cy="30" r="3" fill="#1a1d20" stroke="#5a6168" stroke-width="0.8"/><rect x="37" y="40" width="3" height="34" rx="1" fill="#0a0b0c"/><rect x="33" y="48" width="11" height="7" rx="1.5" fill="#e8b923"/><circle cx="38.5" cy="14" r="3" fill="#1a1d20" stroke="#5a6168" stroke-width="0.8"/><circle cx="38.5" cy="22" r="3" fill="#1a1d20" stroke="#5a6168" stroke-width="0.8"/><circle cx="38.5" cy="30" r="3" fill="#1a1d20" stroke="#5a6168" stroke-width="0.8"/><rect x="52" y="40" width="3" height="34" rx="1" fill="#0a0b0c"/><rect x="48" y="64" width="11" height="7" rx="1.5" fill="#c9ccd1"/><circle cx="53.5" cy="14" r="3" fill="#1a1d20" stroke="#5a6168" stroke-width="0.8"/><circle cx="53.5" cy="22" r="3" fill="#1a1d20" stroke="#5a6168" stroke-width="0.8"/><circle cx="53.5" cy="30" r="3" fill="#1a1d20" stroke="#5a6168" stroke-width="0.8"/><rect x="67" y="40" width="3" height="34" rx="1" fill="#0a0b0c"/><rect x="63" y="66" width="11" height="7" rx="1.5" fill="#c9ccd1"/><circle cx="68.5" cy="14" r="3" fill="#1a1d20" stroke="#5a6168" stroke-width="0.8"/><circle cx="68.5" cy="22" r="3" fill="#1a1d20" stroke="#5a6168" stroke-width="0.8"/><circle cx="68.5" cy="30" r="3" fill="#1a1d20" stroke="#5a6168" stroke-width="0.8"/><rect x="82" y="40" width="3" height="34" rx="1" fill="#0a0b0c"/><rect x="78" y="52" width="11" height="7" rx="1.5" fill="#c9ccd1"/><circle cx="83.5" cy="14" r="3" fill="#1a1d20" stroke="#5a6168" stroke-width="0.8"/><circle cx="83.5" cy="22" r="3" fill="#1a1d20" stroke="#5a6168" stroke-width="0.8"/><circle cx="83.5" cy="30" r="3" fill="#1a1d20" stroke="#5a6168" stroke-width="0.8"/><rect x="97" y="40" width="3" height="34" rx="1" fill="#0a0b0c"/><rect x="93" y="54" width="11" height="7" rx="1.5" fill="#c9ccd1"/><circle cx="98.5" cy="14" r="3" fill="#1a1d20" stroke="#5a6168" stroke-width="0.8"/><circle cx="98.5" cy="22" r="3" fill="#1a1d20" stroke="#5a6168" stroke-width="0.8"/><circle cx="98.5" cy="30" r="3" fill="#1a1d20" stroke="#5a6168" stroke-width="0.8"/><rect x="112" y="40" width="3" height="34" rx="1" fill="#0a0b0c"/><rect x="108" y="56" width="11" height="7" rx="1.5" fill="#c9ccd1"/><circle cx="113.5" cy="14" r="3" fill="#1a1d20" stroke="#5a6168" stroke-width="0.8"/><circle cx="113.5" cy="22" r="3" fill="#1a1d20" stroke="#5a6168" stroke-width="0.8"/><circle cx="113.5" cy="30" r="3" fill="#1a1d20" stroke="#5a6168" stroke-width="0.8"/><rect x="127" y="40" width="3" height="34" rx="1" fill="#0a0b0c"/><rect x="123" y="48" width="11" height="7" rx="1.5" fill="#c9ccd1"/><circle cx="128.5" cy="14" r="3" fill="#1a1d20" stroke="#5a6168" stroke-width="0.8"/><circle cx="128.5" cy="22" r="3" fill="#1a1d20" stroke="#5a6168" stroke-width="0.8"/><circle cx="128.5" cy="30" r="3" fill="#1a1d20" stroke="#5a6168" stroke-width="0.8"/><rect x="142" y="40" width="3" height="34" rx="1" fill="#0a0b0c"/><rect x="138" y="55" width="11" height="7" rx="1.5" fill="#c9ccd1"/><circle cx="143.5" cy="14" r="3" fill="#1a1d20" stroke="#5a6168" stroke-width="0.8"/><circle cx="143.5" cy="22" r="3" fill="#1a1d20" stroke="#5a6168" stroke-width="0.8"/><circle cx="143.5" cy="30" r="3" fill="#1a1d20" stroke="#5a6168" stroke-width="0.8"/><rect x="157" y="40" width="3" height="34" rx="1" fill="#0a0b0c"/><rect x="153" y="56" width="11" height="7" rx="1.5" fill="#c9ccd1"/><circle cx="158.5" cy="14" r="3" fill="#1a1d20" stroke="#5a6168" stroke-width="0.8"/><circle cx="158.5" cy="22" r="3" fill="#1a1d20" stroke="#5a6168" stroke-width="0.8"/><circle cx="158.5" cy="30" r="3" fill="#1a1d20" stroke="#5a6168" stroke-width="0.8"/><rect x="172" y="12" width="20" height="62" rx="2" fill="#0b0d0e"/><rect x="176" y="68" width="12" height="4" fill="#3fe39a"/><rect x="176" y="62" width="12" height="4" fill="#3fe39a"/><rect x="176" y="56" width="12" height="4" fill="#3fe39a"/><rect x="176" y="50" width="12" height="4" fill="#3fe39a"/><rect x="176" y="44" width="12" height="4" fill="#3fe39a"/><rect x="176" y="38" width="12" height="4" fill="#3fe39a"/><rect x="176" y="32" width="12" height="4" fill="#e8b923"/><rect x="176" y="26" width="12" height="4" fill="#e8b923"/><rect x="176" y="20" width="12" height="4" fill="#ff4a4a"/><rect x="24" y="78" width="48" height="5" rx="1" fill="#ff8a3a" opacity="0.9"/><text x="48" y="82.4" font-family="monospace" font-size="4" fill="#2a0d00" text-anchor="middle">CH2 CHECK</text><rect x="8" y="6" width="184" height="3" fill="rgba(255,255,255,0.12)"/></svg>`,
  trash_bin: `<svg width="82" height="100" viewBox="0 0 82 100"><defs><linearGradient id="otb" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2c3136"/><stop offset="0.5" stop-color="#4a5158"/><stop offset="1" stop-color="#1c2024"/></linearGradient></defs><ellipse cx="41" cy="96" rx="34" ry="4" fill="rgba(0,0,0,0.55)"/><polygon points="8,22 74,22 66,94 16,94" fill="url(#otb)"/><line x1="14" y1="28" x2="19" y2="90" stroke="rgba(0,0,0,0.3)" stroke-width="1"/><line x1="23" y1="28" x2="26" y2="90" stroke="rgba(0,0,0,0.3)" stroke-width="1"/><line x1="32" y1="28" x2="33" y2="90" stroke="rgba(0,0,0,0.3)" stroke-width="1"/><line x1="41" y1="28" x2="40" y2="90" stroke="rgba(0,0,0,0.3)" stroke-width="1"/><line x1="50" y1="28" x2="47" y2="90" stroke="rgba(0,0,0,0.3)" stroke-width="1"/><line x1="59" y1="28" x2="54" y2="90" stroke="rgba(0,0,0,0.3)" stroke-width="1"/><line x1="68" y1="28" x2="61" y2="90" stroke="rgba(0,0,0,0.3)" stroke-width="1"/><ellipse cx="41" cy="22" rx="34" ry="7" fill="#15181b" stroke="#5a6168" stroke-width="2"/><path d="M22 20 q6 -16 18 -10 q10 -10 18 4" fill="#e9e3d2" stroke="#b8b09c" stroke-width="0.8"/><polygon points="44,6 58,10 54,22 40,18" fill="#f4f1e8" stroke="#c9c2b1" stroke-width="0.8"/><path d="M46 10 h8 M45.5 13 h7 M45 16 h5" stroke="#777" stroke-width="0.8"/><path d="M28 14 l8 6 l-6 4z" fill="#3a6aa8"/></svg>`,
  engineer_bag: `<svg width="122" height="132" viewBox="0 0 122 132"><defs><linearGradient id="oeb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4a4f3a"/><stop offset="1" stop-color="#1f2218"/></linearGradient></defs><ellipse cx="61" cy="126" rx="54" ry="5" fill="rgba(0,0,0,0.55)"/><path d="M40 24 C40 6 82 6 82 24" stroke="#16180f" stroke-width="7" fill="none"/><rect x="10" y="22" width="102" height="100" rx="14" fill="url(#oeb)" stroke="#0e0f0a" stroke-width="2"/><rect x="20" y="30" width="82" height="10" rx="3" fill="#2a2d20"/><path d="M22 35 h78" stroke="#c9ccd1" stroke-width="1" stroke-dasharray="2 2"/><rect x="24" y="12" width="72" height="34" rx="3" fill="#2b2f33" stroke="#111" transform="rotate(-6 60 29)"/><rect x="28" y="15" width="64" height="27" rx="2" fill="#0e1517" transform="rotate(-6 60 29)"/><rect x="33" y="21" width="40" height="3" fill="rgba(120,220,240,0.6)" transform="rotate(-6 60 29)"/><rect x="33" y="27" width="30" height="3" fill="rgba(120,220,240,0.4)" transform="rotate(-6 60 29)"/><rect x="22" y="62" width="78" height="44" rx="8" fill="rgba(0,0,0,0.22)" stroke="rgba(255,255,255,0.08)"/><path d="M30 80 q10 -10 22 0 t22 0" stroke="#111" stroke-width="3" fill="none"/><circle cx="84" cy="84" r="9" fill="#1a1d20" stroke="#5a6168" stroke-width="1.4"/><circle cx="84" cy="84" r="4" fill="#2a2f34"/><path d="M18 50 Q16 90 22 114" stroke="rgba(255,255,255,0.1)" stroke-width="4" fill="none"/><rect x="50" y="108" width="22" height="6" rx="2" fill="#c9a24a"/></svg>`,
  monitor: `<svg width="152" height="112" viewBox="0 0 152 112"><ellipse cx="76" cy="108" rx="46" ry="4" fill="rgba(0,0,0,0.5)"/><polygon points="62,90 90,90 98,104 54,104" fill="#16191c"/><rect x="4" y="4" width="144" height="88" rx="5" fill="#1b1e21" stroke="#050505" stroke-width="1.5"/><rect x="10" y="10" width="132" height="76" fill="#0e1418"/><rect x="10" y="10" width="132" height="14" fill="#2a1c38"/><text x="16" y="20" font-family="sans-serif" font-size="7" font-weight="700" fill="#e9dcff">익명 음악 갤러리</text><rect x="16" y="28" width="104" height="5" fill="#ff5a5a"/><text x="18" y="32.2" font-family="sans-serif" font-size="4.5" font-weight="700" fill="#fff">[유출] 하린 신곡 풀버전 23:40</text><rect x="20" y="38" width="92" height="3" fill="rgba(220,230,240,0.55)"/><rect x="20" y="47" width="70" height="3" fill="rgba(220,230,240,0.55)"/><rect x="20" y="56" width="84" height="3" fill="rgba(220,230,240,0.55)"/><rect x="20" y="65" width="60" height="3" fill="rgba(220,230,240,0.55)"/><rect x="20" y="74" width="76" height="3" fill="rgba(220,230,240,0.55)"/><rect x="20" y="70" width="60" height="9" rx="2" fill="#1f2b33"/><polygon points="25,72 25,77 29,74.5" fill="#3fe39a"/><rect x="32" y="73.5" width="44" height="2" fill="#3a4a55"/><rect x="32" y="73.5" width="16" height="2" fill="#3fe39a"/><polygon points="10,10 60,10 10,50" fill="rgba(255,255,255,0.05)"/></svg>`,
  clipboard: `<svg width="92" height="112" viewBox="0 0 92 112"><ellipse cx="46" cy="108" rx="40" ry="4" fill="rgba(0,0,0,0.5)"/><rect x="6" y="10" width="80" height="96" rx="4" fill="#6a4a2a" stroke="#2a1c10" stroke-width="2"/><rect x="12" y="18" width="68" height="84" fill="#f4efe1"/><rect x="30" y="4" width="32" height="16" rx="3" fill="url(#ocbM)" stroke="#3a3f45"/><defs><linearGradient id="ocbM" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9dde2"/><stop offset="1" stop-color="#7d838a"/></linearGradient></defs><text x="46" y="31" font-family="sans-serif" font-size="7" font-weight="900" fill="#2a2420" text-anchor="middle">진행표</text><rect x="18" y="40" width="52" height="2.4" fill="#5a5246"/><rect x="18" y="51" width="44" height="2.4" fill="#5a5246"/><rect x="18" y="62" width="56" height="2.4" fill="#5a5246"/><rect x="18" y="73" width="38" height="2.4" fill="#5a5246"/><rect x="18" y="84" width="50" height="2.4" fill="#5a5246"/><rect x="18" y="95" width="30" height="2.4" fill="#5a5246"/><rect x="16" y="60" width="62" height="13" fill="none" stroke="#a8161f" stroke-width="1.4"/><text x="47" y="69" font-family="monospace" font-size="6" fill="#a8161f" text-anchor="middle">23:12 광고 3분</text></svg>`,
  telescope: `<svg width="240" height="360" viewBox="0 0 240 360"><defs><linearGradient id="otsT" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6a727c"/><stop offset="0.45" stop-color="#e3e7eb"/><stop offset="1" stop-color="#5a6169"/></linearGradient><linearGradient id="otsP" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#22262c"/><stop offset="0.5" stop-color="#4a5058"/><stop offset="1" stop-color="#1a1d22"/></linearGradient></defs><ellipse cx="120" cy="352" rx="70" ry="8" fill="rgba(0,0,0,0.6)"/><polygon points="96,190 144,190 152,348 88,348" fill="url(#otsP)"/><rect x="74" y="338" width="92" height="12" rx="3" fill="#15181c"/><rect x="92" y="170" width="56" height="30" rx="6" fill="#2c3138" stroke="#0a0c10"/><circle cx="120" cy="172" r="20" fill="#3a4048" stroke="#0a0c10" stroke-width="2"/><circle cx="120" cy="172" r="7" fill="#15181c"/><g transform="rotate(-38 120 170)"><rect x="40" y="132" width="200" height="72" rx="10" fill="url(#otsT)" stroke="#20242a" stroke-width="2"/><rect x="232" y="126" width="16" height="84" rx="4" fill="#1a1d22"/><rect x="70" y="132" width="10" height="72" fill="#2a2f36"/><rect x="170" y="132" width="10" height="72" fill="#2a2f36"/><rect x="28" y="152" width="18" height="32" rx="3" fill="#2a2f36"/><rect x="16" y="160" width="14" height="16" rx="2" fill="#15181c"/><rect x="96" y="114" width="60" height="16" rx="5" fill="#cfd4d9" stroke="#3a4048"/><rect x="40" y="136" width="200" height="8" rx="4" fill="rgba(255,255,255,0.35)"/></g><rect x="100" y="220" width="40" height="18" rx="2" fill="#0d1014"/><circle cx="110" cy="229" r="2.4" fill="#ff4a4a"/><rect x="117" y="226" width="18" height="6" fill="#203040"/></svg>`,
  dome_console: `<svg width="180" height="122" viewBox="0 0 180 122"><ellipse cx="90" cy="118" rx="80" ry="4" fill="rgba(0,0,0,0.5)"/><polygon points="10,98 170,98 178,116 2,116" fill="#1a1d22"/><rect x="20" y="102" width="140" height="8" rx="2" fill="#2a2f36"/><rect x="24" y="104" width="7" height="4" rx="1" fill="#3a4048"/><rect x="33" y="104" width="7" height="4" rx="1" fill="#3a4048"/><rect x="42" y="104" width="7" height="4" rx="1" fill="#3a4048"/><rect x="51" y="104" width="7" height="4" rx="1" fill="#3a4048"/><rect x="60" y="104" width="7" height="4" rx="1" fill="#3a4048"/><rect x="69" y="104" width="7" height="4" rx="1" fill="#3a4048"/><rect x="78" y="104" width="7" height="4" rx="1" fill="#3a4048"/><rect x="87" y="104" width="7" height="4" rx="1" fill="#3a4048"/><rect x="96" y="104" width="7" height="4" rx="1" fill="#3a4048"/><rect x="105" y="104" width="7" height="4" rx="1" fill="#3a4048"/><rect x="114" y="104" width="7" height="4" rx="1" fill="#3a4048"/><rect x="123" y="104" width="7" height="4" rx="1" fill="#3a4048"/><rect x="132" y="104" width="7" height="4" rx="1" fill="#3a4048"/><rect x="141" y="104" width="7" height="4" rx="1" fill="#3a4048"/><rect x="150" y="104" width="7" height="4" rx="1" fill="#3a4048"/><rect x="12" y="4" width="156" height="92" rx="4" fill="#15181c" stroke="#050607" stroke-width="2"/><rect x="18" y="10" width="144" height="80" fill="#07101c"/><rect x="18" y="10" width="144" height="11" fill="#13233a"/><text x="22" y="18.5" font-family="monospace" font-size="6.5" fill="#9fc6ff">TELESCOPE CONTROL · user: HAN</text><text x="22" y="32" font-family="monospace" font-size="6" fill="#7f9ab8">22:41  수동  M31 이동</text><text x="22" y="42" font-family="monospace" font-size="6" fill="#7f9ab8">22:58  수동  돔 회전</text><text x="22" y="52" font-family="monospace" font-size="6" fill="#7f9ab8">23:03  수동  초점 조정</text><text x="22" y="64" font-family="monospace" font-size="6.2" fill="#ffd27a">23:40  수동  페르세우스 이동</text><circle cx="138" cy="62" r="3.6" fill="none" stroke="#ffd27a" stroke-width="1"/><path d="M138 60v2.2h1.6" stroke="#ffd27a" stroke-width="0.9" fill="none"/><text x="22" y="76" font-family="monospace" font-size="6.2" fill="#ffd27a">00:05  수동  촬영 시작</text><circle cx="138" cy="74" r="3.6" fill="none" stroke="#ffd27a" stroke-width="1"/><path d="M138 72v2.2h1.6" stroke="#ffd27a" stroke-width="0.9" fill="none"/><rect x="18" y="82" width="144" height="8" fill="#0b1626"/><text x="22" y="88" font-family="monospace" font-size="5" fill="#ff8080">상세 기록: 관리자 비밀번호 필요</text><polygon points="18,10 70,10 18,50" fill="rgba(255,255,255,0.05)"/></svg>`,
  server_rack: `<svg width="100" height="192" viewBox="0 0 100 192"><ellipse cx="50" cy="188" rx="46" ry="4" fill="rgba(0,0,0,0.6)"/><rect x="4" y="4" width="92" height="182" rx="3" fill="#22262c" stroke="#08090b" stroke-width="2"/><rect x="8" y="10" width="84" height="172" fill="#0c0e11"/><rect x="12" y="18" width="76" height="14" rx="1" fill="#15181c" stroke="#2a2f36"/><circle cx="18" cy="25" r="1.6" fill="#4fb3ff"/><circle cx="24" cy="25" r="1.6" fill="#4fb3ff"/><circle cx="30" cy="25" r="1.6" fill="#3fe39a"/><circle cx="36" cy="25" r="1.6" fill="#3fe39a"/><rect x="46" y="22" width="36" height="6" fill="#0b0d10"/><rect x="12" y="36" width="76" height="14" rx="1" fill="#15181c" stroke="#2a2f36"/><circle cx="18" cy="43" r="1.6" fill="#3fe39a"/><circle cx="24" cy="43" r="1.6" fill="#e8b923"/><circle cx="30" cy="43" r="1.6" fill="#4fb3ff"/><circle cx="36" cy="43" r="1.6" fill="#1a2a22"/><rect x="46" y="40" width="36" height="6" fill="#0b0d10"/><rect x="12" y="54" width="76" height="14" rx="1" fill="#15181c" stroke="#2a2f36"/><circle cx="18" cy="61" r="1.6" fill="#3fe39a"/><circle cx="24" cy="61" r="1.6" fill="#4fb3ff"/><circle cx="30" cy="61" r="1.6" fill="#e8b923"/><circle cx="36" cy="61" r="1.6" fill="#3fe39a"/><rect x="46" y="58" width="36" height="6" fill="#0b0d10"/><rect x="12" y="72" width="76" height="14" rx="1" fill="#15181c" stroke="#2a2f36"/><circle cx="18" cy="79" r="1.6" fill="#3fe39a"/><circle cx="24" cy="79" r="1.6" fill="#3fe39a"/><circle cx="30" cy="79" r="1.6" fill="#1a2a22"/><circle cx="36" cy="79" r="1.6" fill="#1a2a22"/><rect x="46" y="76" width="36" height="6" fill="#0b0d10"/><rect x="12" y="90" width="76" height="14" rx="1" fill="#15181c" stroke="#2a2f36"/><circle cx="18" cy="97" r="1.6" fill="#3fe39a"/><circle cx="24" cy="97" r="1.6" fill="#1a2a22"/><circle cx="30" cy="97" r="1.6" fill="#1a2a22"/><circle cx="36" cy="97" r="1.6" fill="#3fe39a"/><rect x="46" y="94" width="36" height="6" fill="#0b0d10"/><rect x="12" y="108" width="76" height="14" rx="1" fill="#15181c" stroke="#2a2f36"/><circle cx="18" cy="115" r="1.6" fill="#e8b923"/><circle cx="24" cy="115" r="1.6" fill="#3fe39a"/><circle cx="30" cy="115" r="1.6" fill="#4fb3ff"/><circle cx="36" cy="115" r="1.6" fill="#3fe39a"/><rect x="46" y="112" width="36" height="6" fill="#0b0d10"/><rect x="12" y="126" width="76" height="14" rx="1" fill="#15181c" stroke="#2a2f36"/><circle cx="18" cy="133" r="1.6" fill="#3fe39a"/><circle cx="24" cy="133" r="1.6" fill="#4fb3ff"/><circle cx="30" cy="133" r="1.6" fill="#e8b923"/><circle cx="36" cy="133" r="1.6" fill="#4fb3ff"/><rect x="46" y="130" width="36" height="6" fill="#0b0d10"/><rect x="12" y="144" width="76" height="14" rx="1" fill="#15181c" stroke="#2a2f36"/><circle cx="18" cy="151" r="1.6" fill="#3fe39a"/><circle cx="24" cy="151" r="1.6" fill="#1a2a22"/><circle cx="30" cy="151" r="1.6" fill="#4fb3ff"/><circle cx="36" cy="151" r="1.6" fill="#3fe39a"/><rect x="46" y="148" width="36" height="6" fill="#0b0d10"/><rect x="12" y="162" width="76" height="14" rx="1" fill="#15181c" stroke="#2a2f36"/><circle cx="18" cy="169" r="1.6" fill="#3fe39a"/><circle cx="24" cy="169" r="1.6" fill="#1a2a22"/><circle cx="30" cy="169" r="1.6" fill="#e8b923"/><circle cx="36" cy="169" r="1.6" fill="#4fb3ff"/><rect x="46" y="166" width="36" height="6" fill="#0b0d10"/><rect x="14" y="184" width="10" height="4" fill="#111"/><rect x="76" y="184" width="10" height="4" fill="#111"/><rect x="8" y="10" width="84" height="172" fill="none" stroke="rgba(160,190,220,0.15)" stroke-width="2"/><polygon points="10,12 40,12 10,80" fill="rgba(255,255,255,0.05)"/><rect x="30" y="1" width="40" height="8" rx="2" fill="#111"/><text x="50" y="7.2" font-family="monospace" font-size="5" fill="#8a9298" text-anchor="middle">OBS-PC</text></svg>`,
  slit_panel: `<svg width="92" height="112" viewBox="0 0 92 112"><ellipse cx="46" cy="108" rx="40" ry="4" fill="rgba(0,0,0,0.5)"/><rect x="6" y="4" width="80" height="100" rx="4" fill="#5a5f66" stroke="#15181c" stroke-width="2"/><rect x="6" y="4" width="80" height="16" rx="3" fill="#e8b923"/><text x="46" y="15.5" font-family="sans-serif" font-size="7" font-weight="900" fill="#111" text-anchor="middle">돔 슬릿 제어</text><rect x="14" y="26" width="64" height="26" fill="#0b1210"/><text x="46" y="37" font-family="monospace" font-size="7" fill="#ff6a6a" text-anchor="middle">CLOSED 22:50</text><text x="46" y="47" font-family="monospace" font-size="6.5" fill="#7dd3ff" text-anchor="middle">-8.1°C</text><circle cx="28" cy="70" r="9" fill="#2a8a4a" stroke="#111"/><circle cx="64" cy="70" r="9" fill="#a8261f" stroke="#111"/><text x="28" y="90" font-family="sans-serif" font-size="6" fill="#111" text-anchor="middle">열기</text><text x="64" y="90" font-family="sans-serif" font-size="6" fill="#111" text-anchor="middle">닫기</text><circle cx="64" cy="70" r="12" fill="none" stroke="rgba(255,90,90,0.6)" stroke-width="1.5"/></svg>`,
  dome_ladder: `<svg width="140" height="300" viewBox="0 0 140 300"><ellipse cx="70" cy="294" rx="64" ry="6" fill="rgba(0,0,0,0.55)"/><rect x="12" y="6" width="10" height="286" rx="2" fill="#5a6169" stroke="#15181c"/><rect x="88" y="6" width="10" height="286" rx="2" fill="#5a6169" stroke="#15181c"/><rect x="12" y="6" width="3" height="286" fill="rgba(255,255,255,0.18)"/><rect x="22" y="26" width="66" height="7" fill="#4a5058" stroke="#15181c" stroke-width="1"/><rect x="22" y="52" width="66" height="7" fill="#4a5058" stroke="#15181c" stroke-width="1"/><rect x="22" y="78" width="66" height="7" fill="#4a5058" stroke="#15181c" stroke-width="1"/><rect x="22" y="104" width="66" height="7" fill="#4a5058" stroke="#15181c" stroke-width="1"/><rect x="22" y="130" width="66" height="7" fill="#c9e6f5" stroke="#15181c" stroke-width="1"/><rect x="22" y="130" width="66" height="3" fill="rgba(255,255,255,0.75)"/><path d="M28 137 l1.5 7 l1.5 -6z" fill="rgba(210,240,255,0.85)"/><path d="M41 137 l1.5 8 l1.5 -8z" fill="rgba(210,240,255,0.85)"/><path d="M54 137 l1.5 8 l1.5 -4z" fill="rgba(210,240,255,0.85)"/><path d="M67 137 l1.5 6 l1.5 -4z" fill="rgba(210,240,255,0.85)"/><path d="M80 137 l1.5 4 l1.5 -9z" fill="rgba(210,240,255,0.85)"/><rect x="22" y="156" width="66" height="7" fill="#c9e6f5" stroke="#15181c" stroke-width="1"/><rect x="22" y="156" width="66" height="3" fill="rgba(255,255,255,0.75)"/><path d="M28 163 l1.5 5 l1.5 -6z" fill="rgba(210,240,255,0.85)"/><path d="M41 163 l1.5 8 l1.5 -9z" fill="rgba(210,240,255,0.85)"/><path d="M54 163 l1.5 7 l1.5 -5z" fill="rgba(210,240,255,0.85)"/><path d="M67 163 l1.5 5 l1.5 -9z" fill="rgba(210,240,255,0.85)"/><path d="M80 163 l1.5 4 l1.5 -6z" fill="rgba(210,240,255,0.85)"/><rect x="22" y="182" width="66" height="7" fill="#c9e6f5" stroke="#15181c" stroke-width="1"/><rect x="22" y="182" width="66" height="3" fill="rgba(255,255,255,0.75)"/><path d="M28 189 l1.5 8 l1.5 -9z" fill="rgba(210,240,255,0.85)"/><path d="M41 189 l1.5 8 l1.5 -4z" fill="rgba(210,240,255,0.85)"/><path d="M54 189 l1.5 5 l1.5 -8z" fill="rgba(210,240,255,0.85)"/><path d="M67 189 l1.5 7 l1.5 -7z" fill="rgba(210,240,255,0.85)"/><path d="M80 189 l1.5 9 l1.5 -6z" fill="rgba(210,240,255,0.85)"/><rect x="22" y="208" width="66" height="7" fill="#4a5058" stroke="#15181c" stroke-width="1"/><rect x="22" y="234" width="66" height="7" fill="#4a5058" stroke="#15181c" stroke-width="1"/><rect x="22" y="260" width="66" height="7" fill="#4a5058" stroke="#15181c" stroke-width="1"/><g transform="rotate(68 116 276)"><rect x="104" y="252" width="22" height="44" rx="6" fill="#2a3a4a" stroke="#0b0f14"/><rect x="102" y="246" width="26" height="9" rx="3" fill="#f2f2f2"/><rect x="104" y="246" width="3" height="9" fill="#111"/><rect x="110" y="246" width="3" height="9" fill="#111"/><rect x="116" y="246" width="3" height="9" fill="#111"/><rect x="122" y="246" width="3" height="9" fill="#111"/></g><ellipse cx="104" cy="292" rx="14" ry="3" fill="rgba(200,230,255,0.25)"/></svg>`,
  chief_laptop: `<svg width="122" height="90" viewBox="0 0 122 90"><ellipse cx="61" cy="86" rx="56" ry="4" fill="rgba(0,0,0,0.5)"/><polygon points="8,74 114,74 122,84 0,84" fill="#8a9098" stroke="#2a2f36"/><rect x="40" y="76" width="42" height="4" rx="2" fill="#5a6169"/><rect x="14" y="6" width="94" height="68" rx="4" fill="#2a2f36" stroke="#111"/><rect x="19" y="11" width="84" height="58" fill="#f2f4f7"/><rect x="19" y="11" width="84" height="9" fill="#3a6aa8"/><text x="22" y="18" font-family="sans-serif" font-size="5.5" font-weight="700" fill="#fff">예약 메일 · 내일 09:00 발송</text><text x="22" y="29" font-family="sans-serif" font-size="5" fill="#333">받는 사람: IAU 신천체 보고</text><text x="22" y="37" font-family="sans-serif" font-size="5.2" font-weight="700" fill="#111">신혜성 발견 보고 — 발견자: 한기주</text><rect x="22" y="42" width="70" height="2" fill="#bbb"/><rect x="22" y="47" width="58" height="2" fill="#bbb"/><rect x="22" y="54" width="62" height="10" rx="2" fill="#e6ecf4" stroke="#9aa9bd" stroke-width="0.6"/><text x="25" y="61" font-family="monospace" font-size="4.6" fill="#335">📎 hanul_autosurvey_0917</text></svg>`,
  patrol_board: `<svg width="92" height="118" viewBox="0 0 92 118"><ellipse cx="46" cy="114" rx="40" ry="4" fill="rgba(0,0,0,0.5)"/><rect x="6" y="6" width="80" height="96" rx="3" fill="#7a5a3a" stroke="#2a1c10" stroke-width="2"/><rect x="12" y="14" width="68" height="82" fill="#f4efe1"/><text x="46" y="26" font-family="sans-serif" font-size="7.5" font-weight="900" fill="#2a2420" text-anchor="middle">순찰 일지</text><text x="14" y="40" font-family="sans-serif" font-size="6" fill="#333">21:30</text><text x="60" y="40" font-family="sans-serif" font-size="6" fill="#335">이상 없음 박</text><text x="14" y="51" font-family="sans-serif" font-size="6" fill="#333">22:30</text><text x="60" y="51" font-family="sans-serif" font-size="6" fill="#335">이상 없음 박</text><text x="14" y="62" font-family="sans-serif" font-size="6" fill="#333">23:30</text><text x="60" y="62" font-family="sans-serif" font-size="6" fill="#335"></text><text x="58" y="64" font-family="sans-serif" font-size="8.5" fill="#335" transform="rotate(-8 66 62)">이상없음 박</text><rect x="14" y="70" width="64" height="1" fill="#bbb"/><rect x="14" y="80" width="64" height="1" fill="#bbb"/><g transform="rotate(-14 70 106)"><rect x="60" y="92" width="14" height="26" rx="3" fill="rgba(90,170,90,0.75)" stroke="#1e3a1e"/><rect x="63" y="86" width="8" height="8" rx="1" fill="rgba(90,170,90,0.8)"/><rect x="62" y="100" width="10" height="8" fill="#e9f3e9"/></g></svg>`,
  student_backpack: `<svg width="120" height="132" viewBox="0 0 120 132"><ellipse cx="60" cy="126" rx="54" ry="5" fill="rgba(0,0,0,0.55)"/><path d="M38 26 C38 6 82 6 82 26" stroke="#1a2440" stroke-width="7" fill="none"/><path d="M14 40 Q14 22 34 22 L86 22 Q106 22 106 40 L108 116 Q108 124 98 124 L22 124 Q12 124 12 116 Z" fill="#2a3a6a" stroke="#0e1424" stroke-width="2"/><path d="M14 40 Q14 22 34 22 L86 22 Q106 22 106 40 L106 52 Q60 62 14 52 Z" fill="#33467e"/><path d="M20 50 Q60 60 100 50" stroke="#c9ccd1" stroke-width="1" stroke-dasharray="2 2" fill="none"/><rect x="28" y="70" width="64" height="44" rx="8" fill="rgba(0,0,0,0.2)" stroke="rgba(255,255,255,0.1)"/><circle cx="44" cy="88" r="7" fill="#e8b923"/><path d="M40 88 l4 -6 l4 6 l-4 6z" fill="#fff4c9"/><path d="M60 84 h24 M60 92 h18" stroke="rgba(255,255,255,0.35)" stroke-width="2"/><g transform="rotate(-10 92 30)"><rect x="82" y="10" width="22" height="22" rx="3" fill="#b08d3e" stroke="#5a4416"/><rect x="82" y="10" width="22" height="5" fill="rgba(255,255,255,0.3)"/><path d="M84 30 l6 -4" stroke="#5a4416" stroke-width="1.5"/></g><path d="M18 60 Q16 96 20 118" stroke="rgba(255,255,255,0.1)" stroke-width="4" fill="none"/></svg>`,
  body_outline: `<svg width="230" height="96" viewBox="0 0 230 96"><path d="M30 54 q-10 -18 6 -26 q16 -6 22 8 l40 -4 q8 -14 24 -8 l50 6 q20 -10 30 4 q10 14 -8 20 l-44 10 q-6 14 -22 10 l-36 0 q-16 12 -28 2 l-26 2 q-12 -2 -8 -24z" fill="none" stroke="#e8e4d8" stroke-width="3" stroke-dasharray="7 5"/><polygon points="6,70 22,46 38,70" fill="#e8b923" stroke="#111" stroke-width="1.5"/><text x="22" y="66" font-family="Arial Black, sans-serif" font-size="11" text-anchor="middle" fill="#111">1</text><polygon points="190,84 204,62 218,84" fill="#e8b923" stroke="#111" stroke-width="1.5"/><text x="204" y="80" font-family="Arial Black, sans-serif" font-size="10" text-anchor="middle" fill="#111">2</text><ellipse cx="44" cy="40" rx="10" ry="4" fill="rgba(120,10,10,0.45)"/></svg>`,
  snow_window: `<svg width="130" height="155" viewBox="0 0 135 175"><defs><linearGradient id="oswN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a2334"/><stop offset="1" stop-color="#3a4558"/></linearGradient><linearGradient id="oswF" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4a525c"/><stop offset="1" stop-color="#22272e"/></linearGradient><clipPath id="oswC"><rect x="12" y="12" width="111" height="152"/></clipPath></defs><rect x="3" y="3" width="129" height="168" rx="4" fill="url(#oswF)" stroke="#0e1014" stroke-width="2"/><rect x="12" y="12" width="111" height="152" fill="url(#oswN)"/><g clip-path="url(#oswC)"><path d="M12,120 L40,96 L58,110 L84,84 L110,104 L123,96 L123,164 L12,164 Z" fill="#c9d3e0"/><path d="M12,132 L36,118 L62,128 L92,110 L123,124 L123,164 L12,164 Z" fill="#e9eef5"/><path d="M84,84 L92,92 L78,98 Z" fill="#f4f7fb"/><line x1="45.8" y1="121.7" x2="51.8" y2="131.7" stroke="rgba(230,240,255,0.35)" stroke-width="0.8"/><line x1="25.8" y1="22.4" x2="31.8" y2="32.4" stroke="rgba(230,240,255,0.35)" stroke-width="0.8"/><line x1="25.7" y1="29.8" x2="31.7" y2="39.8" stroke="rgba(230,240,255,0.35)" stroke-width="0.8"/><line x1="58" y1="131.7" x2="64" y2="141.7" stroke="rgba(230,240,255,0.35)" stroke-width="0.8"/><line x1="49.9" y1="27.8" x2="55.9" y2="37.8" stroke="rgba(230,240,255,0.35)" stroke-width="0.8"/><line x1="81.7" y1="59.2" x2="87.7" y2="69.2" stroke="rgba(230,240,255,0.35)" stroke-width="0.8"/><line x1="71.7" y1="115.7" x2="77.7" y2="125.7" stroke="rgba(230,240,255,0.35)" stroke-width="0.8"/><line x1="60" y1="113.7" x2="66" y2="123.7" stroke="rgba(230,240,255,0.35)" stroke-width="0.8"/><line x1="76.6" y1="129.8" x2="82.6" y2="139.8" stroke="rgba(230,240,255,0.35)" stroke-width="0.8"/><line x1="91" y1="136.6" x2="97" y2="146.6" stroke="rgba(230,240,255,0.35)" stroke-width="0.8"/><line x1="89.4" y1="52.4" x2="95.4" y2="62.4" stroke="rgba(230,240,255,0.35)" stroke-width="0.8"/><line x1="65" y1="119" x2="71" y2="129" stroke="rgba(230,240,255,0.35)" stroke-width="0.8"/><line x1="93.3" y1="113.3" x2="99.3" y2="123.3" stroke="rgba(230,240,255,0.35)" stroke-width="0.8"/><line x1="99.2" y1="126.1" x2="105.2" y2="136.1" stroke="rgba(230,240,255,0.35)" stroke-width="0.8"/><line x1="68.6" y1="101.1" x2="74.6" y2="111.1" stroke="rgba(230,240,255,0.35)" stroke-width="0.8"/><line x1="18.4" y1="78.9" x2="24.4" y2="88.9" stroke="rgba(230,240,255,0.35)" stroke-width="0.8"/><line x1="87.4" y1="138.2" x2="93.4" y2="148.2" stroke="rgba(230,240,255,0.35)" stroke-width="0.8"/><line x1="99.7" y1="73.7" x2="105.7" y2="83.7" stroke="rgba(230,240,255,0.35)" stroke-width="0.8"/><line x1="37.2" y1="134.4" x2="43.2" y2="144.4" stroke="rgba(230,240,255,0.35)" stroke-width="0.8"/><line x1="80.4" y1="40.1" x2="86.4" y2="50.1" stroke="rgba(230,240,255,0.35)" stroke-width="0.8"/><line x1="17.8" y1="133.4" x2="23.8" y2="143.4" stroke="rgba(230,240,255,0.35)" stroke-width="0.8"/><line x1="72.2" y1="28.9" x2="78.2" y2="38.9" stroke="rgba(230,240,255,0.35)" stroke-width="0.8"/><line x1="114" y1="93.9" x2="120" y2="103.9" stroke="rgba(230,240,255,0.35)" stroke-width="0.8"/><line x1="90.6" y1="123.7" x2="96.6" y2="133.7" stroke="rgba(230,240,255,0.35)" stroke-width="0.8"/><line x1="39.8" y1="85" x2="45.8" y2="95" stroke="rgba(230,240,255,0.35)" stroke-width="0.8"/><line x1="31.4" y1="97.3" x2="37.4" y2="107.3" stroke="rgba(230,240,255,0.35)" stroke-width="0.8"/><line x1="57.9" y1="121.4" x2="63.9" y2="131.4" stroke="rgba(230,240,255,0.35)" stroke-width="0.8"/><line x1="25.7" y1="42" x2="31.7" y2="52" stroke="rgba(230,240,255,0.35)" stroke-width="0.8"/><line x1="53.1" y1="14.2" x2="59.1" y2="24.2" stroke="rgba(230,240,255,0.35)" stroke-width="0.8"/><line x1="55.1" y1="144.9" x2="61.1" y2="154.9" stroke="rgba(230,240,255,0.35)" stroke-width="0.8"/><circle cx="14.4" cy="69.1" r="2.1" fill="rgba(255,255,255,0.5)"/><circle cx="106.8" cy="43.7" r="1.9" fill="rgba(255,255,255,0.5)"/><circle cx="62.1" cy="75.7" r="0.9" fill="rgba(255,255,255,0.8)"/><circle cx="65.4" cy="114.6" r="1.7" fill="rgba(255,255,255,0.7)"/><circle cx="70.3" cy="57.5" r="2.2" fill="rgba(255,255,255,0.5)"/><circle cx="107.8" cy="140.1" r="1.6" fill="rgba(255,255,255,0.8)"/><circle cx="86.1" cy="102.3" r="1.3" fill="rgba(255,255,255,0.6)"/><circle cx="51.4" cy="58.1" r="2.3" fill="rgba(255,255,255,0.6)"/><circle cx="55.5" cy="75.3" r="2.1" fill="rgba(255,255,255,0.7)"/><circle cx="73.3" cy="51.3" r="1.2" fill="rgba(255,255,255,0.5)"/><circle cx="37.2" cy="52.5" r="2.2" fill="rgba(255,255,255,0.7)"/><circle cx="25.8" cy="81.6" r="1" fill="rgba(255,255,255,0.7)"/><circle cx="61.3" cy="139.3" r="1.2" fill="rgba(255,255,255,0.9)"/><circle cx="40.5" cy="157.5" r="1.8" fill="rgba(255,255,255,0.5)"/><circle cx="100.4" cy="54.2" r="1.4" fill="rgba(255,255,255,0.5)"/><circle cx="103.6" cy="27.2" r="2" fill="rgba(255,255,255,0.6)"/><circle cx="86.7" cy="56.8" r="0.9" fill="rgba(255,255,255,0.9)"/><circle cx="84.1" cy="38.8" r="2.4" fill="rgba(255,255,255,0.9)"/><circle cx="33.5" cy="16.8" r="1.8" fill="rgba(255,255,255,0.5)"/><circle cx="92.3" cy="82.5" r="1.9" fill="rgba(255,255,255,0.7)"/><circle cx="96.5" cy="134" r="1.8" fill="rgba(255,255,255,0.7)"/><circle cx="49" cy="33.6" r="0.9" fill="rgba(255,255,255,0.9)"/><circle cx="36.1" cy="76.3" r="1.3" fill="rgba(255,255,255,0.8)"/><circle cx="71.1" cy="139.4" r="1.5" fill="rgba(255,255,255,0.6)"/><circle cx="83.7" cy="122.7" r="2.3" fill="rgba(255,255,255,0.6)"/><circle cx="108.9" cy="157.3" r="2.4" fill="rgba(255,255,255,0.5)"/><circle cx="54.7" cy="127" r="2.1" fill="rgba(255,255,255,0.5)"/><circle cx="56.3" cy="119.7" r="2" fill="rgba(255,255,255,0.7)"/><circle cx="36.5" cy="73.4" r="0.9" fill="rgba(255,255,255,0.6)"/><circle cx="59.7" cy="134.1" r="1.7" fill="rgba(255,255,255,0.7)"/><circle cx="40.3" cy="60" r="1.9" fill="rgba(255,255,255,0.7)"/><circle cx="32.5" cy="134" r="1.7" fill="rgba(255,255,255,0.9)"/><circle cx="71.4" cy="105" r="1.5" fill="rgba(255,255,255,0.8)"/><circle cx="112.3" cy="157.3" r="1.9" fill="rgba(255,255,255,0.7)"/><circle cx="20.7" cy="136.7" r="1.4" fill="rgba(255,255,255,0.6)"/><circle cx="20.1" cy="19" r="1.4" fill="rgba(255,255,255,0.9)"/><circle cx="93.2" cy="117.5" r="1.9" fill="rgba(255,255,255,0.6)"/><circle cx="32" cy="101.9" r="0.9" fill="rgba(255,255,255,0.7)"/><circle cx="69" cy="93.2" r="1" fill="rgba(255,255,255,0.5)"/><circle cx="64.6" cy="35.3" r="1.8" fill="rgba(255,255,255,0.6)"/><circle cx="80.4" cy="123.5" r="1.8" fill="rgba(255,255,255,0.7)"/><circle cx="35.1" cy="64.7" r="2.4" fill="rgba(255,255,255,0.6)"/><circle cx="44.4" cy="86" r="1.7" fill="rgba(255,255,255,0.8)"/><circle cx="45.6" cy="154.6" r="0.8" fill="rgba(255,255,255,0.8)"/><circle cx="75" cy="145.6" r="1" fill="rgba(255,255,255,0.8)"/><circle cx="115.4" cy="111.4" r="1" fill="rgba(255,255,255,0.9)"/><circle cx="117.8" cy="30.2" r="2.1" fill="rgba(255,255,255,0.5)"/><circle cx="22.7" cy="130.1" r="2" fill="rgba(255,255,255,0.9)"/><circle cx="81.6" cy="88.7" r="1.2" fill="rgba(255,255,255,0.7)"/><circle cx="120.2" cy="108.4" r="2.2" fill="rgba(255,255,255,0.5)"/><circle cx="92.6" cy="120.8" r="0.9" fill="rgba(255,255,255,0.9)"/><circle cx="32.8" cy="45.7" r="0.9" fill="rgba(255,255,255,0.8)"/><circle cx="29.2" cy="156.5" r="0.8" fill="rgba(255,255,255,0.9)"/><circle cx="95.2" cy="97.1" r="1.7" fill="rgba(255,255,255,0.8)"/><circle cx="82.1" cy="34.3" r="2.1" fill="rgba(255,255,255,0.6)"/><circle cx="76.5" cy="88.8" r="2.2" fill="rgba(255,255,255,0.7)"/><circle cx="105.3" cy="25.9" r="1.3" fill="rgba(255,255,255,0.8)"/><circle cx="79.5" cy="135.5" r="1.1" fill="rgba(255,255,255,0.9)"/><circle cx="99.1" cy="34.9" r="1" fill="rgba(255,255,255,0.7)"/><circle cx="118.4" cy="103.6" r="1.5" fill="rgba(255,255,255,0.7)"/><circle cx="100.6" cy="90.3" r="1.7" fill="rgba(255,255,255,0.7)"/><circle cx="113.7" cy="130.9" r="2.1" fill="rgba(255,255,255,0.6)"/><circle cx="78.2" cy="134.2" r="1.9" fill="rgba(255,255,255,0.9)"/><circle cx="111.9" cy="32.6" r="1.6" fill="rgba(255,255,255,0.6)"/><circle cx="35.9" cy="87.1" r="2.4" fill="rgba(255,255,255,0.8)"/><circle cx="24.6" cy="50.2" r="1.4" fill="rgba(255,255,255,0.9)"/><circle cx="63.2" cy="37.3" r="1.7" fill="rgba(255,255,255,0.6)"/><circle cx="18.1" cy="100.5" r="2.4" fill="rgba(255,255,255,0.8)"/><circle cx="92.8" cy="36.3" r="1.7" fill="rgba(255,255,255,0.8)"/><circle cx="95.2" cy="79.2" r="0.9" fill="rgba(255,255,255,0.9)"/><circle cx="42.4" cy="121.8" r="1.5" fill="rgba(255,255,255,0.8)"/><circle cx="50.1" cy="27.5" r="1.5" fill="rgba(255,255,255,0.7)"/><circle cx="98.8" cy="72.9" r="1.9" fill="rgba(255,255,255,0.6)"/><circle cx="92.4" cy="39.4" r="2.2" fill="rgba(255,255,255,0.9)"/><circle cx="16.5" cy="139.3" r="2" fill="rgba(255,255,255,0.8)"/><circle cx="25.3" cy="121" r="2" fill="rgba(255,255,255,0.8)"/><circle cx="117.1" cy="152.3" r="1.8" fill="rgba(255,255,255,0.9)"/><circle cx="29.4" cy="57.6" r="1.6" fill="rgba(255,255,255,0.7)"/><circle cx="116" cy="106.8" r="1.8" fill="rgba(255,255,255,0.8)"/><circle cx="115.2" cy="72.5" r="2" fill="rgba(255,255,255,0.8)"/><circle cx="57.1" cy="63.5" r="1" fill="rgba(255,255,255,0.5)"/><circle cx="50" cy="57.8" r="0.9" fill="rgba(255,255,255,0.7)"/><circle cx="51.5" cy="149.2" r="2" fill="rgba(255,255,255,0.8)"/><circle cx="104.6" cy="54.1" r="1" fill="rgba(255,255,255,0.8)"/><circle cx="38.3" cy="157.8" r="1.5" fill="rgba(255,255,255,0.9)"/><circle cx="40.3" cy="27.7" r="1.8" fill="rgba(255,255,255,0.8)"/><circle cx="41.4" cy="149.3" r="2.4" fill="rgba(255,255,255,0.8)"/><circle cx="119" cy="157.5" r="1" fill="rgba(255,255,255,0.8)"/><circle cx="93.8" cy="120.9" r="1.3" fill="rgba(255,255,255,0.7)"/><circle cx="76.9" cy="138.1" r="0.9" fill="rgba(255,255,255,0.6)"/><path d="M12 164 Q40 150 68 158 Q96 150 123 160 L123 164 L12 164Z" fill="#ffffff" opacity="0.9"/><polygon points="12,12 60,12 12,70" fill="rgba(255,255,255,0.06)"/></g><rect x="64" y="12" width="7" height="152" fill="url(#oswF)"/><rect x="12" y="84" width="111" height="8" fill="url(#oswF)"/><path d="M12 92 Q30 86 64 92 M71 92 Q100 86 123 92" stroke="#ffffff" stroke-width="3" fill="none"/><path d="M12 164 Q40 158 64 164 M71 164 Q100 158 123 164" stroke="#ffffff" stroke-width="4" fill="none"/><rect x="0" y="166" width="135" height="9" fill="#3a4048"/><path d="M0 167 Q30 160 67 166 Q100 160 135 167" stroke="#ffffff" stroke-width="3" fill="none"/></svg>`,
  safe: `<svg width="130" height="132" viewBox="0 0 130 132"><defs><linearGradient id="osfB" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6a7078"/><stop offset="1" stop-color="#2a2e33"/></linearGradient></defs><ellipse cx="65" cy="128" rx="58" ry="4" fill="rgba(0,0,0,0.55)"/><rect x="8" y="10" width="114" height="114" rx="6" fill="url(#osfB)" stroke="#15181c" stroke-width="2"/><rect x="18" y="20" width="94" height="94" rx="4" fill="#3a3f45" stroke="#1a1d20"/><rect x="28" y="32" width="50" height="22" rx="2" fill="#0b1210"/><text x="53" y="48" font-family="monospace" font-size="12" fill="#7dffb4" text-anchor="middle">- - - -</text><rect x="28" y="60" width="14" height="9" rx="1" fill="#1a1d20"/><rect x="45" y="60" width="14" height="9" rx="1" fill="#1a1d20"/><rect x="62" y="60" width="14" height="9" rx="1" fill="#1a1d20"/><rect x="28" y="72" width="14" height="9" rx="1" fill="#1a1d20"/><rect x="45" y="72" width="14" height="9" rx="1" fill="#1a1d20"/><rect x="62" y="72" width="14" height="9" rx="1" fill="#1a1d20"/><rect x="28" y="84" width="14" height="9" rx="1" fill="#1a1d20"/><rect x="45" y="84" width="14" height="9" rx="1" fill="#1a1d20"/><rect x="62" y="84" width="14" height="9" rx="1" fill="#1a1d20"/><rect x="28" y="96" width="14" height="9" rx="1" fill="#1a1d20"/><rect x="45" y="96" width="14" height="9" rx="1" fill="#1a1d20"/><rect x="62" y="96" width="14" height="9" rx="1" fill="#1a1d20"/><circle cx="95" cy="70" r="12" fill="#5a6168" stroke="#15181c" stroke-width="2"/><rect x="93" y="58" width="4" height="12" fill="#15181c"/><text x="65" y="108" font-family="sans-serif" font-size="8" font-weight="700" fill="#c9ccd1" text-anchor="middle">학생회 금고</text><rect x="8" y="10" width="114" height="4" rx="2" fill="rgba(255,255,255,0.2)"/></svg>`,
  key_ledger: `<svg width="96" height="116" viewBox="0 0 96 116"><ellipse cx="48" cy="112" rx="42" ry="4" fill="rgba(0,0,0,0.5)"/><rect x="8" y="8" width="80" height="98" rx="3" fill="#2a4a3a" stroke="#0f1a14" stroke-width="2"/><rect x="14" y="16" width="68" height="84" fill="#f4efe1"/><text x="48" y="28" font-family="sans-serif" font-size="8" font-weight="900" fill="#2a2420" text-anchor="middle">열쇠 대장</text><rect x="16" y="36" width="56" height="2" fill="#7a6a54"/><rect x="16" y="46" width="48" height="2" fill="#7a6a54"/><rect x="16" y="56" width="52" height="2" fill="#7a6a54"/><rect x="16" y="66" width="40" height="2" fill="#7a6a54"/><rect x="16" y="76" width="54" height="2" fill="#7a6a54"/><rect x="16" y="56" width="64" height="11" fill="rgba(232,185,35,0.35)"/><text x="18" y="64" font-family="sans-serif" font-size="6" fill="#222">20:05 학생회실 차…</text><g transform="translate(58 84)"><circle cx="8" cy="6" r="6" fill="none" stroke="#c9a24a" stroke-width="2"/><rect x="6" y="11" width="4" height="12" fill="#c9a24a"/><rect x="8" y="18" width="5" height="3" fill="#c9a24a"/></g></svg>`,
  drum_case: `<svg width="172" height="112" viewBox="0 0 172 112"><defs><linearGradient id="odcB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2a2e"/><stop offset="1" stop-color="#0e0e10"/></linearGradient></defs><ellipse cx="86" cy="106" rx="80" ry="5" fill="rgba(0,0,0,0.55)"/><rect x="6" y="20" width="160" height="84" rx="10" fill="url(#odcB)" stroke="#050505" stroke-width="2"/><rect x="6" y="48" width="160" height="6" fill="#3a3a3e"/><path d="M60 20 q26 -18 52 0" stroke="#111" stroke-width="7" fill="none"/><rect x="20" y="60" width="54" height="30" rx="3" fill="#e8e4d8"/><text x="47" y="72" font-family="sans-serif" font-size="6.5" font-weight="900" fill="#a8161f" text-anchor="middle">학교 비품</text><text x="47" y="83" font-family="sans-serif" font-size="5.5" fill="#333" text-anchor="middle">파손 시 변상</text><rect x="98" y="40" width="52" height="26" rx="3" fill="#c9a24a" stroke="#5a4416"/><rect x="102" y="45" width="9" height="16" rx="1" fill="#1a1a1a"/><text x="106.5" y="56" font-family="sans-serif" font-size="6" fill="#e8b923" text-anchor="middle">♪</text><rect x="114" y="45" width="9" height="16" rx="1" fill="#1a1a1a"/><text x="118.5" y="56" font-family="sans-serif" font-size="6" fill="#e8b923" text-anchor="middle">♪</text><rect x="126" y="45" width="9" height="16" rx="1" fill="#1a1a1a"/><text x="130.5" y="56" font-family="sans-serif" font-size="6" fill="#e8b923" text-anchor="middle">♪</text><rect x="138" y="45" width="9" height="16" rx="1" fill="#1a1a1a"/><text x="142.5" y="56" font-family="sans-serif" font-size="6" fill="#e8b923" text-anchor="middle">♪</text><rect x="100" y="70" width="48" height="8" rx="2" fill="#f2e05a"/><text x="124" y="76" font-family="sans-serif" font-size="5" fill="#222" text-anchor="middle">오프닝 곡 첫 마디</text><circle cx="150" cy="30" r="12" fill="#c9a24a" opacity="0.9"/><path d="M142 24 L156 36" stroke="#5a4416" stroke-width="1.5"/></svg>`,
  band_poster: `<svg width="104" height="142" viewBox="0 0 104 142"><rect x="6" y="6" width="92" height="130" fill="#1a1030" stroke="#0a0614" stroke-width="2" transform="rotate(2 52 70)"/><g transform="rotate(2 52 70)"><circle cx="52" cy="44" r="24" fill="#e8b923" opacity="0.9"/><path d="M40 52 l12 -20 l12 20" stroke="#1a1030" stroke-width="3" fill="none"/><text x="52" y="86" font-family="sans-serif" font-size="11" font-weight="900" fill="#ffe9f0" text-anchor="middle">밴드부 공연</text><text x="52" y="98" font-family="sans-serif" font-size="7" fill="#d9c9e6" text-anchor="middle">오프닝 「첫눈」</text><rect x="14" y="104" width="76" height="22" fill="#f4efe1"/><line x1="16" y1="108" x2="88" y2="108" stroke="#555" stroke-width="0.5"/><line x1="16" y1="112" x2="88" y2="112" stroke="#555" stroke-width="0.5"/><line x1="16" y1="116" x2="88" y2="116" stroke="#555" stroke-width="0.5"/><line x1="16" y1="120" x2="88" y2="120" stroke="#555" stroke-width="0.5"/><line x1="16" y1="124" x2="88" y2="124" stroke="#555" stroke-width="0.5"/><ellipse cx="28" cy="116" rx="3" ry="2.2" fill="#111"/><rect x="30.5" y="106" width="1" height="10" fill="#111"/><ellipse cx="44" cy="112" rx="3" ry="2.2" fill="#111"/><rect x="46.5" y="102" width="1" height="10" fill="#111"/><ellipse cx="60" cy="110" rx="3" ry="2.2" fill="#111"/><rect x="62.5" y="100" width="1" height="10" fill="#111"/><ellipse cx="76" cy="116" rx="3" ry="2.2" fill="#111"/><rect x="78.5" y="106" width="1" height="10" fill="#111"/></g><rect x="44" y="2" width="16" height="8" fill="rgba(232,185,35,0.8)" transform="rotate(-6 52 6)"/></svg>`,
  school_locker: `<svg width="96" height="210" viewBox="0 0 96 210"><ellipse cx="48" cy="206" rx="44" ry="4" fill="rgba(0,0,0,0.55)"/><rect x="6" y="4" width="84" height="200" rx="3" fill="#3a5a7a" stroke="#16263a" stroke-width="2"/><rect x="12" y="10" width="72" height="188" fill="#456a8e"/><rect x="22" y="20" width="52" height="3" fill="rgba(0,0,0,0.35)"/><rect x="22" y="27" width="52" height="3" fill="rgba(0,0,0,0.35)"/><rect x="22" y="34" width="52" height="3" fill="rgba(0,0,0,0.35)"/><rect x="22" y="41" width="52" height="3" fill="rgba(0,0,0,0.35)"/><rect x="22" y="48" width="52" height="3" fill="rgba(0,0,0,0.35)"/><rect x="20" y="62" width="56" height="16" rx="2" fill="#f4efe1"/><text x="48" y="73" font-family="sans-serif" font-size="8" font-weight="700" fill="#222" text-anchor="middle">2-3 차민혁</text><rect x="62" y="100" width="14" height="30" rx="2" fill="#26405a"/><rect x="56" y="126" width="26" height="30" rx="4" fill="#c9ccd1" stroke="#3a3f45"/><rect x="59.0" y="132" width="4" height="14" rx="1" fill="#1a1a1a"/><rect x="64.5" y="132" width="4" height="14" rx="1" fill="#1a1a1a"/><rect x="70.0" y="132" width="4" height="14" rx="1" fill="#1a1a1a"/><rect x="75.5" y="132" width="4" height="14" rx="1" fill="#1a1a1a"/><path d="M60 126 v-8 q9 -9 18 0 v8" stroke="#9aa0a7" stroke-width="3" fill="none"/><rect x="20" y="170" width="20" height="10" rx="2" fill="#e8b923" transform="rotate(-8 30 175)"/></svg>`,
  student_desk: `<svg width="200" height="122" viewBox="0 0 200 122"><ellipse cx="100" cy="118" rx="92" ry="4" fill="rgba(0,0,0,0.55)"/><polygon points="20,30 180,30 194,48 6,48" fill="#c9a36a" stroke="#5a4128" stroke-width="2"/><rect x="6" y="48" width="188" height="10" fill="#8a6a40"/><rect x="110" y="58" width="80" height="34" fill="#a8844e" stroke="#5a4128"/><rect x="140" y="72" width="20" height="4" rx="2" fill="#3a2c1a"/><rect x="12" y="58" width="6" height="58" fill="#3a3f45"/><rect x="182" y="92" width="6" height="24" fill="#3a3f45"/><rect x="118" y="92" width="22" height="14" fill="#f2e05a" transform="rotate(8 129 99)"/><text x="129" y="101" font-family="sans-serif" font-size="4.5" fill="#333" text-anchor="middle" transform="rotate(8 129 99)">금고 0315</text><rect x="40" y="18" width="46" height="14" fill="#3a6aa8" transform="rotate(-4 63 25)"/><rect x="92" y="20" width="36" height="12" fill="#f4efe1" transform="rotate(6 110 26)"/><rect x="146" y="12" width="10" height="20" rx="2" fill="#d8d2c4"/><rect x="56" y="34" width="28" height="4" fill="#e8b923"/></svg>`,
  schedule_sheet: `<svg width="130" height="104" viewBox="0 0 130 104"><rect x="4" y="4" width="122" height="96" fill="#1c3428" stroke="rgba(240,240,230,0.6)" stroke-width="2" stroke-dasharray="4 3"/><text x="65" y="17" font-family="sans-serif" font-size="9" font-weight="900" fill="#f2d24a" text-anchor="middle">오늘 일정</text><text x="12" y="30" font-family="sans-serif" font-size="7.5" fill="#f2f2e8">18:00</text><text x="48" y="30" font-family="sans-serif" font-size="7.5" fill="#f2f2e8">금고 보관</text><text x="12" y="43" font-family="sans-serif" font-size="7.5" fill="#f2f2e8">18-20</text><text x="48" y="43" font-family="sans-serif" font-size="7.5" fill="#f2f2e8">밴드 리허설</text><text x="12" y="56" font-family="sans-serif" font-size="7.5" fill="#f2f2e8">20:00</text><text x="48" y="56" font-family="sans-serif" font-size="7.5" fill="#f2f2e8">학생회 회의</text><text x="12" y="69" font-family="sans-serif" font-size="7.5" fill="#f2f2e8">20:40</text><text x="48" y="69" font-family="sans-serif" font-size="7.5" fill="#f2f2e8">문단속</text><text x="12" y="82" font-family="sans-serif" font-size="7.5" fill="#f2f2e8">21:00</text><text x="48" y="82" font-family="sans-serif" font-size="7.5" fill="#f2f2e8">교문 닫음</text></svg>`,
  freezer_door: `<svg width="152" height="252" viewBox="0 0 152 252"><defs><linearGradient id="ofzB" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b8c4cc"/><stop offset="0.5" stop-color="#e2e8ec"/><stop offset="1" stop-color="#8a959c"/></linearGradient></defs><ellipse cx="76" cy="248" rx="70" ry="4" fill="rgba(0,0,0,0.55)"/><rect x="4" y="4" width="144" height="242" rx="4" fill="#5a6168" stroke="#22272b" stroke-width="2"/><rect x="12" y="12" width="128" height="226" rx="3" fill="url(#ofzB)"/><circle cx="60.5" cy="65.2" r="1.4" fill="rgba(240,250,255,0.8)"/><circle cx="84.5" cy="167.2" r="2.4" fill="rgba(240,250,255,0.5)"/><circle cx="103.3" cy="142" r="3" fill="rgba(240,250,255,0.6)"/><circle cx="116.4" cy="111.5" r="1.4" fill="rgba(240,250,255,0.4)"/><circle cx="102.2" cy="51.2" r="2.6" fill="rgba(240,250,255,0.6)"/><circle cx="21.3" cy="188.1" r="1.1" fill="rgba(240,250,255,0.7)"/><circle cx="116.6" cy="61.9" r="2.8" fill="rgba(240,250,255,0.7)"/><circle cx="29.3" cy="162.7" r="1.3" fill="rgba(240,250,255,0.8)"/><circle cx="98" cy="231.6" r="1.1" fill="rgba(240,250,255,0.5)"/><circle cx="89.6" cy="149" r="1.5" fill="rgba(240,250,255,0.7)"/><circle cx="117.3" cy="80.9" r="1.4" fill="rgba(240,250,255,0.6)"/><circle cx="63.7" cy="161.3" r="2.2" fill="rgba(240,250,255,0.5)"/><circle cx="16.6" cy="44" r="2.1" fill="rgba(240,250,255,0.7)"/><circle cx="65.9" cy="179.3" r="2.3" fill="rgba(240,250,255,0.7)"/><circle cx="93.9" cy="85.5" r="1.3" fill="rgba(240,250,255,0.3)"/><circle cx="18.8" cy="205.5" r="3.2" fill="rgba(240,250,255,0.7)"/><circle cx="27.3" cy="160.6" r="1.3" fill="rgba(240,250,255,0.7)"/><circle cx="94" cy="180.4" r="2.5" fill="rgba(240,250,255,0.5)"/><circle cx="117.5" cy="227.5" r="1.6" fill="rgba(240,250,255,0.5)"/><circle cx="103.5" cy="164.9" r="2" fill="rgba(240,250,255,0.5)"/><circle cx="132.1" cy="75.3" r="1.5" fill="rgba(240,250,255,0.6)"/><circle cx="47.8" cy="213.2" r="1.8" fill="rgba(240,250,255,0.8)"/><circle cx="60.3" cy="210.5" r="2.9" fill="rgba(240,250,255,0.7)"/><circle cx="40.1" cy="50.5" r="1.1" fill="rgba(240,250,255,0.4)"/><circle cx="95.3" cy="28.3" r="1.6" fill="rgba(240,250,255,0.6)"/><circle cx="32.9" cy="87.1" r="1.6" fill="rgba(240,250,255,0.6)"/><circle cx="28.5" cy="235.5" r="2.5" fill="rgba(240,250,255,0.7)"/><circle cx="81.4" cy="124.5" r="3.4" fill="rgba(240,250,255,0.7)"/><circle cx="114.3" cy="20.6" r="2.5" fill="rgba(240,250,255,0.8)"/><circle cx="91.9" cy="127.9" r="2.6" fill="rgba(240,250,255,0.4)"/><circle cx="102.8" cy="188" r="1.2" fill="rgba(240,250,255,0.6)"/><circle cx="86.6" cy="92.1" r="2.7" fill="rgba(240,250,255,0.8)"/><circle cx="124.6" cy="82.3" r="1.4" fill="rgba(240,250,255,0.7)"/><circle cx="88.7" cy="198.2" r="3.2" fill="rgba(240,250,255,0.4)"/><circle cx="85.7" cy="81.3" r="3" fill="rgba(240,250,255,0.6)"/><circle cx="43.2" cy="125" r="2.5" fill="rgba(240,250,255,0.4)"/><circle cx="36.3" cy="119.3" r="1.2" fill="rgba(240,250,255,0.5)"/><circle cx="128.7" cy="197.4" r="1.1" fill="rgba(240,250,255,0.7)"/><circle cx="101.4" cy="171.2" r="1.1" fill="rgba(240,250,255,0.7)"/><circle cx="37.8" cy="192.3" r="1.8" fill="rgba(240,250,255,0.5)"/><circle cx="35" cy="206.6" r="1.6" fill="rgba(240,250,255,0.7)"/><circle cx="76.7" cy="47" r="2.6" fill="rgba(240,250,255,0.6)"/><circle cx="17.3" cy="196.8" r="1.7" fill="rgba(240,250,255,0.3)"/><circle cx="107.5" cy="175.4" r="2" fill="rgba(240,250,255,0.4)"/><circle cx="78.3" cy="144.2" r="2.7" fill="rgba(240,250,255,0.5)"/><circle cx="83.3" cy="174" r="1.5" fill="rgba(240,250,255,0.4)"/><circle cx="73.1" cy="181.4" r="3" fill="rgba(240,250,255,0.7)"/><circle cx="67.6" cy="172.4" r="1.3" fill="rgba(240,250,255,0.5)"/><circle cx="22.1" cy="199.4" r="3.5" fill="rgba(240,250,255,0.6)"/><circle cx="105.8" cy="96.6" r="3" fill="rgba(240,250,255,0.3)"/><circle cx="59.2" cy="91.9" r="3.2" fill="rgba(240,250,255,0.4)"/><circle cx="33.4" cy="33.8" r="3.1" fill="rgba(240,250,255,0.5)"/><circle cx="124.2" cy="83.5" r="3.1" fill="rgba(240,250,255,0.4)"/><circle cx="124.1" cy="230.2" r="3.2" fill="rgba(240,250,255,0.6)"/><circle cx="123.4" cy="217" r="3.4" fill="rgba(240,250,255,0.4)"/><circle cx="117.7" cy="187.1" r="1.9" fill="rgba(240,250,255,0.4)"/><circle cx="123.8" cy="118.9" r="2.3" fill="rgba(240,250,255,0.7)"/><circle cx="73" cy="70.1" r="2.7" fill="rgba(240,250,255,0.6)"/><circle cx="47.2" cy="167.6" r="3.3" fill="rgba(240,250,255,0.4)"/><circle cx="113.2" cy="181.3" r="2.3" fill="rgba(240,250,255,0.4)"/><rect x="12" y="12" width="128" height="226" rx="3" fill="none" stroke="rgba(255,255,255,0.4)" stroke-width="3"/><rect x="110" y="100" width="22" height="60" rx="4" fill="#3a4046"/><rect x="114" y="110" width="14" height="40" rx="3" fill="#9aa1a8"/><rect x="120" y="164" width="24" height="10" rx="2" fill="#2a2f33"/><circle cx="140" cy="169" r="3" fill="#c9a24a"/><rect x="30" y="40" width="70" height="26" rx="3" fill="#2a8ac9"/><text x="65" y="57" font-family="sans-serif" font-size="11" font-weight="900" fill="#fff" text-anchor="middle">-20°C</text><rect x="24" y="200" width="80" height="18" rx="2" fill="#e8b923"/><text x="64" y="212" font-family="sans-serif" font-size="7.5" font-weight="900" fill="#111" text-anchor="middle">안쪽 손잡이 고장</text></svg>`,
  freezer_panel: `<svg width="74" height="104" viewBox="0 0 74 104"><ellipse cx="37" cy="100" rx="32" ry="3" fill="rgba(0,0,0,0.5)"/><rect x="4" y="4" width="66" height="94" rx="4" fill="#2a2f33" stroke="#0b0d0e" stroke-width="2"/><rect x="10" y="12" width="54" height="46" fill="#071016"/><text x="14" y="23" font-family="monospace" font-size="5.6" fill="#7dd3ff">22:12 CLOSE</text><text x="14" y="31" font-family="monospace" font-size="5.6" fill="#ff8080">22:12 LATCH▲</text><text x="14" y="39" font-family="monospace" font-size="5.6" fill="#ffd27a">23:31 LATCH▼</text><text x="14" y="47" font-family="monospace" font-size="5.6" fill="#7dd3ff">23:40 OPEN</text><circle cx="20" cy="72" r="6" fill="#3a8a4a"/><circle cx="37" cy="72" r="6" fill="#a8261f"/><circle cx="54" cy="72" r="6" fill="#3a4046"/><text x="37" y="92" font-family="sans-serif" font-size="6.5" fill="#c9ccd1" text-anchor="middle">기록기</text></svg>`,
  michelin_plaque: `<svg width="104" height="92" viewBox="0 0 104 92"><rect x="4" y="4" width="96" height="80" fill="#2a1a0e" stroke="#c9a24a" stroke-width="4"/><rect x="14" y="14" width="76" height="60" fill="#f4efe1"/><path d="M52 22 l4 8 l9 1 l-7 6 l2 9 l-8 -5 l-8 5 l2 -9 l-7 -6 l9 -1z" fill="#a8161f"/><text x="52" y="58" font-family="serif" font-size="7" font-weight="700" fill="#2a2420" text-anchor="middle">1 STAR · LA LUCE</text><text x="52" y="68" font-family="serif" font-size="7.5" fill="#2a2420" text-anchor="middle">2019. 10. 07</text><rect x="40" y="0" width="24" height="5" fill="#c9a24a"/></svg>`,
  cellar_door: `<svg width="112" height="212" viewBox="0 0 112 212"><defs><linearGradient id="ocdB" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#4a2a1a"/><stop offset="1" stop-color="#2a160c"/></linearGradient></defs><ellipse cx="56" cy="208" rx="52" ry="4" fill="rgba(0,0,0,0.55)"/><path d="M4 206 L4 40 Q4 4 56 4 Q108 4 108 40 L108 206 Z" fill="#1a0e08" stroke="#0a0604" stroke-width="2"/><path d="M12 204 L12 44 Q12 12 56 12 Q100 12 100 44 L100 204 Z" fill="url(#ocdB)"/><line x1="30" y1="26" x2="30" y2="204" stroke="rgba(0,0,0,0.3)" stroke-width="2"/><line x1="48" y1="18" x2="48" y2="204" stroke="rgba(0,0,0,0.3)" stroke-width="2"/><line x1="66" y1="18" x2="66" y2="204" stroke="rgba(0,0,0,0.3)" stroke-width="2"/><line x1="84" y1="26" x2="84" y2="204" stroke="rgba(0,0,0,0.3)" stroke-width="2"/><path d="M20 60 h72 M20 150 h72" stroke="#1a0e08" stroke-width="6"/><rect x="70" y="92" width="26" height="40" rx="3" fill="#15181c" stroke="#5a6168"/><rect x="73" y="96" width="20" height="8" fill="#0b1210"/><rect x="74" y="108" width="4" height="4" rx="1" fill="#5a6168"/><rect x="80" y="108" width="4" height="4" rx="1" fill="#5a6168"/><rect x="86" y="108" width="4" height="4" rx="1" fill="#5a6168"/><rect x="74" y="114" width="4" height="4" rx="1" fill="#5a6168"/><rect x="80" y="114" width="4" height="4" rx="1" fill="#5a6168"/><rect x="86" y="114" width="4" height="4" rx="1" fill="#5a6168"/><rect x="74" y="120" width="4" height="4" rx="1" fill="#5a6168"/><rect x="80" y="120" width="4" height="4" rx="1" fill="#5a6168"/><rect x="86" y="120" width="4" height="4" rx="1" fill="#5a6168"/><circle cx="90" cy="100" r="1.6" fill="#ff4a4a"/><text x="56" y="44" font-family="serif" font-size="9" font-weight="700" fill="#c9a24a" text-anchor="middle">CAVE</text></svg>`,
  wine_rack: `<svg width="152" height="192" viewBox="0 0 152 192"><ellipse cx="76" cy="188" rx="70" ry="4" fill="rgba(0,0,0,0.55)"/><rect x="6" y="4" width="140" height="182" fill="#2a160c" stroke="#120804" stroke-width="2"/><rect x="12" y="10" width="128" height="170" fill="#1a0e08"/><rect x="12" y="36" width="128" height="5" fill="#4a2a1a"/><rect x="12" y="158" width="128" height="5" fill="#4a2a1a"/><rect x="26" y="70" width="22" height="70" rx="6" fill="#1a2a1a"/><rect x="32" y="46" width="10" height="28" rx="3" fill="#1a2a1a"/><rect x="31" y="40" width="12" height="10" rx="2" fill="#a8161f"/><rect x="28" y="92" width="18" height="24" fill="#efe6d2"/><text x="37" y="106" font-family="serif" font-size="6" fill="#2a2420" text-anchor="middle">1982</text><text x="37" y="152" font-family="sans-serif" font-size="8" font-weight="900" fill="#e8b923" text-anchor="middle">1</text><rect x="66" y="70" width="22" height="70" rx="6" fill="#1a2a1a"/><rect x="72" y="46" width="10" height="28" rx="3" fill="#1a2a1a"/><rect x="71" y="40" width="12" height="10" rx="2" fill="#a8161f"/><rect x="68" y="92" width="18" height="24" fill="#efe6d2"/><text x="77" y="106" font-family="serif" font-size="6" fill="#2a2420" text-anchor="middle">1982</text><text x="77" y="152" font-family="sans-serif" font-size="8" font-weight="900" fill="#e8b923" text-anchor="middle">2</text><rect x="106" y="70" width="22" height="70" rx="6" fill="#1a2a1a"/><rect x="112" y="46" width="10" height="28" rx="3" fill="#1a2a1a"/><rect x="111" y="40" width="12" height="10" rx="2" fill="#c9a24a"/><rect x="108" y="92" width="18" height="24" fill="#efe6d2"/><text x="117" y="106" font-family="serif" font-size="6" fill="#2a2420" text-anchor="middle">1982</text><text x="117" y="152" font-family="sans-serif" font-size="8" font-weight="900" fill="#e8b923" text-anchor="middle">3</text><rect x="16" y="164" width="120" height="12" fill="#efe6d2"/><text x="76" y="173" font-family="sans-serif" font-size="6.5" fill="#2a2420" text-anchor="middle">1982 샤토 라 루체 · 감정 필요</text><rect x="12" y="10" width="128" height="170" fill="rgba(170,200,220,0.06)" stroke="rgba(255,255,255,0.12)"/></svg>`,
  sommelier_locker: `<svg width="96" height="200" viewBox="0 0 96 200"><ellipse cx="48" cy="196" rx="44" ry="4" fill="rgba(0,0,0,0.55)"/><rect x="6" y="4" width="84" height="190" rx="3" fill="#5a6168" stroke="#22272b" stroke-width="2"/><rect x="12" y="10" width="72" height="178" fill="#2a2f33"/><rect x="30" y="30" width="36" height="6" rx="2" fill="#8a9198"/><path d="M48 36 q-26 10 -24 40 l4 90 h40 l4 -90 q2 -30 -24 -40z" fill="#1a1a1c"/><rect x="32" y="110" width="32" height="24" rx="3" fill="#0e0e10" stroke="#3a3a3e"/><path d="M46 108 v-8 M50 108 v-6" stroke="#c9ccd1" stroke-width="2"/><circle cx="48" cy="60" r="7" fill="#c9a24a"/><path d="M48 67 v20" stroke="#c9a24a" stroke-width="1.5"/><rect x="12" y="10" width="72" height="14" fill="#f4efe1"/><text x="48" y="20" font-family="sans-serif" font-size="7.5" font-weight="700" fill="#222" text-anchor="middle">소믈리에 백승민</text></svg>`,
  recipe_notebook: `<svg width="112" height="82" viewBox="0 0 112 82"><ellipse cx="56" cy="78" rx="50" ry="4" fill="rgba(0,0,0,0.5)"/><g transform="rotate(-6 56 40)"><rect x="12" y="12" width="88" height="58" rx="3" fill="#5a3a22" stroke="#2a1a0e"/><rect x="16" y="14" width="80" height="54" fill="#efe6d2"/><line x1="56" y1="14" x2="56" y2="68" stroke="#c9b9a2" stroke-width="2"/><rect x="20" y="22" width="30" height="1.6" fill="#8a7a64"/><rect x="60" y="22" width="30" height="1.6" fill="#8a7a64"/><rect x="20" y="29" width="30" height="1.6" fill="#8a7a64"/><rect x="60" y="29" width="30" height="1.6" fill="#8a7a64"/><rect x="20" y="36" width="30" height="1.6" fill="#8a7a64"/><rect x="60" y="36" width="30" height="1.6" fill="#8a7a64"/><rect x="20" y="43" width="30" height="1.6" fill="#8a7a64"/><rect x="60" y="43" width="30" height="1.6" fill="#8a7a64"/><rect x="20" y="50" width="30" height="1.6" fill="#8a7a64"/><rect x="60" y="50" width="30" height="1.6" fill="#8a7a64"/><rect x="20" y="57" width="30" height="1.6" fill="#8a7a64"/><rect x="60" y="57" width="30" height="1.6" fill="#8a7a64"/><rect x="62" y="6" width="34" height="22" fill="#f8f8f8" stroke="#bbb" transform="rotate(10 79 17)"/><text x="79" y="19" font-family="sans-serif" font-size="5" fill="#a8161f" text-anchor="middle" transform="rotate(10 79 17)">계약서</text></g></svg>`,
  course_menu: `<svg width="104" height="112" viewBox="0 0 104 112"><rect x="6" y="6" width="92" height="100" fill="#f4efe1" stroke="#2a2420" transform="rotate(-2 52 56)"/><g transform="rotate(-2 52 56)"><text x="52" y="22" font-family="serif" font-size="9" font-weight="700" fill="#a8161f" text-anchor="middle">LAST DINNER</text><text x="14" y="36" font-family="serif" font-size="7.5" fill="#2a2420">21:00</text><text x="44" y="36" font-family="serif" font-size="7.5" fill="#2a2420">아뮤즈 부슈</text><text x="14" y="48" font-family="serif" font-size="7.5" fill="#2a2420">21:40</text><text x="44" y="48" font-family="serif" font-size="7.5" fill="#2a2420">메인</text><text x="14" y="60" font-family="serif" font-size="7.5" fill="#2a2420">22:10</text><text x="44" y="60" font-family="serif" font-size="7.5" fill="#2a2420">디저트</text><text x="14" y="72" font-family="serif" font-size="7.5" fill="#2a2420">22:20</text><text x="44" y="72" font-family="serif" font-size="7.5" fill="#2a2420">디저트 와인</text><text x="14" y="84" font-family="serif" font-size="7.5" fill="#2a2420">23:00</text><text x="44" y="84" font-family="serif" font-size="7.5" fill="#2a2420">영업 종료</text></g><circle cx="52" cy="6" r="4" fill="#a8161f"/></svg>`,
  closing_sign: `<svg width="112" height="92" viewBox="0 0 112 92"><path d="M56 4 L20 28 M56 4 L92 28" stroke="#c9a24a" stroke-width="2"/><circle cx="56" cy="4" r="3" fill="#c9a24a"/><rect x="10" y="26" width="92" height="60" rx="4" fill="#1a1210" stroke="#c9a24a" stroke-width="2"/><text x="56" y="48" font-family="serif" font-size="11" font-weight="700" fill="#f2e2c0" text-anchor="middle">LA LUCE</text><text x="56" y="62" font-family="sans-serif" font-size="7" fill="#f2e2c0" text-anchor="middle">오늘이 마지막 영업일입니다</text><text x="56" y="76" font-family="sans-serif" font-size="6" fill="#c9a24a" text-anchor="middle">그동안 감사했습니다</text></svg>`,
  fog_porthole: `<svg width="104" height="104" viewBox="0 0 104 104"><circle cx="52" cy="52" r="48" fill="#5a4a2a" stroke="#2a2016" stroke-width="3"/><circle cx="52" cy="52" r="38" fill="#9aa8ad"/><defs><clipPath id="ofpC"><circle cx="52" cy="52" r="38"/></clipPath></defs><g clip-path="url(#ofpC)"><rect x="10" y="60" width="90" height="40" fill="#5a6a70"/><ellipse cx="37.7" cy="40.5" rx="24.2" ry="6.3" fill="rgba(255,255,255,0.4)"/><ellipse cx="65" cy="52.6" rx="20.8" ry="6.9" fill="rgba(255,255,255,0.3)"/><ellipse cx="48.6" cy="57.3" rx="19.9" ry="7.5" fill="rgba(255,255,255,0.3)"/><ellipse cx="27.9" cy="61.6" rx="19.2" ry="5.7" fill="rgba(255,255,255,0.3)"/><ellipse cx="72.2" cy="50.1" rx="20.4" ry="7.2" fill="rgba(255,255,255,0.4)"/><ellipse cx="68.1" cy="79.4" rx="15" ry="6.7" fill="rgba(255,255,255,0.3)"/><ellipse cx="41.9" cy="45.5" rx="23.5" ry="7.8" fill="rgba(255,255,255,0.4)"/><ellipse cx="24.3" cy="53.3" rx="27.2" ry="5.9" fill="rgba(255,255,255,0.3)"/><ellipse cx="41.4" cy="60.6" rx="18.8" ry="4.9" fill="rgba(255,255,255,0.2)"/><ellipse cx="27.8" cy="64" rx="15.1" ry="5.6" fill="rgba(255,255,255,0.3)"/><circle cx="78" cy="34" r="5" fill="rgba(255,240,200,0.5)"/></g><circle cx="95" cy="52" r="2.6" fill="#c9a24a"/><circle cx="82.4" cy="82.4" r="2.6" fill="#c9a24a"/><circle cx="52" cy="95" r="2.6" fill="#c9a24a"/><circle cx="21.6" cy="82.4" r="2.6" fill="#c9a24a"/><circle cx="9" cy="52" r="2.6" fill="#c9a24a"/><circle cx="21.6" cy="21.6" r="2.6" fill="#c9a24a"/><circle cx="52" cy="9" r="2.6" fill="#c9a24a"/><circle cx="82.4" cy="21.6" r="2.6" fill="#c9a24a"/><circle cx="52" cy="52" r="38" fill="none" stroke="rgba(255,255,255,0.3)" stroke-width="2"/></svg>`,
  morse_chart: `<svg width="100" height="132" viewBox="0 0 100 132"><rect x="6" y="6" width="88" height="120" fill="#e6dcc3" stroke="#5a4a2a" stroke-width="2" transform="rotate(-2 50 66)"/><g transform="rotate(-2 50 66)"><text x="50" y="20" font-family="sans-serif" font-size="9" font-weight="900" fill="#a8161f" text-anchor="middle">모스 부호표</text><text x="16" y="34" font-family="monospace" font-size="8" fill="#2a2420">A ·−</text><text x="56" y="34" font-family="monospace" font-size="8" fill="#2a2420">E ·</text><text x="16" y="48" font-family="monospace" font-size="8" fill="#2a2420">G −−·</text><text x="56" y="48" font-family="monospace" font-size="8" fill="#2a2420">H ····</text><text x="16" y="62" font-family="monospace" font-size="8" fill="#2a2420">I ··</text><text x="56" y="62" font-family="monospace" font-size="8" fill="#2a2420">N −·</text><text x="16" y="76" font-family="monospace" font-size="8" fill="#2a2420">O −−−</text><text x="56" y="76" font-family="monospace" font-size="8" fill="#2a2420">Q −−·−</text><text x="16" y="90" font-family="monospace" font-size="8" fill="#2a2420">R ·−·</text><text x="56" y="90" font-family="monospace" font-size="8" fill="#2a2420">S ···</text><text x="16" y="104" font-family="monospace" font-size="8" fill="#2a2420">T −</text><text x="56" y="104" font-family="monospace" font-size="8" fill="#2a2420">U ··−</text></g><circle cx="50" cy="6" r="3.5" fill="#5a4a2a"/></svg>`,
  signal_key: `<svg width="122" height="92" viewBox="0 0 122 92"><ellipse cx="61" cy="88" rx="56" ry="4" fill="rgba(0,0,0,0.5)"/><rect x="10" y="56" width="70" height="26" rx="3" fill="#3a2a18" stroke="#1a1208"/><rect x="18" y="48" width="54" height="8" rx="2" fill="#c9a24a"/><path d="M24 48 L60 34" stroke="#c9a24a" stroke-width="5" stroke-linecap="round"/><circle cx="62" cy="33" r="7" fill="#1a1a1a"/><rect x="84" y="20" width="32" height="62" rx="3" fill="#2a2f33" stroke="#0b0d0e"/><rect x="88" y="26" width="24" height="18" fill="#0b1210"/><text x="100" y="38" font-family="monospace" font-size="6" fill="#7dffb4" text-anchor="middle">04:00</text><rect x="88" y="50" width="24" height="26" fill="#f4efe1"/><rect x="90" y="53" width="20" height="1.6" fill="#555"/><rect x="90" y="58" width="18" height="1.6" fill="#555"/><rect x="90" y="63" width="20" height="1.6" fill="#555"/><rect x="90" y="68" width="8" height="1.6" fill="#555"/></svg>`,
  keeper_safe: `<svg width="112" height="112" viewBox="0 0 112 112"><defs><linearGradient id="oksB" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3a4a3e"/><stop offset="1" stop-color="#16201a"/></linearGradient></defs><ellipse cx="56" cy="108" rx="50" ry="4" fill="rgba(0,0,0,0.55)"/><rect x="8" y="10" width="96" height="94" rx="6" fill="url(#oksB)" stroke="#0a0e0b" stroke-width="2"/><rect x="16" y="18" width="80" height="78" rx="4" fill="none" stroke="#c9a24a" stroke-width="1.5"/><circle cx="56" cy="52" r="20" fill="#2a2f2a" stroke="#c9a24a" stroke-width="2"/><line x1="71" y1="52" x2="75" y2="52" stroke="#c9a24a" stroke-width="1"/><line x1="69" y1="59.5" x2="72.5" y2="61.5" stroke="#c9a24a" stroke-width="1"/><line x1="63.5" y1="65" x2="65.5" y2="68.5" stroke="#c9a24a" stroke-width="1"/><line x1="56" y1="67" x2="56" y2="71" stroke="#c9a24a" stroke-width="1"/><line x1="48.5" y1="65" x2="46.5" y2="68.5" stroke="#c9a24a" stroke-width="1"/><line x1="43" y1="59.5" x2="39.5" y2="61.5" stroke="#c9a24a" stroke-width="1"/><line x1="41" y1="52" x2="37" y2="52" stroke="#c9a24a" stroke-width="1"/><line x1="43" y1="44.5" x2="39.5" y2="42.5" stroke="#c9a24a" stroke-width="1"/><line x1="48.5" y1="39" x2="46.5" y2="35.5" stroke="#c9a24a" stroke-width="1"/><line x1="56" y1="37" x2="56" y2="33" stroke="#c9a24a" stroke-width="1"/><line x1="63.5" y1="39" x2="65.5" y2="35.5" stroke="#c9a24a" stroke-width="1"/><line x1="69" y1="44.5" x2="72.5" y2="42.5" stroke="#c9a24a" stroke-width="1"/><circle cx="56" cy="52" r="7" fill="#c9a24a"/><rect x="54" y="30" width="4" height="8" fill="#e8b923"/><rect x="70" y="80" width="22" height="6" rx="2" fill="#c9a24a"/><text x="40" y="88" font-family="serif" font-size="7" fill="#c9a24a" text-anchor="middle">1987</text></svg>`,
  research_laptop: `<svg width="122" height="90" viewBox="0 0 122 90"><ellipse cx="61" cy="86" rx="56" ry="4" fill="rgba(0,0,0,0.5)"/><polygon points="8,74 114,74 122,84 0,84" fill="#6a7078" stroke="#2a2f36"/><rect x="14" y="6" width="94" height="68" rx="4" fill="#22262c" stroke="#111"/><rect x="19" y="11" width="84" height="58" fill="#0e1a24"/><path d="M24 56 Q40 30 56 44 T88 26" stroke="#4fb3ff" stroke-width="1.5" fill="none"/><path d="M24 60 Q44 46 60 54 T96 40" stroke="#3fe39a" stroke-width="1.2" fill="none"/><rect x="22" y="14" width="56" height="9" fill="#13233a"/><text x="25" y="21" font-family="sans-serif" font-size="5.5" fill="#9fc6ff">📁 내 논문용 (복사본)</text><g transform="translate(92 52)"><rect width="22" height="14" fill="#efe6d2" transform="rotate(10)"/></g></svg>`,
  timelapse_camera: `<svg width="102" height="152" viewBox="0 0 102 152"><ellipse cx="51" cy="148" rx="40" ry="4" fill="rgba(0,0,0,0.55)"/><path d="M51 70 L20 146 M51 70 L82 146 M51 70 L51 146" stroke="#2a2a2e" stroke-width="4"/><rect x="44" y="62" width="14" height="10" fill="#1a1a1c"/><rect x="16" y="22" width="70" height="42" rx="5" fill="#1a1a1c" stroke="#3a3a3e"/><circle cx="51" cy="43" r="15" fill="#2a2a2e" stroke="#5a5a60" stroke-width="2"/><circle cx="51" cy="43" r="9" fill="#0a1a2a"/><circle cx="47" cy="39" r="3" fill="rgba(255,255,255,0.45)"/><rect x="22" y="14" width="18" height="9" rx="2" fill="#2a2a2e"/><circle cx="78" cy="30" r="3" fill="#ff3b3b"/><rect x="62" y="56" width="26" height="12" rx="2" fill="#e8b923"/><text x="75" y="64.5" font-family="sans-serif" font-size="6" font-weight="900" fill="#111" text-anchor="middle">TIMELAPSE</text></svg>`,
  guest_raincoat: `<svg width="102" height="172" viewBox="0 0 102 172"><ellipse cx="51" cy="168" rx="36" ry="4" fill="rgba(0,0,0,0.5)"/><rect x="40" y="2" width="22" height="8" rx="3" fill="#3a2a18"/><path d="M51 10 v10" stroke="#3a2a18" stroke-width="3"/><path d="M51 20 Q30 22 22 40 L10 120 Q8 160 30 162 L72 162 Q94 160 92 120 L80 40 Q72 22 51 20Z" fill="#e8c62a" stroke="#8a6c0c" stroke-width="2"/><path d="M51 22 Q38 26 36 44 L51 60 L66 44 Q64 26 51 22Z" fill="#d4b018"/><path d="M51 60 L51 160" stroke="#8a6c0c" stroke-width="2"/><circle cx="57" cy="74" r="3" fill="#5a4416"/><circle cx="57" cy="94" r="3" fill="#5a4416"/><circle cx="57" cy="114" r="3" fill="#5a4416"/><circle cx="57" cy="134" r="3" fill="#5a4416"/><rect x="24" y="100" width="18" height="24" rx="3" fill="#d4b018" stroke="#8a6c0c"/><rect x="62" y="100" width="18" height="24" rx="3" fill="#d4b018" stroke="#8a6c0c"/><path d="M14 116 q6 -4 10 2 q4 6 8 0" stroke="#3a8a5a" stroke-width="3" fill="none"/><path d="M22 46 Q14 80 16 116" stroke="rgba(255,255,255,0.3)" stroke-width="4" fill="none"/></svg>`,
  lib_case: `<svg width="118" height="112" viewBox="0 0 118 112"><ellipse cx="59.0" cy="108" rx="51.92" ry="4" fill="rgba(0,0,0,0.45)"/><rect x="14" y="72" width="90" height="34" fill="#4a2e18" /><rect x="8" y="66" width="102" height="8" fill="#6a4426" /><rect x="18" y="12" width="82" height="54" fill="rgba(180,220,255,0.18)" stroke="#c9a24a" stroke-width="3"/><rect x="42" y="50" width="34" height="8" fill="#7a1e2a" /><path d="M46 50L59 38L72 50" fill="none" stroke="#c9a24a" stroke-width="2" stroke-dasharray="3 3"/><path d="M28 20L44 56" fill="none" stroke="rgba(255,255,255,0.35)" stroke-width="4"/><text x="59" y="92" font-family="sans-serif" font-size="9" fill="#f0d9a0" text-anchor="middle" >특별전시</text></svg>`,
  lib_schedule: `<svg width="96" height="112" viewBox="0 0 96 112"><ellipse cx="48.0" cy="108" rx="42.24" ry="4" fill="rgba(0,0,0,0.45)"/><rect x="8" y="8" width="80" height="98" fill="#5a3a20" /><rect x="14" y="18" width="68" height="82" fill="#efe6d2" stroke="#8a7a5a"/><text x="48.0" y="31" font-family="sans-serif" font-size="9" fill="#a8161f" text-anchor="middle" font-weight="900">전시 일정</text><rect x="22" y="40" width="52" height="2.5" fill="#7a7264" /><rect x="22" y="49" width="43" height="2.5" fill="#7a7264" /><rect x="22" y="58" width="34" height="2.5" fill="#7a7264" /><rect x="22" y="67" width="52" height="2.5" fill="#7a7264" /><rect x="22" y="76" width="43" height="2.5" fill="#7a7264" /><rect x="22" y="85" width="34" height="2.5" fill="#7a7264" /><circle cx="48" cy="10" r="5" fill="#c9a24a" /></svg>`,
  lib_sign: `<svg width="120" height="96" viewBox="0 0 120 96"><ellipse cx="60.0" cy="92" rx="52.8" ry="4" fill="rgba(0,0,0,0.45)"/><rect x="8" y="10" width="104" height="70" fill="#1f4c3b" stroke="#c9a24a" stroke-width="3"/><text x="60" y="28" font-family="sans-serif" font-size="10" fill="#fff" text-anchor="middle" font-weight="900">청구기호 순서</text><text x="60" y="46" font-family="sans-serif" font-size="8" fill="#e6f0e0" text-anchor="middle" >분류번호 → 작은 순</text><text x="60" y="60" font-family="sans-serif" font-size="8" fill="#e6f0e0" text-anchor="middle" >저자기호 ㄱ→ㅎ</text><rect x="54" y="80" width="12" height="12" fill="#5a3a20" /></svg>`,
  lib_gate: `<svg width="100" height="128" viewBox="0 0 100 128"><ellipse cx="50.0" cy="124" rx="44.0" ry="4" fill="rgba(0,0,0,0.45)"/><rect x="12" y="14" width="18" height="106" fill="#c9ced4" rx="8"/><rect x="70" y="14" width="18" height="106" fill="#c9ced4" rx="8"/><circle cx="21" cy="28" r="5" fill="#3fe39a" /><circle cx="79" cy="28" r="5" fill="#3fe39a" /><path d="M30 50H70M30 74H70M30 98H70" fill="none" stroke="rgba(110,230,180,0.45)" stroke-width="2" stroke-dasharray="4 4"/></svg>`,
  lib_catalog: `<svg width="118" height="116" viewBox="0 0 118 116"><ellipse cx="59.0" cy="112" rx="51.92" ry="4" fill="rgba(0,0,0,0.45)"/><rect x="10" y="10" width="98" height="96" fill="#6a4426" stroke="#3a2412" stroke-width="3"/><rect x="16" y="16" width="28" height="19" fill="#8a5c34" stroke="#3a2412"/><rect x="24" y="20" width="12" height="6" fill="#efe6d2" /><circle cx="30" cy="30" r="2" fill="#c9a24a" /><rect x="47" y="16" width="28" height="19" fill="#8a5c34" stroke="#3a2412"/><rect x="55" y="20" width="12" height="6" fill="#efe6d2" /><circle cx="61" cy="30" r="2" fill="#c9a24a" /><rect x="78" y="16" width="28" height="19" fill="#8a5c34" stroke="#3a2412"/><rect x="86" y="20" width="12" height="6" fill="#efe6d2" /><circle cx="92" cy="30" r="2" fill="#c9a24a" /><rect x="16" y="38" width="28" height="19" fill="#8a5c34" stroke="#3a2412"/><rect x="24" y="42" width="12" height="6" fill="#efe6d2" /><circle cx="30" cy="52" r="2" fill="#c9a24a" /><rect x="47" y="38" width="28" height="19" fill="#8a5c34" stroke="#3a2412"/><rect x="55" y="42" width="12" height="6" fill="#efe6d2" /><circle cx="61" cy="52" r="2" fill="#c9a24a" /><rect x="78" y="38" width="28" height="19" fill="#8a5c34" stroke="#3a2412"/><rect x="86" y="42" width="12" height="6" fill="#efe6d2" /><circle cx="92" cy="52" r="2" fill="#c9a24a" /><rect x="16" y="60" width="28" height="19" fill="#8a5c34" stroke="#3a2412"/><rect x="24" y="64" width="12" height="6" fill="#efe6d2" /><circle cx="30" cy="74" r="2" fill="#c9a24a" /><rect x="47" y="60" width="28" height="19" fill="#8a5c34" stroke="#3a2412"/><rect x="55" y="64" width="12" height="6" fill="#efe6d2" /><circle cx="61" cy="74" r="2" fill="#c9a24a" /><rect x="78" y="60" width="28" height="19" fill="#8a5c34" stroke="#3a2412"/><rect x="86" y="64" width="12" height="6" fill="#efe6d2" /><circle cx="92" cy="74" r="2" fill="#c9a24a" /><rect x="16" y="82" width="28" height="19" fill="#8a5c34" stroke="#3a2412"/><rect x="24" y="86" width="12" height="6" fill="#efe6d2" /><circle cx="30" cy="96" r="2" fill="#c9a24a" /><rect x="47" y="82" width="28" height="19" fill="#8a5c34" stroke="#3a2412"/><rect x="55" y="86" width="12" height="6" fill="#efe6d2" /><circle cx="61" cy="96" r="2" fill="#c9a24a" /><rect x="78" y="82" width="28" height="19" fill="#8a5c34" stroke="#3a2412"/><rect x="86" y="86" width="12" height="6" fill="#efe6d2" /><circle cx="92" cy="96" r="2" fill="#c9a24a" /><rect x="16" y="106" width="8" height="8" fill="#3a2412" /><rect x="94" y="106" width="8" height="8" fill="#3a2412" /></svg>`,
  lib_desk: `<svg width="130" height="100" viewBox="0 0 130 100"><ellipse cx="65.0" cy="96" rx="57.2" ry="4" fill="rgba(0,0,0,0.45)"/><rect x="6" y="52" width="118" height="12" fill="#7a5030" /><rect x="16" y="64" width="12" height="32" fill="#4a2e18" /><rect x="102" y="64" width="12" height="32" fill="#4a2e18" /><rect x="70" y="64" width="40" height="24" fill="#5a3a20" /><circle cx="90" cy="76" r="3" fill="#c9a24a" /><path d="M30 52V30q0-10 14-10" fill="none" stroke="#2a2a2e" stroke-width="4"/><path d="M36 14h24l6 14h-26z" fill="#2a6a4a" /><rect x="66" y="42" width="34" height="10" fill="#efe6d2" /><rect x="72" y="36" width="26" height="8" fill="#d8cfba" /></svg>`,
  lib_bag: `<svg width="96" height="100" viewBox="0 0 96 100"><ellipse cx="48.0" cy="96" rx="42.24" ry="4" fill="rgba(0,0,0,0.45)"/><path d="M16 36Q48 24 80 36L86 92H10Z" fill="#3a5a8a" /><path d="M30 36q0-24 18-24t18 24" fill="none" stroke="#22385a" stroke-width="5"/><rect x="26" y="56" width="44" height="24" fill="#2f4a74" rx="4"/><rect x="52" y="40" width="22" height="28" fill="#f4f1e6" transform="rotate(12 63 54)"/><rect x="55" y="43" width="16" height="16" fill="#6a8ab0" transform="rotate(12 63 54)"/></svg>`,
  lib_locker: `<svg width="90" height="134" viewBox="0 0 90 134"><ellipse cx="45.0" cy="130" rx="39.6" ry="4" fill="rgba(0,0,0,0.45)"/><rect x="10" y="6" width="70" height="122" fill="#5d7a6a" stroke="#2f4438" stroke-width="3"/><rect x="22" y="18" width="46" height="3" fill="#2f4438" /><rect x="22" y="26" width="46" height="3" fill="#2f4438" /><rect x="22" y="34" width="46" height="3" fill="#2f4438" /><rect x="24" y="52" width="42" height="16" fill="#efe6d2" /><text x="45" y="63" font-family="sans-serif" font-size="8" fill="#333" text-anchor="middle" >목요 독서</text><rect x="58" y="80" width="8" height="22" fill="#1f2c24" rx="2"/><rect x="30" y="84" width="22" height="16" fill="#c9a24a" rx="3"/><path d="M34 84v-5a7 7 0 0 1 14 0v5" fill="none" stroke="#c9a24a" stroke-width="3"/></svg>`,
  cc_trapeze: `<svg width="112" height="128" viewBox="0 0 112 128"><ellipse cx="56.0" cy="124" rx="49.28" ry="4" fill="rgba(0,0,0,0.45)"/><path d="M24 4L30 84M88 4L72 98" fill="none" stroke="#d8b878" stroke-width="3"/><rect x="24" y="82" width="56" height="8" fill="#c9ced4" rx="4" transform="rotate(16 52 86)"/><circle cx="76" cy="98" r="6" fill="#2a2a2e" /><circle cx="76" cy="98" r="2.5" fill="#000" /><path d="M84 104l8 8M92 104l-8 8" fill="none" stroke="#ff5c5c" stroke-width="3"/></svg>`,
  cc_board: `<svg width="118" height="100" viewBox="0 0 118 100"><ellipse cx="59.0" cy="96" rx="51.92" ry="4" fill="rgba(0,0,0,0.45)"/><rect x="8" y="8" width="102" height="78" fill="#26322c" stroke="#8a6a42" stroke-width="5"/><text x="59" y="28" font-family="sans-serif" font-size="11" fill="#fff" text-anchor="middle" font-weight="900">공연 순서</text><circle cx="26" cy="42" r="4" fill="#ff6a5c" /><rect x="36" y="39" width="58" height="4" fill="#d8e0d4" /><circle cx="26" cy="53" r="4" fill="#6aa8ff" /><rect x="36" y="50" width="52" height="4" fill="#d8e0d4" /><circle cx="26" cy="64" r="4" fill="#ffd45c" /><rect x="36" y="61" width="46" height="4" fill="#d8e0d4" /><circle cx="26" cy="75" r="4" fill="#ffffff" /><rect x="36" y="72" width="40" height="4" fill="#d8e0d4" /></svg>`,
  cc_wax: `<svg width="96" height="60" viewBox="0 0 96 60"><ellipse cx="48.0" cy="56" rx="42.24" ry="4" fill="rgba(0,0,0,0.45)"/><path d="M14 40l14-10 12 6-6 14-16 0z" fill="#c99a3a" stroke="#7a5a1a" stroke-width="1.2"/><path d="M46 44l10-16 16 6 2 14-18 4z" fill="#c99a3a" stroke="#7a5a1a" stroke-width="1.2"/><path d="M70 30l12-4 6 10-10 6z" fill="#c99a3a" stroke="#7a5a1a" stroke-width="1.2"/><path d="M20 38l10-4M52 34l10 3" fill="none" stroke="#ffe9a0" stroke-width="2"/><circle cx="40" cy="24" r="3" fill="#c99a3a" /></svg>`,
  cc_rig: `<svg width="96" height="118" viewBox="0 0 96 118"><ellipse cx="48.0" cy="114" rx="42.24" ry="4" fill="rgba(0,0,0,0.45)"/><rect x="10" y="8" width="76" height="100" fill="#8a6a42" stroke="#4a3418" stroke-width="3"/><rect x="18" y="22" width="60" height="76" fill="#efe6d2" stroke="#8a7a5a"/><text x="48.0" y="35" font-family="sans-serif" font-size="9" fill="#a8161f" text-anchor="middle" font-weight="900">장비 점검</text><rect x="26" y="44" width="44" height="2.5" fill="#7a7264" /><rect x="26" y="53" width="35" height="2.5" fill="#7a7264" /><rect x="26" y="62" width="26" height="2.5" fill="#7a7264" /><rect x="26" y="71" width="44" height="2.5" fill="#7a7264" /><rect x="26" y="80" width="35" height="2.5" fill="#7a7264" /><rect x="26" y="89" width="26" height="2.5" fill="#7a7264" /><rect x="36" y="6" width="24" height="12" fill="#c9ced4" rx="3"/></svg>`,
  cc_console: `<svg width="124" height="96" viewBox="0 0 124 96"><ellipse cx="62.0" cy="92" rx="54.56" ry="4" fill="rgba(0,0,0,0.45)"/><path d="M10 40L114 40L120 86L4 86Z" fill="#2a2e34" stroke="#0b0d0e"/><rect x="20" y="8" width="84" height="32" fill="#15181c" /><text x="62" y="29" font-family="sans-serif" font-size="11" fill="#7dffb4" text-anchor="middle" font-weight="900">LIGHT CUE</text><circle cx="30" cy="56" r="7" fill="#ff6a5c" /><rect x="28" y="66" width="4" height="16" fill="#9aa0a8" /><circle cx="52" cy="56" r="7" fill="#6aa8ff" /><rect x="50" y="66" width="4" height="16" fill="#9aa0a8" /><circle cx="74" cy="56" r="7" fill="#ffd45c" /><rect x="72" y="66" width="4" height="16" fill="#9aa0a8" /><circle cx="96" cy="56" r="7" fill="#f4f4f4" /><rect x="94" y="66" width="4" height="16" fill="#9aa0a8" /></svg>`,
  cc_news: `<svg width="104" height="100" viewBox="0 0 104 100"><ellipse cx="52.0" cy="96" rx="45.76" ry="4" fill="rgba(0,0,0,0.45)"/><rect x="10" y="8" width="84" height="80" fill="#d8d0b8" transform="rotate(-3 52 48)"/><text x="52" y="24" font-family="sans-serif" font-size="8.5" fill="#111" text-anchor="middle" font-weight="900" transform="rotate(-3 52 48)">별무리 곡예사 추락</text><rect x="18" y="30" width="34" height="28" fill="#8a8478" transform="rotate(-3 52 48)"/><rect x="58" y="32" width="28" height="2.5" fill="#555" transform="rotate(-3 52 48)"/><rect x="58" y="40" width="28" height="2.5" fill="#555" transform="rotate(-3 52 48)"/><rect x="58" y="48" width="28" height="2.5" fill="#555" transform="rotate(-3 52 48)"/><rect x="58" y="56" width="28" height="2.5" fill="#555" transform="rotate(-3 52 48)"/><rect x="18" y="66" width="68" height="2.5" fill="#555" transform="rotate(-3 52 48)"/><rect x="18" y="73" width="68" height="2.5" fill="#555" transform="rotate(-3 52 48)"/><rect x="18" y="80" width="68" height="2.5" fill="#555" transform="rotate(-3 52 48)"/><circle cx="52" cy="10" r="4" fill="#c3262e" /></svg>`,
  cc_makeup: `<svg width="118" height="100" viewBox="0 0 118 100"><ellipse cx="59.0" cy="96" rx="51.92" ry="4" fill="rgba(0,0,0,0.45)"/><rect x="12" y="46" width="94" height="46" fill="#7a2430" rx="5" stroke="#3a0f16" stroke-width="3"/><path d="M12 46L26 12H92L106 46Z" fill="#5a1822" /><rect x="32" y="18" width="54" height="24" fill="#bcd8e0" /><path d="M38 20L52 40" fill="none" stroke="#fff" stroke-width="3"/><rect x="48" y="62" width="22" height="16" fill="#c9a24a" rx="3"/><path d="M52 62v-4a7 7 0 0 1 14 0v4" fill="none" stroke="#c9a24a" stroke-width="3"/><circle cx="26" cy="60" r="5" fill="#f4f4f4" /><circle cx="94" cy="60" r="5" fill="#ff5c5c" /></svg>`,
  cc_booth: `<svg width="100" height="128" viewBox="0 0 100 128"><ellipse cx="50.0" cy="124" rx="44.0" ry="4" fill="rgba(0,0,0,0.45)"/><rect x="14" y="40" width="72" height="82" fill="#8e1f27" /><path d="M8 40L15 14H29L22 40Z" fill="#c3262e" /><path d="M22 40L29 14H43L36 40Z" fill="#e8d6a8" /><path d="M36 40L43 14H57L50 40Z" fill="#c3262e" /><path d="M50 40L57 14H71L64 40Z" fill="#e8d6a8" /><path d="M64 40L71 14H85L78 40Z" fill="#c3262e" /><path d="M78 40L85 14H99L92 40Z" fill="#e8d6a8" /><rect x="26" y="56" width="48" height="30" fill="#15181c" /><circle cx="62" cy="64" r="5" fill="#ff3b3b" /><text x="50" y="104" font-family="sans-serif" font-size="11" fill="#f0d9a0" text-anchor="middle" font-weight="900">TICKET</text></svg>`,
  cc_locker: `<svg width="84" height="134" viewBox="0 0 84 134"><ellipse cx="42.0" cy="130" rx="36.96" ry="4" fill="rgba(0,0,0,0.45)"/><rect x="10" y="6" width="64" height="122" fill="#5a4a6a" stroke="#2a2036" stroke-width="3"/><rect x="20" y="18" width="44" height="3" fill="#2a2036" /><rect x="20" y="26" width="44" height="3" fill="#2a2036" /><rect x="20" y="34" width="44" height="3" fill="#2a2036" /><rect x="22" y="50" width="40" height="14" fill="#efe6d2" /><text x="42" y="60" font-family="sans-serif" font-size="8" fill="#333" text-anchor="middle" >하유리</text><rect x="54" y="76" width="7" height="22" fill="#1a1424" rx="2"/><path d="M20 108q14-14 24 0" fill="none" stroke="#c9ced4" stroke-width="3"/></svg>`,
  cc_bag: `<svg width="110" height="92" viewBox="0 0 110 92"><ellipse cx="55.0" cy="88" rx="48.4" ry="4" fill="rgba(0,0,0,0.45)"/><path d="M10 40Q55 22 100 40L104 84H6Z" fill="#2a4a5a" /><path d="M34 34q0-20 21-20t21 20" fill="none" stroke="#172c36" stroke-width="5"/><rect x="52" y="44" width="38" height="32" fill="#7a3a2a" transform="rotate(-8 71 60)"/><text x="71" y="63" font-family="sans-serif" font-size="8" fill="#f0d9a0" text-anchor="middle" transform="rotate(-8 71 60)">DIARY</text></svg>`,
  ds_spot: `<svg width="130" height="70" viewBox="0 0 130 70"><ellipse cx="65.0" cy="66" rx="57.2" ry="4" fill="rgba(0,0,0,0.45)"/><ellipse cx="65" cy="40" rx="58" ry="22" fill="rgba(0,0,0,0.25)"/><path d="M34 44q4-22 20-20t14 10q20-6 34 4t-6 16q-14 4-26-2q-8 12-22 8t-14-16z" fill="none" stroke="#f4f4f4" stroke-width="3" stroke-dasharray="6 4"/><rect x="100" y="16" width="18" height="18" fill="#e8b923" /><text x="109" y="29" font-family="sans-serif" font-size="11" fill="#111" text-anchor="middle" font-weight="900">1</text></svg>`,
  ds_screen: `<svg width="122" height="100" viewBox="0 0 122 100"><ellipse cx="61.0" cy="96" rx="53.68" ry="4" fill="rgba(0,0,0,0.45)"/><rect x="8" y="8" width="106" height="72" fill="#0a1418" rx="5" stroke="#5a747a" stroke-width="3"/><text x="61" y="24" font-family="sans-serif" font-size="9" fill="#7dffb4" text-anchor="middle" font-weight="900">O₂ MONITOR</text><path d="M16 50H106" fill="none" stroke="#3fe39a" stroke-width="2.5"/><text x="61" y="70" font-family="sans-serif" font-size="14" fill="#7dffb4" text-anchor="middle" font-weight="900">20.9%</text><rect x="52" y="80" width="18" height="12" fill="#2a3a40" /></svg>`,
  ds_sensor: `<svg width="86" height="104" viewBox="0 0 86 104"><ellipse cx="43.0" cy="100" rx="37.84" ry="4" fill="rgba(0,0,0,0.45)"/><rect x="12" y="10" width="62" height="80" fill="#c9ced4" rx="8" stroke="#6a747a" stroke-width="3"/><circle cx="43" cy="46" r="20" fill="#2a343a" /><path d="M29 36H57" fill="none" stroke="#9ab0b6" stroke-width="1.5"/><path d="M29 41H57" fill="none" stroke="#9ab0b6" stroke-width="1.5"/><path d="M29 46H57" fill="none" stroke="#9ab0b6" stroke-width="1.5"/><path d="M29 51H57" fill="none" stroke="#9ab0b6" stroke-width="1.5"/><path d="M29 56H57" fill="none" stroke="#9ab0b6" stroke-width="1.5"/><rect x="22" y="72" width="42" height="12" fill="#e8b923" /><text x="43" y="81" font-family="sans-serif" font-size="9" fill="#111" text-anchor="middle" font-weight="900">O2-W</text><path d="M14 26L72 20M16 66L74 70" fill="none" stroke="rgba(120,130,140,0.7)" stroke-width="3" stroke-dasharray="5 3"/></svg>`,
  ds_plate: `<svg width="112" height="72" viewBox="0 0 112 72"><ellipse cx="56.0" cy="68" rx="49.28" ry="4" fill="rgba(0,0,0,0.45)"/><rect x="8" y="10" width="96" height="52" fill="#a8863a" rx="4" stroke="#5a4416" stroke-width="3"/><text x="56" y="30" font-family="sans-serif" font-size="12" fill="#241a04" text-anchor="middle" font-weight="900">해연 3호</text><text x="56" y="50" font-family="sans-serif" font-size="11" fill="#241a04" text-anchor="middle" >DEPTH ··· m</text><circle cx="16" cy="18" r="2.5" fill="#3a2c08" /><circle cx="96" cy="18" r="2.5" fill="#3a2c08" /><circle cx="16" cy="54" r="2.5" fill="#3a2c08" /><circle cx="96" cy="54" r="2.5" fill="#3a2c08" /></svg>`,
  ds_poster: `<svg width="94" height="116" viewBox="0 0 94 116"><ellipse cx="47.0" cy="112" rx="41.36" ry="4" fill="rgba(0,0,0,0.45)"/><rect x="10" y="8" width="74" height="102" fill="#e8eef0" /><rect x="10" y="8" width="74" height="22" fill="#c3262e" /><text x="47" y="23" font-family="sans-serif" font-size="10" fill="#fff" text-anchor="middle" font-weight="900">감압 안전</text><rect x="22" y="44" width="50" height="4" fill="#14303a" /><rect x="22" y="56" width="44" height="3" fill="#7a8a90" /><rect x="22" y="66" width="50" height="3" fill="#7a8a90" /><rect x="22" y="76" width="36" height="3" fill="#7a8a90" /><path d="M20 96q14-10 27 0t27 0" fill="none" stroke="#2a8aa8" stroke-width="3"/></svg>`,
  ds_manifold: `<svg width="128" height="112" viewBox="0 0 128 112"><ellipse cx="64.0" cy="108" rx="56.32" ry="4" fill="rgba(0,0,0,0.45)"/><path d="M6 30H122M6 74H122" fill="none" stroke="#4a8a7a" stroke-width="10"/><path d="M34 30V74M92 30V74" fill="none" stroke="#b98a3a" stroke-width="9"/><circle cx="34" cy="30" r="13" fill="none" stroke="#c3262e" stroke-width="4"/><path d="M21 30H47M34 17V43" fill="none" stroke="#c3262e" stroke-width="2.5"/><circle cx="92" cy="74" r="13" fill="none" stroke="#c3262e" stroke-width="4"/><path d="M79 74H105M92 61V87" fill="none" stroke="#c3262e" stroke-width="2.5"/><rect x="46" y="84" width="38" height="22" fill="#2a343a" /><text x="65" y="99" font-family="sans-serif" font-size="10" fill="#ffd45c" text-anchor="middle" font-weight="900">GAS</text></svg>`,
  ds_medlocker: `<svg width="96" height="126" viewBox="0 0 96 126"><ellipse cx="48.0" cy="122" rx="42.24" ry="4" fill="rgba(0,0,0,0.45)"/><rect x="10" y="8" width="76" height="112" fill="#e6ecee" rx="4" stroke="#8a9ca2" stroke-width="3"/><rect x="40" y="22" width="16" height="40" fill="#c3262e" /><rect x="28" y="34" width="40" height="16" fill="#c3262e" /><rect x="30" y="78" width="36" height="24" fill="#2a343a" rx="3"/><circle cx="38" cy="85" r="2.4" fill="#9fe8ff" /><circle cx="48" cy="85" r="2.4" fill="#9fe8ff" /><circle cx="58" cy="85" r="2.4" fill="#9fe8ff" /><circle cx="38" cy="93" r="2.4" fill="#9fe8ff" /><circle cx="48" cy="93" r="2.4" fill="#9fe8ff" /><circle cx="58" cy="93" r="2.4" fill="#9fe8ff" /><circle cx="38" cy="101" r="2.4" fill="#9fe8ff" /><circle cx="48" cy="101" r="2.4" fill="#9fe8ff" /><circle cx="58" cy="101" r="2.4" fill="#9fe8ff" /></svg>`,
  ds_tablet: `<svg width="110" height="86" viewBox="0 0 110 86"><ellipse cx="55.0" cy="82" rx="48.4" ry="4" fill="rgba(0,0,0,0.45)"/><rect x="8" y="8" width="94" height="66" fill="#15181c" rx="8" stroke="#6a747a" stroke-width="2"/><rect x="16" y="16" width="78" height="50" fill="#eaf2f4" /><text x="55" y="29" font-family="sans-serif" font-size="8.5" fill="#a8161f" text-anchor="middle" font-weight="900">본부 보고 초안</text><rect x="24" y="36" width="62" height="2.5" fill="#555" /><rect x="24" y="43" width="54" height="2.5" fill="#555" /><rect x="24" y="50" width="46" height="2.5" fill="#555" /><rect x="24" y="57" width="38" height="2.5" fill="#555" /></svg>`,
  ds_crate: `<svg width="116" height="88" viewBox="0 0 116 88"><ellipse cx="58.0" cy="84" rx="51.04" ry="4" fill="rgba(0,0,0,0.45)"/><rect x="10" y="32" width="96" height="50" fill="#6a5a3a" stroke="#3a2e18" stroke-width="3"/><path d="M10 57H106M42 32V82M74 32V82" fill="none" stroke="#3a2e18" stroke-width="2.5"/><circle cx="30" cy="28" r="11" fill="#2a2420" /><circle cx="52" cy="24" r="14" fill="#2a2420" /><circle cx="76" cy="28" r="10" fill="#2a2420" /><circle cx="92" cy="30" r="8" fill="#2a2420" /><rect x="34" y="62" width="48" height="14" fill="#e8b923" /><text x="58" y="72" font-family="sans-serif" font-size="9" fill="#111" text-anchor="middle" font-weight="900">SAMPLE</text></svg>`,
  ds_terminal: `<svg width="118" height="98" viewBox="0 0 118 98"><ellipse cx="59.0" cy="94" rx="51.92" ry="4" fill="rgba(0,0,0,0.45)"/><rect x="14" y="6" width="90" height="62" fill="#22282c" rx="5"/><rect x="20" y="12" width="78" height="50" fill="#06121a" /><text x="59" y="30" font-family="sans-serif" font-size="9" fill="#ff8a7a" text-anchor="middle" font-weight="900">DELETE LOG</text><rect x="28" y="38" width="56" height="2.5" fill="#5ad1ff" /><rect x="28" y="45" width="46" height="2.5" fill="#5ad1ff" /><rect x="28" y="52" width="36" height="2.5" fill="#5ad1ff" /><rect x="50" y="68" width="18" height="12" fill="#3a444a" /><path d="M24 80H94L102 92H16Z" fill="#4a545a" /></svg>`,
  ds_clock: `<svg width="112" height="96" viewBox="0 0 112 96"><ellipse cx="56.0" cy="92" rx="49.28" ry="4" fill="rgba(0,0,0,0.45)"/><rect x="8" y="8" width="96" height="76" fill="#0f2228" rx="6" stroke="#5a747a" stroke-width="3"/><text x="56" y="26" font-family="sans-serif" font-size="8" fill="#9fe8ff" text-anchor="middle" font-weight="900">TIME STANDARD</text><circle cx="34" cy="52" r="17" fill="#e8eef0" /><path d="M34 52V40M34 52l9 4" fill="none" stroke="#111" stroke-width="2.5"/><circle cx="78" cy="52" r="17" fill="#e8eef0" /><path d="M78 52l-8 -8M78 52V66" fill="none" stroke="#111" stroke-width="2.5"/><text x="34" y="79" font-family="sans-serif" font-size="8" fill="#fff" text-anchor="middle" >UTC</text><text x="78" y="79" font-family="sans-serif" font-size="8" fill="#fff" text-anchor="middle" >UTC+9</text></svg>`,
  glass_dome: `<svg width="135" height="165" viewBox="0 0 135 165"><path d="M25,95 L25,52 C25,14 110,14 110,52 L110,95 Z" fill="rgba(56,189,248,0.18)" stroke="#38bdf8" stroke-width="3"/><rect x="18" y="95" width="99" height="58" rx="4" fill="#1e293b" stroke="#e0a96d" stroke-width="2.5"/><polygon points="67,55 82,72 67,86 52,72" fill="none" stroke="#f43f5e" stroke-width="2" stroke-dasharray="3,2"/></svg>`,
  vent: `<svg width="110" height="80" viewBox="0 0 110 80"><rect x="8" y="8" width="94" height="64" rx="4" fill="#1e293b" stroke="#94a3b8" stroke-width="3"/><line x1="20" y1="24" x2="90" y2="24" stroke="#475569" stroke-width="4"/><line x1="20" y1="40" x2="90" y2="40" stroke="#475569" stroke-width="4"/><line x1="20" y1="56" x2="90" y2="56" stroke="#475569" stroke-width="4"/></svg>`
};

// 2-1. 심문실(취조실) 장면: 뒤 배경, 앞 책상·전등, 용의자 인물 (우리가 만든 정적 SVG)
const INTERRO_ROOM_BACK = "<svg viewBox=\"0 0 1000 300\" preserveAspectRatio=\"xMidYMid slice\"><defs><linearGradient id=\"irWall\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#2c3230\"/><stop offset=\"1\" stop-color=\"#171b1a\"/></linearGradient><linearGradient id=\"irGlass\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#16201f\"/><stop offset=\"0.5\" stop-color=\"#0a1011\"/><stop offset=\"1\" stop-color=\"#1a2526\"/></linearGradient><linearGradient id=\"irDoor\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#2e3436\"/><stop offset=\"1\" stop-color=\"#1c2022\"/></linearGradient><pattern id=\"irWire\" width=\"8\" height=\"8\" patternUnits=\"userSpaceOnUse\"><path d=\"M0 0L8 8M8 0L0 8\" stroke=\"rgba(200,210,210,0.25)\" stroke-width=\"0.6\"/></pattern><pattern id=\"irTile\" width=\"50\" height=\"25\" patternUnits=\"userSpaceOnUse\"><rect width=\"50\" height=\"25\" fill=\"none\" stroke=\"rgba(0,0,0,0.35)\" stroke-width=\"1\"/></pattern><radialGradient id=\"irLampWall\" cx=\"500\" cy=\"70\" r=\"380\" gradientUnits=\"userSpaceOnUse\"><stop offset=\"0\" stop-color=\"rgba(255,225,160,0.26)\"/><stop offset=\"1\" stop-color=\"rgba(0,0,0,0)\"/></radialGradient></defs><rect width=\"1000\" height=\"300\" fill=\"url(#irWall)\"/><path d=\"M0 60H1000M0 120H1000\" stroke=\"rgba(0,0,0,0.25)\" stroke-width=\"1.5\"/><rect x=\"0\" y=\"175\" width=\"1000\" height=\"125\" fill=\"#1b201f\"/><rect x=\"0\" y=\"175\" width=\"1000\" height=\"125\" fill=\"url(#irTile)\"/><rect x=\"0\" y=\"171\" width=\"1000\" height=\"5\" fill=\"#3a403e\"/><ellipse cx=\"760\" cy=\"150\" rx=\"60\" ry=\"30\" fill=\"rgba(0,0,0,0.12)\"/><ellipse cx=\"180\" cy=\"230\" rx=\"80\" ry=\"22\" fill=\"rgba(0,0,0,0.15)\"/><rect x=\"34\" y=\"34\" width=\"312\" height=\"148\" rx=\"3\" fill=\"#3b4240\"/><rect x=\"44\" y=\"44\" width=\"292\" height=\"128\" fill=\"url(#irGlass)\"/><polygon points=\"60,44 120,44 70,172 44,172 44,90\" fill=\"rgba(255,255,255,0.05)\"/><polygon points=\"150,44 175,44 115,172 92,172\" fill=\"rgba(255,255,255,0.035)\"/><ellipse cx=\"300\" cy=\"70\" rx=\"40\" ry=\"10\" fill=\"rgba(255,225,160,0.10)\"/><rect x=\"34\" y=\"180\" width=\"312\" height=\"6\" fill=\"#4a5250\"/><circle cx=\"640\" cy=\"66\" r=\"25\" fill=\"#1a1d1c\"/><circle cx=\"640\" cy=\"66\" r=\"21\" fill=\"#d9d4c6\"/><path d=\"M640 66L640 50M640 66L652 72\" stroke=\"#1a1a1a\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><path d=\"M640 66L629 54\" stroke=\"#a8161f\" stroke-width=\"1\" stroke-linecap=\"round\"/><circle cx=\"640\" cy=\"66\" r=\"2\" fill=\"#1a1a1a\"/><rect x=\"818\" y=\"28\" width=\"138\" height=\"250\" fill=\"#141817\"/><rect x=\"826\" y=\"34\" width=\"122\" height=\"244\" fill=\"url(#irDoor)\"/><rect x=\"856\" y=\"56\" width=\"62\" height=\"62\" fill=\"#0b1112\" stroke=\"#555d5e\" stroke-width=\"3\"/><rect x=\"856\" y=\"56\" width=\"62\" height=\"62\" fill=\"url(#irWire)\"/><rect x=\"832\" y=\"150\" width=\"12\" height=\"34\" rx=\"3\" fill=\"#6d7476\"/><rect x=\"826\" y=\"250\" width=\"122\" height=\"4\" fill=\"rgba(0,0,0,0.4)\"/><text x=\"887\" y=\"146\" font-family=\"monospace\" font-size=\"11\" fill=\"rgba(220,220,210,0.45)\" text-anchor=\"middle\">ROOM 2</text><rect x=\"760\" y=\"8\" width=\"34\" height=\"14\" rx=\"3\" fill=\"#202423\"/><rect x=\"788\" y=\"11\" width=\"10\" height=\"8\" rx=\"2\" fill=\"#111\"/><rect x=\"770\" y=\"0\" width=\"6\" height=\"10\" fill=\"#202423\"/><circle cx=\"766\" cy=\"15\" r=\"2.2\" fill=\"#ff3b3b\"/><circle cx=\"766\" cy=\"15\" r=\"5\" fill=\"rgba(255,59,59,0.25)\"/><rect width=\"1000\" height=\"300\" fill=\"url(#irLampWall)\"/></svg>";
const INTERRO_ROOM_FRONT = "<svg viewBox=\"0 0 1000 300\" preserveAspectRatio=\"xMidYMid slice\"><defs><linearGradient id=\"irTable\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#5d6466\"/><stop offset=\"1\" stop-color=\"#2a2f31\"/></linearGradient><linearGradient id=\"irCone\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"rgba(255,232,175,0.30)\"/><stop offset=\"1\" stop-color=\"rgba(255,232,175,0)\"/></linearGradient><linearGradient id=\"irShade\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#3e4442\"/><stop offset=\"1\" stop-color=\"#1b1f1e\"/></linearGradient><radialGradient id=\"irBulb\" cx=\"0.5\" cy=\"0.5\" r=\"0.5\"><stop offset=\"0\" stop-color=\"rgba(255,244,210,1)\"/><stop offset=\"1\" stop-color=\"rgba(255,220,150,0)\"/></radialGradient><linearGradient id=\"irFolder\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#d9c48e\"/><stop offset=\"1\" stop-color=\"#a88e52\"/></linearGradient></defs><polygon class=\"ir-cone\" points=\"455,52 545,52 830,300 170,300\" fill=\"url(#irCone)\"/><rect x=\"498.5\" y=\"0\" width=\"3\" height=\"30\" fill=\"#0d0d0d\"/><polygon points=\"474,28 526,28 552,54 448,54\" fill=\"url(#irShade)\" stroke=\"#0d0f0e\" stroke-width=\"1.5\"/><ellipse class=\"ir-bulb\" cx=\"500\" cy=\"56\" rx=\"46\" ry=\"10\" fill=\"url(#irBulb)\"/><polygon points=\"110,236 890,236 950,300 50,300\" fill=\"url(#irTable)\"/><polygon points=\"110,236 890,236 893,240 107,240\" fill=\"rgba(255,255,255,0.28)\"/><ellipse cx=\"500\" cy=\"262\" rx=\"240\" ry=\"16\" fill=\"rgba(255,230,170,0.12)\"/><polygon points=\"200,252 330,246 340,282 206,290\" fill=\"url(#irFolder)\"/><polygon points=\"212,250 300,246 304,254 214,258\" fill=\"#f2ead6\"/><rect x=\"262\" y=\"258\" width=\"40\" height=\"14\" fill=\"none\" stroke=\"#a8161f\" stroke-width=\"2\" transform=\"rotate(-4 282 265)\"/><rect x=\"400\" y=\"254\" width=\"70\" height=\"26\" rx=\"4\" fill=\"#1a1c1d\"/><rect x=\"408\" y=\"260\" width=\"34\" height=\"14\" rx=\"2\" fill=\"#0b0c0c\"/><circle cx=\"458\" cy=\"267\" r=\"3.5\" fill=\"#ff3b3b\"/><circle cx=\"458\" cy=\"267\" r=\"7\" fill=\"rgba(255,59,59,0.25)\"/><rect x=\"414\" y=\"264\" width=\"22\" height=\"2\" fill=\"#3a3d3e\"/><rect x=\"414\" y=\"268\" width=\"16\" height=\"2\" fill=\"#3a3d3e\"/><polygon points=\"690,246 716,246 712,280 694,280\" fill=\"#e6e1d4\"/><ellipse cx=\"703\" cy=\"246\" rx=\"13\" ry=\"3.5\" fill=\"#6a4a2a\"/><polygon points=\"692,256 714,256 713,264 693,264\" fill=\"#a8161f\" opacity=\"0.8\"/></svg>";
const SUSPECT_FIGURES = {
  butler: "<svg viewBox=\"0 0 300 260\" preserveAspectRatio=\"xMidYMax meet\"><defs><linearGradient id=\"fsbt\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#c49a80\"/><stop offset=\"1\" stop-color=\"#3a2a22\"/></linearGradient><linearGradient id=\"fShadow\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0.25\" stop-color=\"rgba(0,0,0,0)\"/><stop offset=\"1\" stop-color=\"rgba(0,0,0,0.7)\"/></linearGradient></defs><g class=\"fig-body\"><rect x=\"136\" y=\"116\" width=\"28\" height=\"36\" fill=\"#5a4034\"/><path d=\"M30 260C34 190 88 158 150 155C212 158 266 190 270 260Z\" fill=\"#121316\"/><path d=\"M150 156L128 166L150 230L172 166Z\" fill=\"#e9e6dc\"/><path d=\"M150 158L120 168L138 260M150 158L180 168L162 260\" stroke=\"rgba(0,0,0,0.35)\" stroke-width=\"3\" fill=\"none\"/><path d=\"M138 160l12 6l12 -6v12l-12 -6l-12 6z\" fill=\"#0a0a0b\"/><path d=\"M60 205C75 185 100 172 120 168\" stroke=\"rgba(255,255,255,0.08)\" stroke-width=\"5\" fill=\"none\"/><g class=\"fig-head\"><ellipse cx=\"150\" cy=\"90\" rx=\"31\" ry=\"37\" fill=\"url(#fsbt)\"/><ellipse cx=\"119\" cy=\"94\" rx=\"5\" ry=\"9\" fill=\"#7a5848\"/><ellipse cx=\"181\" cy=\"94\" rx=\"5\" ry=\"9\" fill=\"#5a4034\"/><g class=\"fig-face\"><g class=\"brow brow-calm\"><path d=\"M131 82h12M157 82h12\" stroke=\"#2a1d17\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><g class=\"brow brow-angry\"><path d=\"M130 79l14 5M170 79l-14 5\" stroke=\"#1d130f\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g class=\"brow brow-sad\"><path d=\"M131 85l12-4M169 85l-12-4\" stroke=\"#2a1d17\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><ellipse cx=\"137\" cy=\"91\" rx=\"4\" ry=\"2.6\" fill=\"#1a110d\"/><ellipse cx=\"163\" cy=\"91\" rx=\"4\" ry=\"2.6\" fill=\"#1a110d\"/><path d=\"M150 94q-3 10 -1 13\" stroke=\"rgba(60,35,25,0.6)\" stroke-width=\"1.6\" fill=\"none\"/><path class=\"mouth mouth-calm\" d=\"M141 113h18\" stroke=\"#3a2018\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path class=\"mouth mouth-angry\" d=\"M140 115q10 -5 20 0\" stroke=\"#2a1410\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\"/><path class=\"mouth mouth-sad\" d=\"M141 116q9 -6 18 0\" stroke=\"#3a2018\" stroke-width=\"2.2\" fill=\"none\" stroke-linecap=\"round\"/><path class=\"mouth mouth-nervous\" d=\"M140 113q5 3 10 0t10 0\" stroke=\"#3a2018\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/></g><ellipse cx=\"150\" cy=\"90\" rx=\"31\" ry=\"37\" fill=\"url(#fShadow)\"/><path d=\"M119 82C118 52 136 46 152 46C170 46 183 56 181 84C176 66 166 60 150 60C134 60 124 68 119 82Z\" fill=\"#9a9a96\"/><path d=\"M128 58C140 52 160 52 172 60\" stroke=\"rgba(255,255,255,0.35)\" stroke-width=\"2\" fill=\"none\"/><path class=\"fig-sweat\" d=\"M178 72q4 7 0 10q-4 -3 0 -10z\" fill=\"rgba(200,230,255,0.85)\"/></g></g></svg>",
  secretary: "<svg viewBox=\"0 0 300 260\" preserveAspectRatio=\"xMidYMax meet\"><defs><linearGradient id=\"fssc\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#d4ab92\"/><stop offset=\"1\" stop-color=\"#3a2a22\"/></linearGradient><linearGradient id=\"fShadow\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0.25\" stop-color=\"rgba(0,0,0,0)\"/><stop offset=\"1\" stop-color=\"rgba(0,0,0,0.7)\"/></linearGradient></defs><g class=\"fig-body\"><circle cx=\"150\" cy=\"54\" r=\"16\" fill=\"#1a1210\"/><rect x=\"136\" y=\"116\" width=\"28\" height=\"36\" fill=\"#5a4034\"/><path d=\"M30 260C34 190 88 158 150 155C212 158 266 190 270 260Z\" fill=\"#2b2e34\"/><path d=\"M150 156L130 166L150 214L170 166Z\" fill=\"#e8dfcc\"/><path d=\"M150 158L120 168L138 260M150 158L180 168L162 260\" stroke=\"rgba(0,0,0,0.35)\" stroke-width=\"3\" fill=\"none\"/><path d=\"M122 170L132 230\" stroke=\"#3b6aa8\" stroke-width=\"2\"/><rect x=\"124\" y=\"222\" width=\"18\" height=\"24\" rx=\"2\" fill=\"#e9eef3\"/><path d=\"M60 205C75 185 100 172 120 168\" stroke=\"rgba(255,255,255,0.08)\" stroke-width=\"5\" fill=\"none\"/><g class=\"fig-head\"><ellipse cx=\"150\" cy=\"90\" rx=\"31\" ry=\"37\" fill=\"url(#fssc)\"/><ellipse cx=\"119\" cy=\"94\" rx=\"5\" ry=\"9\" fill=\"#7a5848\"/><ellipse cx=\"181\" cy=\"94\" rx=\"5\" ry=\"9\" fill=\"#5a4034\"/><g class=\"fig-face\"><g class=\"brow brow-calm\"><path d=\"M131 82h12M157 82h12\" stroke=\"#2a1d17\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><g class=\"brow brow-angry\"><path d=\"M130 79l14 5M170 79l-14 5\" stroke=\"#1d130f\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g class=\"brow brow-sad\"><path d=\"M131 85l12-4M169 85l-12-4\" stroke=\"#2a1d17\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><ellipse cx=\"137\" cy=\"91\" rx=\"4\" ry=\"2.6\" fill=\"#1a110d\"/><ellipse cx=\"163\" cy=\"91\" rx=\"4\" ry=\"2.6\" fill=\"#1a110d\"/><path d=\"M150 94q-3 10 -1 13\" stroke=\"rgba(60,35,25,0.6)\" stroke-width=\"1.6\" fill=\"none\"/><path class=\"mouth mouth-calm\" d=\"M141 113h18\" stroke=\"#3a2018\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path class=\"mouth mouth-angry\" d=\"M140 115q10 -5 20 0\" stroke=\"#2a1410\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\"/><path class=\"mouth mouth-sad\" d=\"M141 116q9 -6 18 0\" stroke=\"#3a2018\" stroke-width=\"2.2\" fill=\"none\" stroke-linecap=\"round\"/><path class=\"mouth mouth-nervous\" d=\"M140 113q5 3 10 0t10 0\" stroke=\"#3a2018\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/></g><ellipse cx=\"150\" cy=\"90\" rx=\"31\" ry=\"37\" fill=\"url(#fShadow)\"/><path d=\"M118 96C112 56 134 50 150 50C168 50 190 58 182 96C180 74 170 64 150 64C134 64 122 72 118 96Z\" fill=\"#20160f\"/><path d=\"M130 58C142 52 160 52 172 60\" stroke=\"rgba(255,255,255,0.2)\" stroke-width=\"2\" fill=\"none\"/><path class=\"fig-sweat\" d=\"M178 72q4 7 0 10q-4 -3 0 -10z\" fill=\"rgba(200,230,255,0.85)\"/></g></g></svg>",
  son: "<svg viewBox=\"0 0 300 260\" preserveAspectRatio=\"xMidYMax meet\"><defs><linearGradient id=\"fssn\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#c99d82\"/><stop offset=\"1\" stop-color=\"#3a2a22\"/></linearGradient><linearGradient id=\"fShadow\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0.25\" stop-color=\"rgba(0,0,0,0)\"/><stop offset=\"1\" stop-color=\"rgba(0,0,0,0.7)\"/></linearGradient></defs><g class=\"fig-body\"><rect x=\"136\" y=\"116\" width=\"28\" height=\"36\" fill=\"#5a4034\"/><path d=\"M30 260C34 190 88 158 150 155C212 158 266 190 270 260Z\" fill=\"#1b2640\"/><path d=\"M150 156L132 166L150 204L168 166Z\" fill=\"#c9d8ea\"/><path d=\"M140 162L150 176L160 162\" stroke=\"#9fb4cc\" stroke-width=\"2\" fill=\"none\"/><path d=\"M150 158L120 168L138 260M150 158L180 168L162 260\" stroke=\"rgba(0,0,0,0.35)\" stroke-width=\"3\" fill=\"none\"/><path d=\"M60 205C75 185 100 172 120 168\" stroke=\"rgba(255,255,255,0.08)\" stroke-width=\"5\" fill=\"none\"/><g class=\"fig-head\"><ellipse cx=\"150\" cy=\"90\" rx=\"31\" ry=\"37\" fill=\"url(#fssn)\"/><ellipse cx=\"119\" cy=\"94\" rx=\"5\" ry=\"9\" fill=\"#7a5848\"/><ellipse cx=\"181\" cy=\"94\" rx=\"5\" ry=\"9\" fill=\"#5a4034\"/><g class=\"fig-face\"><g class=\"brow brow-calm\"><path d=\"M131 82h12M157 82h12\" stroke=\"#2a1d17\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><g class=\"brow brow-angry\"><path d=\"M130 79l14 5M170 79l-14 5\" stroke=\"#1d130f\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g class=\"brow brow-sad\"><path d=\"M131 85l12-4M169 85l-12-4\" stroke=\"#2a1d17\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><ellipse cx=\"137\" cy=\"91\" rx=\"4\" ry=\"2.6\" fill=\"#1a110d\"/><ellipse cx=\"163\" cy=\"91\" rx=\"4\" ry=\"2.6\" fill=\"#1a110d\"/><path d=\"M150 94q-3 10 -1 13\" stroke=\"rgba(60,35,25,0.6)\" stroke-width=\"1.6\" fill=\"none\"/><path class=\"mouth mouth-calm\" d=\"M141 113h18\" stroke=\"#3a2018\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path class=\"mouth mouth-angry\" d=\"M140 115q10 -5 20 0\" stroke=\"#2a1410\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\"/><path class=\"mouth mouth-sad\" d=\"M141 116q9 -6 18 0\" stroke=\"#3a2018\" stroke-width=\"2.2\" fill=\"none\" stroke-linecap=\"round\"/><path class=\"mouth mouth-nervous\" d=\"M140 113q5 3 10 0t10 0\" stroke=\"#3a2018\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/></g><ellipse cx=\"150\" cy=\"90\" rx=\"31\" ry=\"37\" fill=\"url(#fShadow)\"/><path d=\"M119 84C116 54 134 48 152 48C172 48 186 58 181 86C178 70 172 64 166 62C150 70 132 66 124 64C121 70 120 76 119 84Z\" fill=\"#141010\"/><path class=\"fig-sweat\" d=\"M178 72q4 7 0 10q-4 -3 0 -10z\" fill=\"rgba(200,230,255,0.85)\"/></g></g></svg>",
  wife: "<svg viewBox=\"0 0 300 260\" preserveAspectRatio=\"xMidYMax meet\"><defs><linearGradient id=\"fswf\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#d6ae96\"/><stop offset=\"1\" stop-color=\"#3a2a22\"/></linearGradient><linearGradient id=\"fShadow\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0.25\" stop-color=\"rgba(0,0,0,0)\"/><stop offset=\"1\" stop-color=\"rgba(0,0,0,0.7)\"/></linearGradient></defs><g class=\"fig-body\"><path d=\"M112 92C104 140 108 170 124 182C132 160 128 130 126 100ZM188 92C196 140 192 170 176 182C168 160 172 130 174 100Z\" fill=\"#2a1510\"/><rect x=\"136\" y=\"116\" width=\"28\" height=\"36\" fill=\"#5a4034\"/><path d=\"M30 260C34 190 88 160 150 157C212 160 266 190 270 260Z\" fill=\"#4a1322\"/><path d=\"M126 160Q150 196 174 160\" fill=\"#c99d82\"/><circle cx=\"170.26334186806346\" cy=\"171.00953016155572\" r=\"2.6\" fill=\"#f3efe4\"/><circle cx=\"168.15738352801293\" cy=\"174.16356452111063\" r=\"2.6\" fill=\"#f3efe4\"/><circle cx=\"165.32754760563765\" cy=\"176.9124096361914\" r=\"2.6\" fill=\"#f3efe4\"/><circle cx=\"161.88665072909907\" cy=\"179.14647772654214\" r=\"2.6\" fill=\"#f3efe4\"/><circle cx=\"157.97187059848682\" cy=\"180.77670354741008\" r=\"2.6\" fill=\"#f3efe4\"/><circle cx=\"153.7392771438053\" cy=\"181.73809513979228\" r=\"2.6\" fill=\"#f3efe4\"/><circle cx=\"149.35761050937165\" cy=\"181.9923248547471\" r=\"2.6\" fill=\"#f3efe4\"/><circle cx=\"145.00155391675207\" cy=\"181.52925735580752\" r=\"2.6\" fill=\"#f3efe4\"/><circle cx=\"140.84476959596287\" cy=\"180.36735368286227\" r=\"2.6\" fill=\"#f3efe4\"/><circle cx=\"137.05297542038238\" cy=\"178.55293526875263\" r=\"2.6\" fill=\"#f3efe4\"/><circle cx=\"133.7773382580926\" cy=\"176.15833724992072\" r=\"2.6\" fill=\"#f3efe4\"/><circle cx=\"131.14844742588315\" cy=\"173.27902469278635\" r=\"2.6\" fill=\"#f3efe4\"/><path d=\"M60 205C75 185 100 172 120 168\" stroke=\"rgba(255,255,255,0.08)\" stroke-width=\"5\" fill=\"none\"/><g class=\"fig-head\"><ellipse cx=\"150\" cy=\"90\" rx=\"31\" ry=\"37\" fill=\"url(#fswf)\"/><ellipse cx=\"119\" cy=\"94\" rx=\"5\" ry=\"9\" fill=\"#7a5848\"/><ellipse cx=\"181\" cy=\"94\" rx=\"5\" ry=\"9\" fill=\"#5a4034\"/><g class=\"fig-face\"><g class=\"brow brow-calm\"><path d=\"M131 82h12M157 82h12\" stroke=\"#2a1d17\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><g class=\"brow brow-angry\"><path d=\"M130 79l14 5M170 79l-14 5\" stroke=\"#1d130f\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g class=\"brow brow-sad\"><path d=\"M131 85l12-4M169 85l-12-4\" stroke=\"#2a1d17\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><ellipse cx=\"137\" cy=\"91\" rx=\"4\" ry=\"2.6\" fill=\"#1a110d\"/><ellipse cx=\"163\" cy=\"91\" rx=\"4\" ry=\"2.6\" fill=\"#1a110d\"/><path d=\"M150 94q-3 10 -1 13\" stroke=\"rgba(60,35,25,0.6)\" stroke-width=\"1.6\" fill=\"none\"/><path class=\"mouth mouth-calm\" d=\"M141 113h18\" stroke=\"#3a2018\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path class=\"mouth mouth-angry\" d=\"M140 115q10 -5 20 0\" stroke=\"#2a1410\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\"/><path class=\"mouth mouth-sad\" d=\"M141 116q9 -6 18 0\" stroke=\"#3a2018\" stroke-width=\"2.2\" fill=\"none\" stroke-linecap=\"round\"/><path class=\"mouth mouth-nervous\" d=\"M140 113q5 3 10 0t10 0\" stroke=\"#3a2018\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/></g><ellipse cx=\"150\" cy=\"90\" rx=\"31\" ry=\"37\" fill=\"url(#fShadow)\"/><path d=\"M117 100C110 56 132 48 152 48C176 48 192 60 183 100C182 78 172 62 150 62C140 70 126 76 117 100Z\" fill=\"#2e1812\"/><path d=\"M134 54C146 50 162 52 174 60\" stroke=\"rgba(255,220,200,0.2)\" stroke-width=\"2\" fill=\"none\"/><path class=\"fig-sweat\" d=\"M178 72q4 7 0 10q-4 -3 0 -10z\" fill=\"rgba(200,230,255,0.85)\"/></g></g></svg>",
  doctor: "<svg viewBox=\"0 0 300 260\" preserveAspectRatio=\"xMidYMax meet\"><defs><linearGradient id=\"fsdc\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#c79a80\"/><stop offset=\"1\" stop-color=\"#3a2a22\"/></linearGradient><linearGradient id=\"fShadow\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0.25\" stop-color=\"rgba(0,0,0,0)\"/><stop offset=\"1\" stop-color=\"rgba(0,0,0,0.7)\"/></linearGradient></defs><g class=\"fig-body\"><rect x=\"136\" y=\"116\" width=\"28\" height=\"36\" fill=\"#5a4034\"/><path d=\"M30 260C34 190 88 158 150 155C212 158 266 190 270 260Z\" fill=\"#d8dbd7\"/><path d=\"M150 156L126 166L150 240L174 166Z\" fill=\"#b9cde0\"/><path d=\"M150 158L120 168L138 260M150 158L180 168L162 260\" stroke=\"rgba(0,0,0,0.25)\" stroke-width=\"3\" fill=\"none\"/><path d=\"M146 166h8l3 8l-7 50l-7 -50z\" fill=\"#6a1a22\"/><path d=\"M60 205C75 185 100 172 120 168\" stroke=\"rgba(255,255,255,0.08)\" stroke-width=\"5\" fill=\"none\"/><rect x=\"196\" y=\"200\" width=\"22\" height=\"3\" fill=\"#2a3b6a\"/><rect x=\"200\" y=\"194\" width=\"3\" height=\"16\" fill=\"#1a1a1a\"/><g class=\"fig-head\"><ellipse cx=\"150\" cy=\"90\" rx=\"31\" ry=\"37\" fill=\"url(#fsdc)\"/><ellipse cx=\"119\" cy=\"94\" rx=\"5\" ry=\"9\" fill=\"#7a5848\"/><ellipse cx=\"181\" cy=\"94\" rx=\"5\" ry=\"9\" fill=\"#5a4034\"/><g class=\"fig-face\"><g class=\"brow brow-calm\"><path d=\"M131 82h12M157 82h12\" stroke=\"#2a1d17\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><g class=\"brow brow-angry\"><path d=\"M130 79l14 5M170 79l-14 5\" stroke=\"#1d130f\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g class=\"brow brow-sad\"><path d=\"M131 85l12-4M169 85l-12-4\" stroke=\"#2a1d17\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><ellipse cx=\"137\" cy=\"91\" rx=\"4\" ry=\"2.6\" fill=\"#1a110d\"/><ellipse cx=\"163\" cy=\"91\" rx=\"4\" ry=\"2.6\" fill=\"#1a110d\"/><path d=\"M150 94q-3 10 -1 13\" stroke=\"rgba(60,35,25,0.6)\" stroke-width=\"1.6\" fill=\"none\"/><path class=\"mouth mouth-calm\" d=\"M141 113h18\" stroke=\"#3a2018\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path class=\"mouth mouth-angry\" d=\"M140 115q10 -5 20 0\" stroke=\"#2a1410\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\"/><path class=\"mouth mouth-sad\" d=\"M141 116q9 -6 18 0\" stroke=\"#3a2018\" stroke-width=\"2.2\" fill=\"none\" stroke-linecap=\"round\"/><path class=\"mouth mouth-nervous\" d=\"M140 113q5 3 10 0t10 0\" stroke=\"#3a2018\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/></g><ellipse cx=\"150\" cy=\"90\" rx=\"31\" ry=\"37\" fill=\"url(#fShadow)\"/><path d=\"M119 84C117 54 136 48 152 48C170 48 184 58 181 84C178 68 170 62 160 60C150 64 132 64 124 66C121 72 120 78 119 84Z\" fill=\"#7d7b76\"/><g stroke=\"#1b1b1b\" stroke-width=\"2\" fill=\"rgba(200,220,235,0.12)\"><rect x=\"128\" y=\"85\" width=\"18\" height=\"12\" rx=\"4\"/><rect x=\"154\" y=\"85\" width=\"18\" height=\"12\" rx=\"4\"/><path d=\"M146 90h8\" fill=\"none\"/></g><path class=\"fig-sweat\" d=\"M178 72q4 7 0 10q-4 -3 0 -10z\" fill=\"rgba(200,230,255,0.85)\"/></g></g></svg>",
  manager: "<svg viewBox=\"0 0 300 260\" preserveAspectRatio=\"xMidYMax meet\"><defs><linearGradient id=\"fsmg\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#d8b098\"/><stop offset=\"1\" stop-color=\"#3a2a22\"/></linearGradient><linearGradient id=\"fShadow\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0.25\" stop-color=\"rgba(0,0,0,0)\"/><stop offset=\"1\" stop-color=\"rgba(0,0,0,0.7)\"/></linearGradient></defs><g class=\"fig-body\"><path d=\"M114 94C110 122 116 134 126 136L130 100ZM186 94C190 122 184 134 174 136L170 100Z\" fill=\"#17110e\"/><rect x=\"136\" y=\"116\" width=\"28\" height=\"36\" fill=\"#5a4034\"/><path d=\"M30 260C34 190 88 158 150 155C212 158 266 190 270 260Z\" fill=\"#6a6f78\"/><path d=\"M58 260C62 206 100 176 128 168L150 196L172 168C200 176 238 206 242 260Z\" fill=\"#141518\"/><path d=\"M128 168L150 196L172 168\" stroke=\"#3a3d42\" stroke-width=\"3\" fill=\"none\"/><path d=\"M70 210h40M190 210h40M66 236h44M190 236h44\" stroke=\"rgba(255,255,255,0.08)\" stroke-width=\"3\"/><path d=\"M136 170L144 232M164 170L156 232\" stroke=\"#e8b923\" stroke-width=\"2\"/><rect x=\"138\" y=\"226\" width=\"24\" height=\"18\" rx=\"2\" fill=\"#e8b923\"/><text x=\"150\" y=\"238\" font-family=\"sans-serif\" font-size=\"7\" font-weight=\"900\" fill=\"#111\" text-anchor=\"middle\">VISIT</text><g class=\"fig-head\"><ellipse cx=\"150\" cy=\"90\" rx=\"31\" ry=\"37\" fill=\"url(#fsmg)\"/><ellipse cx=\"119\" cy=\"94\" rx=\"5\" ry=\"9\" fill=\"#7a5848\"/><ellipse cx=\"181\" cy=\"94\" rx=\"5\" ry=\"9\" fill=\"#5a4034\"/><g class=\"fig-face\"><g class=\"brow brow-calm\"><path d=\"M131 82h12M157 82h12\" stroke=\"#2a1d17\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><g class=\"brow brow-angry\"><path d=\"M130 79l14 5M170 79l-14 5\" stroke=\"#1d130f\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g class=\"brow brow-sad\"><path d=\"M131 85l12-4M169 85l-12-4\" stroke=\"#2a1d17\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><ellipse cx=\"137\" cy=\"91\" rx=\"4\" ry=\"2.6\" fill=\"#1a110d\"/><ellipse cx=\"163\" cy=\"91\" rx=\"4\" ry=\"2.6\" fill=\"#1a110d\"/><path d=\"M150 94q-3 10 -1 13\" stroke=\"rgba(60,35,25,0.6)\" stroke-width=\"1.6\" fill=\"none\"/><path class=\"mouth mouth-calm\" d=\"M141 113h18\" stroke=\"#3a2018\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path class=\"mouth mouth-angry\" d=\"M140 115q10 -5 20 0\" stroke=\"#2a1410\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\"/><path class=\"mouth mouth-sad\" d=\"M141 116q9 -6 18 0\" stroke=\"#3a2018\" stroke-width=\"2.2\" fill=\"none\" stroke-linecap=\"round\"/><path class=\"mouth mouth-nervous\" d=\"M140 113q5 3 10 0t10 0\" stroke=\"#3a2018\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/></g><ellipse cx=\"150\" cy=\"90\" rx=\"31\" ry=\"37\" fill=\"url(#fShadow)\"/><path d=\"M116 104C110 58 132 48 152 48C174 48 192 60 184 104C182 80 174 66 160 62C148 72 128 78 116 104Z\" fill=\"#1d1511\"/><path d=\"M132 56C144 51 162 52 174 60\" stroke=\"rgba(255,255,255,0.18)\" stroke-width=\"2\" fill=\"none\"/><path d=\"M183 96q6 6 2 18\" stroke=\"#f2f2f2\" stroke-width=\"2.4\" fill=\"none\"/><circle cx=\"183\" cy=\"96\" r=\"3\" fill=\"#f2f2f2\"/><path class=\"fig-sweat\" d=\"M178 72q4 7 0 10q-4 -3 0 -10z\" fill=\"rgba(200,230,255,0.85)\"/></g></g></svg>",
  engineer: "<svg viewBox=\"0 0 300 260\" preserveAspectRatio=\"xMidYMax meet\"><defs><linearGradient id=\"fsen\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#c4977a\"/><stop offset=\"1\" stop-color=\"#3a2a22\"/></linearGradient><linearGradient id=\"fShadow\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0.25\" stop-color=\"rgba(0,0,0,0)\"/><stop offset=\"1\" stop-color=\"rgba(0,0,0,0.7)\"/></linearGradient></defs><g class=\"fig-body\"><rect x=\"136\" y=\"116\" width=\"28\" height=\"36\" fill=\"#5a4034\"/><path d=\"M30 260C34 190 88 158 150 155C212 158 266 190 270 260Z\" fill=\"#4a2a24\"/><path d=\"M40 260L60 180\" stroke=\"rgba(0,0,0,0.25)\" stroke-width=\"3\"/><path d=\"M62 260L78 180\" stroke=\"rgba(0,0,0,0.25)\" stroke-width=\"3\"/><path d=\"M84 260L96 180\" stroke=\"rgba(0,0,0,0.25)\" stroke-width=\"3\"/><path d=\"M106 260L114 180\" stroke=\"rgba(0,0,0,0.25)\" stroke-width=\"3\"/><path d=\"M128 260L132 180\" stroke=\"rgba(0,0,0,0.25)\" stroke-width=\"3\"/><path d=\"M150 260L150 180\" stroke=\"rgba(0,0,0,0.25)\" stroke-width=\"3\"/><path d=\"M172 260L168 180\" stroke=\"rgba(0,0,0,0.25)\" stroke-width=\"3\"/><path d=\"M194 260L186 180\" stroke=\"rgba(0,0,0,0.25)\" stroke-width=\"3\"/><path d=\"M216 260L204 180\" stroke=\"rgba(0,0,0,0.25)\" stroke-width=\"3\"/><path d=\"M238 260L222 180\" stroke=\"rgba(0,0,0,0.25)\" stroke-width=\"3\"/><path d=\"M44 214H256M38 240H262\" stroke=\"rgba(0,0,0,0.25)\" stroke-width=\"3\"/><path d=\"M150 156L126 166L150 260L174 166Z\" fill=\"#6c7074\"/><path d=\"M112 160Q150 196 188 160\" stroke=\"#111\" stroke-width=\"7\" fill=\"none\"/><ellipse cx=\"110\" cy=\"164\" rx=\"11\" ry=\"13\" fill=\"#1a1c1f\"/><ellipse cx=\"190\" cy=\"164\" rx=\"11\" ry=\"13\" fill=\"#1a1c1f\"/><g class=\"fig-head\"><ellipse cx=\"150\" cy=\"90\" rx=\"31\" ry=\"37\" fill=\"url(#fsen)\"/><ellipse cx=\"119\" cy=\"94\" rx=\"5\" ry=\"9\" fill=\"#7a5848\"/><ellipse cx=\"181\" cy=\"94\" rx=\"5\" ry=\"9\" fill=\"#5a4034\"/><g class=\"fig-face\"><g class=\"brow brow-calm\"><path d=\"M131 82h12M157 82h12\" stroke=\"#2a1d17\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><g class=\"brow brow-angry\"><path d=\"M130 79l14 5M170 79l-14 5\" stroke=\"#1d130f\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g class=\"brow brow-sad\"><path d=\"M131 85l12-4M169 85l-12-4\" stroke=\"#2a1d17\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><ellipse cx=\"137\" cy=\"91\" rx=\"4\" ry=\"2.6\" fill=\"#1a110d\"/><ellipse cx=\"163\" cy=\"91\" rx=\"4\" ry=\"2.6\" fill=\"#1a110d\"/><path d=\"M150 94q-3 10 -1 13\" stroke=\"rgba(60,35,25,0.6)\" stroke-width=\"1.6\" fill=\"none\"/><path class=\"mouth mouth-calm\" d=\"M141 113h18\" stroke=\"#3a2018\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path class=\"mouth mouth-angry\" d=\"M140 115q10 -5 20 0\" stroke=\"#2a1410\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\"/><path class=\"mouth mouth-sad\" d=\"M141 116q9 -6 18 0\" stroke=\"#3a2018\" stroke-width=\"2.2\" fill=\"none\" stroke-linecap=\"round\"/><path class=\"mouth mouth-nervous\" d=\"M140 113q5 3 10 0t10 0\" stroke=\"#3a2018\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/></g><ellipse cx=\"150\" cy=\"90\" rx=\"31\" ry=\"37\" fill=\"url(#fShadow)\"/><path d=\"M117 82C116 50 134 42 151 42C170 42 186 50 184 82C176 74 164 70 150 70C136 70 124 74 117 82Z\" fill=\"#2a3a2e\"/><path d=\"M117 82C124 74 136 70 150 70C164 70 176 74 184 82L184 76C176 68 164 64 150 64C136 64 124 68 117 76Z\" fill=\"#1d2a21\"/><path d=\"M124 56h52M122 64h56\" stroke=\"rgba(0,0,0,0.25)\" stroke-width=\"1.5\"/><path d=\"M126 106q24 18 48 0\" fill=\"rgba(30,20,16,0.35)\"/><g fill=\"rgba(30,20,16,0.45)\"><circle cx=\"132\" cy=\"110\" r=\"0.9\"/><circle cx=\"136\" cy=\"111\" r=\"0.9\"/><circle cx=\"140\" cy=\"112\" r=\"0.9\"/><circle cx=\"144\" cy=\"110\" r=\"0.9\"/><circle cx=\"148\" cy=\"111\" r=\"0.9\"/><circle cx=\"152\" cy=\"112\" r=\"0.9\"/><circle cx=\"156\" cy=\"110\" r=\"0.9\"/><circle cx=\"160\" cy=\"111\" r=\"0.9\"/><circle cx=\"164\" cy=\"112\" r=\"0.9\"/><circle cx=\"168\" cy=\"110\" r=\"0.9\"/></g><path class=\"fig-sweat\" d=\"M178 72q4 7 0 10q-4 -3 0 -10z\" fill=\"rgba(200,230,255,0.85)\"/></g></g></svg>",
  writer: "<svg viewBox=\"0 0 300 260\" preserveAspectRatio=\"xMidYMax meet\"><defs><linearGradient id=\"fswr\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#dcb59c\"/><stop offset=\"1\" stop-color=\"#3a2a22\"/></linearGradient><linearGradient id=\"fShadow\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0.25\" stop-color=\"rgba(0,0,0,0)\"/><stop offset=\"1\" stop-color=\"rgba(0,0,0,0.7)\"/></linearGradient></defs><g class=\"fig-body\"><path d=\"M170 60C196 66 198 98 188 116C184 98 180 80 168 70Z\" fill=\"#2a1a12\"/><rect x=\"136\" y=\"116\" width=\"28\" height=\"36\" fill=\"#5a4034\"/><path d=\"M30 260C34 190 88 158 150 155C212 158 266 190 270 260Z\" fill=\"#bfa77e\"/><path d=\"M150 156L128 166L150 238L172 166Z\" fill=\"#3a4a5a\"/><path d=\"M150 158L124 170L136 260M150 158L176 170L164 260\" stroke=\"rgba(0,0,0,0.25)\" stroke-width=\"3\" fill=\"none\"/><circle cx=\"142\" cy=\"184\" r=\"2.4\" fill=\"#6a5a3a\"/><circle cx=\"158\" cy=\"196\" r=\"2.4\" fill=\"#6a5a3a\"/><circle cx=\"142\" cy=\"208\" r=\"2.4\" fill=\"#6a5a3a\"/><circle cx=\"158\" cy=\"220\" r=\"2.4\" fill=\"#6a5a3a\"/><circle cx=\"142\" cy=\"232\" r=\"2.4\" fill=\"#6a5a3a\"/><circle cx=\"158\" cy=\"244\" r=\"2.4\" fill=\"#6a5a3a\"/><path d=\"M60 220h46M196 220h44\" stroke=\"rgba(0,0,0,0.12)\" stroke-width=\"4\"/><g class=\"fig-head\"><ellipse cx=\"150\" cy=\"90\" rx=\"31\" ry=\"37\" fill=\"url(#fswr)\"/><ellipse cx=\"119\" cy=\"94\" rx=\"5\" ry=\"9\" fill=\"#7a5848\"/><ellipse cx=\"181\" cy=\"94\" rx=\"5\" ry=\"9\" fill=\"#5a4034\"/><g class=\"fig-face\"><g class=\"brow brow-calm\"><path d=\"M131 82h12M157 82h12\" stroke=\"#2a1d17\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><g class=\"brow brow-angry\"><path d=\"M130 79l14 5M170 79l-14 5\" stroke=\"#1d130f\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g class=\"brow brow-sad\"><path d=\"M131 85l12-4M169 85l-12-4\" stroke=\"#2a1d17\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><ellipse cx=\"137\" cy=\"91\" rx=\"4\" ry=\"2.6\" fill=\"#1a110d\"/><ellipse cx=\"163\" cy=\"91\" rx=\"4\" ry=\"2.6\" fill=\"#1a110d\"/><path d=\"M150 94q-3 10 -1 13\" stroke=\"rgba(60,35,25,0.6)\" stroke-width=\"1.6\" fill=\"none\"/><path class=\"mouth mouth-calm\" d=\"M141 113h18\" stroke=\"#3a2018\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path class=\"mouth mouth-angry\" d=\"M140 115q10 -5 20 0\" stroke=\"#2a1410\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\"/><path class=\"mouth mouth-sad\" d=\"M141 116q9 -6 18 0\" stroke=\"#3a2018\" stroke-width=\"2.2\" fill=\"none\" stroke-linecap=\"round\"/><path class=\"mouth mouth-nervous\" d=\"M140 113q5 3 10 0t10 0\" stroke=\"#3a2018\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/></g><ellipse cx=\"150\" cy=\"90\" rx=\"31\" ry=\"37\" fill=\"url(#fShadow)\"/><path d=\"M117 92C112 54 134 46 152 46C172 46 190 56 183 92C180 72 170 60 150 60C138 66 126 72 117 92Z\" fill=\"#2e1d14\"/><path d=\"M134 52C146 48 162 50 172 56\" stroke=\"rgba(255,220,200,0.2)\" stroke-width=\"2\" fill=\"none\"/><rect x=\"176\" y=\"70\" width=\"4\" height=\"34\" rx=\"1\" fill=\"#e8b923\" transform=\"rotate(18 178 87)\"/><polygon points=\"181,102 185,102 183,108\" fill=\"#2a1a12\" transform=\"rotate(18 178 87)\"/><path class=\"fig-sweat\" d=\"M178 72q4 7 0 10q-4 -3 0 -10z\" fill=\"rgba(200,230,255,0.85)\"/></g></g></svg>",
  producer: "<svg viewBox=\"0 0 300 260\" preserveAspectRatio=\"xMidYMax meet\"><defs><linearGradient id=\"fspd\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#c79c80\"/><stop offset=\"1\" stop-color=\"#3a2a22\"/></linearGradient><linearGradient id=\"fShadow\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0.25\" stop-color=\"rgba(0,0,0,0)\"/><stop offset=\"1\" stop-color=\"rgba(0,0,0,0.7)\"/></linearGradient></defs><g class=\"fig-body\"><rect x=\"136\" y=\"116\" width=\"28\" height=\"36\" fill=\"#5a4034\"/><path d=\"M30 260C34 190 88 158 150 155C212 158 266 190 270 260Z\" fill=\"#4a4e54\"/><path d=\"M126 156C130 150 170 150 174 156L176 260H124Z\" fill=\"#111214\"/><path d=\"M150 158L118 170L134 260M150 158L182 170L166 260\" stroke=\"rgba(0,0,0,0.35)\" stroke-width=\"3\" fill=\"none\"/><path d=\"M140 160L146 228M160 160L154 228\" stroke=\"#3b6aa8\" stroke-width=\"2\"/><rect x=\"139\" y=\"222\" width=\"22\" height=\"28\" rx=\"2\" fill=\"#e9eef3\"/><rect x=\"143\" y=\"226\" width=\"14\" height=\"10\" fill=\"#9aa4b0\"/><text x=\"150\" y=\"245\" font-family=\"monospace\" font-size=\"5.5\" fill=\"#333\" text-anchor=\"middle\">S-03</text><g class=\"fig-head\"><ellipse cx=\"150\" cy=\"90\" rx=\"31\" ry=\"37\" fill=\"url(#fspd)\"/><ellipse cx=\"119\" cy=\"94\" rx=\"5\" ry=\"9\" fill=\"#7a5848\"/><ellipse cx=\"181\" cy=\"94\" rx=\"5\" ry=\"9\" fill=\"#5a4034\"/><g class=\"fig-face\"><g class=\"brow brow-calm\"><path d=\"M131 82h12M157 82h12\" stroke=\"#2a1d17\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><g class=\"brow brow-angry\"><path d=\"M130 79l14 5M170 79l-14 5\" stroke=\"#1d130f\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g class=\"brow brow-sad\"><path d=\"M131 85l12-4M169 85l-12-4\" stroke=\"#2a1d17\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><ellipse cx=\"137\" cy=\"91\" rx=\"4\" ry=\"2.6\" fill=\"#1a110d\"/><ellipse cx=\"163\" cy=\"91\" rx=\"4\" ry=\"2.6\" fill=\"#1a110d\"/><path d=\"M150 94q-3 10 -1 13\" stroke=\"rgba(60,35,25,0.6)\" stroke-width=\"1.6\" fill=\"none\"/><path class=\"mouth mouth-calm\" d=\"M141 113h18\" stroke=\"#3a2018\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path class=\"mouth mouth-angry\" d=\"M140 115q10 -5 20 0\" stroke=\"#2a1410\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\"/><path class=\"mouth mouth-sad\" d=\"M141 116q9 -6 18 0\" stroke=\"#3a2018\" stroke-width=\"2.2\" fill=\"none\" stroke-linecap=\"round\"/><path class=\"mouth mouth-nervous\" d=\"M140 113q5 3 10 0t10 0\" stroke=\"#3a2018\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/></g><ellipse cx=\"150\" cy=\"90\" rx=\"31\" ry=\"37\" fill=\"url(#fShadow)\"/><path d=\"M117 86C114 52 134 44 152 44C172 44 188 54 184 86C180 70 172 62 164 60L160 70L150 60L140 70L134 62C126 66 120 74 117 86Z\" fill=\"#141010\"/><path d=\"M128 52l6 -8M150 46l2 -8M168 52l6 -7\" stroke=\"#141010\" stroke-width=\"4\" stroke-linecap=\"round\"/><path d=\"M132 102q4 3 8 0M160 102q4 3 8 0\" stroke=\"rgba(40,20,20,0.5)\" stroke-width=\"1.4\" fill=\"none\"/><path class=\"fig-sweat\" d=\"M178 72q4 7 0 10q-4 -3 0 -10z\" fill=\"rgba(200,230,255,0.85)\"/></g></g></svg>",
  deputy: "<svg viewBox=\"0 0 300 260\" preserveAspectRatio=\"xMidYMax meet\"><defs><linearGradient id=\"fsdp\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#c9a084\"/><stop offset=\"1\" stop-color=\"#3a2a22\"/></linearGradient><linearGradient id=\"fShadow\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0.25\" stop-color=\"rgba(0,0,0,0)\"/><stop offset=\"1\" stop-color=\"rgba(0,0,0,0.7)\"/></linearGradient></defs><g class=\"fig-body\"><rect x=\"136\" y=\"116\" width=\"28\" height=\"36\" fill=\"#5a4034\"/><path d=\"M30 260C34 190 88 158 150 155C212 158 266 190 270 260Z\" fill=\"#3a5a6e\"/><path d=\"M150 156L128 166L150 260L172 166Z\" fill=\"#8a3a2e\"/><path d=\"M132 170V258\" stroke=\"rgba(0,0,0,0.2)\" stroke-width=\"2\"/><path d=\"M140 170V258\" stroke=\"rgba(0,0,0,0.2)\" stroke-width=\"2\"/><path d=\"M148 170V258\" stroke=\"rgba(0,0,0,0.2)\" stroke-width=\"2\"/><path d=\"M156 170V258\" stroke=\"rgba(0,0,0,0.2)\" stroke-width=\"2\"/><path d=\"M164 170V258\" stroke=\"rgba(0,0,0,0.2)\" stroke-width=\"2\"/><path d=\"M62 260C64 210 96 182 124 170L132 260ZM238 260C236 210 204 182 176 170L168 260Z\" fill=\"#2e4656\"/><path d=\"M70 214h40M190 214h40M66 238h44M190 238h44\" stroke=\"rgba(255,255,255,0.08)\" stroke-width=\"3\"/><g class=\"fig-head\"><ellipse cx=\"150\" cy=\"90\" rx=\"31\" ry=\"37\" fill=\"url(#fsdp)\"/><ellipse cx=\"119\" cy=\"94\" rx=\"5\" ry=\"9\" fill=\"#7a5848\"/><ellipse cx=\"181\" cy=\"94\" rx=\"5\" ry=\"9\" fill=\"#5a4034\"/><g class=\"fig-face\"><g class=\"brow brow-calm\"><path d=\"M131 82h12M157 82h12\" stroke=\"#2a1d17\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><g class=\"brow brow-angry\"><path d=\"M130 79l14 5M170 79l-14 5\" stroke=\"#1d130f\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g class=\"brow brow-sad\"><path d=\"M131 85l12-4M169 85l-12-4\" stroke=\"#2a1d17\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><ellipse cx=\"137\" cy=\"91\" rx=\"4\" ry=\"2.6\" fill=\"#1a110d\"/><ellipse cx=\"163\" cy=\"91\" rx=\"4\" ry=\"2.6\" fill=\"#1a110d\"/><path d=\"M150 94q-3 10 -1 13\" stroke=\"rgba(60,35,25,0.6)\" stroke-width=\"1.6\" fill=\"none\"/><path class=\"mouth mouth-calm\" d=\"M141 113h18\" stroke=\"#3a2018\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path class=\"mouth mouth-angry\" d=\"M140 115q10 -5 20 0\" stroke=\"#2a1410\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\"/><path class=\"mouth mouth-sad\" d=\"M141 116q9 -6 18 0\" stroke=\"#3a2018\" stroke-width=\"2.2\" fill=\"none\" stroke-linecap=\"round\"/><path class=\"mouth mouth-nervous\" d=\"M140 113q5 3 10 0t10 0\" stroke=\"#3a2018\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/></g><ellipse cx=\"150\" cy=\"90\" rx=\"31\" ry=\"37\" fill=\"url(#fShadow)\"/><path d=\"M118 84C116 52 134 46 152 46C170 46 186 54 182 84C178 68 168 62 150 62C134 62 124 68 118 84Z\" fill=\"#6e6c68\"/><path d=\"M122 100q4 26 28 28q24 -2 28 -28q-8 10 -28 10q-20 0 -28 -10z\" fill=\"#5e5a54\"/><path d=\"M138 112q12 6 24 0\" stroke=\"#3a2a22\" stroke-width=\"2\" fill=\"none\"/><path class=\"fig-sweat\" d=\"M178 72q4 7 0 10q-4 -3 0 -10z\" fill=\"rgba(200,230,255,0.85)\"/></g></g></svg>",
  student: "<svg viewBox=\"0 0 300 260\" preserveAspectRatio=\"xMidYMax meet\"><defs><linearGradient id=\"fsst\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#e0bca4\"/><stop offset=\"1\" stop-color=\"#3a2a22\"/></linearGradient><linearGradient id=\"fShadow\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0.25\" stop-color=\"rgba(0,0,0,0)\"/><stop offset=\"1\" stop-color=\"rgba(0,0,0,0.7)\"/></linearGradient></defs><g class=\"fig-body\"><path d=\"M114 90C106 140 110 172 126 184C134 160 130 128 128 100ZM186 90C194 140 190 172 174 184C166 160 170 128 172 100Z\" fill=\"#120d0b\"/><rect x=\"136\" y=\"116\" width=\"28\" height=\"36\" fill=\"#5a4034\"/><path d=\"M30 260C34 190 88 158 150 155C212 158 266 190 270 260Z\" fill=\"#2c3a5c\"/><path d=\"M40 196Q150 186 260 196\" stroke=\"rgba(0,0,0,0.28)\" stroke-width=\"3\" fill=\"none\"/><path d=\"M40 216Q150 206 260 216\" stroke=\"rgba(0,0,0,0.28)\" stroke-width=\"3\" fill=\"none\"/><path d=\"M40 236Q150 226 260 236\" stroke=\"rgba(0,0,0,0.28)\" stroke-width=\"3\" fill=\"none\"/><path d=\"M40 256Q150 246 260 256\" stroke=\"rgba(0,0,0,0.28)\" stroke-width=\"3\" fill=\"none\"/><path d=\"M112 152Q150 176 188 152L192 176Q150 198 108 176Z\" fill=\"#b8423a\"/><path d=\"M168 170L176 214L160 212Z\" fill=\"#a8362e\"/><path d=\"M118 160h64M116 168h68\" stroke=\"rgba(0,0,0,0.18)\" stroke-width=\"2\"/><g class=\"fig-head\"><ellipse cx=\"150\" cy=\"90\" rx=\"31\" ry=\"37\" fill=\"url(#fsst)\"/><ellipse cx=\"119\" cy=\"94\" rx=\"5\" ry=\"9\" fill=\"#7a5848\"/><ellipse cx=\"181\" cy=\"94\" rx=\"5\" ry=\"9\" fill=\"#5a4034\"/><g class=\"fig-face\"><g class=\"brow brow-calm\"><path d=\"M131 82h12M157 82h12\" stroke=\"#2a1d17\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><g class=\"brow brow-angry\"><path d=\"M130 79l14 5M170 79l-14 5\" stroke=\"#1d130f\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g class=\"brow brow-sad\"><path d=\"M131 85l12-4M169 85l-12-4\" stroke=\"#2a1d17\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><ellipse cx=\"137\" cy=\"91\" rx=\"4\" ry=\"2.6\" fill=\"#1a110d\"/><ellipse cx=\"163\" cy=\"91\" rx=\"4\" ry=\"2.6\" fill=\"#1a110d\"/><path d=\"M150 94q-3 10 -1 13\" stroke=\"rgba(60,35,25,0.6)\" stroke-width=\"1.6\" fill=\"none\"/><path class=\"mouth mouth-calm\" d=\"M141 113h18\" stroke=\"#3a2018\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path class=\"mouth mouth-angry\" d=\"M140 115q10 -5 20 0\" stroke=\"#2a1410\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\"/><path class=\"mouth mouth-sad\" d=\"M141 116q9 -6 18 0\" stroke=\"#3a2018\" stroke-width=\"2.2\" fill=\"none\" stroke-linecap=\"round\"/><path class=\"mouth mouth-nervous\" d=\"M140 113q5 3 10 0t10 0\" stroke=\"#3a2018\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/></g><ellipse cx=\"150\" cy=\"90\" rx=\"31\" ry=\"37\" fill=\"url(#fShadow)\"/><path d=\"M116 100C110 56 132 46 152 46C174 46 192 58 184 100C182 76 170 60 148 60C138 70 126 78 116 100Z\" fill=\"#160f0c\"/><path d=\"M134 52C146 48 162 50 172 56\" stroke=\"rgba(255,220,200,0.18)\" stroke-width=\"2\" fill=\"none\"/><path class=\"fig-sweat\" d=\"M178 72q4 7 0 10q-4 -3 0 -10z\" fill=\"rgba(200,230,255,0.85)\"/></g></g></svg>",
  youtuber: "<svg viewBox=\"0 0 300 260\" preserveAspectRatio=\"xMidYMax meet\"><defs><linearGradient id=\"fsyt\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#d2a88c\"/><stop offset=\"1\" stop-color=\"#3a2a22\"/></linearGradient><linearGradient id=\"fShadow\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0.25\" stop-color=\"rgba(0,0,0,0)\"/><stop offset=\"1\" stop-color=\"rgba(0,0,0,0.7)\"/></linearGradient></defs><g class=\"fig-body\"><rect x=\"136\" y=\"116\" width=\"28\" height=\"36\" fill=\"#5a4034\"/><path d=\"M30 260C34 190 88 158 150 155C212 158 266 190 270 260Z\" fill=\"#d9ff3a\"/><path d=\"M40 198Q150 188 260 198\" stroke=\"rgba(0,0,0,0.2)\" stroke-width=\"3\" fill=\"none\"/><path d=\"M40 218Q150 208 260 218\" stroke=\"rgba(0,0,0,0.2)\" stroke-width=\"3\" fill=\"none\"/><path d=\"M40 238Q150 228 260 238\" stroke=\"rgba(0,0,0,0.2)\" stroke-width=\"3\" fill=\"none\"/><path d=\"M40 258Q150 248 260 258\" stroke=\"rgba(0,0,0,0.2)\" stroke-width=\"3\" fill=\"none\"/><path d=\"M150 156L136 166L150 200L164 166Z\" fill=\"#222\"/><rect x=\"146\" y=\"166\" width=\"8\" height=\"90\" fill=\"#bfc2c6\"/><g class=\"fig-head\"><ellipse cx=\"150\" cy=\"90\" rx=\"31\" ry=\"37\" fill=\"url(#fsyt)\"/><ellipse cx=\"119\" cy=\"94\" rx=\"5\" ry=\"9\" fill=\"#7a5848\"/><ellipse cx=\"181\" cy=\"94\" rx=\"5\" ry=\"9\" fill=\"#5a4034\"/><g class=\"fig-face\"><g class=\"brow brow-calm\"><path d=\"M131 82h12M157 82h12\" stroke=\"#2a1d17\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><g class=\"brow brow-angry\"><path d=\"M130 79l14 5M170 79l-14 5\" stroke=\"#1d130f\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g class=\"brow brow-sad\"><path d=\"M131 85l12-4M169 85l-12-4\" stroke=\"#2a1d17\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><ellipse cx=\"137\" cy=\"91\" rx=\"4\" ry=\"2.6\" fill=\"#1a110d\"/><ellipse cx=\"163\" cy=\"91\" rx=\"4\" ry=\"2.6\" fill=\"#1a110d\"/><path d=\"M150 94q-3 10 -1 13\" stroke=\"rgba(60,35,25,0.6)\" stroke-width=\"1.6\" fill=\"none\"/><path class=\"mouth mouth-calm\" d=\"M141 113h18\" stroke=\"#3a2018\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path class=\"mouth mouth-angry\" d=\"M140 115q10 -5 20 0\" stroke=\"#2a1410\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\"/><path class=\"mouth mouth-sad\" d=\"M141 116q9 -6 18 0\" stroke=\"#3a2018\" stroke-width=\"2.2\" fill=\"none\" stroke-linecap=\"round\"/><path class=\"mouth mouth-nervous\" d=\"M140 113q5 3 10 0t10 0\" stroke=\"#3a2018\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/></g><ellipse cx=\"150\" cy=\"90\" rx=\"31\" ry=\"37\" fill=\"url(#fShadow)\"/><path d=\"M117 80C116 50 134 42 151 42C170 42 186 50 184 80C176 70 164 66 150 66C136 66 124 70 117 80Z\" fill=\"#111\"/><path d=\"M168 52Q196 54 200 66Q186 64 176 62Z\" fill=\"#111\"/><circle cx=\"151\" cy=\"44\" r=\"4\" fill=\"#e8b923\"/><path d=\"M116 92Q150 40 184 92\" stroke=\"#1a1a1a\" stroke-width=\"5\" fill=\"none\"/><rect x=\"110\" y=\"86\" width=\"12\" height=\"18\" rx=\"5\" fill=\"#1a1a1a\"/><rect x=\"178\" y=\"86\" width=\"12\" height=\"18\" rx=\"5\" fill=\"#1a1a1a\"/><path d=\"M118 102Q122 120 140 116\" stroke=\"#1a1a1a\" stroke-width=\"2.5\" fill=\"none\"/><circle cx=\"141\" cy=\"116\" r=\"3.5\" fill=\"#333\"/><path class=\"fig-sweat\" d=\"M178 72q4 7 0 10q-4 -3 0 -10z\" fill=\"rgba(200,230,255,0.85)\"/></g></g></svg>",
  sponsor: "<svg viewBox=\"0 0 300 260\" preserveAspectRatio=\"xMidYMax meet\"><defs><linearGradient id=\"fssp\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#c69a7e\"/><stop offset=\"1\" stop-color=\"#3a2a22\"/></linearGradient><linearGradient id=\"fShadow\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0.25\" stop-color=\"rgba(0,0,0,0)\"/><stop offset=\"1\" stop-color=\"rgba(0,0,0,0.7)\"/></linearGradient></defs><g class=\"fig-body\"><rect x=\"136\" y=\"116\" width=\"28\" height=\"36\" fill=\"#5a4034\"/><path d=\"M30 260C34 190 88 158 150 155C212 158 266 190 270 260Z\" fill=\"#a87a4a\"/><path d=\"M150 156L122 166L150 250L178 166Z\" fill=\"#1c2033\"/><path d=\"M150 158L132 166L150 220L168 166Z\" fill=\"#e9e6dc\"/><path d=\"M146 166h8l3 8l-7 44l-7 -44z\" fill=\"#7a1a22\"/><path d=\"M150 158L112 172L128 260M150 158L188 172L172 260\" stroke=\"rgba(0,0,0,0.3)\" stroke-width=\"4\" fill=\"none\"/><g class=\"fig-head\"><ellipse cx=\"150\" cy=\"90\" rx=\"31\" ry=\"37\" fill=\"url(#fssp)\"/><ellipse cx=\"119\" cy=\"94\" rx=\"5\" ry=\"9\" fill=\"#7a5848\"/><ellipse cx=\"181\" cy=\"94\" rx=\"5\" ry=\"9\" fill=\"#5a4034\"/><g class=\"fig-face\"><g class=\"brow brow-calm\"><path d=\"M131 82h12M157 82h12\" stroke=\"#2a1d17\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><g class=\"brow brow-angry\"><path d=\"M130 79l14 5M170 79l-14 5\" stroke=\"#1d130f\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g class=\"brow brow-sad\"><path d=\"M131 85l12-4M169 85l-12-4\" stroke=\"#2a1d17\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><ellipse cx=\"137\" cy=\"91\" rx=\"4\" ry=\"2.6\" fill=\"#1a110d\"/><ellipse cx=\"163\" cy=\"91\" rx=\"4\" ry=\"2.6\" fill=\"#1a110d\"/><path d=\"M150 94q-3 10 -1 13\" stroke=\"rgba(60,35,25,0.6)\" stroke-width=\"1.6\" fill=\"none\"/><path class=\"mouth mouth-calm\" d=\"M141 113h18\" stroke=\"#3a2018\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path class=\"mouth mouth-angry\" d=\"M140 115q10 -5 20 0\" stroke=\"#2a1410\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\"/><path class=\"mouth mouth-sad\" d=\"M141 116q9 -6 18 0\" stroke=\"#3a2018\" stroke-width=\"2.2\" fill=\"none\" stroke-linecap=\"round\"/><path class=\"mouth mouth-nervous\" d=\"M140 113q5 3 10 0t10 0\" stroke=\"#3a2018\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/></g><ellipse cx=\"150\" cy=\"90\" rx=\"31\" ry=\"37\" fill=\"url(#fShadow)\"/><path d=\"M119 82C118 52 136 46 152 46C170 46 183 56 181 84C176 66 166 60 150 60C134 60 124 68 119 82Z\" fill=\"#a9a6a0\"/><path d=\"M128 58C140 52 160 52 172 60\" stroke=\"rgba(255,255,255,0.35)\" stroke-width=\"2\" fill=\"none\"/><g stroke=\"#c9a24a\" stroke-width=\"1.6\" fill=\"rgba(200,220,235,0.1)\"><rect x=\"128\" y=\"85\" width=\"18\" height=\"11\" rx=\"2\"/><rect x=\"154\" y=\"85\" width=\"18\" height=\"11\" rx=\"2\"/><path d=\"M146 90h8\" fill=\"none\"/></g><path class=\"fig-sweat\" d=\"M178 72q4 7 0 10q-4 -3 0 -10z\" fill=\"rgba(200,230,255,0.85)\"/></g></g></svg>",
  caretaker: "<svg viewBox=\"0 0 300 260\" preserveAspectRatio=\"xMidYMax meet\"><defs><linearGradient id=\"fsct\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#c79a7c\"/><stop offset=\"1\" stop-color=\"#3a2a22\"/></linearGradient><linearGradient id=\"fShadow\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0.25\" stop-color=\"rgba(0,0,0,0)\"/><stop offset=\"1\" stop-color=\"rgba(0,0,0,0.7)\"/></linearGradient></defs><g class=\"fig-body\"><g fill=\"#8f8a84\"><circle cx=\"186.0\" cy=\"80.0\" r=\"11\"/><circle cx=\"184.3921136085218\" cy=\"69.95231297351445\" r=\"11\"/><circle cx=\"179.71208213674842\" cy=\"60.80215590456879\" r=\"11\"/><circle cx=\"172.37795885774392\" cy=\"53.36688507266557\" r=\"11\"/><circle cx=\"163.04487916116025\" cy=\"48.31067107711431\" r=\"11\"/><circle cx=\"152.5465392600373\" cy=\"46.08517045546215\" r=\"11\"/><circle cx=\"141.82072459104887\" cy=\"46.88918055014136\" r=\"11\"/><circle cx=\"131.82554023440514\" cy=\"50.65088153393829\" r=\"11\"/><circle cx=\"123.45382624051516\" cy=\"57.03425186126086\" r=\"11\"/><circle cx=\"117.4534028873858\" cy=\"65.46908407204978\" r=\"11\"/><circle cx=\"114.36027012238397\" cy=\"75.20191972596452\" r=\"11\"/></g><rect x=\"136\" y=\"116\" width=\"28\" height=\"36\" fill=\"#5a4034\"/><path d=\"M30 260C34 190 88 158 150 155C212 158 266 190 270 260Z\" fill=\"#6a5a4a\"/><path d=\"M62 260C64 210 96 182 124 170L134 260ZM238 260C236 210 204 182 176 170L166 260Z\" fill=\"#2a4a3a\"/><path d=\"M84 260L100 182M216 260L200 182\" stroke=\"#e8f05a\" stroke-width=\"6\"/><path d=\"M84 260L100 182M216 260L200 182\" stroke=\"rgba(255,255,255,0.5)\" stroke-width=\"1.5\"/><path d=\"M150 156L134 166L150 210L166 166Z\" fill=\"#c9b9a2\"/><g class=\"fig-head\"><ellipse cx=\"150\" cy=\"90\" rx=\"31\" ry=\"37\" fill=\"url(#fsct)\"/><ellipse cx=\"119\" cy=\"94\" rx=\"5\" ry=\"9\" fill=\"#7a5848\"/><ellipse cx=\"181\" cy=\"94\" rx=\"5\" ry=\"9\" fill=\"#5a4034\"/><g class=\"fig-face\"><g class=\"brow brow-calm\"><path d=\"M131 82h12M157 82h12\" stroke=\"#2a1d17\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><g class=\"brow brow-angry\"><path d=\"M130 79l14 5M170 79l-14 5\" stroke=\"#1d130f\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g class=\"brow brow-sad\"><path d=\"M131 85l12-4M169 85l-12-4\" stroke=\"#2a1d17\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><ellipse cx=\"137\" cy=\"91\" rx=\"4\" ry=\"2.6\" fill=\"#1a110d\"/><ellipse cx=\"163\" cy=\"91\" rx=\"4\" ry=\"2.6\" fill=\"#1a110d\"/><path d=\"M150 94q-3 10 -1 13\" stroke=\"rgba(60,35,25,0.6)\" stroke-width=\"1.6\" fill=\"none\"/><path class=\"mouth mouth-calm\" d=\"M141 113h18\" stroke=\"#3a2018\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path class=\"mouth mouth-angry\" d=\"M140 115q10 -5 20 0\" stroke=\"#2a1410\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\"/><path class=\"mouth mouth-sad\" d=\"M141 116q9 -6 18 0\" stroke=\"#3a2018\" stroke-width=\"2.2\" fill=\"none\" stroke-linecap=\"round\"/><path class=\"mouth mouth-nervous\" d=\"M140 113q5 3 10 0t10 0\" stroke=\"#3a2018\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/></g><ellipse cx=\"150\" cy=\"90\" rx=\"31\" ry=\"37\" fill=\"url(#fShadow)\"/><g fill=\"#9b968f\"><circle cx=\"126\" cy=\"58\" r=\"9\"/><circle cx=\"138\" cy=\"62\" r=\"9\"/><circle cx=\"150\" cy=\"58\" r=\"9\"/><circle cx=\"162\" cy=\"62\" r=\"9\"/><circle cx=\"174\" cy=\"58\" r=\"9\"/></g><path class=\"fig-sweat\" d=\"M178 72q4 7 0 10q-4 -3 0 -10z\" fill=\"rgba(200,230,255,0.85)\"/></g></g></svg>",
  president: "<svg viewBox=\"0 0 300 260\" preserveAspectRatio=\"xMidYMax meet\"><defs><linearGradient id=\"fspr\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#e2bea6\"/><stop offset=\"1\" stop-color=\"#3a2a22\"/></linearGradient><linearGradient id=\"fShadow\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0.25\" stop-color=\"rgba(0,0,0,0)\"/><stop offset=\"1\" stop-color=\"rgba(0,0,0,0.7)\"/></linearGradient></defs><g class=\"fig-body\"><path d=\"M114 92C110 118 114 130 124 132L128 98ZM186 92C190 118 186 130 176 132L172 98Z\" fill=\"#120d0b\"/><rect x=\"136\" y=\"116\" width=\"28\" height=\"36\" fill=\"#5a4034\"/><path d=\"M30 260C34 190 88 158 150 155C212 158 266 190 270 260Z\" fill=\"#1e2a48\"/><path d=\"M150 156L128 166L150 230L172 166Z\" fill=\"#f2f2f2\"/><path d=\"M146 166h8l3 8l-7 40l-7 -40z\" fill=\"#8a1a2a\"/><path d=\"M150 158L118 170L134 260M150 158L182 170L166 260\" stroke=\"rgba(0,0,0,0.35)\" stroke-width=\"3\" fill=\"none\"/><rect x=\"52\" y=\"206\" width=\"44\" height=\"20\" rx=\"3\" fill=\"#e8b923\" transform=\"rotate(-8 74 216)\"/><text x=\"74\" y=\"220\" font-family=\"sans-serif\" font-size=\"9\" font-weight=\"900\" fill=\"#111\" text-anchor=\"middle\" transform=\"rotate(-8 74 216)\">학생회</text><g class=\"fig-head\"><ellipse cx=\"150\" cy=\"90\" rx=\"31\" ry=\"37\" fill=\"url(#fspr)\"/><ellipse cx=\"119\" cy=\"94\" rx=\"5\" ry=\"9\" fill=\"#7a5848\"/><ellipse cx=\"181\" cy=\"94\" rx=\"5\" ry=\"9\" fill=\"#5a4034\"/><g class=\"fig-face\"><g class=\"brow brow-calm\"><path d=\"M131 82h12M157 82h12\" stroke=\"#2a1d17\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><g class=\"brow brow-angry\"><path d=\"M130 79l14 5M170 79l-14 5\" stroke=\"#1d130f\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g class=\"brow brow-sad\"><path d=\"M131 85l12-4M169 85l-12-4\" stroke=\"#2a1d17\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><ellipse cx=\"137\" cy=\"91\" rx=\"4\" ry=\"2.6\" fill=\"#1a110d\"/><ellipse cx=\"163\" cy=\"91\" rx=\"4\" ry=\"2.6\" fill=\"#1a110d\"/><path d=\"M150 94q-3 10 -1 13\" stroke=\"rgba(60,35,25,0.6)\" stroke-width=\"1.6\" fill=\"none\"/><path class=\"mouth mouth-calm\" d=\"M141 113h18\" stroke=\"#3a2018\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path class=\"mouth mouth-angry\" d=\"M140 115q10 -5 20 0\" stroke=\"#2a1410\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\"/><path class=\"mouth mouth-sad\" d=\"M141 116q9 -6 18 0\" stroke=\"#3a2018\" stroke-width=\"2.2\" fill=\"none\" stroke-linecap=\"round\"/><path class=\"mouth mouth-nervous\" d=\"M140 113q5 3 10 0t10 0\" stroke=\"#3a2018\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/></g><ellipse cx=\"150\" cy=\"90\" rx=\"31\" ry=\"37\" fill=\"url(#fShadow)\"/><path d=\"M116 98C110 56 132 46 152 46C174 46 192 58 184 98C182 74 170 60 150 60L148 70C136 72 124 80 116 98Z\" fill=\"#160f0c\"/><rect x=\"164\" y=\"64\" width=\"12\" height=\"4\" rx=\"2\" fill=\"#e8b923\"/><path class=\"fig-sweat\" d=\"M178 72q4 7 0 10q-4 -3 0 -10z\" fill=\"rgba(200,230,255,0.85)\"/></g></g></svg>",
  drummer: "<svg viewBox=\"0 0 300 260\" preserveAspectRatio=\"xMidYMax meet\"><defs><linearGradient id=\"fsdr\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#d8af92\"/><stop offset=\"1\" stop-color=\"#3a2a22\"/></linearGradient><linearGradient id=\"fShadow\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0.25\" stop-color=\"rgba(0,0,0,0)\"/><stop offset=\"1\" stop-color=\"rgba(0,0,0,0.7)\"/></linearGradient></defs><g class=\"fig-body\"><rect x=\"136\" y=\"116\" width=\"28\" height=\"36\" fill=\"#5a4034\"/><path d=\"M30 260C34 190 88 158 150 155C212 158 266 190 270 260Z\" fill=\"#3a3f46\"/><path d=\"M150 156L130 166L150 260L170 166Z\" fill=\"#f2f2f2\"/><path d=\"M144 166L150 178L156 166\" stroke=\"#ccc\" stroke-width=\"2\" fill=\"none\"/><path d=\"M128 160C120 190 120 230 124 260M172 160C180 190 180 230 176 260\" stroke=\"#2a2e34\" stroke-width=\"10\" fill=\"none\"/><path d=\"M136 162L120 214M164 162L180 214\" stroke=\"#c9a36a\" stroke-width=\"4\"/><g class=\"fig-head\"><ellipse cx=\"150\" cy=\"90\" rx=\"31\" ry=\"37\" fill=\"url(#fsdr)\"/><ellipse cx=\"119\" cy=\"94\" rx=\"5\" ry=\"9\" fill=\"#7a5848\"/><ellipse cx=\"181\" cy=\"94\" rx=\"5\" ry=\"9\" fill=\"#5a4034\"/><g class=\"fig-face\"><g class=\"brow brow-calm\"><path d=\"M131 82h12M157 82h12\" stroke=\"#2a1d17\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><g class=\"brow brow-angry\"><path d=\"M130 79l14 5M170 79l-14 5\" stroke=\"#1d130f\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g class=\"brow brow-sad\"><path d=\"M131 85l12-4M169 85l-12-4\" stroke=\"#2a1d17\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><ellipse cx=\"137\" cy=\"91\" rx=\"4\" ry=\"2.6\" fill=\"#1a110d\"/><ellipse cx=\"163\" cy=\"91\" rx=\"4\" ry=\"2.6\" fill=\"#1a110d\"/><path d=\"M150 94q-3 10 -1 13\" stroke=\"rgba(60,35,25,0.6)\" stroke-width=\"1.6\" fill=\"none\"/><path class=\"mouth mouth-calm\" d=\"M141 113h18\" stroke=\"#3a2018\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path class=\"mouth mouth-angry\" d=\"M140 115q10 -5 20 0\" stroke=\"#2a1410\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\"/><path class=\"mouth mouth-sad\" d=\"M141 116q9 -6 18 0\" stroke=\"#3a2018\" stroke-width=\"2.2\" fill=\"none\" stroke-linecap=\"round\"/><path class=\"mouth mouth-nervous\" d=\"M140 113q5 3 10 0t10 0\" stroke=\"#3a2018\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/></g><ellipse cx=\"150\" cy=\"90\" rx=\"31\" ry=\"37\" fill=\"url(#fShadow)\"/><path d=\"M117 84C114 52 134 44 152 44C172 44 188 54 184 86C178 72 170 66 160 64L156 72L146 62L136 72L130 64C124 68 120 76 117 84Z\" fill=\"#1a120e\"/><path d=\"M118 74Q150 62 183 74\" stroke=\"#d94a3a\" stroke-width=\"6\" fill=\"none\"/><path class=\"fig-sweat\" d=\"M178 72q4 7 0 10q-4 -3 0 -10z\" fill=\"rgba(200,230,255,0.85)\"/></g></g></svg>",
  teacher: "<svg viewBox=\"0 0 300 260\" preserveAspectRatio=\"xMidYMax meet\"><defs><linearGradient id=\"fstc\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#dcb59c\"/><stop offset=\"1\" stop-color=\"#3a2a22\"/></linearGradient><linearGradient id=\"fShadow\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0.25\" stop-color=\"rgba(0,0,0,0)\"/><stop offset=\"1\" stop-color=\"rgba(0,0,0,0.7)\"/></linearGradient></defs><g class=\"fig-body\"><circle cx=\"150\" cy=\"52\" r=\"14\" fill=\"#2a1a12\"/><rect x=\"136\" y=\"116\" width=\"28\" height=\"36\" fill=\"#5a4034\"/><path d=\"M30 260C34 190 88 158 150 155C212 158 266 190 270 260Z\" fill=\"#7a5a6e\"/><path d=\"M150 156L126 166L150 230L174 166Z\" fill=\"#efe6d6\"/><path d=\"M150 158L120 170L136 260M150 158L180 170L164 260\" stroke=\"rgba(0,0,0,0.25)\" stroke-width=\"3\" fill=\"none\"/><rect x=\"186\" y=\"196\" width=\"34\" height=\"14\" rx=\"2\" fill=\"#f4efe1\"/><text x=\"203\" y=\"206\" font-family=\"sans-serif\" font-size=\"7\" fill=\"#333\" text-anchor=\"middle\">오혜린</text><g class=\"fig-head\"><ellipse cx=\"150\" cy=\"90\" rx=\"31\" ry=\"37\" fill=\"url(#fstc)\"/><ellipse cx=\"119\" cy=\"94\" rx=\"5\" ry=\"9\" fill=\"#7a5848\"/><ellipse cx=\"181\" cy=\"94\" rx=\"5\" ry=\"9\" fill=\"#5a4034\"/><g class=\"fig-face\"><g class=\"brow brow-calm\"><path d=\"M131 82h12M157 82h12\" stroke=\"#2a1d17\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><g class=\"brow brow-angry\"><path d=\"M130 79l14 5M170 79l-14 5\" stroke=\"#1d130f\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g class=\"brow brow-sad\"><path d=\"M131 85l12-4M169 85l-12-4\" stroke=\"#2a1d17\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><ellipse cx=\"137\" cy=\"91\" rx=\"4\" ry=\"2.6\" fill=\"#1a110d\"/><ellipse cx=\"163\" cy=\"91\" rx=\"4\" ry=\"2.6\" fill=\"#1a110d\"/><path d=\"M150 94q-3 10 -1 13\" stroke=\"rgba(60,35,25,0.6)\" stroke-width=\"1.6\" fill=\"none\"/><path class=\"mouth mouth-calm\" d=\"M141 113h18\" stroke=\"#3a2018\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path class=\"mouth mouth-angry\" d=\"M140 115q10 -5 20 0\" stroke=\"#2a1410\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\"/><path class=\"mouth mouth-sad\" d=\"M141 116q9 -6 18 0\" stroke=\"#3a2018\" stroke-width=\"2.2\" fill=\"none\" stroke-linecap=\"round\"/><path class=\"mouth mouth-nervous\" d=\"M140 113q5 3 10 0t10 0\" stroke=\"#3a2018\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/></g><ellipse cx=\"150\" cy=\"90\" rx=\"31\" ry=\"37\" fill=\"url(#fShadow)\"/><path d=\"M118 94C112 56 134 48 150 48C168 48 190 56 182 94C180 72 170 62 150 62C134 66 122 74 118 94Z\" fill=\"#2e1d14\"/><g stroke=\"#5a3a2a\" stroke-width=\"1.8\" fill=\"rgba(200,220,235,0.12)\"><circle cx=\"137\" cy=\"91\" r=\"8\"/><circle cx=\"163\" cy=\"91\" r=\"8\"/><path d=\"M145 91h10\" fill=\"none\"/></g><path class=\"fig-sweat\" d=\"M178 72q4 7 0 10q-4 -3 0 -10z\" fill=\"rgba(200,230,255,0.85)\"/></g></g></svg>",
  guard: "<svg viewBox=\"0 0 300 260\" preserveAspectRatio=\"xMidYMax meet\"><defs><linearGradient id=\"fsgd\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#c4977a\"/><stop offset=\"1\" stop-color=\"#3a2a22\"/></linearGradient><linearGradient id=\"fShadow\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0.25\" stop-color=\"rgba(0,0,0,0)\"/><stop offset=\"1\" stop-color=\"rgba(0,0,0,0.7)\"/></linearGradient></defs><g class=\"fig-body\"><rect x=\"136\" y=\"116\" width=\"28\" height=\"36\" fill=\"#5a4034\"/><path d=\"M30 260C34 190 88 158 150 155C212 158 266 190 270 260Z\" fill=\"#24304e\"/><path d=\"M150 156L134 166L150 210L166 166Z\" fill=\"#9aa8c2\"/><rect x=\"70\" y=\"196\" width=\"40\" height=\"12\" rx=\"2\" fill=\"#c9a24a\"/><rect x=\"190\" y=\"196\" width=\"40\" height=\"12\" rx=\"2\" fill=\"#c9a24a\"/><rect x=\"196\" y=\"214\" width=\"16\" height=\"30\" rx=\"3\" fill=\"#111\"/><rect x=\"202\" y=\"204\" width=\"3\" height=\"12\" fill=\"#111\"/><g class=\"fig-head\"><ellipse cx=\"150\" cy=\"90\" rx=\"31\" ry=\"37\" fill=\"url(#fsgd)\"/><ellipse cx=\"119\" cy=\"94\" rx=\"5\" ry=\"9\" fill=\"#7a5848\"/><ellipse cx=\"181\" cy=\"94\" rx=\"5\" ry=\"9\" fill=\"#5a4034\"/><g class=\"fig-face\"><g class=\"brow brow-calm\"><path d=\"M131 82h12M157 82h12\" stroke=\"#2a1d17\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><g class=\"brow brow-angry\"><path d=\"M130 79l14 5M170 79l-14 5\" stroke=\"#1d130f\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g class=\"brow brow-sad\"><path d=\"M131 85l12-4M169 85l-12-4\" stroke=\"#2a1d17\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><ellipse cx=\"137\" cy=\"91\" rx=\"4\" ry=\"2.6\" fill=\"#1a110d\"/><ellipse cx=\"163\" cy=\"91\" rx=\"4\" ry=\"2.6\" fill=\"#1a110d\"/><path d=\"M150 94q-3 10 -1 13\" stroke=\"rgba(60,35,25,0.6)\" stroke-width=\"1.6\" fill=\"none\"/><path class=\"mouth mouth-calm\" d=\"M141 113h18\" stroke=\"#3a2018\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path class=\"mouth mouth-angry\" d=\"M140 115q10 -5 20 0\" stroke=\"#2a1410\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\"/><path class=\"mouth mouth-sad\" d=\"M141 116q9 -6 18 0\" stroke=\"#3a2018\" stroke-width=\"2.2\" fill=\"none\" stroke-linecap=\"round\"/><path class=\"mouth mouth-nervous\" d=\"M140 113q5 3 10 0t10 0\" stroke=\"#3a2018\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/></g><ellipse cx=\"150\" cy=\"90\" rx=\"31\" ry=\"37\" fill=\"url(#fShadow)\"/><path d=\"M114 72Q150 30 186 72L188 80H112Z\" fill=\"#1e2a48\"/><rect x=\"108\" y=\"76\" width=\"84\" height=\"8\" rx=\"3\" fill=\"#121a30\"/><rect x=\"142\" y=\"54\" width=\"16\" height=\"10\" rx=\"2\" fill=\"#c9a24a\"/><path d=\"M128 104q22 12 44 0\" stroke=\"rgba(60,40,30,0.35)\" stroke-width=\"4\" fill=\"none\"/><path class=\"fig-sweat\" d=\"M178 72q4 7 0 10q-4 -3 0 -10z\" fill=\"rgba(200,230,255,0.85)\"/></g></g></svg>",
  souschef: "<svg viewBox=\"0 0 300 260\" preserveAspectRatio=\"xMidYMax meet\"><defs><linearGradient id=\"fssc2\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#dab49a\"/><stop offset=\"1\" stop-color=\"#3a2a22\"/></linearGradient><linearGradient id=\"fShadow\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0.25\" stop-color=\"rgba(0,0,0,0)\"/><stop offset=\"1\" stop-color=\"rgba(0,0,0,0.7)\"/></linearGradient></defs><g class=\"fig-body\"><circle cx=\"168\" cy=\"60\" r=\"12\" fill=\"#1a120e\"/><rect x=\"136\" y=\"116\" width=\"28\" height=\"36\" fill=\"#5a4034\"/><path d=\"M30 260C34 190 88 158 150 155C212 158 266 190 270 260Z\" fill=\"#f2f0ea\"/><path d=\"M150 158L118 168L130 260\" stroke=\"rgba(0,0,0,0.15)\" stroke-width=\"3\" fill=\"none\"/><circle cx=\"134\" cy=\"186\" r=\"3.2\" fill=\"#2a2a2e\"/><circle cx=\"134\" cy=\"210\" r=\"3.2\" fill=\"#2a2a2e\"/><circle cx=\"134\" cy=\"234\" r=\"3.2\" fill=\"#2a2a2e\"/><circle cx=\"166\" cy=\"186\" r=\"3.2\" fill=\"#2a2a2e\"/><circle cx=\"166\" cy=\"210\" r=\"3.2\" fill=\"#2a2a2e\"/><circle cx=\"166\" cy=\"234\" r=\"3.2\" fill=\"#2a2a2e\"/><path d=\"M126 156Q150 166 174 156\" stroke=\"#d8d4c8\" stroke-width=\"6\" fill=\"none\"/><g class=\"fig-head\"><ellipse cx=\"150\" cy=\"90\" rx=\"31\" ry=\"37\" fill=\"url(#fssc2)\"/><ellipse cx=\"119\" cy=\"94\" rx=\"5\" ry=\"9\" fill=\"#7a5848\"/><ellipse cx=\"181\" cy=\"94\" rx=\"5\" ry=\"9\" fill=\"#5a4034\"/><g class=\"fig-face\"><g class=\"brow brow-calm\"><path d=\"M131 82h12M157 82h12\" stroke=\"#2a1d17\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><g class=\"brow brow-angry\"><path d=\"M130 79l14 5M170 79l-14 5\" stroke=\"#1d130f\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g class=\"brow brow-sad\"><path d=\"M131 85l12-4M169 85l-12-4\" stroke=\"#2a1d17\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><ellipse cx=\"137\" cy=\"91\" rx=\"4\" ry=\"2.6\" fill=\"#1a110d\"/><ellipse cx=\"163\" cy=\"91\" rx=\"4\" ry=\"2.6\" fill=\"#1a110d\"/><path d=\"M150 94q-3 10 -1 13\" stroke=\"rgba(60,35,25,0.6)\" stroke-width=\"1.6\" fill=\"none\"/><path class=\"mouth mouth-calm\" d=\"M141 113h18\" stroke=\"#3a2018\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path class=\"mouth mouth-angry\" d=\"M140 115q10 -5 20 0\" stroke=\"#2a1410\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\"/><path class=\"mouth mouth-sad\" d=\"M141 116q9 -6 18 0\" stroke=\"#3a2018\" stroke-width=\"2.2\" fill=\"none\" stroke-linecap=\"round\"/><path class=\"mouth mouth-nervous\" d=\"M140 113q5 3 10 0t10 0\" stroke=\"#3a2018\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/></g><ellipse cx=\"150\" cy=\"90\" rx=\"31\" ry=\"37\" fill=\"url(#fShadow)\"/><path d=\"M117 90C112 56 134 46 152 46C172 46 190 56 183 90C180 74 170 66 150 66C134 66 122 74 117 90Z\" fill=\"#1d1511\"/><path d=\"M114 74Q150 44 186 74L186 64Q150 36 114 64Z\" fill=\"#2a2a2e\"/><path class=\"fig-sweat\" d=\"M178 72q4 7 0 10q-4 -3 0 -10z\" fill=\"rgba(200,230,255,0.85)\"/></g></g></svg>",
  sommelier: "<svg viewBox=\"0 0 300 260\" preserveAspectRatio=\"xMidYMax meet\"><defs><linearGradient id=\"fssm\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#d2a88c\"/><stop offset=\"1\" stop-color=\"#3a2a22\"/></linearGradient><linearGradient id=\"fShadow\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0.25\" stop-color=\"rgba(0,0,0,0)\"/><stop offset=\"1\" stop-color=\"rgba(0,0,0,0.7)\"/></linearGradient></defs><g class=\"fig-body\"><rect x=\"136\" y=\"116\" width=\"28\" height=\"36\" fill=\"#5a4034\"/><path d=\"M30 260C34 190 88 158 150 155C212 158 266 190 270 260Z\" fill=\"#f2f2f2\"/><path d=\"M70 260C72 210 104 178 128 168L150 196L172 168C196 178 228 210 230 260Z\" fill=\"#141416\"/><path d=\"M146 166h8l3 8l-7 44l-7 -44z\" fill=\"#5a1a2a\"/><path d=\"M128 168Q150 214 172 168\" stroke=\"#c9ccd1\" stroke-width=\"1.6\" fill=\"none\"/><ellipse cx=\"150\" cy=\"214\" rx=\"10\" ry=\"6\" fill=\"#d8dde2\" stroke=\"#8a9198\"/><g class=\"fig-head\"><ellipse cx=\"150\" cy=\"90\" rx=\"31\" ry=\"37\" fill=\"url(#fssm)\"/><ellipse cx=\"119\" cy=\"94\" rx=\"5\" ry=\"9\" fill=\"#7a5848\"/><ellipse cx=\"181\" cy=\"94\" rx=\"5\" ry=\"9\" fill=\"#5a4034\"/><g class=\"fig-face\"><g class=\"brow brow-calm\"><path d=\"M131 82h12M157 82h12\" stroke=\"#2a1d17\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><g class=\"brow brow-angry\"><path d=\"M130 79l14 5M170 79l-14 5\" stroke=\"#1d130f\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g class=\"brow brow-sad\"><path d=\"M131 85l12-4M169 85l-12-4\" stroke=\"#2a1d17\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><ellipse cx=\"137\" cy=\"91\" rx=\"4\" ry=\"2.6\" fill=\"#1a110d\"/><ellipse cx=\"163\" cy=\"91\" rx=\"4\" ry=\"2.6\" fill=\"#1a110d\"/><path d=\"M150 94q-3 10 -1 13\" stroke=\"rgba(60,35,25,0.6)\" stroke-width=\"1.6\" fill=\"none\"/><path class=\"mouth mouth-calm\" d=\"M141 113h18\" stroke=\"#3a2018\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path class=\"mouth mouth-angry\" d=\"M140 115q10 -5 20 0\" stroke=\"#2a1410\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\"/><path class=\"mouth mouth-sad\" d=\"M141 116q9 -6 18 0\" stroke=\"#3a2018\" stroke-width=\"2.2\" fill=\"none\" stroke-linecap=\"round\"/><path class=\"mouth mouth-nervous\" d=\"M140 113q5 3 10 0t10 0\" stroke=\"#3a2018\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/></g><ellipse cx=\"150\" cy=\"90\" rx=\"31\" ry=\"37\" fill=\"url(#fShadow)\"/><path d=\"M118 84C116 52 134 44 152 44C172 44 186 54 182 84C178 66 168 58 146 58C140 64 126 70 118 84Z\" fill=\"#1a1412\"/><path d=\"M146 46 L142 60\" stroke=\"rgba(255,255,255,0.18)\" stroke-width=\"2\"/><path class=\"fig-sweat\" d=\"M178 72q4 7 0 10q-4 -3 0 -10z\" fill=\"rgba(200,230,255,0.85)\"/></g></g></svg>",
  investor: "<svg viewBox=\"0 0 300 260\" preserveAspectRatio=\"xMidYMax meet\"><defs><linearGradient id=\"fsiv\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#c69276\"/><stop offset=\"1\" stop-color=\"#3a2a22\"/></linearGradient><linearGradient id=\"fShadow\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0.25\" stop-color=\"rgba(0,0,0,0)\"/><stop offset=\"1\" stop-color=\"rgba(0,0,0,0.7)\"/></linearGradient></defs><g class=\"fig-body\"><rect x=\"136\" y=\"116\" width=\"28\" height=\"36\" fill=\"#5a4034\"/><path d=\"M22 260C26 186 84 154 150 151C216 154 274 186 278 260Z\" fill=\"#2a2a30\"/><path d=\"M150 154L128 164L150 214L172 164Z\" fill=\"#6a1a1a\"/><path d=\"M130 160Q150 182 170 160\" stroke=\"#d8b45a\" stroke-width=\"3\" fill=\"none\"/><path d=\"M150 156L110 170L126 260M150 156L190 170L174 260\" stroke=\"rgba(0,0,0,0.35)\" stroke-width=\"4\" fill=\"none\"/><g class=\"fig-head\"><ellipse cx=\"150\" cy=\"90\" rx=\"31\" ry=\"37\" fill=\"url(#fsiv)\"/><ellipse cx=\"119\" cy=\"94\" rx=\"5\" ry=\"9\" fill=\"#7a5848\"/><ellipse cx=\"181\" cy=\"94\" rx=\"5\" ry=\"9\" fill=\"#5a4034\"/><g class=\"fig-face\"><g class=\"brow brow-calm\"><path d=\"M131 82h12M157 82h12\" stroke=\"#2a1d17\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><g class=\"brow brow-angry\"><path d=\"M130 79l14 5M170 79l-14 5\" stroke=\"#1d130f\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g class=\"brow brow-sad\"><path d=\"M131 85l12-4M169 85l-12-4\" stroke=\"#2a1d17\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><ellipse cx=\"137\" cy=\"91\" rx=\"4\" ry=\"2.6\" fill=\"#1a110d\"/><ellipse cx=\"163\" cy=\"91\" rx=\"4\" ry=\"2.6\" fill=\"#1a110d\"/><path d=\"M150 94q-3 10 -1 13\" stroke=\"rgba(60,35,25,0.6)\" stroke-width=\"1.6\" fill=\"none\"/><path class=\"mouth mouth-calm\" d=\"M141 113h18\" stroke=\"#3a2018\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path class=\"mouth mouth-angry\" d=\"M140 115q10 -5 20 0\" stroke=\"#2a1410\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\"/><path class=\"mouth mouth-sad\" d=\"M141 116q9 -6 18 0\" stroke=\"#3a2018\" stroke-width=\"2.2\" fill=\"none\" stroke-linecap=\"round\"/><path class=\"mouth mouth-nervous\" d=\"M140 113q5 3 10 0t10 0\" stroke=\"#3a2018\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/></g><ellipse cx=\"150\" cy=\"90\" rx=\"31\" ry=\"37\" fill=\"url(#fShadow)\"/><path d=\"M118 78C118 54 134 46 151 46C168 46 184 54 182 78C174 68 164 64 150 64C136 64 126 68 118 78Z\" fill=\"#6e6c68\"/><path d=\"M126 104q24 16 48 0\" stroke=\"rgba(60,40,30,0.35)\" stroke-width=\"5\" fill=\"none\"/><path class=\"fig-sweat\" d=\"M178 72q4 7 0 10q-4 -3 0 -10z\" fill=\"rgba(200,230,255,0.85)\"/></g></g></svg>",
  partner: "<svg viewBox=\"0 0 300 260\" preserveAspectRatio=\"xMidYMax meet\"><defs><linearGradient id=\"fspt\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#dcb59c\"/><stop offset=\"1\" stop-color=\"#3a2a22\"/></linearGradient><linearGradient id=\"fShadow\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0.25\" stop-color=\"rgba(0,0,0,0)\"/><stop offset=\"1\" stop-color=\"rgba(0,0,0,0.7)\"/></linearGradient></defs><g class=\"fig-body\"><path d=\"M112 92C108 120 112 132 122 134L126 98ZM188 92C192 120 188 132 178 134L174 98Z\" fill=\"#0e0a08\"/><rect x=\"136\" y=\"116\" width=\"28\" height=\"36\" fill=\"#5a4034\"/><path d=\"M30 260C34 190 88 158 150 155C212 158 266 190 270 260Z\" fill=\"#ece8de\"/><path d=\"M150 156L128 166L150 220L172 166Z\" fill=\"#111\"/><path d=\"M150 158L116 170L132 260M150 158L184 170L168 260\" stroke=\"rgba(0,0,0,0.2)\" stroke-width=\"4\" fill=\"none\"/><g class=\"fig-head\"><ellipse cx=\"150\" cy=\"90\" rx=\"31\" ry=\"37\" fill=\"url(#fspt)\"/><ellipse cx=\"119\" cy=\"94\" rx=\"5\" ry=\"9\" fill=\"#7a5848\"/><ellipse cx=\"181\" cy=\"94\" rx=\"5\" ry=\"9\" fill=\"#5a4034\"/><g class=\"fig-face\"><g class=\"brow brow-calm\"><path d=\"M131 82h12M157 82h12\" stroke=\"#2a1d17\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><g class=\"brow brow-angry\"><path d=\"M130 79l14 5M170 79l-14 5\" stroke=\"#1d130f\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g class=\"brow brow-sad\"><path d=\"M131 85l12-4M169 85l-12-4\" stroke=\"#2a1d17\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><ellipse cx=\"137\" cy=\"91\" rx=\"4\" ry=\"2.6\" fill=\"#1a110d\"/><ellipse cx=\"163\" cy=\"91\" rx=\"4\" ry=\"2.6\" fill=\"#1a110d\"/><path d=\"M150 94q-3 10 -1 13\" stroke=\"rgba(60,35,25,0.6)\" stroke-width=\"1.6\" fill=\"none\"/><path class=\"mouth mouth-calm\" d=\"M141 113h18\" stroke=\"#3a2018\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path class=\"mouth mouth-angry\" d=\"M140 115q10 -5 20 0\" stroke=\"#2a1410\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\"/><path class=\"mouth mouth-sad\" d=\"M141 116q9 -6 18 0\" stroke=\"#3a2018\" stroke-width=\"2.2\" fill=\"none\" stroke-linecap=\"round\"/><path class=\"mouth mouth-nervous\" d=\"M140 113q5 3 10 0t10 0\" stroke=\"#3a2018\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/></g><ellipse cx=\"150\" cy=\"90\" rx=\"31\" ry=\"37\" fill=\"url(#fShadow)\"/><path d=\"M115 106C108 58 132 46 152 46C176 46 194 58 185 106C182 80 172 62 150 60C130 66 120 84 115 106Z\" fill=\"#120d0b\"/><circle cx=\"119\" cy=\"104\" r=\"3.5\" fill=\"#f4efe4\"/><circle cx=\"181\" cy=\"104\" r=\"3.5\" fill=\"#f4efe4\"/><path class=\"fig-sweat\" d=\"M178 72q4 7 0 10q-4 -3 0 -10z\" fill=\"rgba(200,230,255,0.85)\"/></g></g></svg>",
  apprentice: "<svg viewBox=\"0 0 300 260\" preserveAspectRatio=\"xMidYMax meet\"><defs><linearGradient id=\"fsap\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#e0bca4\"/><stop offset=\"1\" stop-color=\"#3a2a22\"/></linearGradient><linearGradient id=\"fShadow\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0.25\" stop-color=\"rgba(0,0,0,0)\"/><stop offset=\"1\" stop-color=\"rgba(0,0,0,0.7)\"/></linearGradient></defs><g class=\"fig-body\"><rect x=\"136\" y=\"116\" width=\"28\" height=\"36\" fill=\"#5a4034\"/><path d=\"M30 260C34 190 88 158 150 155C212 158 266 190 270 260Z\" fill=\"#f2f0ea\"/><path d=\"M104 196L196 196L204 260L96 260Z\" fill=\"#3a3f46\"/><path d=\"M118 196Q150 166 182 196\" stroke=\"#3a3f46\" stroke-width=\"3\" fill=\"none\"/><path d=\"M126 156Q150 166 174 156\" stroke=\"#d8d4c8\" stroke-width=\"6\" fill=\"none\"/><g class=\"fig-head\"><ellipse cx=\"150\" cy=\"90\" rx=\"31\" ry=\"37\" fill=\"url(#fsap)\"/><ellipse cx=\"119\" cy=\"94\" rx=\"5\" ry=\"9\" fill=\"#7a5848\"/><ellipse cx=\"181\" cy=\"94\" rx=\"5\" ry=\"9\" fill=\"#5a4034\"/><g class=\"fig-face\"><g class=\"brow brow-calm\"><path d=\"M131 82h12M157 82h12\" stroke=\"#2a1d17\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><g class=\"brow brow-angry\"><path d=\"M130 79l14 5M170 79l-14 5\" stroke=\"#1d130f\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g class=\"brow brow-sad\"><path d=\"M131 85l12-4M169 85l-12-4\" stroke=\"#2a1d17\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><ellipse cx=\"137\" cy=\"91\" rx=\"4\" ry=\"2.6\" fill=\"#1a110d\"/><ellipse cx=\"163\" cy=\"91\" rx=\"4\" ry=\"2.6\" fill=\"#1a110d\"/><path d=\"M150 94q-3 10 -1 13\" stroke=\"rgba(60,35,25,0.6)\" stroke-width=\"1.6\" fill=\"none\"/><path class=\"mouth mouth-calm\" d=\"M141 113h18\" stroke=\"#3a2018\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path class=\"mouth mouth-angry\" d=\"M140 115q10 -5 20 0\" stroke=\"#2a1410\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\"/><path class=\"mouth mouth-sad\" d=\"M141 116q9 -6 18 0\" stroke=\"#3a2018\" stroke-width=\"2.2\" fill=\"none\" stroke-linecap=\"round\"/><path class=\"mouth mouth-nervous\" d=\"M140 113q5 3 10 0t10 0\" stroke=\"#3a2018\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/></g><ellipse cx=\"150\" cy=\"90\" rx=\"31\" ry=\"37\" fill=\"url(#fShadow)\"/><path d=\"M120 80C118 56 134 48 151 48C168 48 182 56 180 80C174 70 164 66 150 66C136 66 126 70 120 80Z\" fill=\"#1a120e\"/><path d=\"M118 72Q118 30 150 30Q182 30 182 72Z\" fill=\"#f2f0ea\" stroke=\"#d8d4c8\"/><rect x=\"116\" y=\"66\" width=\"68\" height=\"10\" rx=\"3\" fill=\"#e2ded4\"/><path class=\"fig-sweat\" d=\"M178 72q4 7 0 10q-4 -3 0 -10z\" fill=\"rgba(200,230,255,0.85)\"/></g></g></svg>",
  daughter: "<svg viewBox=\"0 0 300 260\" preserveAspectRatio=\"xMidYMax meet\"><defs><linearGradient id=\"fsdt\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#d6ae94\"/><stop offset=\"1\" stop-color=\"#3a2a22\"/></linearGradient><linearGradient id=\"fShadow\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0.25\" stop-color=\"rgba(0,0,0,0)\"/><stop offset=\"1\" stop-color=\"rgba(0,0,0,0.7)\"/></linearGradient></defs><g class=\"fig-body\"><path d=\"M168 62C190 70 192 104 182 120C178 102 176 84 166 72Z\" fill=\"#1a110c\"/><rect x=\"136\" y=\"116\" width=\"28\" height=\"36\" fill=\"#5a4034\"/><path d=\"M30 260C34 190 88 158 150 155C212 158 266 190 270 260Z\" fill=\"#5a6a4a\"/><path d=\"M150 156L130 166L150 260L170 166Z\" fill=\"#3a4a5a\"/><rect x=\"72\" y=\"200\" width=\"30\" height=\"24\" rx=\"3\" fill=\"#4a5a3a\" stroke=\"#2a3a22\"/><rect x=\"198\" y=\"200\" width=\"30\" height=\"24\" rx=\"3\" fill=\"#4a5a3a\" stroke=\"#2a3a22\"/><path d=\"M126 160L118 230M174 160L182 230\" stroke=\"#2a2a2a\" stroke-width=\"3\"/><g class=\"fig-head\"><ellipse cx=\"150\" cy=\"90\" rx=\"31\" ry=\"37\" fill=\"url(#fsdt)\"/><ellipse cx=\"119\" cy=\"94\" rx=\"5\" ry=\"9\" fill=\"#7a5848\"/><ellipse cx=\"181\" cy=\"94\" rx=\"5\" ry=\"9\" fill=\"#5a4034\"/><g class=\"fig-face\"><g class=\"brow brow-calm\"><path d=\"M131 82h12M157 82h12\" stroke=\"#2a1d17\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><g class=\"brow brow-angry\"><path d=\"M130 79l14 5M170 79l-14 5\" stroke=\"#1d130f\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g class=\"brow brow-sad\"><path d=\"M131 85l12-4M169 85l-12-4\" stroke=\"#2a1d17\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><ellipse cx=\"137\" cy=\"91\" rx=\"4\" ry=\"2.6\" fill=\"#1a110d\"/><ellipse cx=\"163\" cy=\"91\" rx=\"4\" ry=\"2.6\" fill=\"#1a110d\"/><path d=\"M150 94q-3 10 -1 13\" stroke=\"rgba(60,35,25,0.6)\" stroke-width=\"1.6\" fill=\"none\"/><path class=\"mouth mouth-calm\" d=\"M141 113h18\" stroke=\"#3a2018\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path class=\"mouth mouth-angry\" d=\"M140 115q10 -5 20 0\" stroke=\"#2a1410\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\"/><path class=\"mouth mouth-sad\" d=\"M141 116q9 -6 18 0\" stroke=\"#3a2018\" stroke-width=\"2.2\" fill=\"none\" stroke-linecap=\"round\"/><path class=\"mouth mouth-nervous\" d=\"M140 113q5 3 10 0t10 0\" stroke=\"#3a2018\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/></g><ellipse cx=\"150\" cy=\"90\" rx=\"31\" ry=\"37\" fill=\"url(#fShadow)\"/><path d=\"M117 94C112 54 134 46 152 46C172 46 190 56 183 94C180 72 170 60 150 60C138 66 126 72 117 94Z\" fill=\"#1e140e\"/><path class=\"fig-sweat\" d=\"M178 72q4 7 0 10q-4 -3 0 -10z\" fill=\"rgba(200,230,255,0.85)\"/></g></g></svg>",
  innkeeper: "<svg viewBox=\"0 0 300 260\" preserveAspectRatio=\"xMidYMax meet\"><defs><linearGradient id=\"fsik\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#b8865e\"/><stop offset=\"1\" stop-color=\"#3a2a22\"/></linearGradient><linearGradient id=\"fShadow\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0.25\" stop-color=\"rgba(0,0,0,0)\"/><stop offset=\"1\" stop-color=\"rgba(0,0,0,0.7)\"/></linearGradient></defs><g class=\"fig-body\"><rect x=\"136\" y=\"116\" width=\"28\" height=\"36\" fill=\"#5a4034\"/><path d=\"M30 260C34 190 88 158 150 155C212 158 266 190 270 260Z\" fill=\"#9a8a6a\"/><path d=\"M70 260C72 220 74 196 80 176\" stroke=\"rgba(0,0,0,0.2)\" stroke-width=\"6\" fill=\"none\"/><path d=\"M102 260C104 220 106 196 112 176\" stroke=\"rgba(0,0,0,0.2)\" stroke-width=\"6\" fill=\"none\"/><path d=\"M134 260C136 220 138 196 144 176\" stroke=\"rgba(0,0,0,0.2)\" stroke-width=\"6\" fill=\"none\"/><path d=\"M166 260C168 220 170 196 176 176\" stroke=\"rgba(0,0,0,0.2)\" stroke-width=\"6\" fill=\"none\"/><path d=\"M198 260C200 220 202 196 208 176\" stroke=\"rgba(0,0,0,0.2)\" stroke-width=\"6\" fill=\"none\"/><path d=\"M230 260C232 220 234 196 240 176\" stroke=\"rgba(0,0,0,0.2)\" stroke-width=\"6\" fill=\"none\"/><path d=\"M126 156Q150 172 174 156L170 170Q150 182 130 170Z\" fill=\"#8a7a5a\"/><g class=\"fig-head\"><ellipse cx=\"150\" cy=\"90\" rx=\"31\" ry=\"37\" fill=\"url(#fsik)\"/><ellipse cx=\"119\" cy=\"94\" rx=\"5\" ry=\"9\" fill=\"#7a5848\"/><ellipse cx=\"181\" cy=\"94\" rx=\"5\" ry=\"9\" fill=\"#5a4034\"/><g class=\"fig-face\"><g class=\"brow brow-calm\"><path d=\"M131 82h12M157 82h12\" stroke=\"#2a1d17\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><g class=\"brow brow-angry\"><path d=\"M130 79l14 5M170 79l-14 5\" stroke=\"#1d130f\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g class=\"brow brow-sad\"><path d=\"M131 85l12-4M169 85l-12-4\" stroke=\"#2a1d17\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><ellipse cx=\"137\" cy=\"91\" rx=\"4\" ry=\"2.6\" fill=\"#1a110d\"/><ellipse cx=\"163\" cy=\"91\" rx=\"4\" ry=\"2.6\" fill=\"#1a110d\"/><path d=\"M150 94q-3 10 -1 13\" stroke=\"rgba(60,35,25,0.6)\" stroke-width=\"1.6\" fill=\"none\"/><path class=\"mouth mouth-calm\" d=\"M141 113h18\" stroke=\"#3a2018\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path class=\"mouth mouth-angry\" d=\"M140 115q10 -5 20 0\" stroke=\"#2a1410\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\"/><path class=\"mouth mouth-sad\" d=\"M141 116q9 -6 18 0\" stroke=\"#3a2018\" stroke-width=\"2.2\" fill=\"none\" stroke-linecap=\"round\"/><path class=\"mouth mouth-nervous\" d=\"M140 113q5 3 10 0t10 0\" stroke=\"#3a2018\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/></g><ellipse cx=\"150\" cy=\"90\" rx=\"31\" ry=\"37\" fill=\"url(#fShadow)\"/><path d=\"M112 76Q150 36 188 76L190 84H110Z\" fill=\"#2a3a5a\"/><rect x=\"106\" y=\"80\" width=\"88\" height=\"8\" rx=\"3\" fill=\"#1e2a44\"/><path d=\"M126 102q24 16 48 0\" stroke=\"rgba(60,40,30,0.4)\" stroke-width=\"4\" fill=\"none\"/><path d=\"M128 76h44\" stroke=\"rgba(0,0,0,0.25)\" stroke-width=\"2\"/><path class=\"fig-sweat\" d=\"M178 72q4 7 0 10q-4 -3 0 -10z\" fill=\"rgba(200,230,255,0.85)\"/></g></g></svg>",
  photographer: "<svg viewBox=\"0 0 300 260\" preserveAspectRatio=\"xMidYMax meet\"><defs><linearGradient id=\"fsph\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#e0bca4\"/><stop offset=\"1\" stop-color=\"#3a2a22\"/></linearGradient><linearGradient id=\"fShadow\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0.25\" stop-color=\"rgba(0,0,0,0)\"/><stop offset=\"1\" stop-color=\"rgba(0,0,0,0.7)\"/></linearGradient></defs><g class=\"fig-body\"><path d=\"M114 92C108 130 114 150 128 156L130 100ZM186 92C192 130 186 150 172 156L170 100Z\" fill=\"#5a3a22\"/><rect x=\"136\" y=\"116\" width=\"28\" height=\"36\" fill=\"#5a4034\"/><path d=\"M30 260C34 190 88 158 150 155C212 158 266 190 270 260Z\" fill=\"#2a2e34\"/><path d=\"M110 154Q150 182 190 154L194 178Q150 200 106 178Z\" fill=\"#c9a24a\"/><path d=\"M120 166L168 250\" stroke=\"#111\" stroke-width=\"5\"/><rect x=\"152\" y=\"232\" width=\"34\" height=\"22\" rx=\"3\" fill=\"#1a1a1c\"/><circle cx=\"169\" cy=\"243\" r=\"7\" fill=\"#3a3a3e\"/><g class=\"fig-head\"><ellipse cx=\"150\" cy=\"90\" rx=\"31\" ry=\"37\" fill=\"url(#fsph)\"/><ellipse cx=\"119\" cy=\"94\" rx=\"5\" ry=\"9\" fill=\"#7a5848\"/><ellipse cx=\"181\" cy=\"94\" rx=\"5\" ry=\"9\" fill=\"#5a4034\"/><g class=\"fig-face\"><g class=\"brow brow-calm\"><path d=\"M131 82h12M157 82h12\" stroke=\"#2a1d17\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><g class=\"brow brow-angry\"><path d=\"M130 79l14 5M170 79l-14 5\" stroke=\"#1d130f\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g class=\"brow brow-sad\"><path d=\"M131 85l12-4M169 85l-12-4\" stroke=\"#2a1d17\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><ellipse cx=\"137\" cy=\"91\" rx=\"4\" ry=\"2.6\" fill=\"#1a110d\"/><ellipse cx=\"163\" cy=\"91\" rx=\"4\" ry=\"2.6\" fill=\"#1a110d\"/><path d=\"M150 94q-3 10 -1 13\" stroke=\"rgba(60,35,25,0.6)\" stroke-width=\"1.6\" fill=\"none\"/><path class=\"mouth mouth-calm\" d=\"M141 113h18\" stroke=\"#3a2018\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path class=\"mouth mouth-angry\" d=\"M140 115q10 -5 20 0\" stroke=\"#2a1410\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\"/><path class=\"mouth mouth-sad\" d=\"M141 116q9 -6 18 0\" stroke=\"#3a2018\" stroke-width=\"2.2\" fill=\"none\" stroke-linecap=\"round\"/><path class=\"mouth mouth-nervous\" d=\"M140 113q5 3 10 0t10 0\" stroke=\"#3a2018\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/></g><ellipse cx=\"150\" cy=\"90\" rx=\"31\" ry=\"37\" fill=\"url(#fShadow)\"/><path d=\"M116 96C110 56 132 46 152 46C174 46 192 58 184 96C182 74 170 60 150 60C138 66 126 74 116 96Z\" fill=\"#6a4428\"/><ellipse cx=\"148\" cy=\"52\" rx=\"40\" ry=\"14\" fill=\"#7a1e2a\"/><circle cx=\"150\" cy=\"40\" r=\"4\" fill=\"#5a1420\"/><path class=\"fig-sweat\" d=\"M178 72q4 7 0 10q-4 -3 0 -10z\" fill=\"rgba(200,230,255,0.85)\"/></g></g></svg>",
  guest: "<svg viewBox=\"0 0 300 260\" preserveAspectRatio=\"xMidYMax meet\"><defs><linearGradient id=\"fsgs\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#b98a6a\"/><stop offset=\"1\" stop-color=\"#3a2a22\"/></linearGradient><linearGradient id=\"fShadow\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0.25\" stop-color=\"rgba(0,0,0,0)\"/><stop offset=\"1\" stop-color=\"rgba(0,0,0,0.7)\"/></linearGradient></defs><g class=\"fig-body\"><rect x=\"136\" y=\"116\" width=\"28\" height=\"36\" fill=\"#5a4034\"/><path d=\"M30 260C34 190 88 158 150 155C212 158 266 190 270 260Z\" fill=\"#1c2a44\"/><path d=\"M150 154L136 164L150 260L164 164Z\" fill=\"#14203a\"/><path d=\"M126 156L136 164M174 156L164 164\" stroke=\"#c9ccd1\" stroke-width=\"2\"/><path d=\"M60 206h46M194 206h46\" stroke=\"#e8c62a\" stroke-width=\"4\"/><g class=\"fig-head\"><ellipse cx=\"150\" cy=\"90\" rx=\"31\" ry=\"37\" fill=\"url(#fsgs)\"/><ellipse cx=\"119\" cy=\"94\" rx=\"5\" ry=\"9\" fill=\"#7a5848\"/><ellipse cx=\"181\" cy=\"94\" rx=\"5\" ry=\"9\" fill=\"#5a4034\"/><g class=\"fig-face\"><g class=\"brow brow-calm\"><path d=\"M131 82h12M157 82h12\" stroke=\"#2a1d17\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><g class=\"brow brow-angry\"><path d=\"M130 79l14 5M170 79l-14 5\" stroke=\"#1d130f\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g class=\"brow brow-sad\"><path d=\"M131 85l12-4M169 85l-12-4\" stroke=\"#2a1d17\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><ellipse cx=\"137\" cy=\"91\" rx=\"4\" ry=\"2.6\" fill=\"#1a110d\"/><ellipse cx=\"163\" cy=\"91\" rx=\"4\" ry=\"2.6\" fill=\"#1a110d\"/><path d=\"M150 94q-3 10 -1 13\" stroke=\"rgba(60,35,25,0.6)\" stroke-width=\"1.6\" fill=\"none\"/><path class=\"mouth mouth-calm\" d=\"M141 113h18\" stroke=\"#3a2018\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path class=\"mouth mouth-angry\" d=\"M140 115q10 -5 20 0\" stroke=\"#2a1410\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\"/><path class=\"mouth mouth-sad\" d=\"M141 116q9 -6 18 0\" stroke=\"#3a2018\" stroke-width=\"2.2\" fill=\"none\" stroke-linecap=\"round\"/><path class=\"mouth mouth-nervous\" d=\"M140 113q5 3 10 0t10 0\" stroke=\"#3a2018\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/></g><ellipse cx=\"150\" cy=\"90\" rx=\"31\" ry=\"37\" fill=\"url(#fShadow)\"/><path d=\"M119 78C118 52 134 46 151 46C168 46 183 52 181 78C174 68 164 64 150 64C136 64 126 68 119 78Z\" fill=\"#8a8a86\"/><path d=\"M124 108Q150 128 176 108\" stroke=\"rgba(40,26,20,0.35)\" stroke-width=\"6\" fill=\"none\"/><path class=\"fig-sweat\" d=\"M178 72q4 7 0 10q-4 -3 0 -10z\" fill=\"rgba(200,230,255,0.85)\"/></g></g></svg>",
  assistant: "<svg viewBox=\"0 0 300 260\" preserveAspectRatio=\"xMidYMax meet\"><defs><linearGradient id=\"fsas\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#e0bca4\"/><stop offset=\"1\" stop-color=\"#3a2a22\"/></linearGradient><linearGradient id=\"fShadow\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0.25\" stop-color=\"rgba(0,0,0,0)\"/><stop offset=\"1\" stop-color=\"rgba(0,0,0,0.7)\"/></linearGradient></defs><g class=\"fig-body\"><rect x=\"136\" y=\"116\" width=\"28\" height=\"36\" fill=\"#5a4034\"/><path d=\"M30 260C34 190 88 158 150 155C212 158 266 190 270 260Z\" fill=\"#3a5a6a\"/><path d=\"M112 156Q150 186 188 156\" stroke=\"#2e4a58\" stroke-width=\"10\" fill=\"none\"/><path d=\"M140 170V230M160 170V230\" stroke=\"#c9ccd1\" stroke-width=\"2\"/><circle cx=\"204\" cy=\"208\" r=\"9\" fill=\"#e8b923\"/><path d=\"M204 200v-8M200 196l4-4l4 4\" stroke=\"#111\" stroke-width=\"1.6\" fill=\"none\"/><g class=\"fig-head\"><ellipse cx=\"150\" cy=\"90\" rx=\"31\" ry=\"37\" fill=\"url(#fsas)\"/><ellipse cx=\"119\" cy=\"94\" rx=\"5\" ry=\"9\" fill=\"#7a5848\"/><ellipse cx=\"181\" cy=\"94\" rx=\"5\" ry=\"9\" fill=\"#5a4034\"/><g class=\"fig-face\"><g class=\"brow brow-calm\"><path d=\"M131 82h12M157 82h12\" stroke=\"#2a1d17\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><g class=\"brow brow-angry\"><path d=\"M130 79l14 5M170 79l-14 5\" stroke=\"#1d130f\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g class=\"brow brow-sad\"><path d=\"M131 85l12-4M169 85l-12-4\" stroke=\"#2a1d17\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><ellipse cx=\"137\" cy=\"91\" rx=\"4\" ry=\"2.6\" fill=\"#1a110d\"/><ellipse cx=\"163\" cy=\"91\" rx=\"4\" ry=\"2.6\" fill=\"#1a110d\"/><path d=\"M150 94q-3 10 -1 13\" stroke=\"rgba(60,35,25,0.6)\" stroke-width=\"1.6\" fill=\"none\"/><path class=\"mouth mouth-calm\" d=\"M141 113h18\" stroke=\"#3a2018\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path class=\"mouth mouth-angry\" d=\"M140 115q10 -5 20 0\" stroke=\"#2a1410\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\"/><path class=\"mouth mouth-sad\" d=\"M141 116q9 -6 18 0\" stroke=\"#3a2018\" stroke-width=\"2.2\" fill=\"none\" stroke-linecap=\"round\"/><path class=\"mouth mouth-nervous\" d=\"M140 113q5 3 10 0t10 0\" stroke=\"#3a2018\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/></g><ellipse cx=\"150\" cy=\"90\" rx=\"31\" ry=\"37\" fill=\"url(#fShadow)\"/><path d=\"M118 86C114 54 134 46 152 46C172 46 188 56 182 86C178 70 168 62 150 62C134 62 124 72 118 86Z\" fill=\"#241a14\"/><g stroke=\"#2a2a2a\" stroke-width=\"1.8\" fill=\"rgba(200,220,235,0.1)\"><circle cx=\"137\" cy=\"91\" r=\"8.5\"/><circle cx=\"163\" cy=\"91\" r=\"8.5\"/><path d=\"M145.5 91h9\" fill=\"none\"/></g><path class=\"fig-sweat\" d=\"M178 72q4 7 0 10q-4 -3 0 -10z\" fill=\"rgba(200,230,255,0.85)\"/></g></g></svg>",
  librarian: "<svg viewBox=\"0 0 300 260\" preserveAspectRatio=\"xMidYMax meet\"><defs><linearGradient id=\"fslbn\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#dcb59c\"/><stop offset=\"1\" stop-color=\"#3a2a22\"/></linearGradient><linearGradient id=\"fShadow\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0.25\" stop-color=\"rgba(0,0,0,0)\"/><stop offset=\"1\" stop-color=\"rgba(0,0,0,0.7)\"/></linearGradient></defs><g class=\"fig-body\"><circle cx=\"150\" cy=\"50\" r=\"13\" fill=\"#241812\"/><rect x=\"136\" y=\"116\" width=\"28\" height=\"36\" fill=\"#5a4034\"/><path d=\"M30 260C34 190 88 158 150 155C212 158 266 190 270 260Z\" fill=\"#4a5a4a\"/><path d=\"M150 156L128 166L150 226L172 166Z\" fill=\"#efe6d6\"/><path d=\"M150 158L118 170L134 260M150 158L182 170L166 260\" stroke=\"rgba(0,0,0,0.3)\" stroke-width=\"3\" fill=\"none\"/><rect x=\"188\" y=\"198\" width=\"32\" height=\"13\" rx=\"2\" fill=\"#f4efe1\"/><g class=\"fig-head\"><ellipse cx=\"150\" cy=\"90\" rx=\"31\" ry=\"37\" fill=\"url(#fslbn)\"/><ellipse cx=\"119\" cy=\"94\" rx=\"5\" ry=\"9\" fill=\"#7a5848\"/><ellipse cx=\"181\" cy=\"94\" rx=\"5\" ry=\"9\" fill=\"#5a4034\"/><g class=\"fig-face\"><g class=\"brow brow-calm\"><path d=\"M131 82h12M157 82h12\" stroke=\"#2a1d17\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><g class=\"brow brow-angry\"><path d=\"M130 79l14 5M170 79l-14 5\" stroke=\"#1d130f\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g class=\"brow brow-sad\"><path d=\"M131 85l12-4M169 85l-12-4\" stroke=\"#2a1d17\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><ellipse cx=\"137\" cy=\"91\" rx=\"4\" ry=\"2.6\" fill=\"#1a110d\"/><ellipse cx=\"163\" cy=\"91\" rx=\"4\" ry=\"2.6\" fill=\"#1a110d\"/><path d=\"M150 94q-3 10 -1 13\" stroke=\"rgba(60,35,25,0.6)\" stroke-width=\"1.6\" fill=\"none\"/><path class=\"mouth mouth-calm\" d=\"M141 113h18\" stroke=\"#3a2018\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path class=\"mouth mouth-angry\" d=\"M140 115q10 -5 20 0\" stroke=\"#2a1410\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\"/><path class=\"mouth mouth-sad\" d=\"M141 116q9 -6 18 0\" stroke=\"#3a2018\" stroke-width=\"2.2\" fill=\"none\" stroke-linecap=\"round\"/><path class=\"mouth mouth-nervous\" d=\"M140 113q5 3 10 0t10 0\" stroke=\"#3a2018\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/></g><ellipse cx=\"150\" cy=\"90\" rx=\"31\" ry=\"37\" fill=\"url(#fShadow)\"/><path d=\"M116 100C110 56 132 46 152 46C174 46 192 58 184 100C180 76 168 70 150 70C132 70 122 78 116 100Z\" fill=\"#2a1c14\"/><g stroke=\"#4a3a2a\" stroke-width=\"1.8\" fill=\"rgba(200,220,235,0.12)\"><circle cx=\"137\" cy=\"91\" r=\"8.5\"/><circle cx=\"163\" cy=\"91\" r=\"8.5\"/><path d=\"M145.5 91h9\" fill=\"none\"/></g><path class=\"fig-sweat\" d=\"M178 72q4 7 0 10q-4 -3 0 -10z\" fill=\"rgba(200,230,255,0.85)\"/></g></g></svg>",
  volunteer: "<svg viewBox=\"0 0 300 260\" preserveAspectRatio=\"xMidYMax meet\"><defs><linearGradient id=\"fsvlt\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#e0bca4\"/><stop offset=\"1\" stop-color=\"#3a2a22\"/></linearGradient><linearGradient id=\"fShadow\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0.25\" stop-color=\"rgba(0,0,0,0)\"/><stop offset=\"1\" stop-color=\"rgba(0,0,0,0.7)\"/></linearGradient></defs><g class=\"fig-body\"><rect x=\"136\" y=\"116\" width=\"28\" height=\"36\" fill=\"#5a4034\"/><path d=\"M30 260C34 190 88 158 150 155C212 158 266 190 270 260Z\" fill=\"#e0a03a\"/><path d=\"M112 156Q150 188 188 156\" stroke=\"#c48824\" stroke-width=\"10\" fill=\"none\"/><path d=\"M138 170V226M162 170V226\" stroke=\"#fff\" stroke-width=\"2\"/><rect x=\"62\" y=\"200\" width=\"36\" height=\"14\" rx=\"2\" fill=\"#2f6a4a\"/><g class=\"fig-head\"><ellipse cx=\"150\" cy=\"90\" rx=\"31\" ry=\"37\" fill=\"url(#fsvlt)\"/><ellipse cx=\"119\" cy=\"94\" rx=\"5\" ry=\"9\" fill=\"#7a5848\"/><ellipse cx=\"181\" cy=\"94\" rx=\"5\" ry=\"9\" fill=\"#5a4034\"/><g class=\"fig-face\"><g class=\"brow brow-calm\"><path d=\"M131 82h12M157 82h12\" stroke=\"#2a1d17\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><g class=\"brow brow-angry\"><path d=\"M130 79l14 5M170 79l-14 5\" stroke=\"#1d130f\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g class=\"brow brow-sad\"><path d=\"M131 85l12-4M169 85l-12-4\" stroke=\"#2a1d17\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><ellipse cx=\"137\" cy=\"91\" rx=\"4\" ry=\"2.6\" fill=\"#1a110d\"/><ellipse cx=\"163\" cy=\"91\" rx=\"4\" ry=\"2.6\" fill=\"#1a110d\"/><path d=\"M150 94q-3 10 -1 13\" stroke=\"rgba(60,35,25,0.6)\" stroke-width=\"1.6\" fill=\"none\"/><path class=\"mouth mouth-calm\" d=\"M141 113h18\" stroke=\"#3a2018\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path class=\"mouth mouth-angry\" d=\"M140 115q10 -5 20 0\" stroke=\"#2a1410\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\"/><path class=\"mouth mouth-sad\" d=\"M141 116q9 -6 18 0\" stroke=\"#3a2018\" stroke-width=\"2.2\" fill=\"none\" stroke-linecap=\"round\"/><path class=\"mouth mouth-nervous\" d=\"M140 113q5 3 10 0t10 0\" stroke=\"#3a2018\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/></g><ellipse cx=\"150\" cy=\"90\" rx=\"31\" ry=\"37\" fill=\"url(#fShadow)\"/><path d=\"M116 94C110 54 134 44 152 44C174 44 192 56 184 94C180 70 170 60 150 60C136 68 124 74 116 94Z\" fill=\"#3a2618\"/><path class=\"fig-sweat\" d=\"M178 72q4 7 0 10q-4 -3 0 -10z\" fill=\"rgba(200,230,255,0.85)\"/></g></g></svg>",
  bookclub: "<svg viewBox=\"0 0 300 260\" preserveAspectRatio=\"xMidYMax meet\"><defs><linearGradient id=\"fsbkc\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#d8b49c\"/><stop offset=\"1\" stop-color=\"#3a2a22\"/></linearGradient><linearGradient id=\"fShadow\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0.25\" stop-color=\"rgba(0,0,0,0)\"/><stop offset=\"1\" stop-color=\"rgba(0,0,0,0.7)\"/></linearGradient></defs><g class=\"fig-body\"><path d=\"M112 90C104 130 118 146 132 144L128 98ZM188 90C196 130 182 146 168 144L172 98Z\" fill=\"#7a746c\"/><rect x=\"136\" y=\"116\" width=\"28\" height=\"36\" fill=\"#5a4034\"/><path d=\"M30 260C34 190 88 158 150 155C212 158 266 190 270 260Z\" fill=\"#6a3a52\"/><path d=\"M150 156L128 166L150 226L172 166Z\" fill=\"#e9e0d0\"/><path d=\"M104 176Q150 214 196 176L212 214Q150 250 88 214Z\" fill=\"#b8946a\" opacity=\"0.9\"/><circle cx=\"150\" cy=\"214\" r=\"6\" fill=\"#e8d6a8\"/><g class=\"fig-head\"><ellipse cx=\"150\" cy=\"90\" rx=\"31\" ry=\"37\" fill=\"url(#fsbkc)\"/><ellipse cx=\"119\" cy=\"94\" rx=\"5\" ry=\"9\" fill=\"#7a5848\"/><ellipse cx=\"181\" cy=\"94\" rx=\"5\" ry=\"9\" fill=\"#5a4034\"/><g class=\"fig-face\"><g class=\"brow brow-calm\"><path d=\"M131 82h12M157 82h12\" stroke=\"#2a1d17\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><g class=\"brow brow-angry\"><path d=\"M130 79l14 5M170 79l-14 5\" stroke=\"#1d130f\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g class=\"brow brow-sad\"><path d=\"M131 85l12-4M169 85l-12-4\" stroke=\"#2a1d17\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><ellipse cx=\"137\" cy=\"91\" rx=\"4\" ry=\"2.6\" fill=\"#1a110d\"/><ellipse cx=\"163\" cy=\"91\" rx=\"4\" ry=\"2.6\" fill=\"#1a110d\"/><path d=\"M150 94q-3 10 -1 13\" stroke=\"rgba(60,35,25,0.6)\" stroke-width=\"1.6\" fill=\"none\"/><path class=\"mouth mouth-calm\" d=\"M141 113h18\" stroke=\"#3a2018\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path class=\"mouth mouth-angry\" d=\"M140 115q10 -5 20 0\" stroke=\"#2a1410\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\"/><path class=\"mouth mouth-sad\" d=\"M141 116q9 -6 18 0\" stroke=\"#3a2018\" stroke-width=\"2.2\" fill=\"none\" stroke-linecap=\"round\"/><path class=\"mouth mouth-nervous\" d=\"M140 113q5 3 10 0t10 0\" stroke=\"#3a2018\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/></g><ellipse cx=\"150\" cy=\"90\" rx=\"31\" ry=\"37\" fill=\"url(#fShadow)\"/><path d=\"M116 94C110 54 134 44 152 44C174 44 192 56 184 94C180 70 170 60 150 60C136 68 124 74 116 94Z\" fill=\"#8a847c\"/><circle cx=\"119\" cy=\"104\" r=\"3\" fill=\"#f4efe4\"/><circle cx=\"181\" cy=\"104\" r=\"3\" fill=\"#f4efe4\"/><path class=\"fig-sweat\" d=\"M178 72q4 7 0 10q-4 -3 0 -10z\" fill=\"rgba(200,230,255,0.85)\"/></g></g></svg>",
  facility: "<svg viewBox=\"0 0 300 260\" preserveAspectRatio=\"xMidYMax meet\"><defs><linearGradient id=\"fsfct\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#bd9072\"/><stop offset=\"1\" stop-color=\"#3a2a22\"/></linearGradient><linearGradient id=\"fShadow\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0.25\" stop-color=\"rgba(0,0,0,0)\"/><stop offset=\"1\" stop-color=\"rgba(0,0,0,0.7)\"/></linearGradient></defs><g class=\"fig-body\"><rect x=\"136\" y=\"116\" width=\"28\" height=\"36\" fill=\"#5a4034\"/><path d=\"M30 260C34 190 88 158 150 155C212 158 266 190 270 260Z\" fill=\"#3a4a5c\"/><path d=\"M150 156L128 166L150 226L172 166Z\" fill=\"#9aa4ae\"/><path d=\"M84 260L100 182M216 260L200 182\" stroke=\"#e8b923\" stroke-width=\"5\"/><circle cx=\"196\" cy=\"226\" r=\"7\" fill=\"none\" stroke=\"#c9a24a\" stroke-width=\"2.5\"/><path d=\"M196 233v18h6\" stroke=\"#c9a24a\" stroke-width=\"2.5\" fill=\"none\"/><g class=\"fig-head\"><ellipse cx=\"150\" cy=\"90\" rx=\"31\" ry=\"37\" fill=\"url(#fsfct)\"/><ellipse cx=\"119\" cy=\"94\" rx=\"5\" ry=\"9\" fill=\"#7a5848\"/><ellipse cx=\"181\" cy=\"94\" rx=\"5\" ry=\"9\" fill=\"#5a4034\"/><g class=\"fig-face\"><g class=\"brow brow-calm\"><path d=\"M131 82h12M157 82h12\" stroke=\"#2a1d17\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><g class=\"brow brow-angry\"><path d=\"M130 79l14 5M170 79l-14 5\" stroke=\"#1d130f\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g class=\"brow brow-sad\"><path d=\"M131 85l12-4M169 85l-12-4\" stroke=\"#2a1d17\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><ellipse cx=\"137\" cy=\"91\" rx=\"4\" ry=\"2.6\" fill=\"#1a110d\"/><ellipse cx=\"163\" cy=\"91\" rx=\"4\" ry=\"2.6\" fill=\"#1a110d\"/><path d=\"M150 94q-3 10 -1 13\" stroke=\"rgba(60,35,25,0.6)\" stroke-width=\"1.6\" fill=\"none\"/><path class=\"mouth mouth-calm\" d=\"M141 113h18\" stroke=\"#3a2018\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path class=\"mouth mouth-angry\" d=\"M140 115q10 -5 20 0\" stroke=\"#2a1410\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\"/><path class=\"mouth mouth-sad\" d=\"M141 116q9 -6 18 0\" stroke=\"#3a2018\" stroke-width=\"2.2\" fill=\"none\" stroke-linecap=\"round\"/><path class=\"mouth mouth-nervous\" d=\"M140 113q5 3 10 0t10 0\" stroke=\"#3a2018\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/></g><ellipse cx=\"150\" cy=\"90\" rx=\"31\" ry=\"37\" fill=\"url(#fShadow)\"/><path d=\"M118 84C116 52 134 44 152 44C172 44 186 54 182 84C178 68 166 62 150 62C134 62 124 68 118 84Z\" fill=\"#6e6a64\"/><path d=\"M128 104q22 14 44 0\" stroke=\"rgba(50,35,25,0.4)\" stroke-width=\"4\" fill=\"none\"/><path class=\"fig-sweat\" d=\"M178 72q4 7 0 10q-4 -3 0 -10z\" fill=\"rgba(200,230,255,0.85)\"/></g></g></svg>",
  ringmaster: "<svg viewBox=\"0 0 300 260\" preserveAspectRatio=\"xMidYMax meet\"><defs><linearGradient id=\"fsrgm\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#cf9c80\"/><stop offset=\"1\" stop-color=\"#3a2a22\"/></linearGradient><linearGradient id=\"fShadow\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0.25\" stop-color=\"rgba(0,0,0,0)\"/><stop offset=\"1\" stop-color=\"rgba(0,0,0,0.7)\"/></linearGradient></defs><g class=\"fig-body\"><rect x=\"136\" y=\"116\" width=\"28\" height=\"36\" fill=\"#5a4034\"/><path d=\"M30 260C34 190 88 158 150 155C212 158 266 190 270 260Z\" fill=\"#a8222c\"/><path d=\"M150 156L128 166L150 226L172 166Z\" fill=\"#f2ead6\"/><path d=\"M150 158L118 170L134 260M150 158L182 170L166 260\" stroke=\"rgba(0,0,0,0.3)\" stroke-width=\"3\" fill=\"none\"/><path d=\"M144 164l-14 -6v14zM156 164l14 -6v14z\" fill=\"#111\"/><g fill=\"#e8b923\"><circle cx=\"118\" cy=\"200\" r=\"4\"/><circle cx=\"182\" cy=\"200\" r=\"4\"/><circle cx=\"116\" cy=\"226\" r=\"4\"/><circle cx=\"184\" cy=\"226\" r=\"4\"/></g><g class=\"fig-head\"><ellipse cx=\"150\" cy=\"90\" rx=\"31\" ry=\"37\" fill=\"url(#fsrgm)\"/><ellipse cx=\"119\" cy=\"94\" rx=\"5\" ry=\"9\" fill=\"#7a5848\"/><ellipse cx=\"181\" cy=\"94\" rx=\"5\" ry=\"9\" fill=\"#5a4034\"/><g class=\"fig-face\"><g class=\"brow brow-calm\"><path d=\"M131 82h12M157 82h12\" stroke=\"#2a1d17\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><g class=\"brow brow-angry\"><path d=\"M130 79l14 5M170 79l-14 5\" stroke=\"#1d130f\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g class=\"brow brow-sad\"><path d=\"M131 85l12-4M169 85l-12-4\" stroke=\"#2a1d17\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><ellipse cx=\"137\" cy=\"91\" rx=\"4\" ry=\"2.6\" fill=\"#1a110d\"/><ellipse cx=\"163\" cy=\"91\" rx=\"4\" ry=\"2.6\" fill=\"#1a110d\"/><path d=\"M150 94q-3 10 -1 13\" stroke=\"rgba(60,35,25,0.6)\" stroke-width=\"1.6\" fill=\"none\"/><path class=\"mouth mouth-calm\" d=\"M141 113h18\" stroke=\"#3a2018\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path class=\"mouth mouth-angry\" d=\"M140 115q10 -5 20 0\" stroke=\"#2a1410\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\"/><path class=\"mouth mouth-sad\" d=\"M141 116q9 -6 18 0\" stroke=\"#3a2018\" stroke-width=\"2.2\" fill=\"none\" stroke-linecap=\"round\"/><path class=\"mouth mouth-nervous\" d=\"M140 113q5 3 10 0t10 0\" stroke=\"#3a2018\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/></g><ellipse cx=\"150\" cy=\"90\" rx=\"31\" ry=\"37\" fill=\"url(#fShadow)\"/><rect x=\"124\" y=\"18\" width=\"52\" height=\"46\" rx=\"4\" fill=\"#141012\"/><rect x=\"108\" y=\"60\" width=\"84\" height=\"9\" rx=\"4\" fill=\"#141012\"/><rect x=\"124\" y=\"50\" width=\"52\" height=\"8\" fill=\"#c3262e\"/><path d=\"M132 108q18 -8 36 0q-8 -2 -18 4q-10 -6 -18 -4z\" fill=\"#2a1a12\"/><path class=\"fig-sweat\" d=\"M178 72q4 7 0 10q-4 -3 0 -10z\" fill=\"rgba(200,230,255,0.85)\"/></g></g></svg>",
  clown: "<svg viewBox=\"0 0 300 260\" preserveAspectRatio=\"xMidYMax meet\"><defs><linearGradient id=\"fscln\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#f0e4d8\"/><stop offset=\"1\" stop-color=\"#3a2a22\"/></linearGradient><linearGradient id=\"fShadow\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0.25\" stop-color=\"rgba(0,0,0,0)\"/><stop offset=\"1\" stop-color=\"rgba(0,0,0,0.7)\"/></linearGradient></defs><g class=\"fig-body\"><g fill=\"#e0582a\"><circle cx=\"112\" cy=\"76\" r=\"17\"/><circle cx=\"106\" cy=\"100\" r=\"14\"/><circle cx=\"188\" cy=\"76\" r=\"17\"/><circle cx=\"194\" cy=\"100\" r=\"14\"/></g><rect x=\"136\" y=\"116\" width=\"28\" height=\"36\" fill=\"#5a4034\"/><path d=\"M30 260C34 190 88 158 150 155C212 158 266 190 270 260Z\" fill=\"#e8c62a\"/><path d=\"M150 156L40 214V260H150Z\" fill=\"#3b6ac8\"/><path d=\"M104 158Q150 196 196 158L188 178L172 168L162 186L150 172L138 186L128 168L112 178Z\" fill=\"#f4f4f4\"/><circle cx=\"150\" cy=\"208\" r=\"7\" fill=\"#c3262e\"/><circle cx=\"150\" cy=\"236\" r=\"7\" fill=\"#c3262e\"/><g class=\"fig-head\"><ellipse cx=\"150\" cy=\"90\" rx=\"31\" ry=\"37\" fill=\"url(#fscln)\"/><ellipse cx=\"119\" cy=\"94\" rx=\"5\" ry=\"9\" fill=\"#7a5848\"/><ellipse cx=\"181\" cy=\"94\" rx=\"5\" ry=\"9\" fill=\"#5a4034\"/><g class=\"fig-face\"><g class=\"brow brow-calm\"><path d=\"M131 82h12M157 82h12\" stroke=\"#2a1d17\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><g class=\"brow brow-angry\"><path d=\"M130 79l14 5M170 79l-14 5\" stroke=\"#1d130f\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g class=\"brow brow-sad\"><path d=\"M131 85l12-4M169 85l-12-4\" stroke=\"#2a1d17\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><ellipse cx=\"137\" cy=\"91\" rx=\"4\" ry=\"2.6\" fill=\"#1a110d\"/><ellipse cx=\"163\" cy=\"91\" rx=\"4\" ry=\"2.6\" fill=\"#1a110d\"/><path d=\"M150 94q-3 10 -1 13\" stroke=\"rgba(60,35,25,0.6)\" stroke-width=\"1.6\" fill=\"none\"/><path class=\"mouth mouth-calm\" d=\"M141 113h18\" stroke=\"#3a2018\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path class=\"mouth mouth-angry\" d=\"M140 115q10 -5 20 0\" stroke=\"#2a1410\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\"/><path class=\"mouth mouth-sad\" d=\"M141 116q9 -6 18 0\" stroke=\"#3a2018\" stroke-width=\"2.2\" fill=\"none\" stroke-linecap=\"round\"/><path class=\"mouth mouth-nervous\" d=\"M140 113q5 3 10 0t10 0\" stroke=\"#3a2018\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/></g><ellipse cx=\"150\" cy=\"90\" rx=\"31\" ry=\"37\" fill=\"url(#fShadow)\"/><path d=\"M126 58L150 18L174 58Z\" fill=\"#3b6ac8\"/><circle cx=\"150\" cy=\"18\" r=\"7\" fill=\"#e8b923\"/><circle cx=\"150\" cy=\"102\" r=\"7\" fill=\"#d8262e\"/><path d=\"M130 76l6 12M170 76l-6 12\" stroke=\"#3b6ac8\" stroke-width=\"2.5\"/><path class=\"fig-sweat\" d=\"M178 72q4 7 0 10q-4 -3 0 -10z\" fill=\"rgba(200,230,255,0.85)\"/></g></g></svg>",
  catcher: "<svg viewBox=\"0 0 300 260\" preserveAspectRatio=\"xMidYMax meet\"><defs><linearGradient id=\"fsctc\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#d6ac90\"/><stop offset=\"1\" stop-color=\"#3a2a22\"/></linearGradient><linearGradient id=\"fShadow\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0.25\" stop-color=\"rgba(0,0,0,0)\"/><stop offset=\"1\" stop-color=\"rgba(0,0,0,0.7)\"/></linearGradient></defs><g class=\"fig-body\"><path d=\"M166 56C196 58 200 100 186 128C182 104 178 84 164 68Z\" fill=\"#14100e\"/><rect x=\"136\" y=\"116\" width=\"28\" height=\"36\" fill=\"#5a4034\"/><path d=\"M30 260C34 190 88 158 150 155C212 158 266 190 270 260Z\" fill=\"#6a2a5c\"/><path d=\"M112 156Q150 196 188 156\" stroke=\"#e8b923\" stroke-width=\"4\" fill=\"none\"/><path d=\"M60 260Q100 200 150 196Q200 200 240 260\" stroke=\"rgba(255,255,255,0.25)\" stroke-width=\"3\" fill=\"none\"/><g class=\"fig-head\"><ellipse cx=\"150\" cy=\"90\" rx=\"31\" ry=\"37\" fill=\"url(#fsctc)\"/><ellipse cx=\"119\" cy=\"94\" rx=\"5\" ry=\"9\" fill=\"#7a5848\"/><ellipse cx=\"181\" cy=\"94\" rx=\"5\" ry=\"9\" fill=\"#5a4034\"/><g class=\"fig-face\"><g class=\"brow brow-calm\"><path d=\"M131 82h12M157 82h12\" stroke=\"#2a1d17\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><g class=\"brow brow-angry\"><path d=\"M130 79l14 5M170 79l-14 5\" stroke=\"#1d130f\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g class=\"brow brow-sad\"><path d=\"M131 85l12-4M169 85l-12-4\" stroke=\"#2a1d17\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><ellipse cx=\"137\" cy=\"91\" rx=\"4\" ry=\"2.6\" fill=\"#1a110d\"/><ellipse cx=\"163\" cy=\"91\" rx=\"4\" ry=\"2.6\" fill=\"#1a110d\"/><path d=\"M150 94q-3 10 -1 13\" stroke=\"rgba(60,35,25,0.6)\" stroke-width=\"1.6\" fill=\"none\"/><path class=\"mouth mouth-calm\" d=\"M141 113h18\" stroke=\"#3a2018\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path class=\"mouth mouth-angry\" d=\"M140 115q10 -5 20 0\" stroke=\"#2a1410\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\"/><path class=\"mouth mouth-sad\" d=\"M141 116q9 -6 18 0\" stroke=\"#3a2018\" stroke-width=\"2.2\" fill=\"none\" stroke-linecap=\"round\"/><path class=\"mouth mouth-nervous\" d=\"M140 113q5 3 10 0t10 0\" stroke=\"#3a2018\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/></g><ellipse cx=\"150\" cy=\"90\" rx=\"31\" ry=\"37\" fill=\"url(#fShadow)\"/><path d=\"M118 86C114 54 134 46 152 46C172 46 188 56 182 86C176 68 166 60 150 60C134 60 124 68 118 86Z\" fill=\"#17120f\"/><path class=\"fig-sweat\" d=\"M178 72q4 7 0 10q-4 -3 0 -10z\" fill=\"rgba(200,230,255,0.85)\"/></g></g></svg>",
  magician: "<svg viewBox=\"0 0 300 260\" preserveAspectRatio=\"xMidYMax meet\"><defs><linearGradient id=\"fsmgc\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#dcb8a4\"/><stop offset=\"1\" stop-color=\"#3a2a22\"/></linearGradient><linearGradient id=\"fShadow\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0.25\" stop-color=\"rgba(0,0,0,0)\"/><stop offset=\"1\" stop-color=\"rgba(0,0,0,0.7)\"/></linearGradient></defs><g class=\"fig-body\"><path d=\"M114 90C106 140 110 172 126 184C134 160 130 128 128 100ZM186 90C194 140 190 172 174 184C166 160 170 128 172 100Z\" fill=\"#120d14\"/><rect x=\"136\" y=\"116\" width=\"28\" height=\"36\" fill=\"#5a4034\"/><path d=\"M30 260C34 190 88 158 150 155C212 158 266 190 270 260Z\" fill=\"#17131c\"/><path d=\"M150 156L128 166L150 226L172 166Z\" fill=\"#5a3a8a\"/><path d=\"M150 158L118 170L134 260M150 158L182 170L166 260\" stroke=\"rgba(0,0,0,0.3)\" stroke-width=\"3\" fill=\"none\"/><path d=\"M150 168l5 12 13 1-10 8 3 13-11-7-11 7 3-13-10-8 13-1z\" fill=\"#e8b923\"/><g class=\"fig-head\"><ellipse cx=\"150\" cy=\"90\" rx=\"31\" ry=\"37\" fill=\"url(#fsmgc)\"/><ellipse cx=\"119\" cy=\"94\" rx=\"5\" ry=\"9\" fill=\"#7a5848\"/><ellipse cx=\"181\" cy=\"94\" rx=\"5\" ry=\"9\" fill=\"#5a4034\"/><g class=\"fig-face\"><g class=\"brow brow-calm\"><path d=\"M131 82h12M157 82h12\" stroke=\"#2a1d17\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><g class=\"brow brow-angry\"><path d=\"M130 79l14 5M170 79l-14 5\" stroke=\"#1d130f\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g class=\"brow brow-sad\"><path d=\"M131 85l12-4M169 85l-12-4\" stroke=\"#2a1d17\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><ellipse cx=\"137\" cy=\"91\" rx=\"4\" ry=\"2.6\" fill=\"#1a110d\"/><ellipse cx=\"163\" cy=\"91\" rx=\"4\" ry=\"2.6\" fill=\"#1a110d\"/><path d=\"M150 94q-3 10 -1 13\" stroke=\"rgba(60,35,25,0.6)\" stroke-width=\"1.6\" fill=\"none\"/><path class=\"mouth mouth-calm\" d=\"M141 113h18\" stroke=\"#3a2018\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path class=\"mouth mouth-angry\" d=\"M140 115q10 -5 20 0\" stroke=\"#2a1410\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\"/><path class=\"mouth mouth-sad\" d=\"M141 116q9 -6 18 0\" stroke=\"#3a2018\" stroke-width=\"2.2\" fill=\"none\" stroke-linecap=\"round\"/><path class=\"mouth mouth-nervous\" d=\"M140 113q5 3 10 0t10 0\" stroke=\"#3a2018\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/></g><ellipse cx=\"150\" cy=\"90\" rx=\"31\" ry=\"37\" fill=\"url(#fShadow)\"/><path d=\"M116 100C110 56 132 46 152 46C174 46 192 58 184 100C180 76 168 70 150 70C132 70 122 78 116 100Z\" fill=\"#120d14\"/><path class=\"fig-sweat\" d=\"M178 72q4 7 0 10q-4 -3 0 -10z\" fill=\"rgba(200,230,255,0.85)\"/></g></g></svg>",
  rigger: "<svg viewBox=\"0 0 300 260\" preserveAspectRatio=\"xMidYMax meet\"><defs><linearGradient id=\"fsrgr\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#b98866\"/><stop offset=\"1\" stop-color=\"#3a2a22\"/></linearGradient><linearGradient id=\"fShadow\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0.25\" stop-color=\"rgba(0,0,0,0)\"/><stop offset=\"1\" stop-color=\"rgba(0,0,0,0.7)\"/></linearGradient></defs><g class=\"fig-body\"><rect x=\"136\" y=\"116\" width=\"28\" height=\"36\" fill=\"#5a4034\"/><path d=\"M30 260C34 190 88 158 150 155C212 158 266 190 270 260Z\" fill=\"#4a4e44\"/><path d=\"M150 156L128 166L150 226L172 166Z\" fill=\"#7a6a52\"/><path d=\"M96 180L122 260M204 180L178 260\" stroke=\"#2a2a20\" stroke-width=\"8\"/><rect x=\"108\" y=\"218\" width=\"24\" height=\"26\" rx=\"3\" fill=\"#2a2a20\"/><circle cx=\"192\" cy=\"228\" r=\"9\" fill=\"none\" stroke=\"#c9ced4\" stroke-width=\"3\"/><g class=\"fig-head\"><ellipse cx=\"150\" cy=\"90\" rx=\"31\" ry=\"37\" fill=\"url(#fsrgr)\"/><ellipse cx=\"119\" cy=\"94\" rx=\"5\" ry=\"9\" fill=\"#7a5848\"/><ellipse cx=\"181\" cy=\"94\" rx=\"5\" ry=\"9\" fill=\"#5a4034\"/><g class=\"fig-face\"><g class=\"brow brow-calm\"><path d=\"M131 82h12M157 82h12\" stroke=\"#2a1d17\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><g class=\"brow brow-angry\"><path d=\"M130 79l14 5M170 79l-14 5\" stroke=\"#1d130f\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g class=\"brow brow-sad\"><path d=\"M131 85l12-4M169 85l-12-4\" stroke=\"#2a1d17\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><ellipse cx=\"137\" cy=\"91\" rx=\"4\" ry=\"2.6\" fill=\"#1a110d\"/><ellipse cx=\"163\" cy=\"91\" rx=\"4\" ry=\"2.6\" fill=\"#1a110d\"/><path d=\"M150 94q-3 10 -1 13\" stroke=\"rgba(60,35,25,0.6)\" stroke-width=\"1.6\" fill=\"none\"/><path class=\"mouth mouth-calm\" d=\"M141 113h18\" stroke=\"#3a2018\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path class=\"mouth mouth-angry\" d=\"M140 115q10 -5 20 0\" stroke=\"#2a1410\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\"/><path class=\"mouth mouth-sad\" d=\"M141 116q9 -6 18 0\" stroke=\"#3a2018\" stroke-width=\"2.2\" fill=\"none\" stroke-linecap=\"round\"/><path class=\"mouth mouth-nervous\" d=\"M140 113q5 3 10 0t10 0\" stroke=\"#3a2018\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/></g><ellipse cx=\"150\" cy=\"90\" rx=\"31\" ry=\"37\" fill=\"url(#fShadow)\"/><path d=\"M114 74Q150 26 186 74L188 80H112Z\" fill=\"#e8b923\"/><rect x=\"108\" y=\"76\" width=\"84\" height=\"7\" rx=\"3\" fill=\"#c89a10\"/><path d=\"M124 106Q150 130 176 106\" stroke=\"rgba(40,26,20,0.45)\" stroke-width=\"7\" fill=\"none\"/><path class=\"fig-sweat\" d=\"M178 72q4 7 0 10q-4 -3 0 -10z\" fill=\"rgba(200,230,255,0.85)\"/></g></g></svg>",
  commander: "<svg viewBox=\"0 0 300 260\" preserveAspectRatio=\"xMidYMax meet\"><defs><linearGradient id=\"fscmd\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#c4977a\"/><stop offset=\"1\" stop-color=\"#3a2a22\"/></linearGradient><linearGradient id=\"fShadow\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0.25\" stop-color=\"rgba(0,0,0,0)\"/><stop offset=\"1\" stop-color=\"rgba(0,0,0,0.7)\"/></linearGradient></defs><g class=\"fig-body\"><rect x=\"136\" y=\"116\" width=\"28\" height=\"36\" fill=\"#5a4034\"/><path d=\"M30 260C34 190 88 158 150 155C212 158 266 190 270 260Z\" fill=\"#16283e\"/><path d=\"M150 156L128 166L150 226L172 166Z\" fill=\"#c8d2dc\"/><path d=\"M150 158L118 170L134 260M150 158L182 170L166 260\" stroke=\"rgba(0,0,0,0.3)\" stroke-width=\"3\" fill=\"none\"/><g stroke=\"#e8b923\" stroke-width=\"3\"><path d=\"M58 206h38M58 214h38M204 206h38M204 214h38\"/></g><circle cx=\"196\" cy=\"236\" r=\"8\" fill=\"#e8b923\"/><g class=\"fig-head\"><ellipse cx=\"150\" cy=\"90\" rx=\"31\" ry=\"37\" fill=\"url(#fscmd)\"/><ellipse cx=\"119\" cy=\"94\" rx=\"5\" ry=\"9\" fill=\"#7a5848\"/><ellipse cx=\"181\" cy=\"94\" rx=\"5\" ry=\"9\" fill=\"#5a4034\"/><g class=\"fig-face\"><g class=\"brow brow-calm\"><path d=\"M131 82h12M157 82h12\" stroke=\"#2a1d17\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><g class=\"brow brow-angry\"><path d=\"M130 79l14 5M170 79l-14 5\" stroke=\"#1d130f\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g class=\"brow brow-sad\"><path d=\"M131 85l12-4M169 85l-12-4\" stroke=\"#2a1d17\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><ellipse cx=\"137\" cy=\"91\" rx=\"4\" ry=\"2.6\" fill=\"#1a110d\"/><ellipse cx=\"163\" cy=\"91\" rx=\"4\" ry=\"2.6\" fill=\"#1a110d\"/><path d=\"M150 94q-3 10 -1 13\" stroke=\"rgba(60,35,25,0.6)\" stroke-width=\"1.6\" fill=\"none\"/><path class=\"mouth mouth-calm\" d=\"M141 113h18\" stroke=\"#3a2018\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path class=\"mouth mouth-angry\" d=\"M140 115q10 -5 20 0\" stroke=\"#2a1410\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\"/><path class=\"mouth mouth-sad\" d=\"M141 116q9 -6 18 0\" stroke=\"#3a2018\" stroke-width=\"2.2\" fill=\"none\" stroke-linecap=\"round\"/><path class=\"mouth mouth-nervous\" d=\"M140 113q5 3 10 0t10 0\" stroke=\"#3a2018\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/></g><ellipse cx=\"150\" cy=\"90\" rx=\"31\" ry=\"37\" fill=\"url(#fShadow)\"/><path d=\"M118 84C116 52 134 44 152 44C172 44 186 54 182 84C178 68 166 62 150 62C134 62 124 68 118 84Z\" fill=\"#9a968e\"/><path d=\"M132 108q18 -6 36 0\" stroke=\"#8a867e\" stroke-width=\"5\" fill=\"none\"/><path class=\"fig-sweat\" d=\"M178 72q4 7 0 10q-4 -3 0 -10z\" fill=\"rgba(200,230,255,0.85)\"/></g></g></svg>",
  lifesupport: "<svg viewBox=\"0 0 300 260\" preserveAspectRatio=\"xMidYMax meet\"><defs><linearGradient id=\"fslfs\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#cd9e80\"/><stop offset=\"1\" stop-color=\"#3a2a22\"/></linearGradient><linearGradient id=\"fShadow\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0.25\" stop-color=\"rgba(0,0,0,0)\"/><stop offset=\"1\" stop-color=\"rgba(0,0,0,0.7)\"/></linearGradient></defs><g class=\"fig-body\"><rect x=\"136\" y=\"116\" width=\"28\" height=\"36\" fill=\"#5a4034\"/><path d=\"M30 260C34 190 88 158 150 155C212 158 266 190 270 260Z\" fill=\"#c8621e\"/><path d=\"M150 156L128 166L150 226L172 166Z\" fill=\"#3a3f46\"/><path d=\"M150 190V260\" stroke=\"#8a3c0c\" stroke-width=\"4\"/><rect x=\"66\" y=\"208\" width=\"40\" height=\"26\" rx=\"3\" fill=\"#a84e14\"/><rect x=\"194\" y=\"208\" width=\"40\" height=\"14\" rx=\"2\" fill=\"#e8eef0\"/><g class=\"fig-head\"><ellipse cx=\"150\" cy=\"90\" rx=\"31\" ry=\"37\" fill=\"url(#fslfs)\"/><ellipse cx=\"119\" cy=\"94\" rx=\"5\" ry=\"9\" fill=\"#7a5848\"/><ellipse cx=\"181\" cy=\"94\" rx=\"5\" ry=\"9\" fill=\"#5a4034\"/><g class=\"fig-face\"><g class=\"brow brow-calm\"><path d=\"M131 82h12M157 82h12\" stroke=\"#2a1d17\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><g class=\"brow brow-angry\"><path d=\"M130 79l14 5M170 79l-14 5\" stroke=\"#1d130f\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g class=\"brow brow-sad\"><path d=\"M131 85l12-4M169 85l-12-4\" stroke=\"#2a1d17\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><ellipse cx=\"137\" cy=\"91\" rx=\"4\" ry=\"2.6\" fill=\"#1a110d\"/><ellipse cx=\"163\" cy=\"91\" rx=\"4\" ry=\"2.6\" fill=\"#1a110d\"/><path d=\"M150 94q-3 10 -1 13\" stroke=\"rgba(60,35,25,0.6)\" stroke-width=\"1.6\" fill=\"none\"/><path class=\"mouth mouth-calm\" d=\"M141 113h18\" stroke=\"#3a2018\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path class=\"mouth mouth-angry\" d=\"M140 115q10 -5 20 0\" stroke=\"#2a1410\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\"/><path class=\"mouth mouth-sad\" d=\"M141 116q9 -6 18 0\" stroke=\"#3a2018\" stroke-width=\"2.2\" fill=\"none\" stroke-linecap=\"round\"/><path class=\"mouth mouth-nervous\" d=\"M140 113q5 3 10 0t10 0\" stroke=\"#3a2018\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/></g><ellipse cx=\"150\" cy=\"90\" rx=\"31\" ry=\"37\" fill=\"url(#fShadow)\"/><path d=\"M116 94C110 54 134 44 152 44C174 44 192 56 184 94C180 70 170 60 150 60C136 68 124 74 116 94Z\" fill=\"#2a1c12\"/><path d=\"M116 90Q150 42 184 90\" stroke=\"#222\" stroke-width=\"5\" fill=\"none\"/><rect x=\"110\" y=\"84\" width=\"11\" height=\"17\" rx=\"5\" fill=\"#222\"/><path class=\"fig-sweat\" d=\"M178 72q4 7 0 10q-4 -3 0 -10z\" fill=\"rgba(200,230,255,0.85)\"/></g></g></svg>",
  medic: "<svg viewBox=\"0 0 300 260\" preserveAspectRatio=\"xMidYMax meet\"><defs><linearGradient id=\"fsmdc\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#dab49a\"/><stop offset=\"1\" stop-color=\"#3a2a22\"/></linearGradient><linearGradient id=\"fShadow\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0.25\" stop-color=\"rgba(0,0,0,0)\"/><stop offset=\"1\" stop-color=\"rgba(0,0,0,0.7)\"/></linearGradient></defs><g class=\"fig-body\"><rect x=\"136\" y=\"116\" width=\"28\" height=\"36\" fill=\"#5a4034\"/><path d=\"M30 260C34 190 88 158 150 155C212 158 266 190 270 260Z\" fill=\"#eef2f4\"/><path d=\"M150 156L128 166L150 226L172 166Z\" fill=\"#2a6a7a\"/><path d=\"M150 158L118 170L134 260M150 158L182 170L166 260\" stroke=\"rgba(0,0,0,0.3)\" stroke-width=\"3\" fill=\"none\"/><path d=\"M128 166Q118 214 142 222Q166 214 172 166\" stroke=\"#222\" stroke-width=\"3.5\" fill=\"none\"/><circle cx=\"142\" cy=\"224\" r=\"8\" fill=\"#9aa4ae\"/><rect x=\"196\" y=\"202\" width=\"22\" height=\"22\" rx=\"3\" fill=\"#c3262e\"/><path d=\"M207 206v14M200 213h14\" stroke=\"#fff\" stroke-width=\"4\"/><g class=\"fig-head\"><ellipse cx=\"150\" cy=\"90\" rx=\"31\" ry=\"37\" fill=\"url(#fsmdc)\"/><ellipse cx=\"119\" cy=\"94\" rx=\"5\" ry=\"9\" fill=\"#7a5848\"/><ellipse cx=\"181\" cy=\"94\" rx=\"5\" ry=\"9\" fill=\"#5a4034\"/><g class=\"fig-face\"><g class=\"brow brow-calm\"><path d=\"M131 82h12M157 82h12\" stroke=\"#2a1d17\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><g class=\"brow brow-angry\"><path d=\"M130 79l14 5M170 79l-14 5\" stroke=\"#1d130f\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g class=\"brow brow-sad\"><path d=\"M131 85l12-4M169 85l-12-4\" stroke=\"#2a1d17\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><ellipse cx=\"137\" cy=\"91\" rx=\"4\" ry=\"2.6\" fill=\"#1a110d\"/><ellipse cx=\"163\" cy=\"91\" rx=\"4\" ry=\"2.6\" fill=\"#1a110d\"/><path d=\"M150 94q-3 10 -1 13\" stroke=\"rgba(60,35,25,0.6)\" stroke-width=\"1.6\" fill=\"none\"/><path class=\"mouth mouth-calm\" d=\"M141 113h18\" stroke=\"#3a2018\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path class=\"mouth mouth-angry\" d=\"M140 115q10 -5 20 0\" stroke=\"#2a1410\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\"/><path class=\"mouth mouth-sad\" d=\"M141 116q9 -6 18 0\" stroke=\"#3a2018\" stroke-width=\"2.2\" fill=\"none\" stroke-linecap=\"round\"/><path class=\"mouth mouth-nervous\" d=\"M140 113q5 3 10 0t10 0\" stroke=\"#3a2018\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/></g><ellipse cx=\"150\" cy=\"90\" rx=\"31\" ry=\"37\" fill=\"url(#fShadow)\"/><path d=\"M116 94C110 54 134 44 152 44C174 44 192 56 184 94C180 70 170 60 150 60C136 68 124 74 116 94Z\" fill=\"#1c1612\"/><g stroke=\"#8a9198\" stroke-width=\"1.6\" fill=\"rgba(200,220,235,0.1)\"><rect x=\"127\" y=\"85\" width=\"19\" height=\"11\" rx=\"4\"/><rect x=\"154\" y=\"85\" width=\"19\" height=\"11\" rx=\"4\"/><path d=\"M146 90h8\" fill=\"none\"/></g><path class=\"fig-sweat\" d=\"M178 72q4 7 0 10q-4 -3 0 -10z\" fill=\"rgba(200,230,255,0.85)\"/></g></g></svg>",
  geologist: "<svg viewBox=\"0 0 300 260\" preserveAspectRatio=\"xMidYMax meet\"><defs><linearGradient id=\"fsgeo\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#cfa084\"/><stop offset=\"1\" stop-color=\"#3a2a22\"/></linearGradient><linearGradient id=\"fShadow\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0.25\" stop-color=\"rgba(0,0,0,0)\"/><stop offset=\"1\" stop-color=\"rgba(0,0,0,0.7)\"/></linearGradient></defs><g class=\"fig-body\"><path d=\"M114 92C108 120 114 140 128 142L128 98ZM186 92C192 120 186 140 172 142L172 98Z\" fill=\"#4a2e1c\"/><rect x=\"136\" y=\"116\" width=\"28\" height=\"36\" fill=\"#5a4034\"/><path d=\"M30 260C34 190 88 158 150 155C212 158 266 190 270 260Z\" fill=\"#6a5a3a\"/><path d=\"M150 156L128 166L150 226L172 166Z\" fill=\"#d8cdb4\"/><path d=\"M112 160Q150 184 188 160\" stroke=\"#8a2a24\" stroke-width=\"9\" fill=\"none\"/><rect x=\"70\" y=\"206\" width=\"34\" height=\"24\" rx=\"3\" fill=\"#544626\"/><g class=\"fig-head\"><ellipse cx=\"150\" cy=\"90\" rx=\"31\" ry=\"37\" fill=\"url(#fsgeo)\"/><ellipse cx=\"119\" cy=\"94\" rx=\"5\" ry=\"9\" fill=\"#7a5848\"/><ellipse cx=\"181\" cy=\"94\" rx=\"5\" ry=\"9\" fill=\"#5a4034\"/><g class=\"fig-face\"><g class=\"brow brow-calm\"><path d=\"M131 82h12M157 82h12\" stroke=\"#2a1d17\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><g class=\"brow brow-angry\"><path d=\"M130 79l14 5M170 79l-14 5\" stroke=\"#1d130f\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g class=\"brow brow-sad\"><path d=\"M131 85l12-4M169 85l-12-4\" stroke=\"#2a1d17\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><ellipse cx=\"137\" cy=\"91\" rx=\"4\" ry=\"2.6\" fill=\"#1a110d\"/><ellipse cx=\"163\" cy=\"91\" rx=\"4\" ry=\"2.6\" fill=\"#1a110d\"/><path d=\"M150 94q-3 10 -1 13\" stroke=\"rgba(60,35,25,0.6)\" stroke-width=\"1.6\" fill=\"none\"/><path class=\"mouth mouth-calm\" d=\"M141 113h18\" stroke=\"#3a2018\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path class=\"mouth mouth-angry\" d=\"M140 115q10 -5 20 0\" stroke=\"#2a1410\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\"/><path class=\"mouth mouth-sad\" d=\"M141 116q9 -6 18 0\" stroke=\"#3a2018\" stroke-width=\"2.2\" fill=\"none\" stroke-linecap=\"round\"/><path class=\"mouth mouth-nervous\" d=\"M140 113q5 3 10 0t10 0\" stroke=\"#3a2018\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/></g><ellipse cx=\"150\" cy=\"90\" rx=\"31\" ry=\"37\" fill=\"url(#fShadow)\"/><path d=\"M116 100C110 56 132 46 152 46C174 46 192 58 184 100C180 76 168 70 150 70C132 70 122 78 116 100Z\" fill=\"#54341f\"/><g stroke=\"#4a3a2a\" stroke-width=\"1.8\" fill=\"rgba(200,220,235,0.12)\"><circle cx=\"137\" cy=\"91\" r=\"8.5\"/><circle cx=\"163\" cy=\"91\" r=\"8.5\"/><path d=\"M145.5 91h9\" fill=\"none\"/></g><path class=\"fig-sweat\" d=\"M178 72q4 7 0 10q-4 -3 0 -10z\" fill=\"rgba(200,230,255,0.85)\"/></g></g></svg>",
  analyst: "<svg viewBox=\"0 0 300 260\" preserveAspectRatio=\"xMidYMax meet\"><defs><linearGradient id=\"fsanl\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#e0bca4\"/><stop offset=\"1\" stop-color=\"#3a2a22\"/></linearGradient><linearGradient id=\"fShadow\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0.25\" stop-color=\"rgba(0,0,0,0)\"/><stop offset=\"1\" stop-color=\"rgba(0,0,0,0.7)\"/></linearGradient></defs><g class=\"fig-body\"><rect x=\"136\" y=\"116\" width=\"28\" height=\"36\" fill=\"#5a4034\"/><path d=\"M30 260C34 190 88 158 150 155C212 158 266 190 270 260Z\" fill=\"#3a3f4a\"/><path d=\"M112 156Q150 186 188 156\" stroke=\"#2a2e38\" stroke-width=\"11\" fill=\"none\"/><path d=\"M140 172V232M160 172V232\" stroke=\"#9fe8ff\" stroke-width=\"2\"/><rect x=\"132\" y=\"236\" width=\"36\" height=\"14\" rx=\"3\" fill=\"#2a2e38\"/><g class=\"fig-head\"><ellipse cx=\"150\" cy=\"90\" rx=\"31\" ry=\"37\" fill=\"url(#fsanl)\"/><ellipse cx=\"119\" cy=\"94\" rx=\"5\" ry=\"9\" fill=\"#7a5848\"/><ellipse cx=\"181\" cy=\"94\" rx=\"5\" ry=\"9\" fill=\"#5a4034\"/><g class=\"fig-face\"><g class=\"brow brow-calm\"><path d=\"M131 82h12M157 82h12\" stroke=\"#2a1d17\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><g class=\"brow brow-angry\"><path d=\"M130 79l14 5M170 79l-14 5\" stroke=\"#1d130f\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g class=\"brow brow-sad\"><path d=\"M131 85l12-4M169 85l-12-4\" stroke=\"#2a1d17\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><ellipse cx=\"137\" cy=\"91\" rx=\"4\" ry=\"2.6\" fill=\"#1a110d\"/><ellipse cx=\"163\" cy=\"91\" rx=\"4\" ry=\"2.6\" fill=\"#1a110d\"/><path d=\"M150 94q-3 10 -1 13\" stroke=\"rgba(60,35,25,0.6)\" stroke-width=\"1.6\" fill=\"none\"/><path class=\"mouth mouth-calm\" d=\"M141 113h18\" stroke=\"#3a2018\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path class=\"mouth mouth-angry\" d=\"M140 115q10 -5 20 0\" stroke=\"#2a1410\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\"/><path class=\"mouth mouth-sad\" d=\"M141 116q9 -6 18 0\" stroke=\"#3a2018\" stroke-width=\"2.2\" fill=\"none\" stroke-linecap=\"round\"/><path class=\"mouth mouth-nervous\" d=\"M140 113q5 3 10 0t10 0\" stroke=\"#3a2018\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/></g><ellipse cx=\"150\" cy=\"90\" rx=\"31\" ry=\"37\" fill=\"url(#fShadow)\"/><path d=\"M116 100C110 56 132 46 152 46C174 46 192 58 184 100C180 76 168 70 150 70C132 70 122 78 116 100Z\" fill=\"#16110f\"/><g stroke=\"#4a3a2a\" stroke-width=\"1.8\" fill=\"rgba(200,220,235,0.12)\"><circle cx=\"137\" cy=\"91\" r=\"8.5\"/><circle cx=\"163\" cy=\"91\" r=\"8.5\"/><path d=\"M145.5 91h9\" fill=\"none\"/></g><path class=\"fig-sweat\" d=\"M178 72q4 7 0 10q-4 -3 0 -10z\" fill=\"rgba(200,230,255,0.85)\"/></g></g></svg>",
  default: "<svg viewBox=\"0 0 300 260\" preserveAspectRatio=\"xMidYMax meet\"><defs><linearGradient id=\"fsdf\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#c79a7c\"/><stop offset=\"1\" stop-color=\"#3a2a22\"/></linearGradient><linearGradient id=\"fShadow\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0.25\" stop-color=\"rgba(0,0,0,0)\"/><stop offset=\"1\" stop-color=\"rgba(0,0,0,0.7)\"/></linearGradient></defs><g class=\"fig-body\"><rect x=\"136\" y=\"116\" width=\"28\" height=\"36\" fill=\"#5a4034\"/><path d=\"M30 260C34 190 88 158 150 155C212 158 266 190 270 260Z\" fill=\"#24282b\"/><path d=\"M150 156L134 166L150 200L166 166Z\" fill=\"#8a8f92\"/><path d=\"M150 158L120 168L138 260M150 158L180 168L162 260\" stroke=\"rgba(0,0,0,0.35)\" stroke-width=\"3\" fill=\"none\"/><path d=\"M60 205C75 185 100 172 120 168\" stroke=\"rgba(255,255,255,0.08)\" stroke-width=\"5\" fill=\"none\"/><g class=\"fig-head\"><ellipse cx=\"150\" cy=\"90\" rx=\"31\" ry=\"37\" fill=\"url(#fsdf)\"/><ellipse cx=\"119\" cy=\"94\" rx=\"5\" ry=\"9\" fill=\"#7a5848\"/><ellipse cx=\"181\" cy=\"94\" rx=\"5\" ry=\"9\" fill=\"#5a4034\"/><g class=\"fig-face\"><g class=\"brow brow-calm\"><path d=\"M131 82h12M157 82h12\" stroke=\"#2a1d17\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><g class=\"brow brow-angry\"><path d=\"M130 79l14 5M170 79l-14 5\" stroke=\"#1d130f\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g class=\"brow brow-sad\"><path d=\"M131 85l12-4M169 85l-12-4\" stroke=\"#2a1d17\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><ellipse cx=\"137\" cy=\"91\" rx=\"4\" ry=\"2.6\" fill=\"#1a110d\"/><ellipse cx=\"163\" cy=\"91\" rx=\"4\" ry=\"2.6\" fill=\"#1a110d\"/><path d=\"M150 94q-3 10 -1 13\" stroke=\"rgba(60,35,25,0.6)\" stroke-width=\"1.6\" fill=\"none\"/><path class=\"mouth mouth-calm\" d=\"M141 113h18\" stroke=\"#3a2018\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path class=\"mouth mouth-angry\" d=\"M140 115q10 -5 20 0\" stroke=\"#2a1410\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\"/><path class=\"mouth mouth-sad\" d=\"M141 116q9 -6 18 0\" stroke=\"#3a2018\" stroke-width=\"2.2\" fill=\"none\" stroke-linecap=\"round\"/><path class=\"mouth mouth-nervous\" d=\"M140 113q5 3 10 0t10 0\" stroke=\"#3a2018\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/></g><ellipse cx=\"150\" cy=\"90\" rx=\"31\" ry=\"37\" fill=\"url(#fShadow)\"/><path d=\"M119 84C116 54 134 48 152 48C172 48 186 58 181 86C176 70 166 62 150 62C134 62 124 70 119 84Z\" fill=\"#1a1412\"/><path class=\"fig-sweat\" d=\"M178 72q4 7 0 10q-4 -3 0 -10z\" fill=\"rgba(200,230,255,0.85)\"/></g></g></svg>",
};

// 2-2. 에피소드별 소리 (public/js/sound.js). 배경음 1개 + 상황별 효과음. 사건 분위기에 맞춰 고른다.
// 튜토리얼 인물은 기존 그림을 재사용한다.
SUSPECT_FIGURES.rookie = SUSPECT_FIGURES.assistant;
SUSPECT_FIGURES.janitor = SUSPECT_FIGURES.innkeeper;
SUSPECT_FIGURES.senior = SUSPECT_FIGURES.caretaker;

const EPISODE_SOUND = {
  // 심해 기지: 낮은 압력음, 소나, 기포
  'deepsea-010': {
    bgm: 'abyss',
    sfx: { clue: 'shutter', locked: 'buzz', message: 'blip', hint: 'sparkle', accuse: 'boom', success: 'stamp', fail: 'drone' },
  },
  // 서커스 천막: 삐걱이는 오르골 회전목마
  'circus-009': {
    bgm: 'carousel',
    sfx: { clue: 'chime', locked: 'buzz', message: 'keys', hint: 'sparkle', accuse: 'boom', success: 'fanfare', fail: 'descend' },
  },
  // 조용한 서고: 느린 시계와 오르골빛 피아노
  'library-008': {
    bgm: 'library',
    sfx: { clue: 'typewriter', locked: 'thud', message: 'blip', hint: 'paper', accuse: 'gavel', success: 'fanfare', fail: 'descend' },
  },
  // 튜토리얼: 가벼운 째깍 시계, 밝은 효과음
  'tutorial-000': {
    bgm: 'clock',
    sfx: { clue: 'chime', locked: 'buzz', message: 'blip', hint: 'sparkle', accuse: 'gavel', success: 'fanfare', fail: 'descend' },
  },
  // 폭우 속 저택 독살: 빗소리와 천둥, 고전 추리물 같은 타자기·판사봉·도장
  'mansion-001': {
    bgm: 'rain',
    sfx: { clue: 'typewriter', locked: 'thud', message: 'blip', hint: 'paper', accuse: 'gavel', success: 'stamp', fail: 'descend' },
  },
  // 심야 라디오 생방송 유출: 늦은 밤 라디오 재즈, 방송국 알림음·타자 소리·쇼 팡파레
  'studio-003': {
    bgm: 'noir',
    sfx: { clue: 'chime', locked: 'buzz', message: 'keys', hint: 'sparkle', accuse: 'boom', success: 'fanfare', fail: 'descend' },
  },
  // 폭설 속 천문대 살인: 눈보라와 별빛, 차갑고 맑은 반짝임·경고 부저·어두운 울림
  'observatory-004': {
    bgm: 'blizzard',
    sfx: { clue: 'chime', locked: 'buzz', message: 'blip', hint: 'sparkle', accuse: 'boom', success: 'stamp', fail: 'drone' },
  },
  // 축제 전날 밤 학교: 들뜬 듯 조여 오는 신스, 경쾌한 알림음과 팡파레
  'school-005': {
    bgm: 'suspense',
    sfx: { clue: 'chime', locked: 'buzz', message: 'blip', hint: 'sparkle', accuse: 'gavel', success: 'fanfare', fail: 'descend' },
  },
  // 마지막 만찬 레스토랑: 촛불 아래 쓸쓸한 왈츠, 종이 넘기는 소리와 도장
  'restaurant-006': {
    bgm: 'candle',
    sfx: { clue: 'chime', locked: 'thud', message: 'keys', hint: 'paper', accuse: 'boom', success: 'stamp', fail: 'descend' },
  },
  // 해무 속 등대섬: 파도와 무적 소리, 카메라 셔터 같은 단서음과 어두운 울림
  'lighthouse-007': {
    bgm: 'fog',
    sfx: { clue: 'shutter', locked: 'thud', message: 'blip', hint: 'paper', accuse: 'boom', success: 'stamp', fail: 'drone' },
  },
};
const DEFAULT_SOUND = { bgm: 'clock', sfx: {} };

// 3. 에피소드별 현장 배치 (사건 JSON 에 scene 이 없을 때 쓰는 기본 배치)
const EPISODES_DB = {
  'tutorial-000': {
    id: 'tutorial-000',
    public: {
      title: '수사 매뉴얼 · 사라진 생일 케이크',
      roomTitle: 'F5 수사본부 사무실 (훈련)',
      sceneTheme: 'hq_office',
      hotspots: [
        { mode: 'clue', clueId: 'k01', iconType: 'schedule_sheet', label: '📋 사건 개요 화이트보드', x: 31, y: 12 },
        { mode: 'investigate', target: 'office_fridge', clueId: 'k02', iconType: 'freezer_door', label: '🧊 사무실 냉장고', x: 58, y: 36 },
        { mode: 'investigate', target: 'senior_desk', clueId: 'k06', iconType: 'drawer', label: '🍪 선임 형사의 책상', x: 24, y: 58 },
        { mode: 'investigate', target: 'rookie_locker', clueId: 'k04', iconType: 'school_locker', label: '🔐 신입 형사의 사물함', x: 82, y: 33, lock: true }
      ]
    },
  },
  'mansion-001': {
    id: 'mansion-001',
    public: {
      title: '송림 저택의 마지막 밤',
      roomTitle: '송림 저택 2층 서재 & 보안 모니터실',
      sceneTheme: 'mansion_study',
      // 3D 로 그린 현장 (tools/scene-render/scenes/mansion.js). area 는 그림에 대한 % [x, y, w, h]
      image: './images/scenes/mansion-001.jpg',
      fx: [
        { type: 'rain', area: [23.9, 9, 15.2, 39.5] },
        { type: 'lightning' },
        { type: 'fire' },
        { type: 'lamp', area: [56, 40, 24, 34] },
        { type: 'screen', area: [87.6, 34.2, 9.8, 14.2] },
        { type: 'dust', area: [45, 30, 35, 40] }
      ],
      hotspots: [
        { mode: 'investigate', target: 'inner_door', clueId: 'c14', iconType: 'door', label: '🚪 서재의 안쪽 문', area: [4, 16.3, 15.4, 56.8], inspect: 'flashlight' },
        { mode: 'clue', clueId: 'c03', iconType: 'window', label: '🌧️ 폭우로 고립된 창밖', area: [23.3, 8.2, 16.5, 41.3] },
        { mode: 'investigate', target: 'medicine_cabinet', clueId: 'c04', iconType: 'medicine_cabinet', label: '💊 서재 약장', area: [44.4, 15.7, 12.4, 27.4], inspect: 'bottles' },
        { mode: 'clue', clueId: 'c01', iconType: 'armchair', label: '🪑 안락의자 현장', area: [7, 43.4, 20.5, 42] },
        { mode: 'clue', clueId: 'c02', iconType: 'tray', label: '🍷 취침 전 쟁반', area: [26, 59.4, 11.9, 13.4] },
        { mode: 'investigate', target: 'study_desk', clueId: 'c07', iconType: 'document', label: '📄 서재 책상 위 서류', area: [47, 58, 16.5, 10], inspect: 'papers' },
        { mode: 'investigate', target: 'desk_drawer', clueId: 'c10', iconType: 'drawer', label: '🗄️ 서재 책상 서랍', area: [66.4, 70.7, 8.7, 10.5], lock: true },
        { mode: 'investigate', target: 'cctv', clueId: 'c06', iconType: 'cctv', label: '📹 보안실 복도 CCTV', area: [85.8, 32.2, 13.7, 18.7], lock: true },
        { mode: 'investigate', target: 'doctor_bag', clueId: 'c13', iconType: 'bag', label: '🧰 오진석의 의료 가방', area: [80.2, 72.5, 15, 21.5], inspect: 'bag' }
      ]
    },
  },
  'studio-003': {
    id: 'studio-003',
    public: {
      title: '심야 생방송, 사라진 신곡',
      roomTitle: '방송국 9층 라디오 부스 & 조정실',
      sceneTheme: 'radio_studio',
      hotspots: [
        { mode: 'investigate', target: 'stair_door', clueId: 'r12', iconType: 'door', label: '🚪 비상구 문', x: 2.5, y: 25 },
        { mode: 'investigate', target: 'key_box', clueId: 'r04', iconType: 'key_box', label: '🔑 공용 열쇠함', x: 13.5, y: 21 },
        { mode: 'clue', clueId: 'r03', iconType: 'monitor', label: '🖥️ 유출 게시물', x: 33, y: 37.5 },
        { mode: 'investigate', target: 'writer_note', clueId: 'r11', iconType: 'document', label: '📓 작가의 노트', x: 22.5, y: 52 },
        { mode: 'investigate', target: 'studio_console', clueId: 'r05', iconType: 'studio_console', label: '🎛️ 믹싱 콘솔', x: 47, y: 50, lock: true },
        { mode: 'clue', clueId: 'r02', iconType: 'clipboard', label: '📋 생방송 진행표', x: 66.5, y: 45.5 },
        { mode: 'clue', clueId: 'r01', iconType: 'drawer', label: '🗄️ 텅 빈 USB가 있던 서랍', x: 32.5, y: 70 },
        { mode: 'investigate', target: 'trash_bin', clueId: 'r06', iconType: 'trash_bin', label: '🗑️ 부스 휴지통', x: 64, y: 75 },
        { mode: 'investigate', target: 'engineer_bag', clueId: 'r09', iconType: 'engineer_bag', label: '🎒 마석진의 장비 가방', x: 79, y: 54.5, lock: true }
      ]
    },
  },
  'observatory-004': {
    id: 'observatory-004',
    public: {
      title: '자정의 천문대, 마지막 관측',
      roomTitle: '별마루 천문대 관측 돔',
      sceneTheme: 'observatory_dome',
      hotspots: [
        { mode: 'investigate', target: 'server_rack', clueId: 'o06', iconType: 'server_rack', label: '💽 관측 컴퓨터', x: 1, y: 2, lock: true },
        { mode: 'investigate', target: 'slit_panel', clueId: 'o07', iconType: 'slit_panel', label: '🎚️ 돔 슬릿 제어판', x: 13, y: 20 },
        { mode: 'clue', clueId: 'o03', iconType: 'snow_window', label: '❄️ 폭설에 갇힌 창밖', x: 25, y: 2.5 },
        { mode: 'clue', clueId: 'o02', iconType: 'telescope', label: '🔭 주 망원경', x: 35, y: 3 },
        { mode: 'investigate', target: 'dome_ladder', clueId: 'o08', iconType: 'dome_ladder', label: '🪜 얼어붙은 사다리', x: 60, y: 12 },
        { mode: 'clue', clueId: 'o01', iconType: 'body_outline', label: '⚠️ 대장이 쓰러져 있던 자리', x: 47, y: 71 },
        { mode: 'investigate', target: 'dome_console', clueId: 'o04', iconType: 'dome_console', label: '🖥️ 관측 제어 콘솔', x: 12, y: 51.5 },
        { mode: 'investigate', target: 'chief_laptop', clueId: 'o12', iconType: 'chief_laptop', label: '💻 대장의 노트북', x: 28, y: 54 },
        { mode: 'investigate', target: 'corridor_cctv', clueId: 'o10', iconType: 'cctv', label: '📹 돔 앞 복도 CCTV', x: 75, y: 11 },
        { mode: 'investigate', target: 'patrol_board', clueId: 'o15', iconType: 'patrol_board', label: '📋 순찰판', x: 87, y: 34 },
        { mode: 'investigate', target: 'student_backpack', clueId: 'o16', iconType: 'student_backpack', label: '🎒 민하늘의 배낭', x: 72, y: 63, lock: true }
      ]
    },
  },
  'school-005': {
    id: 'school-005',
    public: {
      title: '축제 전야, 사라진 공연비',
      roomTitle: '한빛고 2층 학생회실',
      sceneTheme: 'school_council',
      hotspots: [
        { mode: 'clue', clueId: 's03', iconType: 'window', label: '🌧️ 비 오는 밤의 학교', x: 1.5, y: 8 },
        { mode: 'clue', clueId: 's02', iconType: 'schedule_sheet', label: '📅 축제 준비 일정표', x: 26, y: 13 },
        { mode: 'investigate', target: 'band_poster', clueId: 's07', iconType: 'band_poster', label: '🎸 밴드부 공연 포스터', x: 70, y: 9 },
        { mode: 'investigate', target: 'key_ledger', clueId: 's04', iconType: 'key_ledger', label: '🔑 수위실 열쇠 대장', x: 56, y: 26 },
        { mode: 'clue', clueId: 's01', iconType: 'safe', label: '🗄️ 텅 빈 금고', x: 13, y: 49 },
        { mode: 'investigate', target: 'president_desk', clueId: 's11', iconType: 'student_desk', label: '📝 학생회장 책상', x: 27, y: 55 },
        { mode: 'investigate', target: 'drum_case', clueId: 's05', iconType: 'drum_case', label: '🥁 밴드부 악기 케이스', x: 52, y: 63, lock: true },
        { mode: 'investigate', target: 'school_trash', clueId: 's06', iconType: 'trash_bin', label: '🗑️ 학생회실 휴지통', x: 72, y: 66 },
        { mode: 'investigate', target: 'drummer_locker', clueId: 's10', iconType: 'school_locker', label: '🔐 차민혁의 사물함', x: 84, y: 38, lock: true }
      ]
    },
  },
  'lighthouse-007': {
    id: 'lighthouse-007',
    public: {
      title: '해무 속 등대, 새벽 네 시의 신호',
      roomTitle: '소리섬 등대 1층 — 나선 계단 아래',
      sceneTheme: 'lighthouse_base',
      hotspots: [
        { mode: 'clue', clueId: 'l03', iconType: 'fog_porthole', label: '🌫️ 해무 낀 둥근 창', x: 2.5, y: 9 },
        { mode: 'investigate', target: 'morse_chart', clueId: 'l04', iconType: 'morse_chart', label: '📃 모스 부호표', x: 18.5, y: 9 },
        { mode: 'clue', clueId: 'l02', iconType: 'signal_key', label: '📡 등대 점멸 기록', x: 26, y: 53 },
        { mode: 'investigate', target: 'keeper_safe', clueId: 'l10', iconType: 'keeper_safe', label: '🔐 등대지기의 금고', x: 12, y: 60, lock: true },
        { mode: 'investigate', target: 'research_desk', clueId: 'l15', iconType: 'research_laptop', label: '💻 연구 책상의 노트북', x: 41, y: 53 },
        { mode: 'clue', clueId: 'l01', iconType: 'body_outline', label: '⚠️ 계단 아래 쓰러져 있던 자리', x: 55, y: 74 },
        { mode: 'investigate', target: 'timelapse_camera', clueId: 'l05', iconType: 'timelapse_camera', label: '📷 입구 창턱의 카메라', x: 77, y: 8, lock: true },
        { mode: 'investigate', target: 'guest_raincoat', clueId: 'l12', iconType: 'guest_raincoat', label: '🧥 탁재훈의 노란 우비', x: 77, y: 44 }
      ]
    },
  },
  'restaurant-006': {
    id: 'restaurant-006',
    public: {
      title: '라 루체, 마지막 만찬',
      roomTitle: '레스토랑 라 루체 — 홀과 주방',
      sceneTheme: 'restaurant_kitchen',
      hotspots: [
        { mode: 'clue', clueId: 'n03', iconType: 'closing_sign', label: '🕯️ 마지막 영업 안내판', x: 2, y: 14 },
        { mode: 'investigate', target: 'michelin_plaque', clueId: 'n05', iconType: 'michelin_plaque', label: '⭐ 첫 별 인증 액자', x: 17, y: 7 },
        { mode: 'investigate', target: 'wine_rack', clueId: 'n09', iconType: 'wine_rack', label: '🍷 와인 진열장', x: 18, y: 33, lock: true },
        { mode: 'investigate', target: 'cellar_door', clueId: 'n07', iconType: 'cellar_door', label: '🚪 와인 셀러 문', x: 36, y: 14, lock: true },
        { mode: 'clue', clueId: 'n02', iconType: 'course_menu', label: '📜 마지막 만찬 코스표', x: 54, y: 8 },
        { mode: 'investigate', target: 'recipe_notebook', clueId: 'n14', iconType: 'recipe_notebook', label: '📒 수셰프의 레시피 노트', x: 48.5, y: 43 },
        { mode: 'investigate', target: 'sommelier_locker', clueId: 'n11', iconType: 'sommelier_locker', label: '🧥 소믈리에 사물함', x: 64, y: 47 },
        { mode: 'clue', clueId: 'n01', iconType: 'freezer_door', label: '❄️ 냉동 창고 문', x: 71.5, y: 12 },
        { mode: 'investigate', target: 'freezer_panel', clueId: 'n04', iconType: 'freezer_panel', label: '📟 냉동 창고 기록기', x: 82.5, y: 59 }
      ]
    },
  },
  'library-008': {
    id: 'library-008',
    public: {
      title: '폐관 후의 도서관, 사라진 초판본',
      roomTitle: '달빛시립도서관 특별자료실',
      sceneTheme: 'library_hall',
      hotspots: [
        { mode: 'clue', clueId: 'b02', iconType: 'lib_schedule', label: '📅 전시 준비 일정표', x: 4, y: 9 },
        { mode: 'clue', clueId: 'b03', iconType: 'lib_sign', label: '🔖 청구기호 안내판', x: 23, y: 9 },
        { mode: 'clue', clueId: 'b01', iconType: 'lib_case', label: '🏛️ 빈 유리 진열장', x: 42, y: 52 },
        { mode: 'investigate', target: 'security_gate', clueId: 'b04', iconType: 'lib_gate', label: '🚪 보안 게이트', x: 81, y: 47 },
        { mode: 'investigate', target: 'card_catalog', clueId: 'b05', iconType: 'lib_catalog', label: '🗃️ 옛 목록 카드함', x: 22, y: 53, lock: true },
        { mode: 'investigate', target: 'librarian_desk', clueId: 'b06', iconType: 'lib_desk', label: '🖋️ 사서 책상', x: 61, y: 57 },
        { mode: 'investigate', target: 'volunteer_bag', clueId: 'b07', iconType: 'lib_bag', label: '🎒 봉사자의 가방', x: 3, y: 60 },
        { mode: 'investigate', target: 'club_locker', clueId: 'b11', iconType: 'lib_locker', label: '🔐 독서모임 사물함', x: 74, y: 9, lock: true }
      ]
    },
  },
  'circus-009': {
    id: 'circus-009',
    public: {
      title: '별무리 서커스, 끊어진 공중그네',
      roomTitle: '별무리 서커스 대천막 — 중앙 무대',
      sceneTheme: 'circus_tent',
      hotspots: [
        { mode: 'clue', clueId: 'p02', iconType: 'cc_board', label: '📋 공연 순서 칠판', x: 3, y: 10 },
        { mode: 'clue', clueId: 'p01', iconType: 'cc_trapeze', label: '🎪 한쪽 빠진 공중그네', x: 42, y: 7 },
        { mode: 'clue', clueId: 'p03', iconType: 'cc_wax', label: '🟤 바닥의 갈색 조각', x: 43, y: 71 },
        { mode: 'investigate', target: 'news_clipping', clueId: 'p09', iconType: 'cc_news', label: '📰 5년 전 신문 기사', x: 21, y: 13 },
        { mode: 'investigate', target: 'light_console', clueId: 'p05', iconType: 'cc_console', label: '💡 조명 콘솔', x: 63, y: 13, lock: true },
        { mode: 'investigate', target: 'ticket_booth', clueId: 'p13', iconType: 'cc_booth', label: '🎟️ 매표소 영상', x: 82, y: 8 },
        { mode: 'investigate', target: 'rig_board', clueId: 'p04', iconType: 'cc_rig', label: '🛠️ 장비 점검판', x: 3, y: 52 },
        { mode: 'investigate', target: 'victim_bag', clueId: 'p12', iconType: 'cc_bag', label: '🎒 아람의 연습 가방', x: 21, y: 63 },
        { mode: 'investigate', target: 'makeup_case', clueId: 'p11', iconType: 'cc_makeup', label: '🤡 광대의 분장 상자', x: 63, y: 58, lock: true },
        { mode: 'investigate', target: 'catcher_locker', clueId: 'p14', iconType: 'cc_locker', label: '🗄️ 곡예사의 사물함', x: 83, y: 50 }
      ]
    },
  },
  'deepsea-010': {
    id: 'deepsea-010',
    public: {
      title: '심해 기지, 침묵한 산소 경보',
      roomTitle: '해저 기지 해연 3호 — 습식 실험실 구역',
      sceneTheme: 'deepsea_lab',
      hotspots: [
        { mode: 'clue', clueId: 'd03', iconType: 'ds_clock', label: '🕒 시간 표기 안내', x: 3, y: 9 },
        { mode: 'clue', clueId: 'd02', iconType: 'ds_screen', label: '🖥️ 산소 감시 화면', x: 22, y: 9 },
        { mode: 'investigate', target: 'o2_sensor', clueId: 'd04', iconType: 'ds_sensor', label: '📟 산소 센서', x: 42, y: 8 },
        { mode: 'investigate', target: 'depth_plate', clueId: 'd09', iconType: 'ds_plate', label: '🪧 기지 설치 명판', x: 61, y: 14 },
        { mode: 'investigate', target: 'deco_poster', clueId: 'd10', iconType: 'ds_poster', label: '📄 감압 안전 포스터', x: 81, y: 8 },
        { mode: 'investigate', target: 'gas_manifold', clueId: 'd05', iconType: 'ds_manifold', label: '🧰 가스 배관 기록함', x: 3, y: 50, lock: true },
        { mode: 'investigate', target: 'med_locker', clueId: 'd12', iconType: 'ds_medlocker', label: '🔐 의무 보관함', x: 23, y: 50, lock: true },
        { mode: 'clue', clueId: 'd01', iconType: 'ds_spot', label: '⚠️ 쓰러져 있던 자리', x: 40, y: 76 },
        { mode: 'investigate', target: 'victim_tablet', clueId: 'd13', iconType: 'ds_tablet', label: '📱 윤 박사의 태블릿', x: 61, y: 52 },
        { mode: 'investigate', target: 'sample_crate', clueId: 'd14', iconType: 'ds_crate', label: '📦 시료 보관 상자', x: 79, y: 72 },
        { mode: 'investigate', target: 'analyst_terminal', clueId: 'd15', iconType: 'ds_terminal', label: '💾 분석 단말기', x: 81, y: 41 }
      ]
    },
  },
};

// public/js/play.js 의 `document.addEventListener('DOMContentLoaded', ...` 부터 파일 끝까지를 이 코드로 교체한다.
// (위쪽 SCENE_THEME_BACKGROUNDS, OBJECT_SVG_LIBRARY, EPISODES_DB 는 그대로 두되, EPISODES_DB 에서 secret 을 지운다.)
// 서버 API: /api/start, /api/investigate, /api/ask, /api/hint, /api/accuse
document.addEventListener('DOMContentLoaded', async () => {
  const authUser = await window.authReady; // guard.js 가 로그인·가입을 먼저 확인한다
  if (!authUser) return;
  const { canAccuse, createPlayClock, validCount } = await import('./scoring.js');
  const uid = authUser.uid;
  // 사건 목록에서 ?case=<id> 로 들어온다. 없으면 기본 사건.
  const CASE_ID = (new URLSearchParams(location.search).get('case') || 'mansion-001').trim();
  const STORAGE_KEY = `case_state_${uid}_${CASE_ID}`; // 계정마다 저장을 나눈다

  // ---------- 소리 ----------
  const SOUND = EPISODE_SOUND[CASE_ID] || DEFAULT_SOUND;
  const SOUND_KEY = 'f5_sound_muted';
  const play = (kind) => window.GameSound?.sfx(kind, SOUND.sfx[kind]);

  // 현장 배치(배경, 오브젝트 위치). 기본은 이 파일의 EPISODES_DB, 사건 JSON 에 scene 이 있으면 서버(start)가 준다.
  // 정답·해금 규칙은 서버에만 있다.
  let view = EPISODES_DB[CASE_ID]?.public || { roomTitle: '', sceneTheme: 'mansion_study', hotspots: [] };

  const $ = (id) => document.getElementById(id);
  const screens = {
    notebook: { el: $('screen-notebook'), label: '사건 수첩' },
    scene: { el: $('screen-scene'), label: '사건 현장 탐색' },
    interrogate: { el: $('screen-interrogate'), label: '용의자 심문실' },
  };

  // ---------- 상태 (개발 모드: 브라우저가 보관, 요청마다 서버로 보낸다) ----------
  let startData = null;
  let suspects = [];
  let allCluesMap = {};
  let unlockedClueIds = new Set();
  let investigatedTargets = new Set();
  let currentSuspectId = '';
  let selectedClueIdForChat = '';
  let chatLogs = {};     // 화면 표시용 { suspectId: [{role:'user'|'model'|'system'|'error', ...}] }
  let apiHistory = {};   // 서버에 되돌려 보내는 대화 기록 { suspectId: [{role, text}] }
  let hintCount = 0;
  let hintsShown = [];
  let elapsedSeconds = 0;
  let investigating = false;
  let asking = false;
  let IS_TUTORIAL = false; // 수사 매뉴얼(튜토리얼) 사건: 저장·이어하기 없음, 1분 제한 없음, 랭킹 없음
  const accuseOk = (sec) => (IS_TUTORIAL ? validCount(sec) : canAccuse(sec));
  let currentScreen = document.querySelector('.screen.active')?.id?.replace('screen-', '') || 'scene';

  // ---------- 작은 도우미 ----------
  function mk(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }
  const toast = (msg) => { $('scene-stage-toast').textContent = msg; };
  const cleanLabel = (label) => String(label || '').replace(/\s*\([a-z]\d+\)\s*/gi, ' ').trim();

  async function api(path, body) {
    let token;
    try {
      token = await authUser.getIdToken(); // 만료가 가까우면 Firebase 가 새 토큰을 받아 준다
    } catch {
      throw new Error('로그인 정보를 확인하지 못했습니다. 새로고침해 주세요.');
    }
    let res;
    try {
      res = await fetch(`/api/${path}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(body),
      });
    } catch {
      throw new Error('서버에 연결할 수 없습니다.');
    }
    let json;
    try { json = await res.json(); } catch { throw new Error('서버 응답을 읽을 수 없습니다.'); }
    if (!json.ok) throw new Error(json.error || '요청을 처리하지 못했습니다.');
    return json.data;
  }

  // 서버가 주는 단서 필드 이름이 달라도 화면이 깨지지 않도록 맞춰 준다.
  function normClue(c) {
    return {
      id: c.id,
      title: c.title || '',
      location: c.location || '',
      role: c.role || '',
      text: c.text ?? c.publicText ?? c.body ?? '',
    };
  }
  function addClues(list) {
    const added = [];
    for (const raw of list || []) {
      const c = normClue(raw);
      const isNew = !unlockedClueIds.has(c.id);
      allCluesMap[c.id] = c;
      unlockedClueIds.add(c.id);
      if (isNew) added.push(c);
    }
    return added;
  }

  // ---------- 저장 / 복원 ----------
    // 이 브라우저(localStorage)에는 즉시, Firestore 에는 save.js 가 모아서 저장한다.
  let ready = false; // 저장본을 불러오기 전에는 저장하지 않는다 (빈 상태로 덮어쓰기 방지)
  function snapshot() {
    return {
      clues: Array.from(unlockedClueIds).map((id) => allCluesMap[id]).filter(Boolean),
      unlocked: Array.from(unlockedClueIds),
      investigated: Array.from(investigatedTargets),
      chatLogs, apiHistory, hintCount, hintsShown, elapsedSeconds,
    };
  }
  function save() {
    if (!ready || IS_TUTORIAL) return;
    const s = snapshot();
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...s, savedAt: Date.now() }));
    } catch { /* 저장 공간이 없으면 건너뜀 */ }
    window.cloudSave?.schedule(s);
  }
  function applySave(s) {
    try {
      const saved = new Map((s.clues || []).map((c) => [c.id, c]));
      (s.unlocked || []).forEach((id) => {
        if (saved.has(id)) { allCluesMap[id] = normClue(saved.get(id)); unlockedClueIds.add(id); }
      });
      investigatedTargets = new Set(s.investigated || []);
      for (const sp of suspects) {
        if (Array.isArray(s.chatLogs?.[sp.id])) chatLogs[sp.id] = s.chatLogs[sp.id];
        if (Array.isArray(s.apiHistory?.[sp.id])) apiHistory[sp.id] = s.apiHistory[sp.id];
      }
      hintCount = validCount(s.hintCount) ? s.hintCount : 0;
      hintsShown = Array.isArray(s.hintsShown) ? s.hintsShown : [];
      elapsedSeconds = validCount(s.elapsedSeconds) ? s.elapsedSeconds : 0;
    } catch { /* 저장본이 깨졌으면 무시 */ }
  }
  function readLocal() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null'); } catch { return null; }
  }
  // 이 브라우저와 클라우드 중 더 최근 저장본을 고르고, 이어할지 묻는다.
  async function restoreLatest() {
    const local = readLocal();
    window.cloudSave?.init(uid, CASE_ID);
    const cloud = await window.cloudSave?.load(); // { savedAt, state } 또는 null
    let pick = local;
    let at = Number(local?.savedAt) || 0;
    if (cloud && cloud.savedAt > at) { pick = cloud.state; at = cloud.savedAt; }
    const has = window.cloudSave ? window.cloudSave.hasProgress(pick) : Boolean(pick);
    if (has) {
      const when = at ? new Date(at).toLocaleString('ko-KR') : '알 수 없음';
      if (confirm(`저장된 진행 상황이 있습니다. (마지막 저장: ${when})\n이어서 할까요? [취소]를 누르면 처음부터 시작합니다.`)) {
        applySave(pick);
      } else {
        localStorage.removeItem(STORAGE_KEY);
        await window.cloudSave?.clear(false); // 새 게임은 계속 저장한다
      }
    }
    ready = true;
  }


  // ---------- 타이머 ----------
  const timerDisplay = $('timer-display');
  const formatTime = (sec) => `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`;
  let clock = null;
  let timerInterval = null;
  let finished = false;
  const accuseButton = $('btn-open-accuse');
  function updateTimer() {
    if (clock && !finished) elapsedSeconds = clock();
    if (timerDisplay) timerDisplay.textContent = formatTime(elapsedSeconds);
    const enabled = ready && accuseOk(elapsedSeconds) && !finished;
    if (accuseButton) {
      accuseButton.disabled = !enabled;
      accuseButton.textContent = enabled ? '🚨 범인 지목하기' :
        `🔒 범인 지목까지 ${formatTime(Math.max(0, 60 - elapsedSeconds))}`;
    }
  }
  function persistTime() {
    if (!ready || finished) return;
    updateTimer();
    save();
    void window.cloudSave?.flush(true);
  }
  window.addEventListener('pagehide', persistTime);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') persistTime();
  });
  updateTimer();

  // ---------- 화면 전환 ----------
  function switchScreen(key) {
    if (!screens[key]) return;
    currentScreen = key;
    Object.keys(screens).forEach((k) => screens[k].el.classList.toggle('active', k === key));
    $('current-screen-badge').textContent = `현재 화면: ${screens[key].label}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  document.querySelectorAll('[data-goto]').forEach((btn) => {
    btn.addEventListener('click', () => switchScreen(btn.getAttribute('data-goto')));
  });

  // ---------- 목록 항목 ----------
  function selectableItem({ icon, strong, sub, selected, onClick, onInfo, id }) {
    const li = document.createElement('li');
    if (id) li.dataset.id = id; // 수사 매뉴얼이 가리킬 항목을 찾을 때 쓴다
    const btn = mk('button', `selectable-item${selected ? ' selected' : ''}`);
    btn.type = 'button';
    const left = document.createElement('span');
    left.append(`${icon} `, mk('strong', null, strong));
    btn.append(left, mk('span', 'item-sub', sub));
    btn.addEventListener('click', onClick);
    li.appendChild(btn);
    if (onInfo) { // 선택과 별개로 내용만 크게 본다 (버튼 안에 버튼을 넣지 않으려고 옆에 둔다)
      li.className = 'has-info';
      const info = mk('button', 'item-info', '🔍');
      info.type = 'button';
      info.title = `${strong} 내용 보기`;
      info.setAttribute('aria-label', `${strong} 내용 보기`);
      info.addEventListener('click', onInfo);
      li.appendChild(info);
    }
    return li;
  }

  // ---------- 3D 현장 그림 ----------
  // 그림(view.image) 위에 비·번개·불빛 같은 움직임(view.fx)을 겹친다. 클릭은 통과시킨다.
  function renderPhotoScene() {
    const bg = $('dynamic-scene-bg');
    bg.innerHTML = '';
    $('crime-scene-stage').classList.add('has-photo');
    const img = document.createElement('img');
    img.className = 'scene-photo';
    img.src = view.image;
    img.alt = view.roomTitle || '사건 현장';
    img.draggable = false;
    bg.appendChild(img);
    for (const fx of view.fx || []) {
      const layer = mk('div', `scene-fx fx-${fx.type}`);
      if (fx.area) {
        const [x, y, w, h] = fx.area;
        Object.assign(layer.style, { left: `${x}%`, top: `${y}%`, width: `${w}%`, height: `${h}%` });
      }
      if (fx.type === 'dust') {
        for (let i = 0; i < 16; i += 1) {
          const mote = mk('i', null);
          Object.assign(mote.style, { left: `${(i * 37) % 100}%`, top: `${(i * 61) % 100}%`, animationDelay: `${-i * 0.9}s`, animationDuration: `${7 + (i % 5)}s` });
          layer.appendChild(mote);
        }
      }
      bg.appendChild(layer);
    }
  }

  // ---------- 현장 오브젝트 ----------
  function renderHotspots() {
    const container = $('dynamic-scene-hotspots');
    container.innerHTML = '';
    view.hotspots.forEach((hs) => {
      const btn = mk('button', 'scene-hotspot');
      btn.type = 'button';
      btn.dataset.spot = hs.target || hs.clueId || '';
      btn.style.left = `${hs.x}%`;
      btn.style.top = `${hs.y}%`;
      const done = hs.mode === 'clue' || investigatedTargets.has(hs.target);
      btn.classList.add(done ? 'state-done' : 'state-ready');

      // 3D 현장 그림: 물건은 그림 속에 있으므로 클릭할 수 있는 영역만 올린다.
      if (view.image && hs.area) {
        const [x, y, w, h] = hs.area;
        btn.classList.add('is-area');
        if (!done && hs.lock) btn.classList.add('state-code');
        Object.assign(btn.style, { left: `${x}%`, top: `${y}%`, width: `${w}%`, height: `${h}%` });
        btn.append(mk('span', 'hotspot-pulse', done ? '✔' : (hs.lock ? '🔐' : '')), mk('span', 'hotspot-label', cleanLabel(hs.label)));
        btn.setAttribute('aria-label', cleanLabel(hs.label));
        btn.addEventListener('click', () => onHotspot(hs));
        container.appendChild(btn);
        return;
      }

      const visual = mk('div', 'hotspot-visual');
      if (!done && hs.lock) btn.classList.add('state-code'); // 비밀번호·퍼즐이 걸린 물건
      visual.appendChild(mk('span', 'hotspot-pulse', done ? '✔' : (hs.lock ? '🔐' : '🔎')));
      const svgHolder = document.createElement('div');
      svgHolder.innerHTML = OBJECT_SVG_LIBRARY[hs.iconType] || OBJECT_SVG_LIBRARY.document; // 우리가 만든 정적 SVG
      visual.appendChild(svgHolder);
      btn.append(visual, mk('span', 'hotspot-label', cleanLabel(hs.label)));

      btn.addEventListener('click', () => onHotspot(hs));
      container.appendChild(btn);
    });
  }

  // code: 잠금 장치에 입력한 값. 없으면 잠금 장치가 있는지 서버에 묻는다.
  // inspected: 확대 조사에서 직접 찾아낸 뒤의 호출. 이때만 단서를 받는다.
  async function onHotspot(hs, code, inspected = false) {
    if (hs.mode === 'clue') {
      const clue = allCluesMap[hs.clueId];
      if (clue) openClueCloseupModal(clue, false, hs.iconType);
      return;
    }
    if (investigating) return;
    investigating = true;
    try {
      const probe = Boolean(hs.inspect) && !inspected && code == null && !investigatedTargets.has(hs.target);
      const r = await api('investigate', {
        caseId: CASE_ID,
        target: hs.target,
        unlocked: Array.from(unlockedClueIds),
        ...(code != null ? { code } : {}),
        ...(probe ? { probe: true } : {}),
      });
      if (r.status === 'READY') {
        const { openInspector } = await import('./inspect.js');
        openInspector(hs.inspect, { title: cleanLabel(hs.label), onDone: () => onHotspot(hs, undefined, true) });
      } else if (r.status === 'CODE') {
        play('locked');
        openLockModal(hs, r.lock);
      } else if (r.status === 'WRONG') {
        play('locked');
        lockWrong(r.message);
      } else if (r.status === 'FOUND') {
        closeLockModal(true);
        play('clue');
        investigatedTargets.add(hs.target);
        const added = addClues(r.newClues);
        syncAllViews();
        save();
        const clue = added[0] || allCluesMap[r.newClues?.[0]?.id];
        if (clue) {
          toast(`✨ 현장에서 "${clue.title}" 단서를 발견해 사건 수첩에 기록했습니다!`);
          openClueCloseupModal(clue, true, hs.iconType);
        }
      } else if (r.status === 'ALREADY') {
        investigatedTargets.add(hs.target);
        syncAllViews();
        save();
        const clue = hs.clueId ? allCluesMap[hs.clueId] : null;
        if (clue) openClueCloseupModal(clue, false, hs.iconType);
        else toast(r.message);
      } else if (r.status === 'LOCKED') {
        play('locked');
        openLockedSpotModal(hs, r.message);
      } else {
        toast(r.message || '조사할 만한 것이 없다.');
      }
    } catch (err) {
      toast(`⚠️ ${err.message}`);
    } finally {
      investigating = false;
    }
  }

  function syncAllViews() {
    renderHotspots();
    renderNotebookClues();
    renderInterrogateClues();
    renderSceneInventoryDock();
    updateSceneHudCounters();
  }

  function updateSceneHudCounters() {
    const spots = view.hotspots.filter((hs) => hs.mode === 'investigate');
    const doneCount = spots.filter((hs) => investigatedTargets.has(hs.target)).length;
    $('scene-progress-text').textContent = `${doneCount} / ${spots.length} 핵심 구역 조사 완료`;
    $('scene-total-clue-badge').textContent = `${unlockedClueIds.size}건`;
  }

  function renderSceneInventoryDock() {
    const slots = $('scene-inventory-slots');
    slots.innerHTML = '';
    Array.from(unlockedClueIds).sort().forEach((cid) => {
      const c = allCluesMap[cid];
      if (!c) return;
      const chip = mk('button', 'inv-chip');
      chip.type = 'button';
      chip.appendChild(mk('span', null, `📌 ${c.title}`));
      chip.addEventListener('click', () => openClueCloseupModal(c, false, 'document'));
      slots.appendChild(chip);
    });
  }

  // ---------- 모달 ----------
  const closeupModal = $('evidence-closeup-modal');

  // 현장 그림에서 해당 물건 부분만 잘라 낸 사진. area 는 그림에 대한 % [x, y, w, h]
  function photoCrop([x, y, w, h]) {
    const box = mk('div', 'photo-crop');
    const side = Math.max(w * 12.8, h * 6.8) * 1.15; // 정사각형 한 변 (1280×680 기준 픽셀)
    const cx = (x + w / 2) * 12.8;
    const cy = (y + h / 2) * 6.8;
    const img = document.createElement('img');
    img.src = view.image;
    img.alt = '';
    Object.assign(img.style, {
      width: `${(1280 / side) * 100}%`,
      left: `${(0.5 - cx / side) * 100}%`,
      top: `${(0.5 - cy / side) * 100}%`,
    });
    box.appendChild(img);
    return box;
  }

  // 단서를 처음 발견한 현장 물건의 그림 (없으면 서류)
  const iconForClue = (id) => view.hotspots.find((h) => h.clueId === id)?.iconType || 'document';

  function openClueCloseupModal(clue, isNewlyFound, iconType = 'document', context = 'scene') {
    const holder = $('closeup-svg-holder');
    holder.innerHTML = OBJECT_SVG_LIBRARY[iconType] || OBJECT_SVG_LIBRARY.document;
    const shot = view.image && view.hotspots.find((h) => h.clueId === clue.id && h.area);
    if (shot) holder.replaceChildren(photoCrop(shot.area));
    const pill = $('closeup-status-pill');
    pill.textContent = isNewlyFound ? '🎉 신규 단서 획득!' : '✔ 확보된 단서 감식';
    pill.style.color = 'var(--success)';
    $('closeup-role-badge').textContent = `${clue.role || '핵심'} 단서`;
    const evidenceNo = Array.from(unlockedClueIds).sort().indexOf(clue.id) + 1;
    $('closeup-id-label').textContent = evidenceNo > 0 ? `증거 No.${evidenceNo}` : '';
    $('closeup-title').textContent = clue.title;
    $('closeup-location').textContent = `📍 발견 위치: ${clue.location}`;
    $('closeup-desc').textContent = clue.text;
    $('closeup-tip').textContent = '💡 이 단서를 사건 수첩에서 대조하거나 용의자 심문실에서 제시해 보세요!';

    const actions = $('closeup-actions');
    actions.innerHTML = '';
    if (context === 'interrogate') {
      // 심문 중에 내용을 확인하는 경우: 화면을 옮기지 않고 바로 제시하거나 닫는다.
      $('closeup-tip').textContent = '💡 [이 단서 제시하기]를 누른 뒤 질문을 함께 보내면, 용의자에게 이 단서를 들이밀 수 있어요.';
      const closeBtn = mk('button', 'btn', '닫기');
      closeBtn.type = 'button';
      closeBtn.addEventListener('click', () => closeupModal.classList.remove('open'));
      const pickBtn = mk('button', 'btn btn-primary', selectedClueIdForChat === clue.id ? '✔ 제시할 단서로 선택됨' : '📌 이 단서 제시하기');
      pickBtn.type = 'button';
      pickBtn.addEventListener('click', () => {
        closeupModal.classList.remove('open');
        selectClueForChat(clue.id);
        $('chat-input').focus();
      });
      actions.append(closeBtn, pickBtn);
      closeupModal.classList.add('open');
      return;
    }
    const goBtn = mk('button', 'btn', '💬 이 단서 들고 심문하러 가기');
    goBtn.type = 'button';
    const okBtn = mk('button', 'btn btn-primary', '📥 사건 수첩에 보관 확인');
    okBtn.type = 'button';
    okBtn.addEventListener('click', () => closeupModal.classList.remove('open'));
    goBtn.addEventListener('click', () => {
      closeupModal.classList.remove('open');
      selectClueForChat(clue.id);
      switchScreen('interrogate');
    });
    actions.append(goBtn, okBtn);
    closeupModal.classList.add('open');
  }

  // ---------- 잠금 장치 (번호 자물쇠 · 다이얼 자물쇠 · 순서 퍼즐) ----------
  // 정답은 서버에만 있다. 여기서는 입력 화면만 만들고, 입력값을 investigate 로 보내 맞는지 확인한다.
  const lockModal = $('lock-modal');
  let lockSpot = null;     // 지금 열고 있는 현장 물건
  let lockValue = () => ''; // 현재 입력값을 서버 형식으로 돌려주는 함수

  function openLockModal(hs, lock) {
    if (!lock) return;
    lockSpot = hs;
    const kindLabel = lock.kind === 'code' && lock.charset === 'text' ? '🔤 암호 해독'
      : { code: '🔢 번호 자물쇠', dial: '🎛️ 다이얼 자물쇠', sequence: '🧩 순서 퍼즐' }[lock.kind] || '🔐 잠금 장치';
    $('lock-kind').textContent = kindLabel;
    $('lock-title').textContent = lock.title || cleanLabel(hs.label);
    $('lock-prompt').textContent = lock.prompt || '';
    $('lock-msg').textContent = '';
    const body = $('lock-body');
    body.innerHTML = '';
    body.className = `lock-body lock-${lock.kind}`;
    if (lock.kind === 'dial') buildDial(body, lock);
    else if (lock.kind === 'sequence') buildSequence(body, lock);
    else buildCode(body, lock);
    lockModal.classList.add('open');
  }

  function closeLockModal(solved) {
    if (!lockModal.classList.contains('open')) return;
    if (solved) {
      lockModal.querySelector('.lock-card').classList.add('is-open');
      setTimeout(() => { lockModal.classList.remove('open'); lockModal.querySelector('.lock-card').classList.remove('is-open'); }, 380);
    } else {
      lockModal.classList.remove('open');
    }
    lockSpot = null;
  }

  function lockWrong(message) {
    $('lock-msg').textContent = `❌ ${message || '맞지 않는다.'}`;
    const card = lockModal.querySelector('.lock-card');
    card.classList.remove('is-wrong');
    void card.offsetWidth; // 흔들림 애니메이션을 다시 시작한다
    card.classList.add('is-wrong');
  }

  // 번호 자물쇠: 숫자 패드 (charset 'text' 면 글자 입력칸)
  function buildCode(body, lock) {
    if (lock.charset === 'text') {
      const input = mk('input', 'lock-text');
      input.type = 'text';
      input.maxLength = lock.length || 20;
      input.placeholder = lock.placeholder || '비밀번호 입력';
      input.autocomplete = 'off';
      input.addEventListener('keydown', (e) => { if (e.key === 'Enter') submitLock(); });
      body.appendChild(input);
      lockValue = () => input.value;
      setTimeout(() => input.focus(), 50);
      return;
    }
    const len = lock.length || 4;
    let digits = '';
    const screen = mk('div', 'lock-screen');
    const cells = Array.from({ length: len }, () => screen.appendChild(mk('span', 'lock-cell', '')));
    const draw = () => cells.forEach((c, i) => { c.textContent = digits[i] || ''; c.classList.toggle('filled', i < digits.length); });
    const pad = mk('div', 'lock-pad');
    ['1', '2', '3', '4', '5', '6', '7', '8', '9', '⌫', '0', 'C'].forEach((k) => {
      const b = mk('button', 'lock-key', k);
      b.type = 'button';
      b.addEventListener('click', () => {
        window.GameSound?.sfx('click');
        if (k === '⌫') digits = digits.slice(0, -1);
        else if (k === 'C') digits = '';
        else if (digits.length < len) digits += k;
        draw();
      });
      pad.appendChild(b);
    });
    body.append(screen, pad);
    lockValue = () => digits;
    draw();
  }

  // 다이얼 자물쇠: 칸마다 ▲▼ 로 값을 돌린다. 서버 형식은 '값|값|값'
  function buildDial(body, lock) {
    const idx = lock.dials.map(() => 0);
    const row = mk('div', 'dial-row');
    lock.dials.forEach((d, i) => {
      const col = mk('div', 'dial');
      col.appendChild(mk('span', 'dial-label', d.label || ''));
      const up = mk('button', 'dial-btn', '▲');
      const val = mk('strong', 'dial-value', d.options[0]);
      const down = mk('button', 'dial-btn', '▼');
      [up, down].forEach((b) => { b.type = 'button'; });
      const turn = (step) => {
        idx[i] = (idx[i] + step + d.options.length) % d.options.length;
        val.textContent = d.options[idx[i]];
        window.GameSound?.sfx('click');
      };
      up.addEventListener('click', () => turn(-1));
      down.addEventListener('click', () => turn(1));
      col.append(up, val, down);
      row.appendChild(col);
    });
    body.appendChild(row);
    lockValue = () => lock.dials.map((d, i) => d.options[idx[i]]).join('|');
  }

  // 순서 퍼즐: 카드를 누른 순서대로 칸에 놓는다. 서버 형식은 'A,B,C'
  function buildSequence(body, lock) {
    let order = [];
    const slots = mk('ol', 'seq-slots');
    const pool = mk('div', 'seq-pool');
    const draw = () => {
      slots.innerHTML = '';
      lock.items.forEach((_, i) => {
        const li = mk('li', `seq-slot${order[i] ? ' filled' : ''}`);
        const it = lock.items.find((x) => x.id === order[i]);
        li.appendChild(mk('span', 'seq-no', String(i + 1)));
        li.appendChild(mk('span', 'seq-text', it ? it.text : '비어 있음'));
        if (it) li.addEventListener('click', () => { order = order.filter((id) => id !== it.id); draw(); });
        slots.appendChild(li);
      });
      pool.innerHTML = '';
      lock.items.filter((x) => !order.includes(x.id)).forEach((it) => {
        const b = mk('button', 'seq-card', it.text);
        b.type = 'button';
        b.addEventListener('click', () => { window.GameSound?.sfx('click'); order.push(it.id); draw(); });
        pool.appendChild(b);
      });
    };
    body.append(mk('p', 'seq-help', '아래 카드를 순서대로 누르세요. 놓인 카드를 다시 누르면 빠집니다.'), pool, slots);
    lockValue = () => order.join(',');
    draw();
  }

  function submitLock() {
    if (!lockSpot) return;
    const v = lockValue();
    if (!v) { lockWrong('아직 아무것도 입력하지 않았다.'); return; }
    onHotspot(lockSpot, v);
  }
  $('lock-submit')?.addEventListener('click', submitLock);
  $('lock-cancel')?.addEventListener('click', () => closeLockModal(false));

  // 서버가 LOCKED 를 돌려준 경우. 어떤 단서가 필요한지는 알려주지 않는다.
  function openLockedSpotModal(hs, message) {
    $('closeup-svg-holder').innerHTML = `
      <svg viewBox="0 0 160 160">
        <rect x="38" y="68" width="84" height="68" rx="10" fill="#3b1d1d" stroke="#e05a5a" stroke-width="3.5"/>
        <path d="M54,68 L54,46 C54,28 106,28 106,46 L106,68" fill="none" stroke="#e05a5a" stroke-width="8" stroke-linecap="round"/>
      </svg>`;
    const pill = $('closeup-status-pill');
    pill.textContent = '🔒 아직 조사할 수 없음';
    pill.style.color = 'var(--danger)';
    $('closeup-role-badge').textContent = '조건부 잠금 오브젝트';
    $('closeup-id-label').textContent = 'LOCKED';
    $('closeup-title').textContent = `🔒 ${cleanLabel(hs.label)}`;
    $('closeup-location').textContent = '';
    $('closeup-desc').textContent = message || '아직 열 이유가 없다.';
    $('closeup-tip').textContent = '💡 용의자 심문이나 다른 현장 조사로 새 단서를 얻은 뒤 다시 시도해 보세요.';
    const actions = $('closeup-actions');
    actions.innerHTML = '';
    const closeBtn = mk('button', 'btn', '닫기');
    closeBtn.type = 'button';
    closeBtn.addEventListener('click', () => closeupModal.classList.remove('open'));
    actions.appendChild(closeBtn);
    closeupModal.classList.add('open');
  }

  // ---------- 사건 수첩 ----------
  function showDetailInNotebook(badge, title, meta, body) {
    $('detail-badge').textContent = badge;
    $('detail-title').textContent = title;
    $('detail-meta').textContent = meta;
    $('detail-body').textContent = body;
  }
  function clearNotebookSelection() {
    document.querySelectorAll('#screen-notebook .selectable-item').forEach((el) => el.classList.remove('selected'));
  }

  function renderNotebookSuspects() {
    const list = $('notebook-suspect-list');
    list.innerHTML = '';
    suspects.forEach((s, idx) => {
      list.appendChild(selectableItem({
        icon: '👤', strong: s.name, sub: s.role, selected: idx === 0,
        onClick: (e) => {
          clearNotebookSelection();
          e.currentTarget.classList.add('selected');
          showDetailInNotebook('용의자 프로필', `${s.name} (${s.role})`, `신분: ${s.role}`, s.publicBio || '');
        },
      }));
    });
  }

  function renderNotebookClues() {
    const list = $('notebook-clue-list');
    list.innerHTML = '';
    Array.from(unlockedClueIds).sort().forEach((cid) => {
      const c = allCluesMap[cid];
      if (!c) return;
      list.appendChild(selectableItem({
        icon: '📌', strong: c.title, sub: c.location,
        onClick: (e) => {
          clearNotebookSelection();
          e.currentTarget.classList.add('selected');
          showDetailInNotebook(`확보 단서 · ${c.role || '일반'}`, c.title, `발견 위치: ${c.location}`, c.text);
        },
      }));
    });
    $('notebook-clue-count').textContent = `${unlockedClueIds.size}건`;
  }

  // ---------- 심문실 ----------
  function renderInterrogateSuspects() {
    const list = $('interrogate-suspect-list');
    list.innerHTML = '';
    suspects.forEach((s) => {
      list.appendChild(selectableItem({
        icon: '👤', strong: s.name, sub: s.role, selected: s.id === currentSuspectId, id: s.id,
        onClick: () => {
          currentSuspectId = s.id;
          renderInterrogateSuspects();
          $('chat-target-name').textContent = `${s.name} (${s.role})`;
          renderChatLog(s.id);
        },
      }));
    });
  }

  // 제시할 단서 선택. '' 이면 일반 질문.
  function selectClueForChat(cid) {
    selectedClueIdForChat = cid && allCluesMap[cid] ? cid : '';
    renderInterrogateClues();
    renderSelectedClueBanner();
  }

  // 입력칸 위: 고른 단서의 내용을 바로 보여 준다 (현장으로 돌아가지 않아도 되게)
  function renderSelectedClueBanner() {
    const box = $('selected-clue-indicator');
    if (!box) return;
    box.innerHTML = '';
    const c = allCluesMap[selectedClueIdForChat];
    box.classList.toggle('is-selected', Boolean(c));
    if (!c) {
      box.appendChild(mk('span', 'selected-clue-empty', '💬 일반 질문 · 왼쪽에서 단서를 고르면 내용을 여기서 보고 함께 들이밀 수 있어요.'));
      return;
    }
    const head = mk('div', 'selected-clue-head');
    head.appendChild(mk('strong', null, `📌 제시할 단서: ${c.title}`));
    const tools = mk('span', 'selected-clue-tools');
    const zoom = mk('button', 'btn btn-xs', '🔍 크게 보기');
    zoom.type = 'button';
    zoom.addEventListener('click', () => openClueCloseupModal(c, false, iconForClue(c.id), 'interrogate'));
    const clear = mk('button', 'btn btn-xs', '✕ 선택 해제');
    clear.type = 'button';
    clear.addEventListener('click', () => selectClueForChat(''));
    tools.append(zoom, clear);
    head.appendChild(tools);
    box.append(head, mk('p', 'selected-clue-text', `📍 ${c.location} — ${c.text}`));
  }

  function renderInterrogateClues() {
    const list = $('interrogate-clue-list');
    list.innerHTML = '';
    const none = document.createElement('li');
    const noneBtn = mk('button', `selectable-item${selectedClueIdForChat === '' ? ' selected' : ''}`);
    noneBtn.type = 'button';
    noneBtn.appendChild(mk('span', null, '💬 단서 없이 질문하기'));
    noneBtn.addEventListener('click', () => selectClueForChat(''));
    none.appendChild(noneBtn);
    list.appendChild(none);

    Array.from(unlockedClueIds).sort().forEach((cid) => {
      const c = allCluesMap[cid];
      if (!c) return;
      list.appendChild(selectableItem({
        icon: '📌', strong: c.title, sub: c.location, selected: selectedClueIdForChat === cid, id: cid,
        onClick: () => selectClueForChat(cid),
        onInfo: () => openClueCloseupModal(c, false, iconForClue(c.id), 'interrogate'),
      }));
    });
  }

  function suspectLabel(id) {
    const s = suspects.find((x) => x.id === id);
    return s ? `${s.name} (${s.role})` : id;
  }

  // ---------- 취조실 장면 ----------
  const EMOTION_LABEL = { calm: '😐 침착하다', nervous: '😰 눈에 띄게 긴장했다', angry: '😠 화가 났다', sad: '😢 침울하다' };
  function figureFor(sp) {
    if (!sp) return SUSPECT_FIGURES.default;
    if (SUSPECT_FIGURES[sp.id]) return SUSPECT_FIGURES[sp.id];
    const role = sp.role || '';
    if (/집사/.test(role)) return SUSPECT_FIGURES.butler;
    if (/비서/.test(role)) return SUSPECT_FIGURES.secretary;
    if (/의사|주치의|원장/.test(role)) return SUSPECT_FIGURES.doctor;
    if (/부인|아내|여사/.test(role)) return SUSPECT_FIGURES.wife;
    if (/아들|장남|차남/.test(role)) return SUSPECT_FIGURES.son;
    return SUSPECT_FIGURES.default;
  }
  function updateInterroStage(suspectId) {
    const stage = $('interro-stage');
    if (!stage) return;
    const sp = suspects.find((x) => x.id === suspectId);
    if (stage.dataset.suspect !== suspectId) {
      stage.querySelector('.interro-figure').innerHTML = figureFor(sp); // 우리가 만든 정적 SVG
      stage.dataset.suspect = suspectId;
    }
    const last = [...(chatLogs[suspectId] || [])].reverse().find((m) => m.role === 'model');
    const emotion = EMOTION_LABEL[last?.emotion] ? last.emotion : 'calm';
    stage.dataset.emotion = emotion;
    stage.querySelector('.interro-emotion').textContent = `${sp?.name || ''} · ${EMOTION_LABEL[emotion]}`;
  }

  function renderChatLog(suspectId) {
    updateInterroStage(suspectId);
    const box = $('chat-messages');
    const name = suspectLabel(suspectId);
    const sp = suspects.find((x) => x.id === suspectId);
    box.innerHTML = '';

    const greeting = mk('div', 'msg suspect');
    greeting.append(mk('strong', null, `[${name}]`), document.createElement('br'),
      document.createTextNode(`${sp?.publicBio || ''} 무엇이 궁금하신가요?`));
    box.appendChild(greeting);

    for (const item of chatLogs[suspectId] || []) {
      let node;
      if (item.role === 'user') {
        node = mk('div', 'msg detective', item.text);
      } else if (item.role === 'system') {
        node = mk('div', 'msg system-unlock');
        node.append('🎉 신규 단서 해금: ', mk('strong', null, item.title), ` — "${item.text}"`);
      } else if (item.role === 'error') {
        node = mk('div', 'msg system-unlock', `⚠️ ${item.text}`);
      } else {
        node = mk('div', 'msg suspect');
        node.append(mk('strong', null, `[${name}]`), document.createElement('br'), mk('span', null, item.text));
      }
      box.appendChild(node);
    }
    box.scrollTop = box.scrollHeight;
  }

  $('chat-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    if (asking) return;
    const input = $('chat-input');
    const text = input.value.trim();
    const clueId = selectedClueIdForChat;
    if (!text && !clueId) return;

    const suspectId = currentSuspectId;
    const clue = clueId ? allCluesMap[clueId] : null;
    const shown = clue ? `[단서 제시: ${clue.title}] ${text}`.trim() : text;

    chatLogs[suspectId] = chatLogs[suspectId] || [];
    apiHistory[suspectId] = apiHistory[suspectId] || [];
    chatLogs[suspectId].push({ role: 'user', text: shown });
    renderChatLog(suspectId);

    const typing = mk('div', 'msg suspect', '…');
    $('chat-messages').appendChild(typing);
    $('chat-messages').scrollTop = $('chat-messages').scrollHeight;

    asking = true;
    $('interro-stage')?.classList.add('is-thinking');
    const submitBtn = e.target.querySelector('button[type="submit"]');
    if (submitBtn) submitBtn.disabled = true;
    try {
      const r = await api('ask', {
        caseId: CASE_ID,
        suspectId,
        message: text,
        showClueId: clueId || undefined,
        unlocked: Array.from(unlockedClueIds),
        history: apiHistory[suspectId],
      });
      chatLogs[suspectId].push({ role: 'model', text: r.reply, emotion: r.emotion });
      if (r.newClues?.length) play('clue'); else play('message');
      apiHistory[suspectId].push({ role: 'user', text: r.historyUser }, { role: 'model', text: r.historyModel });
      apiHistory[suspectId] = apiHistory[suspectId].slice(-20);
      for (const c of addClues(r.newClues)) {
        chatLogs[suspectId].push({ role: 'system', id: c.id, title: c.title, text: c.text });
      }
      input.value = '';
      selectedClueIdForChat = ''; // 다음 질문까지 같은 단서를 계속 들이밀지 않게 선택을 푼다
      syncAllViews();
      renderSelectedClueBanner();
    } catch (err) {
      chatLogs[suspectId].push({ role: 'error', text: err.message });
    } finally {
      asking = false;
      $('interro-stage')?.classList.remove('is-thinking');
      if (submitBtn) submitBtn.disabled = false;
      save();
      if (currentSuspectId === suspectId) renderChatLog(suspectId);
    }
  });

  // ---------- 힌트 ----------
  const hintModal = $('hint-modal');
  function showHint() {
    play('hint');
    $('hint-count-display').textContent = hintCount;
    $('modal-hint-count').textContent = hintCount;
    $('hint-modal-text').textContent = `힌트 ${hintsShown.length}: ${hintsShown[hintsShown.length - 1]}`;
    hintModal.classList.add('open');
  }
  $('btn-use-hint')?.addEventListener('click', async () => {
    const total = Number(startData.hintTotal) || 3;
    if (hintCount >= total && hintsShown.length) { showHint(); return; } // 더 쓰면 감점만 늘어나므로 호출하지 않는다.
    try {
      const r = await api('hint', { caseId: CASE_ID, hintCount });
      hintCount = r.hintCount;
      hintsShown.push(r.hint);
      save();
      showHint();
    } catch (err) {
      toast(`⚠️ ${err.message}`);
    }
  });
  $('btn-close-hint')?.addEventListener('click', () => hintModal.classList.remove('open'));

  // ---------- 범인 지목 ----------
  const accuseModal = $('accuse-modal');
  function renderAccuseSuspects() {
    const box = $('accuse-suspect-choices');
    box.innerHTML = '';
    suspects.forEach((s) => {
      const label = mk('label', 'suspect-choice-item');
      const radio = document.createElement('input');
      radio.type = 'radio';
      radio.name = 'accused_suspect';
      radio.value = s.id;
      radio.required = true; // 미리 선택해 두지 않는다.
      const info = document.createElement('div');
      info.appendChild(mk('strong', null, `${s.name} (${s.role})`));
      const bio = mk('div', null, s.publicBio || '');
      bio.style.cssText = 'font-size: 0.8rem; color: var(--text-muted);';
      info.appendChild(bio);
      label.append(radio, info);
      box.appendChild(label);
    });
  }
  // 지금까지 확보한 단서 중 하나를 결정적 증거로 낸다. 창을 열 때마다 새로 그리고, 고른 것은 유지한다.
  function renderAccuseProofs() {
    const box = $('accuse-proof-choices');
    const chosen = box.querySelector('input:checked')?.value;
    box.innerHTML = '';
    Array.from(unlockedClueIds).sort().forEach((cid) => {
      const c = allCluesMap[cid];
      if (!c) return;
      const label = mk('label', 'suspect-choice-item proof-choice-item');
      label.dataset.id = cid;
      const radio = document.createElement('input');
      radio.type = 'radio';
      radio.name = 'accused_proof';
      radio.value = cid;
      radio.required = true;
      radio.checked = cid === chosen;
      const info = mk('div', 'proof-info');
      info.append(mk('strong', null, `📌 ${c.title}`), mk('span', 'proof-where', c.location), mk('span', 'proof-text', c.text));
      radio.addEventListener('change', () => label.scrollIntoView({ block: 'nearest' })); // 펼쳐진 내용이 보이게
      label.append(radio, info);
      box.appendChild(label);
    });
  }
  accuseButton?.addEventListener('click', () => {
    updateTimer();
    if (ready && accuseOk(elapsedSeconds) && !finished) {
      renderAccuseProofs();
      play('accuse');
      accuseModal.classList.add('open');
    }
  });
  $('btn-cancel-accuse')?.addEventListener('click', () => accuseModal.classList.remove('open'));

  let accusing = false;
  $('accuse-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    updateTimer();
    if (accusing || !ready || !accuseOk(elapsedSeconds) || finished) return;
    const checked = document.querySelector('input[name="accused_suspect"]:checked');
    const proof = document.querySelector('input[name="accused_proof"]:checked');
    if (!checked || !proof) return;
    accusing = true;
    try {
      const submittedSeconds = elapsedSeconds;
      const submittedHints = hintCount;
      const r = await api('accuse', {
        caseId: CASE_ID, suspectId: checked.value, proofClueId: proof.value, unlocked: Array.from(unlockedClueIds),
        hintCount: submittedHints, elapsedSeconds: submittedSeconds,
      });
      elapsedSeconds = r.elapsedSeconds;
      hintCount = r.hintCount;
      finished = true;
      clearInterval(timerInterval);
      const result = {
        playerUid: uid,
        caseId: CASE_ID,
        caseTitle: startData.title,
        tutorial: IS_TUTORIAL,
        difficulty: startData.difficulty ?? r.difficulty ?? null,
        accusedSuspect: suspectLabel(checked.value),
        isCorrect: r.correct,
        proofCorrect: r.proofCorrect,
        proofTitle: allCluesMap[proof.value]?.title || '',
        proofPenalty: r.proofPenalty,
        base: r.base,
        penalty: r.penalty,
        score: r.score,
        timePenalty: r.timePenalty,
        hintPenalty: r.hintPenalty,
        scoringVersion: r.scoringVersion,
        ranked: r.ranked,
        elapsedSeconds,
        hintCount,
        solutionExplain: r.solutionExplain,
        isMethodCorrect: r.correct, // 이 서버는 범인만 채점한다. result.js 가 기대하는 필드라 같은 값으로 채운다.
        isMotiveCorrect: r.correct,
      };
      localStorage.setItem('last_case_result', JSON.stringify(result));
      localStorage.removeItem(STORAGE_KEY);
      await window.cloudSave?.clear(); // 사건이 끝났으니 클라우드 저장본도 지운다
      const params = new URLSearchParams({
        suspect: result.accusedSuspect,
        correct: r.correct ? '1' : '0',
        time: String(elapsedSeconds),
        hints: String(hintCount),
        method: r.correct ? '1' : '0',
        motive: r.correct ? '1' : '0',
        proof: r.proofCorrect === false ? '0' : '1',
      });
      window.GameSound?.stopBgm();
      play(r.correct ? 'success' : 'fail');
      setTimeout(() => { window.location.href = `./result.html?${params.toString()}`; }, window.GameSound && !window.GameSound.muted ? 1400 : 0);
    } catch (err) {
      accusing = false;
      alert(err.message);
    }
  });

  // ---------- 시작 ----------
  try {
    startData = await api('start', { caseId: CASE_ID });
    if (startData.scene) view = startData.scene; // 사건 JSON 에 정의된 배경 테마와 오브젝트 배치
  } catch (err) {
    clearInterval(timerInterval);
    toast(`⚠️ 사건을 불러오지 못했습니다: ${err.message}`);
    return;
  }

  suspects = startData.suspects || [];
  IS_TUTORIAL = startData.tutorial === true;
  addClues(startData.clues);
  suspects.forEach((s) => { chatLogs[s.id] = []; apiHistory[s.id] = []; });
  if (IS_TUTORIAL) ready = true; // 매뉴얼은 매번 처음부터 (이어하기를 묻지 않는다)
  else await restoreLatest();
  clock = createPlayClock(elapsedSeconds);
  updateTimer();
  let lastSavedSecond = elapsedSeconds;
  timerInterval = setInterval(() => {
    updateTimer();
    if (elapsedSeconds - lastSavedSecond >= 5) {
      save();
      lastSavedSecond = elapsedSeconds;
    }
  }, 1000);
  currentSuspectId = suspects[0]?.id || '';

  $('case-header-title').textContent = `📁 ${startData.title}`;
  $('notebook-heading').textContent = `📓 사건 수첩 — ${startData.title}`;
  $('case-intro-text').textContent = startData.intro;
  $('scene-room-heading').textContent = `🔍 사건 현장 — ${view.roomTitle}`;
  $('notebook-suspect-count').textContent = `${suspects.length}명`;
  if (view.image) renderPhotoScene();
  else $('dynamic-scene-bg').innerHTML = SCENE_THEME_BACKGROUNDS[view.sceneTheme] || SCENE_THEME_BACKGROUNDS.mansion_study;
  $('interro-stage').querySelector('.interro-back').innerHTML = INTERRO_ROOM_BACK;
  $('interro-stage').querySelector('.interro-front').innerHTML = INTERRO_ROOM_FRONT;
  // 물건 그림은 배경(가로 1280 기준)과 같은 비율로 커지고 작아져야 그림 속 가구와 위치가 맞는다.
  const stage = $('crime-scene-stage');
  const fitScene = () => stage.style.setProperty('--scene-scale', (stage.clientWidth / 1280).toFixed(3));
  if (window.ResizeObserver) new ResizeObserver(fitScene).observe(stage);
  fitScene();
  $('hint-count-display').textContent = hintCount;
  if (timerDisplay) timerDisplay.textContent = formatTime(elapsedSeconds);

  renderNotebookSuspects();
  syncAllViews();
  renderInterrogateSuspects();
  renderChatLog(currentSuspectId);
  renderAccuseSuspects();
  renderSelectedClueBanner();
  if (suspects[0]) {
    showDetailInNotebook('용의자 프로필', `${suspects[0].name} (${suspects[0].role})`, `신분: ${suspects[0].role}`, suspects[0].publicBio || '');
    $('chat-target-name').textContent = `${suspects[0].name} (${suspects[0].role})`;
  }
  toast(`✨ [${startData.title}] 현장이 로드되었습니다! 화면 속 물건을 클릭해 단서를 수집하세요.`);

  // 수사 매뉴얼: 코치 화면(tutorial.js)이 읽을 수 있게 현재 상태만 읽기 전용으로 알려 준다.
  if (IS_TUTORIAL) {
    window.F5Game = {
      has: (id) => unlockedClueIds.has(id),
      screen: () => currentScreen,
      suspect: () => currentSuspectId,
      selectedClue: () => selectedClueIdForChat,
      asking: () => asking,
      investigating: () => investigating,
      goto: (key) => switchScreen(key),
    };
    import('./tutorial.js').then((m) => m.startTutorial()).catch((err) => console.warn('[tutorial]', err));
  }

  // 배경음: 브라우저 정책상 첫 클릭 전에는 소리가 나지 않을 수 있다 (sound.js 가 첫 클릭에서 이어서 재생한다).
  const soundBtn = $('btn-sound');
  let soundMuted = false;
  try { soundMuted = localStorage.getItem(SOUND_KEY) === '1'; } catch { /* 저장 불가면 켜 둔다 */ }
  function applySound() {
    window.GameSound?.setMuted(soundMuted);
    if (soundBtn) {
      soundBtn.querySelector('strong').textContent = soundMuted ? '🔇 꺼짐' : '🔊 켜짐';
      soundBtn.setAttribute('aria-pressed', String(!soundMuted));
    }
  }
  applySound();
  window.GameSound?.startBgm(SOUND.bgm);
  soundBtn?.addEventListener('click', () => {
    soundMuted = !soundMuted;
    try { localStorage.setItem(SOUND_KEY, soundMuted ? '1' : '0'); } catch { /* 무시 */ }
    applySound();
  });
});

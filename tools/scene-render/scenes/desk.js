// 수사관의 책상 (사건 수첩 화면 배경). 가운데는 서류를 올리므로 비워 두고 가장자리에 물건을 둔다.
import { createScene, MAT as M } from '../renderer.js';

export const name = 'desk-001';
export const ratio = 1.6;
export const camera = { pos: [0, 5.2, -1.5], target: [0, 0, 0.12], tanX: 0.5 };
export const exposure = 1.75;
export const lights = [
  { pos: [-2.0, 1.35, 1.15], radius: 0.12, color: [9.0, 5.8, 2.7] },     // 왼쪽 위 스탠드
  { pos: [1.6, 4.0, -1.0], radius: 0.7, color: [14.0, 13.2, 12.6] },     // 전체 보조광
  { pos: [3.0, 1.6, 1.4], radius: 0.25, color: [1.0, 1.8, 3.0] },        // 오른쪽 창의 푸른 빛
];

export function build() {
  const S = createScene();
  const { box, cyl, sphere, group } = S;
  group('top', () => {
    for (let i = 0; i < 6; i++) box([0, -0.1, -1.9 + i * 0.76], [8, 0.2, 0.752], i % 2 ? '#3e2010' : '#462614', M.wood, { bevel: 0.01 });
  });
  group('blotter', () => box([0.05, 0.008, 0.05], [3.5, 0.014, 2.1], '#10261a', M.leather));
  group('lamp', () => {
    cyl([-2.45, 0.04, 1.35], 0.24, 0.07, '#c89a40', M.metal, { rough: 0.2 });
    cyl([-2.45, 0.75, 1.35], 0.022, 1.45, '#c89a40', M.metal, { rough: 0.15 });
    box([-2.12, 1.52, 1.22], [0.72, 0.16, 0.34], '#14704a', M.metal, { rot: -0.35, rough: 0.2, bevel: 0.075 });
  });
  group('mug', () => {
    cyl([2.28, 0.16, 0.98], 0.19, 0.31, '#d8d2c2');
    cyl([2.28, 0.318, 0.98], 0.165, 0.004, '#2c1406', M.liquid);
    box([2.5, 0.17, 0.98], [0.12, 0.05, 0.05], '#d8d2c2', M.matte, { bevel: 0.02 });
    box([2.55, 0.1, 0.98], [0.04, 0.16, 0.05], '#d8d2c2', M.matte, { bevel: 0.015 });
    cyl([1.9, 0.006, 0.55], 0.2, 0.004, '#5a3416');
  });
  group('magnifier', () => {
    for (let k = 0; k < 22; k++) { const a = (k / 22) * Math.PI * 2; sphere([2.2 + Math.cos(a) * 0.25, 0.045, -0.2 + Math.sin(a) * 0.25], 0.035, '#c89a40', M.metal, { rough: 0.18 }); }
    cyl([2.2, 0.035, -0.2], 0.23, 0.012, '#dff4ee', M.glass);
    box([2.48, 0.045, -0.58], [0.09, 0.07, 0.5], '#241208', M.wood, { rot: 0.62, bevel: 0.03 });
  });
  group('photos', () => {
    [[-2.35, -0.05, 0.35], [-2.15, -0.55, -0.22], [-2.55, -0.85, 0.12]].forEach(([x, z, r], i) => {
      const y = 0.012 + i * 0.012;
      box([x, y, z], [0.52, 0.008, 0.62], '#e8e2d0', M.paper, { rot: r });
      box([x, y + 0.006, z + 0.05], [0.44, 0.004, 0.44], ['#6a7a86', '#8a6a4a', '#6a765a'][i], M.paper, { rot: r });
    });
    sphere([-2.15, 0.07, -0.3], 0.045, '#b01018', M.matte);
  });
  group('pens', () => {
    box([2.05, 0.03, -1.0], [0.9, 0.045, 0.05], '#101014', M.metal, { rot: -0.35, rough: 0.12, bevel: 0.02 });
    box([2.1, 0.028, -1.15], [0.75, 0.04, 0.042], '#8a1c20', M.metal, { rot: -0.2, rough: 0.18, bevel: 0.018 });
  });
  group('evidence', () => {
    box([-0.9, 0.016, 1.45], [0.7, 0.012, 0.42], '#c8a860', M.paper, { rot: 0.12 });
    box([-0.84, 0.03, 1.43], [0.2, 0.03, 0.12], '#a80c10', M.matte, { rot: 0.12 });
    box([0.95, 0.02, 1.5], [0.9, 0.016, 0.45], '#d8ccae', M.paper, { rot: -0.1 });
  });
  group('books', () => {
    box([2.55, 0.08, 1.62], [0.75, 0.15, 0.5], '#14283e', M.book, { rot: -0.2, bevel: 0.02 });
    box([2.5, 0.21, 1.6], [0.66, 0.11, 0.44], '#5a1216', M.book, { rot: -0.05, bevel: 0.018 });
  });
  return S;
}

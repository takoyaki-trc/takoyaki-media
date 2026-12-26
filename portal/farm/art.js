// All model coordinates are in plot units. A batch shares one cube and one draw call.
import * as T from '../vendor/three.module.min.js';
const cube = new T.BoxGeometry(1, 1, 1),
  mat = new T.MeshLambertMaterial({ color: 0xffffff });
const temp = new T.Object3D(),
  col = new T.Color();
export const group = (parent, x = 0, y = 0, z = 0) => {
  const g = new T.Group();
  g.position.set(x, y, z);
  parent.add(g);
  return g;
};
export function batch(parent) {
  const blocks = [];
  function b(x, y, z, w, h, d, c, angle = 0, roll = 0) {
    blocks.push([x, y, z, w, h, d, c, angle, roll]);
  }
  b.bake = (cast = true, receive = true) => {
    if (!blocks.length) return;
    const mesh = new T.InstancedMesh(cube, mat, blocks.length);
    blocks.forEach(([x, y, z, w, h, d, c, a, r], i) => {
      temp.position.set(x, y + h / 2, z);
      temp.rotation.set(0, a, r);
      temp.scale.set(w, h, d);
      temp.updateMatrix();
      mesh.setMatrixAt(i, temp.matrix);
      mesh.setColorAt(i, col.set(c));
    });
    mesh.castShadow = cast;
    mesh.receiveShadow = receive;
    parent.add(mesh);
    blocks.length = 0;
    return mesh;
  };
  return b;
}
export function clear(g) {
  g.traverse((o) => {
    if (o.isInstancedMesh) o.dispose();
  });
  g.clear();
}
const choco = 0x724127,
  wood = 0xb06a38,
  trim = 0xffca75,
  white = 0xfff5d6,
  cream = 0xffdf9a,
  red = 0xf24a32,
  shade = 0xa82c2c,
  sky = 0x59d6f4,
  black = 0x2f2635,
  navy = 0x30465a;
const mix = (c, s) => new T.Color(c).multiplyScalar(s).getHex();
function fence(b, x, z, len, side = false, scale = 1) {
  const a = (u, y, w, h, d, c) =>
    b(x + (side ? 0 : u), y * scale, z + (side ? u : 0), side ? d : w, h * scale, side ? w : d, c);
  for (let k = 0; k <= 3; k++) a(len * (k / 3 - 0.5), 0, 0.05, 0.23, 0.05, white);
  for (let j of [0.05, 0.14]) a(0, j, len, 0.04, 0.037, 0xe6b271);
}
function flower(b, x, z, c, s = 1, y = 0) {
  b(x, y, z, 0.016 * s, 0.075 * s, 0.017 * s, 0x428e3f);
  b(x, y + 0.044 * s, z, 0.052 * s, 0.015 * s, 0.023 * s, 0x65b538);
  b(x, y + 0.075 * s, z, 0.072 * s, 0.042 * s, 0.067 * s, c);
  b(x, y + 0.117 * s, z, 0.03 * s, 0.008 * s, 0.03 * s, 0xffc925);
}
function canopy(b, x, z, s, skin, fruits = false) {
  const tones = [
    [0x36934c, 0x75bc39, 0xaada38],
    [0xe86787, 0xff95ad, 0xffc7d1],
    [0x128d71, 0x3fb796, 0xdafaff],
    [0xc34622, 0xfa7b23, 0xffc12c],
  ][skin];
  const q = (dx, y, dz, w, h, d, c) => b(x + dx * s, y * s, z + dz * s, w * s, h * s, d * s, c);
  q(0, 0, 0, 0.14, 0.58, 0.15, choco);
  q(0, 0.27, 0, 0.42, 0.08, 0.09, wood);
  q(0, 0.4, 0, 0.66, 0.25, 0.64, tones[0]);
  q(-0.03, 0.57, 0, 0.64, 0.27, 0.56, tones[1]);
  q(0.02, 0.8, 0, 0.43, 0.18, 0.37, tones[2]);
  q(-0.29, 0.48, 0.05, 0.21, 0.23, 0.44, tones[1]);
  q(0.29, 0.47, 0, 0.19, 0.23, 0.4, tones[1]);
  if (fruits)
    for (const [a, y, d] of [
      [-0.21, 0.52, 0.33],
      [0.14, 0.44, 0.34],
      [0.02, 0.71, 0.29],
      [0.33, 0.66, 0.16],
      [0.34, 0.55, -0.17],
      [-0.22, 0.7, -0.27],
      [0.12, 0.54, -0.33],
      [-0.35, 0.45, 0.13],
    ]) {
      q(a, y, d, 0.137, 0.12, 0.13, 0xe28025);
      q(a, y + 0.105, d, 0.138, 0.04, 0.135, 0x944025);
      q(a + 0.01, y + 0.146, d, 0.09, 0.012, 0.029, white);
      q(a - 0.027, y + 0.157, d + 0.02, 0.03, 0.018, 0.04, 0x439139);
    }
}
function gable(b, x, y, z, w, d, c, levels = 5) {
  for (let i = 0; i < levels; i++) {
    let l = w * (1 - i / (levels + 0.7)),
      h = w * 0.082;
    b(x, y + i * h, z, l, h, d, i % 2 ? c : mix(c, 1.13));
    b(x, y + i * h - 0.016, z + d / 2, l, 0.028, 0.033, mix(c, 0.69));
  }
  b(x, y + levels * w * 0.082, z, 0.112, 0.046, d + 0.025, mix(c, 0.66));
}
function cottage(b, hotel) {
  const h = hotel ? 0.72 : 0.43;
  const roof = hotel ? 0xd77932 : 0x2488bf;
  b(0, 0, 0, 0.81, 0.082, 0.7, 0x9a7753);
  b(0, 0.082, 0, 0.78, h, 0.67, cream);
  b(0, h + 0.044, 0, 0.84, 0.056, 0.72, wood);
  b(0, 0.08, 0, 0.79, 0.045, 0.68, trim);
  for (let dx of [-0.35, 0.35]) for (let dz of [-0.337, 0.337]) b(dx, 0.08, dz, 0.055, h, 0.055, wood);
  b(0, 0.08, 0.35, 0.178, 0.306, 0.06, choco);
  b(0, 0.09, 0.382, 0.135, 0.269, 0.017, wood);
  b(0.038, 0.21, 0.398, 0.028, 0.029, 0.012, 0xffce50);
  for (let y of hotel ? [0.19, 0.51] : [0.19]) {
    for (let k of [-1, 1]) {
      let x = k * 0.22;
      b(x, y, 0.344, 0.168, 0.181, 0.045, white);
      b(x, y + 0.02, 0.369, 0.125, 0.14, 0.015, sky);
      b(x, y + 0.012, 0.381, 0.016, 0.15, 0.018, white);
      b(x, y - 0.026, 0.39, 0.19, 0.05, 0.09, wood);
      for (let j = -1; j <= 1; j++) b(x + j * 0.05, y + 0.024, 0.402, 0.04, 0.036, 0.035, j ? red : 0xffee59);
      b(k * 0.39, y, 0, 0.02, 0.18, 0.24, choco);
      b(k * 0.409, y + 0.02, 0, 0.018, 0.145, 0.2, sky);
    }
  }
  gable(b, 0, h + 0.098, 0, 0.94, 0.86, roof);
  b(0.234, h + 0.26, -0.166, 0.119, 0.27, 0.136, shade);
  b(0.234, h + 0.51, -0.166, 0.15, 0.04, 0.157, white);
  b(0, 0, 0.411, 0.282, 0.07, 0.132, 0xcfbb93);
}
function mascot(b, x, y, z, u) {
  const q = (dx, dy, dz, w, h, d, c) => b(x + dx * u, y + dy * u, z + dz * u, w * u, h * u, d * u, c);
  q(0, 0.5, 0, 6, 4, 5, red);
  q(0, 4.5, 0, 4, 1, 4, red);
  q(0, 1.4, 0, 7, 2, 4, red);
  for (let k of [-1, 1]) {
    q(k * 1.63, 2.58, 2.6, 0.65, 0.87, 0.4, black);
    q(k * 2.3, 2, 2.62, 0.85, 0.36, 0.25, 0xff9888);
    q(k * 3.32, 0.12, 0.42, 2, 1, 3, red);
    q(k * 1.16, 0, 2, 1.32, 0.63, 2, red);
  }
  q(0, 1.24, 2.8, 1.74, 1.57, 1, 0xff9973);
  q(0, 1.63, 3.36, 0.87, 0.77, 0.18, shade);
}
function diner(b) {
  b(0, 0, 0, 1.06, 0.085, 0.86, choco);
  b(0, 0.08, 0, 0.97, 0.51, 0.78, cream);
  for (let k of [-1, 1]) {
    b(k * 0.469, 0.08, 0, 0.071, 0.61, 0.84, wood);
    b(k * 0.515, 0.18, 0, 0.028, 0.292, 0.45, choco);
    b(k * 0.53, 0.206, 0, 0.028, 0.24, 0.4, sky);
    b(k * 0.49, 0.09, 0.52, 0.052, 0.54, 0.05, choco);
    b(k * 0.45, 0.36, 0.62, 0.126, 0.19, 0.118, red);
    for (let y of [0.34, 0.55]) b(k * 0.45, y, 0.62, 0.071, 0.026, 0.08, black);
  }
  b(0, 0.23, 0.389, 0.85, 0.325, 0.042, navy);
  b(0, 0.21, 0.44, 0.88, 0.069, 0.24, wood);
  for (let j = -2; j <= 2; j++) {
    b(j * 0.13, 0.28, 0.483, 0.105, 0.073, 0.105, 0xf9a232);
    b(j * 0.13, 0.35, 0.483, 0.091, 0.021, 0.098, choco);
  }
  b(0, 0.086, 0.408, 0.72, 0.126, 0.046, 0x2c6575);
  for (let j = -4; j <= 4; j++) {
    b(j * 0.119, 0.5, 0.519, 0.12, 0.13, 0.193, j % 2 ? white : red);
    b(j * 0.119, 0.627, 0.438, 0.12, 0.056, 0.186, j % 2 ? white : red);
  }
  b(0, 0.609, 0, 1.144, 0.082, 0.923, shade);
  for (let i = 0; i < 4; i++)
    b(0, 0.686 + i * 0.063, 0, 1.12 - 0.12 * i, 0.065, 0.9 - 0.11 * i, i % 2 ? 0xde3727 : red);
  mascot(b, 0, 0.939, 0, 0.085);
}
function cow(b, x, z, s, chicken = false) {
  const q = (dx, y, dz, w, h, d, c) => b(x + dx * s, y * s, z + dz * s, w * s, h * s, d * s, c);
  if (chicken) {
    q(0, 0.08, 0, 0.15, 0.17, 0.16, white);
    q(0, 0.18, 0.065, 0.115, 0.125, 0.108, white);
    q(0, 0.305, 0.072, 0.042, 0.045, 0.058, red);
    q(0, 0.203, 0.136, 0.046, 0.036, 0.04, 0xff9720);
    for (let k of [-1, 1]) {
      q(0.04 * k, 0, 0, 0.026, 0.09, 0.03, 0xff9a22);
      q(k * 0.035, 0.25, 0.12, 0.017, 0.02, 0.014, black);
    }
    return;
  }
  q(0, 0.11, 0, 0.28, 0.216, 0.36, white);
  q(-0.039, 0.18, -0.061, 0.216, 0.155, 0.133, black);
  q(0.13, 0.159, 0.07, 0.032, 0.149, 0.106, black);
  for (let k of [-1, 1]) {
    for (let h of [-1, 1]) q(0.089 * k, 0, 0.12 * h, 0.069, 0.15, 0.077, black);
    q(0.156 * k, 0.314, 0.194, 0.085, 0.053, 0.061, black);
    q(0.093 * k, 0.374, 0.172, 0.044, 0.08, 0.04, trim);
  }
  q(0, 0.17, 0.188, 0.272, 0.208, 0.194, white);
  q(0.073, 0.25, 0.288, 0.115, 0.13, 0.017, black);
  q(0, 0.153, 0.299, 0.242, 0.09, 0.071, 0xff958a);
  for (let k of [-1, 1]) {
    q(0.069 * k, 0.267, 0.299, 0.028, 0.047, 0.018, k === 1 ? white : black);
    q(0.063 * k, 0.188, 0.339, 0.029, 0.024, 0.008, shade);
  }
}
function barn(b, coop) {
  b(0, 0, 0, 0.98, 0.025, 0.94, 0xb8cc53);
  b(0, 0, -0.235, 0.81, 0.368, 0.4, coop ? 0xf0ae4f : 0xe44c32);
  b(0, 0.02, -0.02, 0.339, 0.289, 0.032, choco);
  for (let k of [-1, 1]) {
    b(k * 0.378, 0.015, -0.014, 0.057, 0.34, 0.04, white);
    b(k * 0.19, 0.015, -0.014, 0.034, 0.32, 0.06, white);
    b(k * 0.282, 0.17, -0.02, 0.107, 0.121, 0.02, 0xffecaa);
    fence(b, 0.47 * k, 0, 0.92, true, 0.85);
  }
  b(0, 0.286, -0.022, 0.421, 0.041, 0.057, white);
  gable(b, 0, 0.36, -0.225, 0.93, 0.55, coop ? 0x248786 : 0xbc302a, 4);
  fence(b, 0, 0.47, 0.93, false, 0.67);
  cow(b, 0.101, 0.198, 0.91, coop);
  if (coop) cow(b, -0.21, 0.113, 0.79, true);
  b(-0.31, 0.05, 0.21, 0.19, 0.136, 0.16, 0xf6c035);
  b(-0.31, 0.19, 0.21, 0.03, 0.014, 0.16, 0xe59722);
}
function crops(b, t, ripe) {
  b(0, 0, 0, 0.93, 0.07, 0.93, choco);
  for (let j = -1; j <= 1; j++) {
    b(0, 0.07, 0.282 * j, 0.865, 0.055, 0.199, 0xb76b3d);
    for (let i = -2; i <= 2; i++) {
      const x = i * 0.162,
        z = j * 0.282;
      const h = ripe ? (t === 'corn' ? 0.281 : 0.183) : 0.038;
      b(x, 0.124, z, 0.049, h, 0.048, ripe && t !== 'corn' ? white : 0x559d35);
      for (let k of [-1, 1])
        b(
          x + 0.029 * k,
          0.132 + h * 0.54,
          z,
          0.041,
          h * 0.61,
          0.05,
          k === 1 ? 0x4c9c24 : 0x91d433,
          0,
          -k * 0.28,
        );
      if (ripe && t === 'corn') b(x, 0.26, z + 0.029, 0.071, 0.143, 0.079, 0xffc318);
    }
  }
}
export function building(parent, p, skin) {
  const g = group(parent, p.x, 0, p.z),
    b = batch(g),
    ripe = p.due <= Date.now();
  let rotor;
  switch (p.t) {
    case 'tree':
      canopy(b, 0, 0, 1.15, skin, ripe);
      flower(b, -0.23, 0.27, white);
      flower(b, -0.32, 0.21, red, 0.87);
      break;
    case 'field':
    case 'corn':
      crops(b, p.t, ripe);
      break;
    case 'diner':
      diner(b);
      break;
    case 'barn':
    case 'coop':
      barn(b, p.t === 'coop');
      break;
    case 'home':
    case 'inn':
      cottage(b, p.t === 'inn');
      break;
    case 'park':
      b(0, 0, 0, 0.93, 0.03, 0.93, 0x89ca57);
      b(0, 0.03, 0, 0.5, 0.09, 0.48, white);
      b(0, 0.12, 0, 0.439, 0.03, 0.427, sky);
      b(0, 0.15, 0, 0.077, 0.29, 0.077, white);
      b(0, 0.324, 0, 0.23, 0.04, 0.23, 0x87f0fb);
      for (let k = -1; k <= 1; k += 2)
        for (let j = -2; j <= 2; j++) flower(b, k * 0.372, 0.179 * j, j % 2 ? red : 0xffbf32, 1.38, 0.03);
      break;
    case 'pond':
      b(0, 0, 0, 0.92, 0.09, 0.863, 0x93978a);
      b(0, 0.088, 0, 0.842, 0.018, 0.763, 0x399ee3);
      b(-0.227, 0.107, -0.18, 0.17, 0.016, 0.113, 0x81c744);
      for (let k = 0; k < 4; k++) b(0.191, 0.128, 0.1 + k * 0.106, 0.37, 0.032, 0.081, wood);
      for (let k of [-1, 1]) b(0.196 + k * 0.149, 0, 0.341, 0.045, 0.223, 0.045, choco);
      b(-0.198, 0.11, 0.168, 0.174, 0.025, 0.05, white);
      b(0.127, 0.11, -0.12, 0.15, 0.025, 0.05, 0x84edfa);
      break;
    case 'mill':
      for (let i = 0; i < 6; i++) b(0, i * 0.145, 0, 0.69 - 0.046 * i, 0.145, 0.65 - 0.044 * i, white);
      gable(b, 0, 0.87, 0, 0.69, 0.68, 0x2177a4);
      b(0, 0, 0.346, 0.166, 0.29, 0.031, choco);
      b(0, 0.74, 0.31, 0.128, 0.136, 0.29, wood);
      rotor = group(g, 0, 0.808, 0.462);
      {
        const r = batch(rotor);
        r(0, -0.057, 0.032, 0.134, 0.12, 0.072, red);
        for (let j of [-1, 1]) {
          r(0, j * 0.26 - 0.235, 0, 0.034, 0.471, 0.033, choco);
          r(j * 0.065, 0.32 * j - 0.153, 0, 0.116, 0.306, 0.034, cream);
          r(j * 0.26, -0.018, 0, 0.471, 0.036, 0.033, choco);
          r(j * 0.32, -j * 0.067 - 0.057, 0, 0.306, 0.116, 0.034, cream);
        }
        r.bake();
      }
      break;
    case 'beacon':
      lighthouse(b, 0, 0, 1);
      break;
  }
  b.bake();
  return { g, rotor };
}
function lighthouse(b, x, z, s) {
  const q = (y, w, h, c) => b(x, y * s, z, w * s, h * s, w * s, c);
  for (let i = 0; i < 5; i++) q(i * 0.216, 0.52 - 0.042 * i, 0.216, i % 2 ? red : white);
  q(1.078, 0.47, 0.07, navy);
  q(1.148, 0.29, 0.22, 0xffdd58);
  q(1.368, 0.427, 0.076, red);
  q(1.444, 0.24, 0.082, red);
  q(1.526, 0.046, 0.119, navy);
}

function random(seed) {
  return () => ((seed = (Math.imul(seed, 1664525) + 1013904223) | 0) >>> 0) / 4294967296;
}
export function terrain(parent, skin, seasonId = 'summer') {
  const b = batch(parent),
    rand = random(441),
    land = [
      [0x91ca4e, 0x9cd257, 0xa4d852],
      [0xafda75, 0xa2d872, 0xa5ce69],
      [0xe2f5ff, 0xe9f9ff, 0xdbefff],
      [0xd8ba56, 0xdda349, 0xe9bf5b],
    ][skin];
  b(0, -0.83, 0, 7.23, 0.765, 7.23, 0xaa6739);
  b(0, -0.4, 0, 7.32, 0.245, 7.32, 0xd9954d);
  b(0, -0.731, 0, 7.88, 0.26, 7.88, 0xffd782);
  const seasonalGround = { winter: 0xe7f4ef, spring: 0x91c95b, summer: 0x70aa37, autumn: 0xc9a34f }[seasonId] || 0x70aa37;
  b(0, -0.28, 0, 7.3, 0.172, 7.3, skin === 2 ? 0xb8e3f1 : seasonalGround);
  for (let z = -3; z <= 3; z++)
    for (let x = -3; x <= 3; x++) {
      b(x, -0.135, z, 1, 0.134, 1, land[Math.floor(rand() * 3)]);
      if (z === 0 || (x === 0 && z > 0)) {
        const vertical = z !== 0;
        b(x, 0, z, vertical ? 0.64 : 1, 0.016, vertical || !x ? 1 : 0.64, 0xf7d185);
        for (let j = 0; j < 6; j++)
          b(
            x + (rand() - 0.5) * (vertical ? 0.7 : 1),
            0.016,
            z + (rand() - 0.5) * (vertical ? 1 : 0.7),
            0.11,
            0.005,
            0.07,
            rand() > 0.5 ? 0xffe2a5 : 0xeebd72,
          );
      } else
        for (let j = 0; j < 6; j++) {
          let a = x + rand() - 0.5,
            c = z + rand() - 0.5;
          b(a, 0, c, 0.072, 0.018, 0.043, skin === 2 || seasonId === 'winter' ? 0xf4fbff : rand() > 0.5 ? 0xbfe96b : 0x84bc43);
          if (j === 1 && rand() > 0.38 && seasonId !== 'winter') flower(b, a, c, seasonId === 'spring' ? 0xffb1cf : seasonId === 'autumn' ? 0xff8b35 : rand() > 0.45 ? 0xff7980 : 0xfff29c, 0.88);
        }
    }
  for (let i = -3; i <= 3; i++) {
    fence(b, i, -3.5, 0.98);
    if (i !== 0) {
      for (let k of [-1, 1]) fence(b, 3.5 * k, i, 0.99, true);
      if (Math.abs(i) > 1) fence(b, i, 3.5, 0.98);
    }
  }
  for (const [x, z, s] of [
    [-3.35, -3.29, 1.07],
    [-2.72, -3.29, 0.68],
    [-1.48, -3.37, 1.15],
    [0.78, -3.38, 1.09],
    [2.95, -3.3, 1.32],
    [3.41, -2.3, 0.75],
    [-3.4, -1.6, 0.94],
    [-3.45, 2.75, 0.83],
    [3.41, 1.37, 0.68],
    [3.35, 3.14, 1.01],
    [2.85, 3.32, 0.59],
  ])
    canopy(b, x, z, s, skin);
  for (let j = 0; j < 75; j++) {
    let i = rand() * 6.8 - 3.4;
    if (Math.abs(i) < 0.57) continue;
    const k = j % 2 ? 1 : -1,
      c = [0xff602c, 0xfefeec, 0xffcc15, 0xf682b4][j % 4];
    if (rand() > 0.5) flower(b, i, k * (3.21 + rand() * 0.26), c, 1.15);
    else flower(b, k * (3.15 + rand() * 0.29), i, c, 1.23);
  }
  for (let i = 0; i < 8; i++)
    b(0, -0.077, 3.54 + i * 0.139, 0.841, 0.098, 0.123, i % 2 ? 0xc88747 : 0xd39752);
  for (let x of [-0.39, 0.39]) for (let z of [3.64, 4.42]) b(x, -0.69, z, 0.076, 0.861, 0.076, 0x84522f);
  for (let k of [-1, 1]) {
    b(k * 0.457, 0, 0.49, 0.062, 0.58, 0.064, choco);
    b(k * 0.457, 0.58, 0.49, 0.154, 0.167, 0.16, 0xffbb31);
    b(k * 0.457, 0.747, 0.49, 0.18, 0.051, 0.18, 0x424057);
  }
  b.bake();
  const far = batch(parent);
  far(0, -0.82, 0, 180, 0.187, 180, 0x259fc7);
  far(0, -0.635, 0, 8.18, 0.009, 8.18, 0x62dece);
  for (let i = 0; i < 42; i++) {
    const a = (i - 21) * 0.206;
    for (const k of [-1, 1]) {
      const n = 4.01 + rand() * 0.17,
        c = rand() > 0.2 ? 0x53d5da : 0x92edeb;
      if (Math.abs(a) < 3.95) {
        far(a, -0.63, n * k, 0.215, 0.01, 0.71, c);
        far(n * k, -0.629, a, 0.71, 0.01, 0.215, c);
      }
    }
  }
  for (let j = 0; j < 580; j++) {
    const a = rand() * 34 - 17,
      c = rand() * 34 - 17;
    if (Math.max(Math.abs(a), Math.abs(c)) < 4.3) continue;
    far(
      a,
      -0.629,
      c,
      0.17 + rand() * 0.49,
      0.019,
      0.047 + rand() * 0.068,
      rand() > 0.2 ? 0x57d7ee : 0xd5ffff,
    );
  }
  for (let i = 0; i < 16; i++) {
    let ang = i * 2.4,
      d = 9.4 + rand() * 8,
      x = d * Math.cos(ang),
      z = d * Math.sin(ang);
    if (i === 0) {
      x = -4.2;
      z = -6.8;
    }
    far(x, -0.77, z, 2.067, 0.306, 1.86, 0xffdf95);
    far(x, -0.47, z, 1.64, 0.37, 1.49, 0x99704e);
    far(x, -0.11, z, 1.66, 0.112, 1.52, land[0]);
    if (i === 0) lighthouse(far, x, z, 1.28);
    else canopy(far, x, z, 1.24, skin);
    canopy(far, x - 0.56, z + 0.28, 0.72, skin);
  }
  for (let i = 0; i < 50; i++) {
    let a = i * 0.127,
      x = Math.cos(a) * 24,
      z = Math.sin(a) * 24;
    for (let j = 0; j < 3; j++)
      far(x, j * 1.17 - 0.74, z, 5 - j, 1.2 + rand(), 5 - j, j === 2 ? 0x80bd86 : 0x519888);
    if (i % 3 === 0) {
      let y = 3.5 + rand() * 4;
      far(x, y, z, 4, 0.81, 2, 0xf4ffff);
      far(x + 0.43, y + 0.71, z, 1.98, 0.8, 1.71, 0xffffff);
    }
  }
  for (let i = 0; i < 4; i++) {
    const x = [4.9, -5.6, 1.6, 5.7][i],
      z = [-3, 0.4, -6.4, 4][i];
    far(x, -0.58, z, 0.82, 0.135, 0.34, wood);
    far(x, -0.455, z, 0.92, 0.09, 0.38, white);
    far(x, -0.39, z, 0.035, 0.89, 0.035, choco);
    for (let k = 0; k < 5; k++)
      far(x + 0.04 * k, -0.32 + 0.135 * k, z, 0.46 - 0.078 * k, 0.137, 0.028, k === 2 ? red : white);
  }
  far.bake(false, false);
}
export function person(parent, id, role = "") {
  const player = id === 0,
    g = group(parent),
    body = group(g),
    b = batch(body),
    skin = 0xffcf97;
  const hair = player ? 0xff729b : [0x713b26, 0x4b3232, 0xed9b52, 0x794233][id % 4],
    coat = role === "chef" ? 0xf5f0df : role === "hall" ? 0x2c5246 : role === "cleaner" ? 0x7791bd : player ? 0x2b659f : [0x3a95d7, 0xfc7756, 0x30a57a, 0xe99c36][id % 4];
  const arms = [],
    feet = [];
  b(0, 0.123, 0, 0.162, 0.169, 0.101, coat);
  b(0, 0.239, 0, 0.172, 0.04, 0.12, player ? white : 0xf8bf42);
  b(0, 0.282, 0, 0.236, 0.192, 0.22, skin);
  b(0, 0.424, 0, 0.263, 0.087, 0.24, hair);
  b(0, 0.294, -0.092, 0.268, 0.159, 0.075, hair);
  b(-0.054, 0.398, 0.113, 0.078, 0.052, 0.02, hair);
  b(0.058, 0.411, 0.111, 0.053, 0.033, 0.019, hair);
  b(0, 0.309, 0.116, 0.033, 0.014, 0.012, 0xab4c46);
  for (let k of [-1, 1]) {
    b(k * 0.124, 0.327, 0.008, 0.035, 0.158, 0.217, hair);
    b(k * 0.056, 0.347, 0.114, 0.026, 0.043, 0.016, black);
    b(k * 0.085, 0.329, 0.114, 0.031, 0.016, 0.013, 0xff8677);
    if (player) {
      b(k * 0.153, 0.287, -0.064, 0.084, 0.143, 0.13, hair);
      b(k * 0.151, 0.4, -0.062, 0.092, 0.03, 0.139, 0xffde55);
      b(k * 0.037, 0.202, 0.054, 0.019, 0.02, 0.018, trim);
    }
    const leg = group(g, k * 0.048, 0.14, 0),
      f = batch(leg);
    f(0, -0.12, 0, 0.066, 0.123, 0.072, navy);
    f(0, -0.14, 0.011, 0.08, 0.049, 0.089, 0x6a3924);
    f.bake();
    feet.push(leg);
    const arm = group(body, k * 0.106, 0.251, 0),
      a = batch(arm);
    a(0, -0.076, 0, 0.06, 0.083, 0.081, player ? white : coat);
    a(0, -0.139, 0, 0.058, 0.066, 0.071, skin);
    a.bake();
    arms.push(arm);
  }
  if (role === "chef") { b(0, .47, 0, .29, .05, .27, white); b(0,.52,0,.24,.14,.23,white); }
  else if (player) mascot(b, 0, 0.467, 0.005, 0.046);
  else if (id % 2) {
    b(0, 0.471, 0, 0.345, 0.028, 0.314, 0xfab633);
    b(0, 0.497, 0, 0.222, 0.071, 0.213, 0xffda76);
  }
  b.bake();
  g.scale.setScalar(player ? 1.04 : 0.84);
  return {
    g,
    pose(time, speed, sitting = false) {
      body.position.y = Math.abs(Math.sin(time * 7)) * 0.029 * speed + 0.008 * Math.sin(time * 3 + id);
      for (let j = 0; j < 2; j++) {
        feet[j].rotation.x = sitting ? -1.45 : Math.sin(time * 8 + j * Math.PI) * 0.61 * speed;
        arms[j].rotation.x = sitting ? -.25 : -feet[j].rotation.x * 0.87;
      }
    },
    gesture(raised) {
      arms[0].rotation.z = raised ? -2.65 : 0;
      arms[1].rotation.z = 0;
    },
  };
}

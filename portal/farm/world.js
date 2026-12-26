import * as T from '../vendor/three.module.min.js';
import { terrain, person, building, group, batch, clear } from './art.js';
import { ready, types, empty, cell, season } from './sim.js';
const clamp = (n, a, b) => Math.max(a, Math.min(n, b));

export function createWorld({ canvas, markers, onHit, onPlace, onWalk, read }) {
  const renderer = new T.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: 'low-power',
  });
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(39, 1, 0.035, 96),
    ray = new T.Raycaster();
  scene.fog = new T.FogExp2(0xb7e9fe, 0.014);
  const sun = new T.DirectionalLight(0xfff4dd, 2.03);
  sun.position.set(-4.7, 8.4, 5.2);
  scene.add(sun, new T.HemisphereLight(0xf6fcff, 0xffe2dd, 1.84));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFShadowMap;
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, { near: 0.1, far: 27, left: -5.6, right: 5.6, top: 5.6, bottom: -5.6 });
  sun.shadow.camera.updateProjectionMatrix();
  sun.shadow.bias = -0.00048;
  sun.shadow.normalBias = 0.014;
  sun.shadow.radius = 2;
  const ground = group(scene),
    lots = group(scene),
    grid = group(scene),
    focus = group(scene),
    b = batch(focus);
  for (let k of [-1, 1]) {
    b(k * 0.44, 0.027, 0, 0.058, 0.041, 0.93, 0xffcc22);
    b(0, 0.027, k * 0.44, 0.93, 0.041, 0.06, 0xffcc22);
  }
  b.bake(false, false);
  focus.visible = false;
  const avatar = person(scene, 0);
  avatar.g.position.set(0, 0, 0.84);
  let w = 1,
    h = 1,
    angle = 0.27,
    tilt = 0.662,
    zoom = 1,
    walk = false,
    plan = false,
    lastSkin = -1,
    lastSeason = '',
    dragDist = 0,
    prev = 0;
  let models = [],
    labels = [],
    people = [],
    keys = {},
    pointers = new Map(),
    pos = { x: 0, z: 0 },
    drag = false;
  const stick = document.querySelector('#stick'),
    thumb = stick.firstElementChild;
  const lightMotion = matchMedia('(prefers-reduced-motion:reduce)').matches;
  function resize() {
    w = canvas.clientWidth || 1;
    h = canvas.clientHeight || 1;
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.65, Math.sqrt(1980000 / w / h)));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  const rebuild = () => {
    const s = read();
    const seasonId = season().id;
    if (lastSkin !== s.skin || lastSeason !== seasonId) {
      clear(ground);
      terrain(ground, s.skin, seasonId);
      lastSkin = s.skin;
      lastSeason = seasonId;
    }
    clear(lots);
    clear(grid);
    markers.replaceChildren();
    labels = [];
    models = s.plots.map((p, i) => {
      const m = building(lots, p, s.skin);
      m.g.userData.index = i;
      const icon = types[p.t];
      if ((icon[4] || p.t === 'diner' || p.t === 'pond') && s.land && !plan && !walk) {
        const el = document.createElement('button');
        el.className = 'pin pin-' + p.t;
        el.dataset.i = i;
        el.setAttribute('aria-label', icon[0]);
        el.onclick = () => onHit(i);
        markers.append(el);
        labels.push({
          v: new T.Vector3(
            p.x,
            { tree: 1.33, diner: 1.62, barn: 0.94, coop: 0.89, field: 0.56, corn: 0.7, pond: 0.39 }[p.t],
            p.z,
          ),
          el,
          i,
        });
      }
      return { ...m, ready: !ready(p) };
    });
    if (plan) {
      const q = batch(grid);
      for (let x = -3; x <= 3; x++)
        for (let z = -3; z <= 3; z++)
          if (empty(s, x, z)) {
            q(x, 0.019, z, 0.94, 0.022, 0.94, 0x6edc95);
            q(x, 0.042, z, 0.36, 0.02, 0.086, 0xfffbe3);
            q(x, 0.042, z, 0.086, 0.02, 0.36, 0xfffbe3);
          }
      q.bake(false);
    }
    const want = Math.min(11, Math.max(1, s.residents));
    while (people.length < want) people.push(person(scene, people.length + 1));
    while (people.length > want) {
      const a = people.pop();
      clear(a.g);
      scene.remove(a.g);
    }
    if (!free(avatar.g.position.x, avatar.g.position.z)) avatar.g.position.set(0, 0, 1);
    tick();
  };
  function tick() {
    const s = read();
    if (lastSeason !== season().id) {
      rebuild();
      return;
    }
    if (models.some((m, i) => m.ready !== !ready(s.plots[i]))) {
      rebuild();
      return;
    }
    for (const m of labels) {
      const p = s.plots[m.i],
        n = ready(p);
      m.el.textContent =
        p.t === 'diner'
          ? s.plate
            ? '販売'
            : '料理'
          : n
            ? n + '秒'
            : p.t === 'pond'
              ? '釣る'
              : { field: 'ねぎ', tree: 'たこや木', barn: 'チーズ', corn: 'コーン', coop: 'たまご' }[p.t];
      m.el.classList.toggle('wait', n > 0);
    }
  }
  function free(x, z) {
    if (Math.abs(x) > 3.11 || Math.abs(z) > 3.11) return false;
    return !read().plots.some(
      (p) =>
        Math.abs(p.x - x) < (p.t === 'tree' ? 0.48 : 0.53) &&
        Math.abs(p.z - z) < (p.t === 'tree' ? 0.48 : 0.51),
    );
  }
  function mode(next) {
    walk = next;
    if (walk) avatar.g.rotation.y = Math.PI;
    pos.x = pos.z = 0;
    keys = {};
    thumb.style.transform = '';
    pointers.clear();
    angle = walk ? 0 : 0.27;
    tilt = walk ? 0.205 : 0.662;
    zoom = 1;
    onWalk(walk);
    rebuild();
  }
  function placement(on) {
    if (walk) mode(false);
    plan = on;
    zoom = 1;
    tilt = on ? 1.31 : 0.662;
    angle = on ? 0 : 0.27;
    focus.visible = false;
    rebuild();
  }
  const v = new T.Vector3(),
    camPos = new T.Vector3(),
    target = new T.Vector3(),
    tmp = new T.Vector3();
  function updateCam() {
    const land = read().land,
      aspect = w / h;
    camera.fov = walk ? 56 : 39;
    const span = plan
      ? Math.max(h < 610 ? 12.8 : 10.1, 7.9 / aspect)
      : Math.max(land ? 6.05 : 7.45, (land ? 6.0 : 6.9) / aspect);
    const dist = walk
      ? (aspect < 0.85 ? 3.97 : 3.22) / zoom
      : span / 2 / Math.tan((0.5 * 39 * Math.PI) / 180) / zoom;
    if (walk) target.copy(avatar.g.position).y = 0.64;
    else target.set(0, 0.14, 0);
    camPos
      .set(Math.sin(angle) * Math.cos(tilt), Math.sin(tilt), Math.cos(angle) * Math.cos(tilt))
      .multiplyScalar(dist)
      .add(target);
    camera.position.copy(camPos);
    camera.lookAt(target);
    const offset = !land ? (aspect > 0.95 ? 0.107 : 0.105) : walk ? -0.028 : plan ? 0.048 : -0.014;
    camera.setViewOffset(w, h, 0, Math.round(h * offset), w, h);
    camera.updateMatrixWorld();
    scene.fog.density = walk ? 0.032 : 0.011;
    for (const m of labels) {
      tmp.copy(m.v).project(camera);
      const x = (tmp.x + 1) * w * 0.5,
        y = (1 - tmp.y) * h * 0.5;
      m.el.hidden = x < 18 || x > w - 18 || y < 61 || y > h - 73;
      m.el.style.transform =
        'translate(' + Math.round(x) + 'px,' + Math.round(y) + 'px) translate(-50%, -100%)';
    }
    // Lower the building screen obstruction while walking behind a roof.
    for (const m of models) {
      const g = m.g;
      g.visible = true;
      if (!walk) continue;
      const dx = g.position.x - target.x,
        dz = g.position.z - target.z;
      const behind = dx * Math.sin(angle) + dz * Math.cos(angle);
      if (
        behind > 0.025 &&
        behind < dist + 0.25 &&
        Math.abs(dx * Math.cos(angle) - dz * Math.sin(angle)) < 0.645
      )
        g.visible = false;
    }
  }
  function animate(time) {
    requestAnimationFrame(animate);
    if (document.hidden || document.querySelector('dialog[open]') || time - prev < (walk ? 16 : 32)) return;
    const dt = Math.min(0.06, (time - prev) / 1000);
    prev = time;
    const t = time * 0.001;
    let speed = 0;
    if (walk) {
      const x = pos.x + Number(!!(keys.d || keys.arrowright)) - Number(!!(keys.a || keys.arrowleft)),
        z = pos.z + Number(!!(keys.s || keys.arrowdown)) - Number(!!(keys.w || keys.arrowup)),
        l = Math.hypot(x, z);
      if (l > 0.083 && !document.querySelector('dialog[open]')) {
        speed = Math.min(1, l);
        const d = (speed * dt * 1.39) / l;
        const dx = (x * Math.cos(angle) + z * Math.sin(angle)) * d,
          dz = (-x * Math.sin(angle) + z * Math.cos(angle)) * d;
        const p = avatar.g.position;
        if (free(p.x + dx, p.z)) p.x += dx;
        if (free(p.x, p.z + dz)) p.z += dz;
        avatar.g.rotation.y = Math.atan2(dx, dz);
      }
    } else avatar.g.rotation.y = angle + 0.22 * Math.sin(t * 0.83);
    avatar.pose(lightMotion && !walk ? 0 : t, speed);
    people.forEach((n, i) => {
      const k = lightMotion ? 0.14 + i * 1.5 : t * (0.27 + 0.017 * i) + i * 2.23;
      if (i % 3 === 1) {
        n.g.position.set(((i % 4) - 0.8) * 0.082, 0.026, 1.64 + Math.sin(k) * 1.41);
        n.g.rotation.y = Math.cos(k) < 0 ? Math.PI : 0;
      } else {
        n.g.position.set(2.97 * Math.sin(k), 0.024, ((i % 4) - 1.43) * 0.134);
        n.g.rotation.y = Math.cos(k) < 0 ? -Math.PI / 2 : Math.PI / 2;
      }
      n.pose(lightMotion ? 0 : t + i, lightMotion ? 0 : 0.66);
    });
    if (!lightMotion) for (const m of models) if (m.rotor) m.rotor.rotation.z = t * 0.76;
    updateCam();
    renderer.render(scene, camera);
  }
  function cast(e) {
    const rect = canvas.getBoundingClientRect();
    ray.setFromCamera(
      { x: ((e.clientX - rect.left) / w) * 2 - 1, y: 1 - ((e.clientY - rect.top) / h) * 2 },
      camera,
    );
    if (!plan) {
      const hit = ray.intersectObject(lots, true)[0];
      if (hit) {
        let node = hit.object;
        while (node && node.userData.index === undefined) node = node.parent;
        if (node?.visible && node.userData.index !== undefined) {
          onHit(node.userData.index);
          return;
        }
      }
    }
    if (!ray.ray.intersectPlane(new T.Plane(new T.Vector3(0, 1, 0), 0), v)) return;
    const x = Math.round(v.x),
      z = Math.round(v.z);
    if (plan) {
      onPlace(x, z);
      return;
    }
    const s = read(),
      p = cell(s, x, z);
    if (p) onHit(s.plots.indexOf(p));
  }
  const zoomBy = (r) => {
    if (!plan) zoom = clamp(zoom * r, walk ? 0.75 : 0.63, walk ? 1.6 : 2.25);
  };
  const gap = () => {
    const [a, b] = [...pointers.values()];
    return Math.max(1, Math.hypot(a.x - b.x, a.y - b.y));
  };
  canvas.onpointerdown = (e) => {
    if (!read().land) return;
    if (!pointers.size) drag = false;
    canvas.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY, d: 0 });
    if (pointers.size > 1) {
      drag = true;
      dragDist = gap();
    }
  };
  canvas.onpointermove = (e) => {
    const p = pointers.get(e.pointerId);
    if (!p) return;
    const dx = e.clientX - p.x,
      dy = e.clientY - p.y;
    p.x = e.clientX;
    p.y = e.clientY;
    p.d += Math.hypot(dx, dy);
    if (pointers.size > 1) {
      const d = gap();
      zoomBy(d / dragDist);
      dragDist = d;
      return;
    }
    if (p.d > 6) drag = true;
    if (drag && !plan) {
      angle -= dx * 0.009;
      tilt = clamp(tilt + dy * 0.005, walk ? 0.02 : 0.29, walk ? 0.8 : 1.35);
    }
  };
  canvas.onpointerup = (e) => {
    if (!pointers.has(e.pointerId)) return;
    pointers.delete(e.pointerId);
    if (!drag) cast(e);
  };
  canvas.onpointercancel = canvas.onlostpointercapture = (e) => pointers.delete(e.pointerId);
  canvas.onwheel = (e) => {
    e.preventDefault();
    zoomBy(Math.exp(-e.deltaY * 0.0011));
  };
  function joystick(e) {
    const r = stick.getBoundingClientRect();
    let x = e.clientX - r.left - r.width / 2,
      z = e.clientY - r.top - r.height / 2;
    const len = Math.max(r.width * 0.34, Math.hypot(x, z));
    pos.x = x / len;
    pos.z = z / len;
    thumb.style.transform = 'translate(' + pos.x * 30 + 'px,' + pos.z * 30 + 'px)';
  }
  stick.onpointerdown = (e) => {
    stick.setPointerCapture(e.pointerId);
    joystick(e);
  };
  stick.onpointermove = (e) => {
    if (stick.hasPointerCapture(e.pointerId)) joystick(e);
  };
  stick.onlostpointercapture =
    stick.onpointerup =
    stick.onpointercancel =
      () => {
        pos.x = pos.z = 0;
        thumb.style.transform = '';
      };
  window.addEventListener('keydown', (e) => {
    if (walk) keys[e.key.toLowerCase()] = true;
  });
  window.addEventListener('keyup', (e) => {
    delete keys[e.key.toLowerCase()];
  });
  window.addEventListener('blur', () => {
    keys = {};
    stick.onpointerup();
  });
  resize();
  new ResizeObserver(resize).observe(canvas);
  rebuild();
  requestAnimationFrame(animate);
  return {
    rebuild,
    tick,
    mode,
    placement,
    rotate: (k) => (angle += (k * Math.PI) / 4),
    zoomBy,
    home() {
      angle = walk ? 0 : 0.27;
      tilt = walk ? 0.205 : 0.662;
      zoom = 1;
    },
    select(x, z) {
      focus.visible = true;
      focus.position.set(x, 0, z);
    },
    turn() {
      return walk;
    },
  };
}

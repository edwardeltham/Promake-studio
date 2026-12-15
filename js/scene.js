/* The studio object: one 3D sculpture built from Promake's own shapes
   (circle, half circle, quarter circle, three bars, square, triangle, ring).
   It sits behind the whole site and rearranges itself for each section.
   app.js talks to it through window.SCENE. */
import * as THREE from '../assets/vendor/three.module.min.js';
import { RoomEnvironment } from '../assets/vendor/RoomEnvironment.js';
import { RoundedBoxGeometry } from '../assets/vendor/RoundedBoxGeometry.js';

(function () {
  var canvas = document.getElementById('gl');
  var renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch (e) {
    document.documentElement.classList.add('no-gl');
    return;
  }
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  var scene = new THREE.Scene();
  var pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(renderer), 0.04).texture;
  var key = new THREE.DirectionalLight(0xffffff, 1.4); key.position.set(4, 6, 8); scene.add(key);
  var rim = new THREE.DirectionalLight(0xffffff, 0.8); rim.position.set(-6, -2, -4); scene.add(rim);

  var FOG = { dark: '#0c0c0d', light: '#f2f0eb' };
  scene.fog = new THREE.Fog(FOG[document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'], 10.5, 19);
  var camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
  camera.position.set(0, 0, 10);

  var root = new THREE.Group(); scene.add(root);

  /* ---- Colour roles: a = accent, l = light piece, d = dark piece ---- */
  var THEMES = {
    dark: { a: '#ff5a1f', l: '#ecebe6', d: '#2a2a2d' },
    light: { a: '#ff5a1f', l: '#141414', d: '#d6d2c9' }
  };
  var theme = document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
  var override = null;
  var mats = {};
  ['a', 'l', 'd'].forEach(function (k) {
    mats[k] = new THREE.MeshStandardMaterial({ color: THEMES[theme][k], roughness: 0.38, metalness: 0.0, envMapIntensity: 0.9 });
    mats[k].userData.target = new THREE.Color(THEMES[theme][k]);
  });
  function retarget() {
    var src = override || THEMES[theme];
    ['a', 'l', 'd'].forEach(function (k) { mats[k].userData.target.set(src[k]); });
  }

  /* ---- The kit ---- */
  function mesh(geo, role) { var m = new THREE.Mesh(geo, mats[role]); m.userData.role = role; return m; }
  function build(kind) {
    var g = new THREE.Group(), m;
    switch (kind) {
      case 'sphere': g.add(mesh(new THREE.SphereGeometry(1, 64, 32), 'a')); break;
      case 'half':
        m = mesh(new THREE.CylinderGeometry(1, 1, 0.34, 64, 1, false, -Math.PI / 2, Math.PI), 'l');
        m.rotation.x = Math.PI / 2; g.add(m); break;
      case 'quarter':
        m = mesh(new THREE.CylinderGeometry(1, 1, 0.34, 48, 1, false, 0, Math.PI / 2), 'a');
        m.rotation.x = Math.PI / 2; g.add(m); break;
      case 'bars':
        [-0.46, 0, 0.46].forEach(function (x, i) {
          var b = mesh(new RoundedBoxGeometry(0.26, 1.9, 0.26, 3, 0.06), i === 1 ? 'a' : 'l');
          b.position.x = x; g.add(b);
        }); break;
      case 'cube': g.add(mesh(new RoundedBoxGeometry(1.5, 1.5, 1.5, 4, 0.12), 'd')); break;
      case 'cone':
        m = mesh(new THREE.ConeGeometry(1, 1.7, 3, 1), 'l'); g.add(m); break;
      case 'ring': g.add(mesh(new THREE.TorusGeometry(1, 0.1, 24, 120), 'l')); break;
      case 'dot': g.add(mesh(new THREE.SphereGeometry(1, 40, 20), 'l')); break;
      case 'dotA': g.add(mesh(new THREE.SphereGeometry(1, 40, 20), 'a')); break;
    }
    return g;
  }
  var KINDS = ['half', 'cube', 'bars', 'sphere', 'ring', 'cone', 'quarter', 'dot', 'dotA'];
  var P = KINDS.map(function (k, i) {
    var o = build(k);
    o.userData = { kind: k, i: i, p: new THREE.Vector3(0, -8, 0), v: new THREE.Vector3(), r: new THREE.Euler(), rv: new THREE.Vector3(), s: 0.001, sv: 0, spin: new THREE.Vector3(), seed: Math.random() * 10, pop: 0 };
    o.position.copy(o.userData.p);
    root.add(o);
    return o;
  });
  var byKind = {}; P.forEach(function (o) { byKind[o.userData.kind] = o; });

  /* ---- Formations, in viewport units: x in -1..1 of half width, y in -1..1 of half height ---- */
  var W = 1, H = 1, mobile = false;
  function T(x, y, z, rx, ry, rz, s) { return { x: x, y: y, z: z || 0, rx: rx || 0, ry: ry || 0, rz: rz || 0, s: s }; }
  var F = {
    totem: function () {
      var cx = mobile ? 0 : 0.62, sy = mobile ? 0.58 : 0.82, k = mobile ? 0.6 : 0.82, oy = mobile ? 0.4 : 0.1;
      function at(dx, y) { return [cx + dx / W, oy + y * sy / H]; }
      var q;
      return {
        half: (q = at(0, -2.4), T(q[0], q[1], 0, 0, 0, 0, 0.8 * k)),
        cube: (q = at(0, -1.25), T(q[0], q[1], 0, 0.5, 0.6, 0.78, 0.42 * k)),
        bars: (q = at(0, -0.05), T(q[0], q[1], 0, 0, 0.3, 0, 0.5 * k)),
        sphere: (q = at(0, 1.05), T(q[0], q[1], 0, 0, 0, 0, 0.55 * k)),
        ring: (q = at(0, 1.05), T(q[0], q[1], 0, 1.2, 0.3, 0, 0.92 * k)),
        cone: (q = at(0, 2.2), T(q[0], q[1], 0, 0, 0.5, 0, 0.42 * k)),
        quarter: (q = at(1.05, -1.3), T(q[0], q[1], 0.4, 0, -0.4, 0, 0.5 * k)),
        dot: (q = at(-1.05, 0.25), T(q[0], q[1], 0.6, 0, 0, 0, 0.2 * k)),
        dotA: (q = at(0.95, 2.05), T(q[0], q[1], -0.4, 0, 0, 0, 0.14 * k))
      };
    },
    drift: function () {
      var e = mobile ? 0.98 : 0.9;
      var d = {
        half: T(-e * 1.1, -0.9, -5, 0, 0.4, 0.3, 0.8),
        cube: T(e * 1.1, 0.8, -6, 0.6, 0.6, 0.2, 0.55),
        bars: T(e * 1.12, -0.6, -4.5, 0.2, 0.5, 0.6, 0.5),
        sphere: T(e * 0.62, 1.12, -5.5, 0, 0, 0, 0.5),
        ring: T(e * 0.62, 1.12, -5.5, 1.3, 0.2, 0, 0.9),
        cone: T(-0.2, 1.25, -7, 0.4, 0, 2.6, 0.5),
        quarter: T(0.35, -1.2, -6, 0, 0, 0.8, 0.6),
        dot: T(e * 1.08, 0.1, -3, 0, 0, 0, 0.14),
        dotA: T(-e * 1.08, 0.45, -4, 0, 0, 0, 0.14)
      };
      if (mobile) Object.keys(d).forEach(function (k) { d[k].s *= 0.7; });
      return d;
    },
    ring: function () {
      var out = {}, n = KINDS.length, rx = mobile ? 0.9 : 0.95, ry = mobile ? 0.85 : 0.95;
      KINDS.forEach(function (k, i) {
        var a = i / n * Math.PI * 2 + 0.4;
        out[k] = T(Math.cos(a) * rx, Math.sin(a) * ry, -5, a, a * 0.5, a, k === 'ring' ? 0.5 : k.indexOf('dot') === 0 ? 0.16 : 0.36);
      });
      return out;
    },
    line: function () {
      var out = {}, n = KINDS.length, y = mobile ? -1.15 : -1.2;
      KINDS.forEach(function (k, i) {
        var x = -0.86 + i * (1.72 / (n - 1));
        out[k] = T(x * 1.1, y + 0.3 + Math.sin(i) * 0.04, -5.5, 0.3, i * 0.4, 0, k === 'ring' ? 0.42 : k.indexOf('dot') === 0 ? 0.16 : 0.3);
      });
      return out;
    },
    story: function () {
      var cx = mobile ? 0.55 : 0.6, k = mobile ? 0.5 : 0.78, oy = mobile ? 0.55 : 0.05;
      function at(dx, dy) { return [cx + dx * k / W, oy + dy * k / H]; }
      var q;
      return {
        sphere: (q = at(-0.2, 0.6), T(q[0], q[1], 0, 0, 0, 0, 0.8 * k)),
        ring: (q = at(-0.2, 0.6), T(q[0], q[1], 0, 1.35, 0.2, 0, 1.25 * k)),
        half: (q = at(0.2, -1.5), T(q[0], q[1], -0.5, 0, 0, 0, 1.1 * k)),
        bars: (q = at(1.6, -0.3), T(q[0], q[1], 0, 0, 0.4, 0, 0.55 * k)),
        cube: (q = at(-1.7, -0.9), T(q[0], q[1], -0.4, 0.6, 0.5, 0.3, 0.45 * k)),
        cone: (q = at(1.25, 1.75), T(q[0], q[1], -1, 0.2, 0, -0.3, 0.42 * k)),
        quarter: (q = at(-1.4, 1.7), T(q[0], q[1], -1.5, 0, 0, 0.5, 0.45 * k)),
        dot: (q = at(1.2, 0.95), T(q[0], q[1], 1, 0, 0, 0, 0.18 * k)),
        dotA: (q = at(-1.0, -1.85), T(q[0], q[1], 1, 0, 0, 0, 0.14 * k))
      };
    },
    grid: function () {
      var out = {}, cx = mobile ? 0 : 0.6, oy = mobile ? 0.5 : 0, g = mobile ? 0.95 : 1.15;
      KINDS.forEach(function (k, i) {
        var c = i % 3 - 1, r = Math.floor(i / 3) - 1;
        out[k] = T(cx + c * g / W, oy - r * g / H, 0, 0.3, 0.5, 0, k === 'ring' ? 0.42 : k.indexOf('dot') === 0 ? 0.3 : 0.36);
      });
      return out;
    },
    weird: function () {
      var out = {};
      KINDS.forEach(function (k) {
        out[k] = T((Math.random() * 2 - 1) * 0.85, (Math.random() * 2 - 1) * 0.8, -Math.random() * 3, Math.random() * 6, Math.random() * 6, Math.random() * 6, 0.25 + Math.random() * 0.5);
      });
      return out;
    }
  };
  var current = 'totem', targets = null, lastWeird = null;
  function apply(name, stagger) {
    var f = (name === 'weird' && lastWeird) ? lastWeird : F[name]();
    targets = f;
    P.forEach(function (o, i) {
      o.userData.delay = performance.now() + (stagger ? i * 45 : 0);
    });
  }

  /* ---- Size ---- */
  function size() {
    var w = window.innerWidth, h = window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.updateProjectionMatrix();
    H = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z;
    W = H * camera.aspect;
    mobile = w < 760;
    apply(current, false);
  }
  window.addEventListener('resize', size);
  size();

  /* ---- Input ---- */
  var ptr = { x: 0, y: 0 }, drag = null, spinY = 0, spinX = 0, scrollV = 0, lastY = window.scrollY;
  window.addEventListener('pointermove', function (e) {
    ptr.x = e.clientX / window.innerWidth * 2 - 1;
    ptr.y = e.clientY / window.innerHeight * 2 - 1;
    if (drag) {
      spinY += (e.clientX - drag.x) * 0.006; spinX += (e.clientY - drag.y) * 0.004;
      drag.vx = (e.clientX - drag.x) * 0.006; drag.moved += Math.abs(e.clientX - drag.x) + Math.abs(e.clientY - drag.y);
      drag.x = e.clientX; drag.y = e.clientY;
    }
  }, { passive: true });
  document.addEventListener('pointerdown', function (e) {
    if (!e.target.closest('[data-drag]') || e.target.closest('a,button,input,textarea,label')) return;
    drag = { x: e.clientX, y: e.clientY, vx: 0, moved: 0, sx: e.clientX, sy: e.clientY };
    document.documentElement.classList.add('dragging');
  });
  window.addEventListener('pointerup', function (e) {
    if (!drag) return;
    document.documentElement.classList.remove('dragging');
    inertia = drag.vx;
    if (drag.moved < 6) pick(e.clientX, e.clientY);
    drag = null;
  });
  var inertia = 0;
  window.addEventListener('scroll', function () { scrollV += (window.scrollY - lastY) * 0.002; lastY = window.scrollY; }, { passive: true });

  var ray = new THREE.Raycaster(), v2 = new THREE.Vector2();
  function pick(cx, cy) {
    v2.set(cx / window.innerWidth * 2 - 1, -(cy / window.innerHeight * 2 - 1));
    ray.setFromCamera(v2, camera);
    var hit = ray.intersectObjects(P, true)[0];
    if (!hit) return;
    var o = hit.object; while (o.parent && o.parent !== root) o = o.parent;
    o.userData.pop = 1;
    o.userData.spin.set((Math.random() - 0.5) * 0.6, 0.5 + Math.random() * 0.4, (Math.random() - 0.5) * 0.6);
    o.userData.sv += 0.05;
    window.dispatchEvent(new CustomEvent('scene:pop', { detail: o.userData.kind }));
  }

  /* ---- Loop ---- */
  var clock = new THREE.Clock(), visible = true, raf = 0;
  document.addEventListener('visibilitychange', function () { visible = !document.hidden; if (visible) loop(); });
  var tmpE = new THREE.Euler(), tmpQ = new THREE.Quaternion();
  function loop() {
    if (!visible) return;
    raf = requestAnimationFrame(loop);
    var dt = Math.min(clock.getDelta(), 0.05), t = clock.elapsedTime, now = performance.now();
    var k = reduce ? 1 : 0.075, damp = reduce ? 0 : 0.78;

    ['a', 'l', 'd'].forEach(function (r) { mats[r].color.lerp(mats[r].userData.target, 0.06); });

    if (!drag) { spinY += inertia; inertia *= 0.94; spinY *= 0.985; spinX *= 0.95; }
    scrollV *= 0.9;
    var ty = reduce ? 0 : ptr.x * 0.22 + spinY, tx = reduce ? 0 : ptr.y * 0.12 + spinX;
    root.rotation.y += (ty - root.rotation.y) * 0.06;
    root.rotation.x += (tx - root.rotation.x) * 0.06;

    P.forEach(function (o) {
      var u = o.userData, tg = targets[u.kind];
      if (!tg || now < u.delay) return;
      var gx = tg.x * W, gy = tg.y * H, gz = tg.z;
      var bob = reduce ? 0 : Math.sin(t * 0.8 + u.seed) * 0.06;
      u.v.x = (u.v.x + (gx - u.p.x) * k) * damp; u.v.y = (u.v.y + (gy + bob - u.p.y) * k) * damp; u.v.z = (u.v.z + (gz - u.p.z) * k) * damp;
      if (reduce) { u.p.set(gx, gy, gz); } else u.p.add(u.v);
      o.position.copy(u.p);
      u.sv = (u.sv + (tg.s - u.s) * (reduce ? 1 : 0.09)) * (reduce ? 0 : 0.72);
      u.s = reduce ? tg.s : u.s + u.sv;
      o.scale.setScalar(Math.max(0.001, u.s));
      var idle = reduce ? 0 : t * 0.12 + u.seed;
      u.spin.multiplyScalar(0.96);
      u.r.x += u.spin.x * dt * 6; u.r.y += (u.spin.y + scrollV * 0.6) * dt * 6; u.r.z += u.spin.z * dt * 6;
      u.r.x *= 0.98; u.r.z *= 0.98;
      tmpE.set(tg.rx + u.r.x + (u.kind === 'ring' ? Math.sin(idle) * 0.15 : 0), tg.ry + u.r.y + (u.kind === 'sphere' || u.kind === 'ring' ? 0 : Math.sin(idle) * 0.25), tg.rz + u.r.z);
      tmpQ.setFromEuler(tmpE);
      o.quaternion.slerp(tmpQ, reduce ? 1 : 0.08);
    });
    renderer.render(scene, camera);
  }
  loop();

  window.SCENE = {
    set: function (name) { if (!F[name]) return; if (name === 'weird') lastWeird = F.weird(); current = name; apply(name, true); },
    weird: function () { lastWeird = F.weird(); current = 'weird'; apply('weird', true); P.forEach(function (o) { o.userData.spin.set(Math.random() - 0.5, Math.random(), Math.random() - 0.5); }); },
    palette: function (cols) { override = cols ? { a: cols[0], l: cols[1] || cols[0], d: cols[2] || cols[1] || cols[0] } : null; retarget(); },
    theme: function (name) { theme = name === 'light' ? 'light' : 'dark'; scene.fog.color.set(FOG[theme]); retarget(); },
    get name() { return current; }
  };
  window.dispatchEvent(new Event('scene:ready'));
})();

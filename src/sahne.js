/* The stage: a brass balance on an oak table, lit by one window.
   Your decision, a sealed letter, stays in the left pan; each new cost drops into the right one.
   Pure presentation: it draws what app.js tells it and reports taps.
   Models come from src/model.py (Blender). Built to assets/sahne.js with `npm run build`. */
import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, BoxGeometry, PlaneGeometry, CircleGeometry,
  MeshStandardMaterial, MeshBasicMaterial, ShadowMaterial, CanvasTexture, TextureLoader, Color,
  SpotLight, DirectionalLight, HemisphereLight, PMREMGenerator, Raycaster, Vector2, Vector3,
  SRGBColorSpace, RepeatWrapping, DoubleSide, PCFShadowMap, ACESFilmicToneMapping,
  EquirectangularReflectionMapping, LoadingManager
} from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { HDRLoader } from 'three/addons/loaders/HDRLoader.js';

const ARM = 2.35;       // beam half length, as modelled
const PIVOT_Y = 2.55;
const CHAIN = 1.55;     // beam end down to the pan floor
const BASE = 'assets/model/';

/* the painted wall behind the table takes the colour of the principle being weighed */
const WALLS = {
  sonuc: '#39415e', usul: '#34496b', mahremiyet: '#2f5a53', ifade: '#7a352a',
  yerel: '#55603a', piyasa: '#80552a', dunya: '#5e3557'
};

function create(container, onEvent) {
  let renderer;
  try {
    renderer = new WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  } catch (e) {
    return null;
  }
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.domElement.setAttribute('aria-hidden', 'true');
  container.appendChild(renderer.domElement);
  /* where the balance should appear inside the canvas */
  const focus = container.parentNode.querySelector('.stage-focus') || container;

  const scene = new Scene();
  const camera = new PerspectiveCamera(22, 1, 0.5, 200);
  /* the canvas stays dark until every model and texture is in: no half-lit first frames */
  let loaded = false;
  const manager = new LoadingManager(() => {
    loaded = true;
    frame();
    renderer.domElement.style.opacity = '1';
    wake();
  });
  renderer.domElement.style.opacity = '0';
  renderer.domElement.style.transition = reduced ? 'none' : 'opacity .6s ease';
  const textures = new TextureLoader(manager);

  function tile(file, repeatX, repeatY, color = false, turn = 0) {
    const t = textures.load(BASE + file, () => wake());
    t.wrapS = t.wrapT = RepeatWrapping;
    t.repeat.set(repeatX, repeatY);
    t.rotation = turn;
    t.anisotropy = 8;
    if (color) t.colorSpace = SRGBColorSpace;
    return t;
  }

  /* ---------- light ---------- */

  /* a leaded window, projected by the key light */
  function windowCookie() {
    const c = document.createElement('canvas');
    c.width = c.height = 512;
    const g = c.getContext('2d');
    g.fillStyle = '#3a3128';
    g.fillRect(0, 0, 512, 512);
    g.filter = 'blur(14px)';
    g.fillStyle = '#ffffff';
    g.fillRect(58, 30, 396, 452);
    g.filter = 'blur(5px)';
    g.fillStyle = '#6d6054';
    g.fillRect(248, 20, 17, 472);
    [178, 330].forEach((y) => g.fillRect(48, y, 416, 13));
    const t = new CanvasTexture(c);
    t.colorSpace = SRGBColorSpace;
    return t;
  }

  const key = new SpotLight(0xffe4bd, 3.7, 0, 0.56, 0.75, 0);
  key.position.set(-6.5, 8.2, 7.5);
  key.target.position.set(0.2, 1.5, -0.6);
  key.map = windowCookie();
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.radius = 5;
  key.shadow.bias = -0.0004;
  key.shadow.normalBias = 0.02;
  key.shadow.camera.near = 4;
  key.shadow.camera.far = 24;
  scene.add(key, key.target);
  const rim = new DirectionalLight(0x8fa6d8, 0.75);
  rim.position.set(6, 3, -0.5);
  scene.add(rim);
  scene.add(new HemisphereLight(0xfff0da, 0x2a160c, 0.55));

  const pmrem = new PMREMGenerator(renderer);
  new HDRLoader(manager).load(BASE + 'oda.hdr', (hdr) => {
    hdr.mapping = EquirectangularReflectionMapping;
    scene.environment = pmrem.fromEquirectangular(hdr).texture;
    scene.environmentIntensity = 0.85;
    hdr.dispose();
    wake();
  });

  /* ---------- materials, matched by the names given in Blender ---------- */

  const rough = tile('metal-puruz.jpg', 1, 1);
  const linen = tile('keten-normal.jpg', 2, 2);
  const materials = {
    brass: new MeshStandardMaterial({ color: 0xd9a95a, metalness: 1, roughness: 0.62, roughnessMap: rough }),
    iron: new MeshStandardMaterial({ color: 0x3c3b40, metalness: 0.75, roughness: 1, roughnessMap: rough }),
    wood: new MeshStandardMaterial({ color: 0x8a5a3c, roughness: 0.55, map: tile('masa-renk.jpg', 1, 1, true, Math.PI / 2), normalMap: tile('masa-normal.jpg', 1, 1, false, Math.PI / 2) }),
    paper: new MeshStandardMaterial({ color: 0xe9d8b2, roughness: 0.92, normalMap: linen }),
    wax: new MeshStandardMaterial({ color: 0x8e1712, roughness: 0.32 }),
    ivory: new MeshStandardMaterial({ color: 0xeadfc4, roughness: 0.45 }),
    ink: new MeshStandardMaterial({ color: 0x120d0c, roughness: 0.38, metalness: 0.2 })
  };

  /* ---------- the table and the wall ---------- */

  const tableTop = new Mesh(new BoxGeometry(60, 0.5, 4.4), new MeshStandardMaterial({
    color: 0xc7a58b, roughness: 0.6,
    map: tile('masa-renk.jpg', 1.15, 14, true, Math.PI / 2),
    normalMap: tile('masa-normal.jpg', 1.15, 14, false, Math.PI / 2),
    roughnessMap: tile('masa-puruz.jpg', 1.15, 14, false, Math.PI / 2)
  }));
  tableTop.position.set(0, -0.25, 0.1);
  tableTop.receiveShadow = true;
  scene.add(tableTop);
  /* the drawer front below the top, falling into shadow */
  const apron = new Mesh(new BoxGeometry(60, 12, 4.1), new MeshStandardMaterial({
    color: 0x3a2418, roughness: 0.72, map: tile('masa-renk.jpg', 3, 14, true, Math.PI / 2)
  }));
  apron.position.set(0, -6.5, 0);
  apron.receiveShadow = true;
  scene.add(apron);

  const wallMaterial = new MeshStandardMaterial({
    color: new Color(WALLS.sonuc), roughness: 0.96, normalMap: tile('keten-normal.jpg', 26, 16), normalScale: new Vector2(0.55, 0.55)
  });
  const wall = new Mesh(new PlaneGeometry(90, 50), wallMaterial);
  wall.position.set(0, 8, -2.3);
  wall.receiveShadow = true;
  scene.add(wall);
  const wallTarget = new Color(WALLS.sonuc);
  function paint() {
    wallTarget.set(WALLS[document.body.getAttribute('data-wall')] || WALLS.sonuc);
    if (reduced || !loaded) wallMaterial.color.copy(wallTarget);
    wake();
  }
  new MutationObserver(paint).observe(document.body, { attributes: true, attributeFilter: ['data-wall'] });

  /* ---------- models ---------- */

  const world = new Group();   // everything that turns when dragged
  scene.add(world);
  const things = new Group();  // loose items on the table (results)
  world.add(things);

  let parts = null;
  let beam = null;
  let scaleGroup = null;
  let panMine = null;
  let panCost = null;

  function dress(root) {
    root.traverse((o) => {
      if (!o.isMesh) return;
      o.material = materials[o.material.name] || materials.brass;
      o.castShadow = true;
      o.receiveShadow = true;
    });
    return root;
  }
  const copy = (name) => {
    const clone = parts[name].clone(true);
    clone.position.set(0, 0, 0);
    return clone;
  };

  new GLTFLoader(manager).load(BASE + 'terazi.glb', (gltf) => {
    parts = {};
    gltf.scene.children.slice().forEach((node) => { parts[node.name] = dress(node); });

    scaleGroup = new Group();
    world.add(scaleGroup);
    scaleGroup.add(parts.stand);
    beam = parts.beam;
    beam.position.set(0, PIVOT_Y, 0);
    beam.userData.tap = 'beam';
    scaleGroup.add(beam);
    const pan = (side) => {
      const g = copy('pan');
      g.userData.tap = side;
      scaleGroup.add(g);
      return g;
    };
    panMine = pan('left');
    panCost = pan('right');
    if (view) { const pending = view; view = null; show(pending); }
    wake();
  }, undefined, () => onEvent('fail'));

  /* ---------- lettering ---------- */

  function lettering(text, { width = 256, height = 128, bg = '', fg = '#2a1c12', size = 72, frame = false } = {}) {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const g = canvas.getContext('2d');
    if (bg) { g.fillStyle = bg; g.fillRect(0, 0, width, height); }
    if (frame) {
      g.strokeStyle = fg;
      g.lineWidth = 3;
      g.strokeRect(9, 9, width - 18, height - 18);
    }
    g.fillStyle = fg;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    let px = size;
    do { g.font = `600 ${px}px Bodoni, Georgia, serif`; px -= 4; } while (g.measureText(text).width > width - 34 && px > 20);
    g.fillText(text, width / 2, height / 2 + px * 0.04);
    const texture = new CanvasTexture(canvas);
    texture.colorSpace = SRGBColorSpace;
    texture.anisotropy = 8;
    return texture;
  }

  /* a small paper label */
  const tagTexture = (text) => lettering(text, { width: 256, height: 100, size: 62, bg: '#e6d3a8', frame: true });
  function tag(text) {
    const mesh = new Mesh(new PlaneGeometry(0.74, 0.29), new MeshBasicMaterial({
      map: tagTexture(text), side: DoubleSide, toneMapped: false
    }));
    mesh.raycast = () => {};
    mesh.castShadow = true;
    return mesh;
  }

  function letter(number) {
    const g = copy('letter');
    const stamp = new Mesh(new CircleGeometry(0.13, 32), new MeshStandardMaterial({
      map: lettering(number, { width: 128, height: 128, size: 104, fg: '#f6d9a4' }), transparent: true, roughness: 0.4
    }));
    stamp.position.set(0, 0.34, 0.19);
    g.add(stamp);
    return g;
  }

  /* number: a cast iron weight. face: a portrait. you: your own key. */
  const makers = { sayi: () => copy('weight'), yuz: () => copy('portrait'), sen: () => copy('key') };
  /* each thing has its own place (x, z): the tall key stands behind, in the gap between the other two,
     so nothing hides anything in any order of arrival. Its paper label hangs from the rim below it. */
  const SLOTS = { yuz: [-0.56, 0.22], sayi: [0.56, 0.2], sen: [0.02, -0.4] };
  const LABEL_X = { yuz: -0.66, sen: 0, sayi: 0.66 };

  /* ---------- state ---------- */

  let view = null;
  let theta = 0;
  let omega = 0;
  let target = 0;
  let shake = 0;
  let blocks = {};          // choosing: the two letters
  let mine = null;          // the chosen letter
  let costs = [];           // things in the cost pan
  let bendItems = [];
  const fliers = [];        // thrown objects
  const fallers = new Set();

  function land(obj, height) {
    obj.userData.base = obj.position.y;
    if (reduced) return;
    obj.position.y = obj.userData.base + height;
    obj.userData.vy = 0;
    obj.userData.bounces = 0;
    fallers.add(obj);
  }

  function hop(obj, speed = 2.6) {
    if (reduced || fallers.has(obj)) return;
    obj.userData.base = obj.userData.base ?? obj.position.y;
    obj.userData.vy = speed;
    obj.userData.bounces = 1;
    fallers.add(obj);
  }

  function fling(obj, direction) {
    fallers.delete(obj);
    if (reduced) { obj.parent.remove(obj); return; }
    scene.attach(obj);
    fliers.push({ obj, v: new Vector3(direction * (2 + Math.random() * 2), 4.5 + Math.random() * 2, 1.5), spin: (Math.random() - 0.5) * 9 });
  }

  function clearPans() {
    [...Object.values(blocks), mine, ...costs, ...costs.map((c) => c.userData.card)].forEach((o) => { if (o && o.parent) o.parent.remove(o); });
    fliers.splice(0).forEach((f) => scene.remove(f.obj));
    fallers.clear();
    blocks = {};
    mine = null;
    costs = [];
  }

  function clearBends() {
    bendItems.forEach((o) => o.parent.remove(o));
    bendItems = [];
  }

  function addCost(type, index, label, drop) {
    const item = makers[type]();
    const card = tag(label);
    const [x, z] = SLOTS[type];
    card.scale.setScalar(0.86);
    card.position.set(LABEL_X[type], -0.27, 1.1);
    card.rotation.z = -x * 0.08;
    panCost.add(card);
    item.userData.card = card;
    item.userData.label = label;
    item.position.set(x, 0, z);
    item.rotation.y = -x * 0.4;
    item.userData.tap = 'item';
    item.userData.sound = type;
    panCost.add(item);
    costs.push(item);
    if (drop) land(item, 3.2);
  }

  function show(next) {
    if (!parts) { view = next; return; }
    const first = !view;
    const newCard = first || !view.key || view.key !== next.key || view.mode === 'results';
    const results = next.mode === 'results';
    scaleGroup.visible = !results;

    if (results) {
      clearPans();
      clearBends();
      ['sayi', 'yuz', 'sen'].forEach((type, i) => {
        const item = makers[type]();
        const size = 1.15 + next.bends[type].rate * 1.7;
        item.scale.setScalar(size);
        item.position.set((i - 1) * 2.4, 0, 0);
        item.userData.tap = 'item';
        item.userData.sound = type;
        const card = tag(next.bends[type].label);
        card.position.set((i - 1) * 2.4, 0.22, 1.5);
        card.rotation.x = -0.35;
        card.scale.setScalar(1.35);
        things.add(item, card);
        bendItems.push(item, card);
        land(item, 2 + i * 0.7);
      });
    } else {
      clearBends();
      if (newCard || (!next.dir && mine)) {
        clearPans();
        theta = omega = target = 0;
      }
      if (!next.dir) {
        if (!blocks.left) {
          clearPans();
          blocks.left = letter('1');
          blocks.right = letter('2');
          blocks.left.userData.tap = 'left';
          blocks.right.userData.tap = 'right';
          blocks.left.rotation.y = 0.18;
          blocks.right.rotation.y = -0.18;
          panMine.add(blocks.left);
          panCost.add(blocks.right);
          land(blocks.left, 2.2);
          land(blocks.right, 2.8);
        }
        target = 0;
      } else {
        /* a decision was made: its letter moves to the left pan, the other one is thrown off */
        const justChose = !mine;
        if (justChose) {
          if (blocks.left) fling(blocks.left, -1);
          if (blocks.right) fling(blocks.right, 1);
          blocks = {};
          mine = letter(next.pickedSide);
          mine.userData.tap = 'item';
          mine.userData.sound = 'block';
          mine.rotation.y = 0.18;
          panMine.add(mine);
          land(mine, 1.6);
        }
        while (costs.length > next.costs.length) {
          const extra = costs.pop();
          fallers.delete(extra);
          panCost.remove(extra, extra.userData.card);
        }
        if (next.outcome !== 'broke' && mine.parent !== panMine) {
          /* undone while (or after) the letter was flying off: catch it and put it back */
          for (let i = fliers.length - 1; i >= 0; i--) if (fliers[i].obj === mine) fliers.splice(i, 1);
          panMine.add(mine);
          mine.position.set(0, 0, 0);
          mine.rotation.set(0, 0.18, 0);
        }
        /* a change of language relabels what is already on the pan */
        costs.forEach((item, i) => {
          if (!next.costs[i] || item.userData.label === next.costs[i].label) return;
          item.userData.label = next.costs[i].label;
          item.userData.card.material.map.dispose();
          item.userData.card.material.map = tagTexture(next.costs[i].label);
        });
        const fresh = next.costs.length - costs.length;
        for (let i = costs.length; i < next.costs.length; i++) {
          addCost(next.costs[i].type, i, next.costs[i].label, !first && fresh === 1);
        }
        const load = costs.length;
        if (next.outcome === 'broke') {
          target = -0.27;
          omega -= 1.6;
          if (mine.parent === panMine) fling(mine, -1);
          shake = 0.22;
        } else if (next.outcome === 'held') {
          target = 0.24;
          omega += 2.2;
          shake = 0.18;
          hop(mine, 3);
          costs.forEach((c, i) => hop(c, 2 + i * 0.6));
        } else {
          target = [0.18, 0.05, -0.08, -0.19][load];
          if (!justChose && load > 1) { omega += 0.9; hop(mine, 1.6); }
        }
      }
    }
    view = next;
    frame();
    if (reduced) { theta = target; omega = 0; }
    wake();
  }

  /* ---------- camera ---------- */

  let yaw = 0;
  let yawTarget = 0;
  let pointerX = 0;
  let distance = 20;

  /* keep the balance centred in the free part of the canvas */
  function frame() {
    const width = container.clientWidth || 1;
    const height = container.clientHeight || 1;
    renderer.setSize(width, height, false);
    const box = container.getBoundingClientRect();
    const spot = focus.getBoundingClientRect();
    const freeW = spot.width || width;
    const freeH = spot.height || height;
    const centreX = spot.left - box.left + freeW / 2;
    const centreY = spot.top - box.top + freeH / 2;
    camera.aspect = width / height;
    const half = Math.tan((camera.fov * Math.PI) / 360);
    const results = view && view.mode === 'results';
    const needW = results ? 7.6 : 7.0;
    const needH = results ? 3.9 : 4.3;
    distance = Math.max((needW * height) / (2 * half * freeW), (needH * height) / (2 * half * freeH));
    camera.setViewOffset(width, height, width / 2 - centreX, height / 2 - centreY, width, height);
  }

  function aim() {
    const lookY = view && view.mode === 'results' ? 1.1 : 1.62;
    camera.position.set(0, lookY + distance * 0.2, distance);
    camera.lookAt(0, lookY, 0);
  }

  /* ---------- loop ---------- */

  let running = false;
  let visible = true;
  let last = 0;
  let clock = 0;

  function wake() {
    if (running || !visible || document.hidden) return;
    running = true;
    last = performance.now();
    requestAnimationFrame(tick);
  }

  function step(dt) {
    clock += dt;
    if (!reduced) {
      omega += ((target - theta) * 22 - omega * 3.6) * dt;
      theta += omega * dt;
    }
    const idle = !reduced && view && view.mode !== 'results' && !view.dir ? Math.sin(clock * 1.3) * 0.02 : 0;
    const angle = Math.max(-0.36, Math.min(0.36, theta + idle));
    if (beam) {
      beam.rotation.z = angle;
      const dx = Math.cos(angle) * ARM;
      const dy = Math.sin(angle) * ARM;
      panMine.position.set(-dx, PIVOT_Y - dy - CHAIN, 0);
      panCost.position.set(dx, PIVOT_Y + dy - CHAIN, 0);
    }

    fallers.forEach((obj) => {
      obj.userData.vy -= 16 * dt;
      obj.position.y += obj.userData.vy * dt;
      if (obj.position.y <= obj.userData.base) {
        obj.position.y = obj.userData.base;
        if (obj.userData.bounces < 1 && obj.userData.vy < -2) {
          obj.userData.vy *= -0.24;
          obj.userData.bounces += 1;
          omega += obj.parent === panCost ? -0.55 : obj.parent === panMine ? 0.55 : 0;
          onEvent('land', obj.userData.sound || 'block');
        } else {
          fallers.delete(obj);
          if (obj.userData.bounces === 0) onEvent('land', obj.userData.sound || 'block');
        }
      }
    });
    for (let i = fliers.length - 1; i >= 0; i--) {
      const f = fliers[i];
      f.v.y -= 13 * dt;
      f.obj.position.addScaledVector(f.v, dt);
      f.obj.rotation.z += f.spin * dt;
      f.obj.rotation.x += f.spin * 0.6 * dt;
      if (f.obj.position.y < -5) { scene.remove(f.obj); fliers.splice(i, 1); }
    }

    yaw += (yawTarget + pointerX * 0.08 - yaw) * Math.min(1, dt * 7);
    world.rotation.y = yaw;
    shake = Math.max(0, shake - dt * 0.8);
    world.position.x = shake ? Math.sin(clock * 55) * shake * 0.12 : 0;
    wallMaterial.color.lerp(wallTarget, Math.min(1, dt * 3));
  }

  function draw() {
    aim();
    renderer.render(scene, camera);
  }

  function tick(now) {
    const dt = Math.min((now - last) / 1000, 1 / 30);
    last = now;
    step(dt);
    draw();
    const still = reduced && !dragging && Math.abs(yawTarget - yaw) < 0.001;
    if (visible && !document.hidden && !still) requestAnimationFrame(tick);
    else running = false;
  }

  /* ---------- touch and mouse ---------- */

  const raycaster = new Raycaster();
  const ndc = new Vector2();
  let dragging = false;
  let startX = 0;
  let startYaw = 0;
  let moved = 0;
  const canvas = renderer.domElement;

  function hit(event) {
    const box = canvas.getBoundingClientRect();
    ndc.set(((event.clientX - box.left) / box.width) * 2 - 1, -((event.clientY - box.top) / box.height) * 2 + 1);
    raycaster.setFromCamera(ndc, camera);
    const found = raycaster.intersectObjects(world.children, true)
      .find((h) => { for (let n = h.object; n; n = n.parent) if (!n.visible) return false; return true; });
    let node = found && found.object;
    while (node && !node.userData.tap) node = node.parent;
    return node || null;
  }

  canvas.addEventListener('pointerdown', (e) => {
    dragging = true;
    startX = e.clientX;
    startYaw = yawTarget;
    moved = 0;
    canvas.setPointerCapture(e.pointerId);
    wake();
  });
  canvas.addEventListener('pointermove', (e) => {
    const box = canvas.getBoundingClientRect();
    if (e.pointerType === 'mouse') pointerX = ((e.clientX - box.left) / box.width) * 2 - 1;
    if (dragging) {
      moved = Math.max(moved, Math.abs(e.clientX - startX));
      yawTarget = Math.max(-0.6, Math.min(0.6, startYaw + (e.clientX - startX) / 260));
    } else if (e.pointerType === 'mouse') {
      canvas.style.cursor = hit(e) ? 'pointer' : 'grab';
    }
    wake();
  });
  canvas.addEventListener('pointerup', (e) => {
    dragging = false;
    if (moved > 6) return;
    const node = hit(e);
    if (!node) return;
    const what = node.userData.tap;
    if ((what === 'left' || what === 'right') && view && view.mode !== 'results' && !view.dir) {
      onEvent('pick', what);
    } else if (what === 'beam') {
      omega += (Math.random() < 0.5 ? -1 : 1) * 1.4;
      onEvent('land', 'sayi');
    } else if (what === 'item') {
      hop(node, 3.4);
    }
    wake();
  });
  canvas.addEventListener('pointercancel', () => { dragging = false; });
  canvas.addEventListener('pointerleave', () => { pointerX = 0; });

  const resize = new ResizeObserver(() => { frame(); draw(); wake(); });
  resize.observe(container);
  resize.observe(focus);
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) wake(); }).observe(container);
  document.addEventListener('visibilitychange', wake);
  paint();

  return {
    show,
    /* test and debugging hook: what is on the scale */
    state: () => ({
      ready: loaded && Boolean(parts), costs: costs.length, decided: Boolean(mine), tilt: target, bends: bendItems.length / 2,
      letterOnPan: Boolean(mine) && mine.parent === panMine, labels: costs.map((c) => c.userData.label)
    })
  };
}

window.Sahne = { create };

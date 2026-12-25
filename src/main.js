import './compat.js';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import {
  RobotCore,
  POV_W,
  POV_H,
  ARENA_RADIUS,
  MAX_OBSTACLES,
} from './robotCore.js';
import {
  buildUserPrompt,
  buildCompactUserPrompt,
  requestPlan,
  testConnection,
  testVision,
  suggestVisionModels,
} from './ai.js';
import './style.css';

const STORAGE_KEY = 'robovision.settings.v1';
const GOAL_REACH_RADIUS = 0.95;
const CRATE_BASE_SIZE = 0.95;
const WALL_BASE_SIZE = { width: 4.0, height: 1.2, depth: 0.3 };
const RESIZE_LIMITS = {
  crate: { min: 0.2, max: 2 },
  wall: { min: 0.2, max: 10 },
};
const MAX_WALL_CIRCLES = 16;
const CLIMB_MAX_HEIGHT = 0.45;
const SPEED = 3.0;
const POV_RENDER_INTERVAL = 350; // ~2.8 fps: превью и сырой буфер POV-кадров
const RAW_FRAME_MAX = 4;         // кольцо сырых кадров, JPEG кодируется только по запросу ИИ

const DEFAULT_SETTINGS = {
  endpoint: 'https://api.openai.com/v1',
  apiKey: '',
  model: 'gpt-4o-mini',
  intervalMs: 1000,
  frames: 1,
  useProxy: false,
  proxyBase: '',
};

const OBJECT_NAMES = {
  crate: 'оранжевый ящик',
  wall: 'серая стена',
  barrel: 'малиновая бочка',
  cone: 'синий конус',
};

const $ = (sel) => document.querySelector(sel);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

const COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

function readCookie(name) {
  const prefix = `${name}=`;
  for (const part of document.cookie.split(';')) {
    const item = part.trim();
    if (!item.startsWith(prefix)) continue;
    const raw = item.slice(prefix.length);
    try {
      return decodeURIComponent(raw);
    } catch {
      return raw;
    }
  }
  return null;
}

function writeCookie(name, value) {
  const secure = location.protocol === 'https:' ? '; Secure' : '';
  document.cookie = `${name}=${encodeURIComponent(String(value))}; Path=/; Max-Age=${COOKIE_MAX_AGE}; SameSite=Strict${secure}`;
}

function saveSettingsToCookies(data) {
  writeCookie('rv_endpoint', data.endpoint);
  writeCookie('rv_api_key', data.apiKey);
  writeCookie('rv_model', data.model);
  writeCookie('rv_interval', data.intervalMs);
  writeCookie('rv_frames', data.frames);
  writeCookie('rv_use_proxy', data.useProxy ? '1' : '0');
  writeCookie('rv_proxy_base', data.proxyBase || '');
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
}

function hasStoredSettings() {
  return (
    readCookie('rv_endpoint') !== null ||
    readCookie('rv_api_key') !== null ||
    readCookie('rv_model') !== null
  );
}

function loadStoredSettings() {
  let legacy = null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) legacy = JSON.parse(raw);
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
  const endpoint = readCookie('rv_endpoint');
  const apiKey = readCookie('rv_api_key');
  const model = readCookie('rv_model');
  if (endpoint !== null || apiKey !== null || model !== null) {
    return sanitizeSettings({
      ...DEFAULT_SETTINGS,
      endpoint: endpoint ?? DEFAULT_SETTINGS.endpoint,
      apiKey: apiKey ?? '',
      model: model ?? DEFAULT_SETTINGS.model,
      intervalMs: readCookie('rv_interval') ?? DEFAULT_SETTINGS.intervalMs,
      frames: readCookie('rv_frames') ?? DEFAULT_SETTINGS.frames,
      useProxy: readCookie('rv_use_proxy') === '1',
      proxyBase: readCookie('rv_proxy_base') ?? '',
    });
  }
  if (legacy) {
    const migrated = sanitizeSettings({ ...DEFAULT_SETTINGS, ...legacy });
    saveSettingsToCookies(migrated);
    return migrated;
  }
  return { ...DEFAULT_SETTINGS };
}

function sanitizeSettings(s) {
  let endpoint = String(s.endpoint ?? '').trim();
  let useProxy = Boolean(s.useProxy);
  // Миграция старых настроек: /proxy/sandbase/v1 -> Sandbase + локальный прокси.
  if (endpoint.startsWith('/proxy/sandbase')) {
    endpoint = 'https://api.sandbase.ai' + endpoint.slice('/proxy/sandbase'.length);
    useProxy = true;
  }
  return {
    endpoint,
    apiKey: String(s.apiKey ?? '').trim(),
    model: String(s.model ?? '').trim(),
    intervalMs: clamp(Math.round(Number(s.intervalMs) || 1000), 800, 15000),
    frames: clamp(Math.round(Number(s.frames) || 1), 1, 3),
    useProxy,
    proxyBase: String(s.proxyBase ?? '').trim(),
  };
}

function isEditableTarget(target) {
  if (!target) return false;
  const tag = target.tagName;
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable;
}

function toRobotFrame(dx, dz, yaw) {
  const c = Math.cos(yaw);
  const s = Math.sin(yaw);
  // Локальные оси робота: forward = -Z, right = +X.
  const right = dx * c - dz * s;
  const ahead = -(dx * s + dz * c);
  return { ahead, right };
}

function disposeObject3D(root) {
  root.traverse((obj) => {
    if (obj.geometry) obj.geometry.dispose();
    if (obj.material) {
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      for (const m of mats) {
        if (m.map) m.map.dispose();
        m.dispose();
      }
    }
  });
}

function mergedGeometry(parts) {
  const geos = parts.map(({ geo, pos = [0, 0, 0], rot = [0, 0, 0] }) => {
    const g = geo.index ? geo.toNonIndexed() : geo.clone();
    geo.dispose();
    const m = new THREE.Matrix4().compose(
      new THREE.Vector3(pos[0], pos[1], pos[2]),
      new THREE.Quaternion().setFromEuler(new THREE.Euler(rot[0], rot[1], rot[2])),
      new THREE.Vector3(1, 1, 1)
    );
    g.applyMatrix4(m);
    return g;
  });
  const merged = mergeGeometries(geos, false);
  geos.forEach((g) => g.dispose());
  return merged;
}

async function boot() {
  // ---------------------------------------------------------------- state/UI
  const core = await new RobotCore().init();
  let settings = loadStoredSettings();

  const app = $('#app');
  const canvas = $('#scene');
  const statusText = $('#statusText');
  const goalChip = $('#goalChip');
  const goalChipText = $('#goalChipText');
  const aiSay = $('#aiSay');
  const wasmBadge = $('#wasmBadge');
  const previewCanvas = $('#povPreview');
  const previewCtx = previewCanvas.getContext('2d', { alpha: false });
  const modal = $('#modal');
  const toasts = $('#toasts');
  const hintEl = $('#hint');
  const btnPov = $('#btnPov');
  const btnPause = $('#btnPause');
  const btnCloseModal = $('#btnCloseModal');
  const btnResume = $('#btnResume');
  const btnTest = $('#btnTest');
  const btnShowKey = $('#btnShowKey');
  const inEndpoint = $('#inEndpoint');
  const inApiKey = $('#inApiKey');
  const inModel = $('#inModel');
  const inUseProxy = $('#inUseProxy');
  const inProxyBase = $('#inProxyBase');
  const inInterval = $('#inInterval');
  const inFrames = $('#inFrames');
  const testResult = $('#testResult');
  const btnFullscreen = $('#btnFullscreen');
  const fsCta = $('#fsCta');
  const btnFsCta = $('#btnFsCta');
  const btnFsCtaClose = $('#btnFsCtaClose');
  const resizePanel = $('#resizePanel');
  const resizeTitle = $('#resizeTitle');
  const btnResizeClose = $('#btnResizeClose');
  const sizeX = $('#sizeX');
  const sizeY = $('#sizeY');
  const sizeZ = $('#sizeZ');
  const sizeXOut = $('#sizeXOut');
  const sizeYOut = $('#sizeYOut');
  const sizeZOut = $('#sizeZOut');
  const objectPicker = $('#objectPicker');
  const objectButtons = [...document.querySelectorAll('.object-picker button[data-object]')];

  // ---------------------------------------------------------------- performance
  const cores = navigator.hardwareConcurrency || 4;
  const deviceMem = navigator.deviceMemory || 4;
  const lowEnd = cores <= 4 || deviceMem <= 2;
  const perf = {
    targetFps: 30,
    frameInterval: 1000 / 30,
    renderScale: lowEnd ? 0.9 : 1.0,
    minScale: 0.6,
    previewInterval: POV_RENDER_INTERVAL,
    fps: 30,
    lowWindows: 0,
    adaptAfter: 0,
  };

  const state = {
    mode: 'manual',
    camera: 'orbit',
    paused: false,
    tool: 'view',
    aiBusy: false,
    actionQueue: [],
    pendingPlan: null,
    lastAiLatencyMs: 1800,
    avgAiLatencyMs: 1800,
    compatDisabled: false,
    detailLowDisabled: false,
    nextDecisionAt: 0,
    lastError: '',
    lastThought: '',
    selectedObstacleId: null,
    objectType: 'crate',
    conservative: false,
    lastVisionFormat: null,
    rateLimitedUntil: 0,
    backoffMs: 8000,
    transientBackoffMs: 5000,
    waitLabel: 'API 429: лимит',
    last429Notice: -1e9,
    lastTransientNotice: -1e9,
    visionFallbackNoticed: false,
    autoModelTried: false,
    telemetryMode: false,
    stuckNotice: false,
    lastStuckNoticeAt: -1e9,
    visionBlockedUntil: 0,
    visionRetryDelayMs: 30000,
    telemetryNoticeShown: false,
  };

  let robotY = 0;
  let supportY = 0; // фактическая высота опоры под машинкой (для ступенек)
  let lastStatusKey = '';
  let lastGoalUi = 0;
  let lastGoalChipText = '';
  let lastBadgeTime = 0;
  let lastPovRender = -1e9;
  let hintTimer = 0;
  let testController = null;
  app.dataset.tool = state.tool;

  // Кольцо сырых POV-кадров (RGBA). JPEG кодируется только в момент запроса к ИИ.
  const rawFrameSlots = [];
  for (let i = 0; i < RAW_FRAME_MAX; i++) {
    const u8 = new Uint8Array(POV_W * POV_H * 4);
    rawFrameSlots.push({
      u8,
      imageData: new ImageData(new Uint8ClampedArray(u8.buffer), POV_W, POV_H),
    });
  }
  let rawFrameWrite = 0;
  let rawFrameCount = 0;
  const encodeCanvas = document.createElement('canvas');
  encodeCanvas.width = POV_W;
  encodeCanvas.height = POV_H;
  const encodeCtx = encodeCanvas.getContext('2d', { alpha: false });

  function pushRawFrame() {
    const slot = rawFrameSlots[rawFrameWrite];
    slot.u8.set(core.getPixelBuffer());
    rawFrameWrite = (rawFrameWrite + 1) % RAW_FRAME_MAX;
    rawFrameCount = Math.min(RAW_FRAME_MAX, rawFrameCount + 1);
  }

  // Кадр 224x126: синхронный toDataURL быстрее, чем toBlob + FileReader на старом WebView,
  // и не зависит от асинхронных callback'ов, которые могут не прийти.
  function encodeFrames(count) {
    const n = Math.max(0, Math.min(count, rawFrameCount));
    const urls = [];
    for (let i = n; i >= 1; i--) {
      const idx = (rawFrameWrite - i + RAW_FRAME_MAX * 2) % RAW_FRAME_MAX;
      encodeCtx.putImageData(rawFrameSlots[idx].imageData, 0, 0);
      try {
        const url = encodeCanvas.toDataURL('image/jpeg', 0.62);
        if (url) urls.push(url);
      } catch (err) {
        console.warn('[RoboVision] Не удалось закодировать POV-кадр:', err);
      }
    }
    return urls;
  }

  const effects = [];

  // ---------------------------------------------------------------- helpers UI
  function setStatus(text, tone = 'idle') {
    const key = `${text}|${tone}`;
    if (key === lastStatusKey) return;
    lastStatusKey = key;
    statusText.textContent = text;
    app.dataset.status = tone;
  }

  function showThought(text, isError = false) {
    if (!text) {
      aiSay.classList.add('hidden');
      aiSay.textContent = '';
      return;
    }
    aiSay.textContent = text;
    aiSay.classList.toggle('error', isError);
    aiSay.classList.remove('hidden');
  }

  function showToast(message, type = 'info') {
    const el = document.createElement('div');
    el.className = `toast ${type}`;
    el.textContent = message;
    toasts.appendChild(el);
    while (toasts.children.length > 3) toasts.removeChild(toasts.firstChild);
    setTimeout(() => {
      el.classList.add('out');
      setTimeout(() => el.remove(), 260);
    }, 3000);
  }

  function showHint(text, autoHideMs = 0) {
    clearTimeout(hintTimer);
    hintEl.textContent = text;
    hintEl.classList.remove('hidden');
    if (autoHideMs > 0) {
      hintTimer = setTimeout(() => hintEl.classList.add('hidden'), autoHideMs);
    }
  }

  function hideHintSoon(ms = 1500) {
    clearTimeout(hintTimer);
    hintTimer = setTimeout(() => hintEl.classList.add('hidden'), ms);
  }

  // ---------------------------------------------------------------- renderer/scene
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: false,
    alpha: false,
    stencil: false,
    depth: true,
    powerPreference: 'default',
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1) * perf.renderScale);
  renderer.setSize(window.innerWidth, window.innerHeight, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NoToneMapping;
  renderer.shadowMap.enabled = false;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xcfe4f7);
  scene.fog = new THREE.Fog(0xcfe4f7, 38, 95);

  // Дешёвое градиентное небо: vertex colors + MeshBasicMaterial (без шейдеров и текстур).
  {
    const R = 110;
    const geo = new THREE.SphereGeometry(R, 12, 6);
    const pos = geo.attributes.position;
    const colors = new Float32Array(pos.count * 3);
    const top = new THREE.Color(0x4f93e6);
    const horizon = new THREE.Color(0xe3f0ff);
    const tmp = new THREE.Color();
    for (let i = 0; i < pos.count; i++) {
      const h = Math.max(0, pos.getY(i) / R);
      tmp.copy(horizon).lerp(top, Math.pow(h, 0.55));
      colors[i * 3] = tmp.r;
      colors[i * 3 + 1] = tmp.g;
      colors[i * 3 + 2] = tmp.b;
    }
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const sky = new THREE.Mesh(
      geo,
      new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, depthWrite: false, fog: false })
    );
    sky.frustumCulled = false;
    sky.renderOrder = -1;
    scene.add(sky);
  }

  // Только 2 источника света, без карт теней и PBR — дёшево для слабых GPU.
  const hemi = new THREE.HemisphereLight(0xffffff, 0x8ea8c8, 1.45);
  scene.add(hemi);

  const sun = new THREE.DirectionalLight(0xfff3df, 2.3);
  sun.position.set(14, 24, 12);
  scene.add(sun);

  const fill = new THREE.DirectionalLight(0xbcd8ff, 0.55);
  fill.position.set(-12, 9, -14);
  scene.add(fill);

  // Земля и арена.
  {
    const outer = new THREE.Mesh(
      new THREE.CircleGeometry(100, 24),
      new THREE.MeshBasicMaterial({ color: 0x93abc6 })
    );
    outer.rotation.x = -Math.PI / 2;
    outer.position.y = -0.16;
    scene.add(outer);

    const platform = new THREE.Mesh(
      new THREE.CylinderGeometry(ARENA_RADIUS + 0.45, ARENA_RADIUS + 0.65, 0.16, 32),
      new THREE.MeshBasicMaterial({ color: 0xeef3f9 })
    );
    platform.position.y = -0.08;
    scene.add(platform);

    const grid = new THREE.GridHelper(ARENA_RADIUS * 2, 24, 0x8ea6c2, 0xbfd0e0);
    grid.scale.set(0.98, 1, 0.98);
    grid.position.y = 0.007;
    grid.material.transparent = true;
    grid.material.opacity = 0.55;
    grid.material.depthWrite = false;
    scene.add(grid);

    const rim = new THREE.Mesh(
      new THREE.TorusGeometry(ARENA_RADIUS + 0.42, 0.09, 5, 40),
      new THREE.MeshBasicMaterial({ color: 0x22d3ee })
    );
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 0.04;
    scene.add(rim);
  }

  // Дальние колонны: один InstancedMesh, MeshBasicMaterial, 1 draw call.
  {
    const count = 10;
    const geo = new THREE.CylinderGeometry(0.55, 0.8, 1, 5);
    const mat = new THREE.MeshBasicMaterial({ color: 0xb0c5dc });
    const pillars = new THREE.InstancedMesh(geo, mat, count);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2 + 0.3;
      const r = 28 + (i % 3) * 3.5;
      const h = 5 + ((i * 7) % 6);
      dummy.position.set(Math.cos(a) * r, h / 2 - 0.16, Math.sin(a) * r);
      dummy.rotation.set(0, i * 0.8, 0);
      dummy.scale.set(1, h, 1);
      dummy.updateMatrix();
      pillars.setMatrixAt(i, dummy.matrix);
    }
    pillars.instanceMatrix.needsUpdate = true;
    scene.add(pillars);
  }

  // Кольца стартовой зоны на полу (1 draw call).
  {
    const startRing = new THREE.Mesh(
      new THREE.RingGeometry(2.1, 2.2, 28),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.35, depthWrite: false, side: THREE.DoubleSide })
    );
    startRing.rotation.x = -Math.PI / 2;
    startRing.position.y = 0.01;
    scene.add(startRing);
  }

  // ---------------------------------------------------------------- cameras/controls
  const observerCam = new THREE.PerspectiveCamera(
    52,
    window.innerWidth / window.innerHeight,
    0.1,
    180
  );
  observerCam.position.set(5.4, 4.6, 7.4);

  const controls = new OrbitControls(observerCam, canvas);
  controls.target.set(0, 0.45, 0);
  controls.enableDamping = true;
  controls.dampingFactor = 0.085;
  controls.enablePan = false;
  controls.minDistance = 3.2;
  controls.maxDistance = 26;
  controls.minPolarAngle = 0.22;
  controls.maxPolarAngle = Math.PI * 0.47;
  controls.rotateSpeed = 0.65;
  controls.zoomSpeed = 0.9;
  controls.touches = { ONE: THREE.TOUCH.ROTATE, TWO: THREE.TOUCH.DOLLY_ROTATE };
  controls.update();

  const povCam = new THREE.PerspectiveCamera(72, POV_W / POV_H, 0.05, 180);
  const povMainCam = new THREE.PerspectiveCamera(
    72,
    window.innerWidth / window.innerHeight,
    0.05,
    180
  );
  povCam.rotation.order = 'YXZ';
  povMainCam.rotation.order = 'YXZ';
  const povTarget = new THREE.WebGLRenderTarget(POV_W, POV_H, {
    minFilter: THREE.LinearFilter,
    magFilter: THREE.LinearFilter,
    depthBuffer: true,
    stencilBuffer: false,
  });
  povTarget.texture.generateMipmaps = false;

  // ---------------------------------------------------------------- robot
  const robotGroup = new THREE.Group();
  const robotParts = createRobot();
  robotGroup.add(robotParts.group);
  scene.add(robotGroup);

  function createRobot() {
    const group = new THREE.Group();
    const parts = { wheelGroups: [], frontWheels: [] };
    parts.group = group; // без этого машинка не добавлялась в сцену

    const bodyMat = new THREE.MeshLambertMaterial({ color: 0xeef4fb });
    const darkMat = new THREE.MeshLambertMaterial({ color: 0x1a293b });
    const accentMat = new THREE.MeshLambertMaterial({ color: 0x0ea5e9 });
    const tireMat = new THREE.MeshLambertMaterial({ color: 0x1a232e });
    const hubMat = new THREE.MeshLambertMaterial({ color: 0x60a5fa });
    const glassMat = new THREE.MeshLambertMaterial({ color: 0x0a1a2c, emissive: 0x0a2540, emissiveIntensity: 0.7 });
    const lightMat = new THREE.MeshLambertMaterial({ color: 0x22d3ee, emissive: 0x22d3ee, emissiveIntensity: 2.4 });
    const tailMat = new THREE.MeshLambertMaterial({ color: 0xff4d6d, emissive: 0xff4d6d, emissiveIntensity: 1.8 });
    const amberMat = new THREE.MeshLambertMaterial({ color: 0xffb020, emissive: 0xffb020, emissiveIntensity: 2.2 });
    const outlineMat = new THREE.MeshBasicMaterial({ color: 0x22d3ee, side: THREE.BackSide, fog: false });

    const addMerged = (list, mat) => {
      const mesh = new THREE.Mesh(mergedGeometry(list), mat);
      group.add(mesh);
      return mesh;
    };

    // Кузов: статичные детали объединены по материалам (минимум draw call'ов).
    addMerged([
      { geo: new RoundedBoxGeometry(0.78, 0.24, 1.28, 2, 0.08), pos: [0, 0.34, 0] },
      { geo: new RoundedBoxGeometry(0.64, 0.26, 0.66, 2, 0.09), pos: [0, 0.57, 0.08] },
    ], bodyMat);
    addMerged([
      { geo: new RoundedBoxGeometry(0.68, 0.1, 1.16, 2, 0.04), pos: [0, 0.215, 0] },
      { geo: new RoundedBoxGeometry(0.7, 0.08, 0.08, 2, 0.03), pos: [0, 0.24, -0.66] },
      { geo: new RoundedBoxGeometry(0.7, 0.08, 0.08, 2, 0.03), pos: [0, 0.24, 0.66] },
      { geo: new THREE.CylinderGeometry(0.055, 0.075, 0.16, 8), pos: [0, 0.76, -0.05] },
      { geo: new THREE.CylinderGeometry(0.012, 0.012, 0.32, 6), pos: [0.18, 0.82, 0.2] },
    ], darkMat);
    addMerged([
      { geo: new RoundedBoxGeometry(0.03, 0.08, 0.8, 2, 0.01), pos: [0.398, 0.36, 0] },
      { geo: new RoundedBoxGeometry(0.03, 0.08, 0.8, 2, 0.01), pos: [-0.398, 0.36, 0] },
      { geo: new THREE.CylinderGeometry(0.045, 0.045, 0.09, 8), pos: [0, 0.86, -0.05], rot: [Math.PI / 2, 0, 0] },
    ], accentMat);
    addMerged([
      { geo: new RoundedBoxGeometry(0.48, 0.18, 0.04, 2, 0.02), pos: [0, 0.59, -0.255], rot: [-0.28, 0, 0] },
      { geo: new RoundedBoxGeometry(0.46, 0.16, 0.04, 2, 0.02), pos: [0, 0.59, 0.415], rot: [0.3, 0, 0] },
    ], glassMat);
    addMerged([
      { geo: new THREE.SphereGeometry(0.06, 8, 6), pos: [0.24, 0.4, -0.64] },
      { geo: new THREE.SphereGeometry(0.06, 8, 6), pos: [-0.24, 0.4, -0.64] },
    ], lightMat);
    addMerged([
      { geo: new THREE.BoxGeometry(0.16, 0.06, 0.03), pos: [0.24, 0.4, 0.648] },
      { geo: new THREE.BoxGeometry(0.16, 0.06, 0.03), pos: [-0.24, 0.4, 0.648] },
    ], tailMat);

    const antennaTip = new THREE.Mesh(new THREE.SphereGeometry(0.04, 8, 6), amberMat);
    antennaTip.position.set(0.18, 0.99, 0.2);
    group.add(antennaTip);
    parts.antennaTip = antennaTip;

    // 4WD: передние колёса поворотные, все вращаются. Один меш на колесо.
    const wheelRadius = 0.19;
    const wheelGeo = new THREE.CylinderGeometry(wheelRadius, wheelRadius, 0.16, 12);
    wheelGeo.rotateZ(Math.PI / 2);
    const hubGeo = new THREE.CylinderGeometry(0.085, 0.085, 0.17, 8);
    hubGeo.rotateZ(Math.PI / 2);
    for (const sz of [-1, 1]) {
      for (const sx of [-1, 1]) {
        const pivot = new THREE.Group();
        pivot.position.set(sx * 0.47, wheelRadius, sz * 0.41);
        const spin = new THREE.Group();
        spin.add(new THREE.Mesh(wheelGeo, tireMat), new THREE.Mesh(hubGeo, hubMat));
        pivot.add(spin);
        group.add(pivot);
        parts.wheelGroups.push({ spin, front: sz < 0 });
        if (sz < 0) parts.frontWheels.push(pivot);
      }
    }

    // Контур-силуэт машинки (inverted hull): 2 дешёвых MeshBasicMaterial меша.
    const outlineBody = new THREE.Mesh(new THREE.BoxGeometry(0.94, 0.38, 1.44), outlineMat);
    outlineBody.position.set(0, 0.34, 0);
    group.add(outlineBody);
    const outlineCabin = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.4, 0.82), outlineMat);
    outlineCabin.position.set(0, 0.57, 0.08);
    group.add(outlineCabin);

    // Дешёвое световое кольцо-ориентир под машинкой.
    const glowRing = new THREE.Mesh(
      new THREE.RingGeometry(0.72, 0.84, 20),
      new THREE.MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.6, depthWrite: false, side: THREE.DoubleSide })
    );
    glowRing.rotation.x = -Math.PI / 2;
    glowRing.position.y = 0.018;
    group.add(glowRing);

    // Мягкая тень-пятно вместо shadow map.
    const shadow = new THREE.Mesh(
      new THREE.CircleGeometry(0.72, 16),
      new THREE.MeshBasicMaterial({ color: 0x0a1424, transparent: true, opacity: 0.22, depthWrite: false })
    );
    shadow.rotation.x = -Math.PI / 2;
    shadow.scale.set(0.72, 1.02, 1);
    shadow.position.y = 0.012;
    group.add(shadow);

    parts.eyeMat = lightMat;
    parts.wheelRadius = wheelRadius;
    return parts;
  }

  // ---------------------------------------------------------------- obstacles
  const OBSTACLE_DEFS = {
    crate: { r: 0.62, height: 0.95, make: makeCrate },
    wall: {
      r: 2.0,
      height: WALL_BASE_SIZE.height,
      width: WALL_BASE_SIZE.width,
      depth: WALL_BASE_SIZE.depth,
      make: makeWall,
    },
    barrel: { r: 0.5, height: 1.12, make: makeBarrel },
    cone: { r: 0.44, height: 1.0, make: makeCone },
  };

  function makeCrate() {
    const group = new THREE.Group();
    const mat = new THREE.MeshLambertMaterial({ color: 0xf59e0b });
    const bandMat = new THREE.MeshLambertMaterial({ color: 0xb45309 });
    const box = new THREE.Mesh(new RoundedBoxGeometry(0.95, 0.95, 0.95, 2, 0.055), mat);
    box.position.y = 0.475;
    group.add(box);
    for (const y of [0.24, 0.72]) {
      const band = new THREE.Mesh(new THREE.BoxGeometry(0.985, 0.09, 0.985), bandMat);
      band.position.y = y;
      group.add(band);
    }
    return group;
  }

  function makeWall() {
    const group = new THREE.Group();
    const bodyMat = new THREE.MeshLambertMaterial({ color: 0x8b9099 });
    const capMat = new THREE.MeshLambertMaterial({ color: 0xb6bac1 });
    const baseMat = new THREE.MeshLambertMaterial({ color: 0x5d626b });
    const body = new THREE.Mesh(
      new THREE.BoxGeometry(WALL_BASE_SIZE.width, WALL_BASE_SIZE.height - 0.12, WALL_BASE_SIZE.depth),
      bodyMat
    );
    body.position.y = (WALL_BASE_SIZE.height - 0.12) / 2;
    group.add(body);
    const cap = new THREE.Mesh(
      new THREE.BoxGeometry(WALL_BASE_SIZE.width + 0.04, 0.12, WALL_BASE_SIZE.depth + 0.04),
      capMat
    );
    cap.position.y = WALL_BASE_SIZE.height - 0.06;
    group.add(cap);
    const plinth = new THREE.Mesh(
      new THREE.BoxGeometry(WALL_BASE_SIZE.width + 0.06, 0.08, WALL_BASE_SIZE.depth + 0.06),
      baseMat
    );
    plinth.position.y = 0.04;
    group.add(plinth);
    return group;
  }

  function makeBarrel() {
    const group = new THREE.Group();
    const mat = new THREE.MeshLambertMaterial({ color: 0xe11d48 });
    const ringMat = new THREE.MeshLambertMaterial({ color: 0x881337 });
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.43, 0.43, 1.12, 12), mat);
    body.position.y = 0.56;
    group.add(body);
    for (const y of [0.26, 0.86]) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.432, 0.03, 6, 16), ringMat);
      ring.rotation.x = Math.PI / 2;
      ring.position.y = y;
      group.add(ring);
    }
    return group;
  }

  function makeCone() {
    const group = new THREE.Group();
    const mat = new THREE.MeshLambertMaterial({ color: 0x2563eb });
    const whiteMat = new THREE.MeshLambertMaterial({ color: 0xf8fafc });
    const darkMat = new THREE.MeshLambertMaterial({ color: 0x1e3a8a });
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 0.06, 12), darkMat);
    base.position.y = 0.03;
    group.add(base);
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.42, 1.0, 14), mat);
    cone.position.y = 0.5;
    group.add(cone);
    const stripe = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.04, 6, 14), whiteMat);
    stripe.rotation.x = Math.PI / 2;
    stripe.position.y = 0.5;
    group.add(stripe);
    return group;
  }

  const obstacles = [];
  const goals = [];
  let nextId = 1;
  let obstaclesVersion = 0;
  let blockingVersion = -1;
  let blockingSupportY = NaN;

  // Ящик можно использовать как ступеньку, если его верх не выше (текущая высота + 0.45 м).
  function isReachableCrate(o, refY) {
    return o.type === 'crate' && o.topHeight <= refY + CLIMB_MAX_HEIGHT + 1e-4;
  }

  // Стена в WASM-ядре приближается сеткой окружностей, чтобы длинная тонкая
  // стена блокировала именно свою полосу, а не огромный круг вокруг центра.
  function wallCollisionCircles(x, z, rotation, width, depth) {
    const w = Math.max(0.05, Number(width) || WALL_BASE_SIZE.width);
    const d = Math.max(0.05, Number(depth) || WALL_BASE_SIZE.depth);
    const ratio = w / d;
    let nx = Math.max(1, Math.round(Math.sqrt(MAX_WALL_CIRCLES * ratio)));
    let ny = Math.max(1, Math.round(Math.sqrt(MAX_WALL_CIRCLES / ratio)));
    nx = Math.min(nx, MAX_WALL_CIRCLES);
    ny = Math.min(ny, MAX_WALL_CIRCLES);
    while (nx * ny > MAX_WALL_CIRCLES) {
      if (nx >= ny) nx--;
      else ny--;
    }
    nx = Math.max(1, nx);
    ny = Math.max(1, ny);
    const cellW = w / nx;
    const cellD = d / ny;
    const r = 0.5 * Math.hypot(cellW, cellD) + 0.005;
    const c = Math.cos(rotation || 0);
    const s = Math.sin(rotation || 0);
    const out = [];
    for (let iy = 0; iy < ny; iy++) {
      for (let ix = 0; ix < nx; ix++) {
        const lx = -w / 2 + (ix + 0.5) * cellW;
        const lz = -d / 2 + (iy + 0.5) * cellD;
        out.push({
          x: x + lx * c + lz * s,
          z: z - lx * s + lz * c,
          r,
        });
      }
    }
    return out;
  }

  function obstacleCollisionCircles(o) {
    if (o.type === 'wall') {
      return wallCollisionCircles(o.x, o.z, o.group?.rotation?.y || 0, o.width, o.depth);
    }
    return [{ x: o.x, z: o.z, r: o.r }];
  }

  function newObstacleCircles(type, x, z, def) {
    if (type === 'wall') {
      return wallCollisionCircles(x, z, 0, def.width, def.depth);
    }
    return [{ x, z, r: def.r }];
  }

  function overlapsExisting(type, x, z, def) {
    const newCircles = newObstacleCircles(type, x, z, def);
    for (const o of obstacles) {
      const dist = Math.hypot(o.x - x, o.z - z);
      if (type === 'crate' && o.type === 'crate') {
        // Ящики можно ставить вплотную друг к другу — чтобы строить лестницу.
        if (dist < (o.r + def.r) * 0.75) return true;
        continue;
      }
      if (type !== 'wall' && o.type !== 'wall') {
        if (dist < o.r + def.r + 0.15) return true;
        continue;
      }
      const oldCircles = obstacleCollisionCircles(o);
      for (const a of newCircles) {
        for (const b of oldCircles) {
          if (Math.hypot(a.x - b.x, a.z - b.z) < a.r + b.r + 0.15) return true;
        }
      }
    }
    return false;
  }

  function isNearRobot(type, x, z, def) {
    const circles = newObstacleCircles(type, x, z, def);
    return circles.some((c) => Math.hypot(c.x - core.x, c.z - core.z) < c.r + 0.9);
  }

  function pointBlockedByObstacle(x, z, margin = 0.75) {
    return obstacles.some((o) =>
      obstacleCollisionCircles(o).some((c) => Math.hypot(c.x - x, c.z - z) < c.r + margin)
    );
  }

  function rebuildBlockingList() {
    const list = [];
    for (const o of obstacles) {
      if (isReachableCrate(o, supportY)) continue;
      for (const c of obstacleCollisionCircles(o)) list.push(c);
    }
    core.setObstacles(list);
    blockingVersion = obstaclesVersion;
    blockingSupportY = supportY;
  }

  function syncObstacles() {
    obstaclesVersion++;
    rebuildBlockingList();
  }

  function updateBlockingObstacles() {
    if (blockingVersion !== obstaclesVersion || Math.abs(blockingSupportY - supportY) > 0.003) {
      rebuildBlockingList();
    }
  }

  function addObstacle(type, x, z, { silent = false, rotation = null } = {}) {
    if (obstacles.length >= MAX_OBSTACLES) {
      if (!silent) showToast('Достигнут лимит объектов', 'warn');
      return null;
    }
    const def = OBSTACLE_DEFS[type];
    if (!def) return null;
    const group = def.make();
    group.position.set(x, 0, z);
    // Ящики и стены, поставленные игроком, ориентируем ровно — удобнее строить лестницу/баррикады.
    group.rotation.y = rotation ?? (type === 'crate' || type === 'wall' ? 0 : Math.random() * Math.PI * 2);
    // Дешёвая мягкая тень-пятно (без shadow map).
    const blobGeo = type === 'wall' ? new THREE.CircleGeometry(0.5, 16) : new THREE.CircleGeometry(def.r * 1.35, 14);
    const blob = new THREE.Mesh(
      blobGeo,
      new THREE.MeshBasicMaterial({ color: 0x0a1626, transparent: true, opacity: 0.17, depthWrite: false })
    );
    if (type === 'wall') {
      blob.scale.set((def.width || WALL_BASE_SIZE.width) * 1.12, (def.depth || WALL_BASE_SIZE.depth) * 1.8, 1);
    }
    blob.rotation.x = -Math.PI / 2;
    blob.position.y = 0.011;
    blob.raycast = () => {}; // тень не должна перехватывать тапы
    group.add(blob);
    const id = nextId++;
    group.userData = { kind: 'obstacle', id };
    scene.add(group);
    const baseWidth = def.width ?? CRATE_BASE_SIZE;
    const baseHeight = def.height ?? CRATE_BASE_SIZE;
    const baseDepth = def.depth ?? CRATE_BASE_SIZE;
    const item = {
      id,
      type,
      x,
      z,
      r: def.r,
      height: baseHeight,
      topHeight: baseHeight,
      width: baseWidth,
      depth: baseDepth,
      baseWidth,
      baseHeight,
      baseDepth,
      sx: 1,
      sy: 1,
      sz: 1,
      group,
      blob,
    };
    obstacles.push(item);
    syncObstacles();
    return item;
  }

  function removeObstacle(id) {
    const idx = obstacles.findIndex((o) => o.id === id);
    if (idx < 0) return false;
    const [item] = obstacles.splice(idx, 1);
    if (state.selectedObstacleId === id) deselectCrate();
    scene.remove(item.group);
    disposeObject3D(item.group);
    syncObstacles();
    return true;
  }

  // ---------------------------------------------------------------- obstacle resize / climbing
  function updateResizeOutputs(o) {
    sizeXOut.textContent = `${o.width.toFixed(2)} м`;
    sizeYOut.textContent = `${o.height.toFixed(2)} м`;
    sizeZOut.textContent = `${o.depth.toFixed(2)} м`;
  }

  function deselectCrate() {
    state.selectedObstacleId = null;
    resizePanel.classList.add('hidden');
  }

  function selectCrate(o) {
    if (!o || !RESIZE_LIMITS[o.type]) return;
    const limits = RESIZE_LIMITS[o.type];
    const isWall = o.type === 'wall';
    state.selectedObstacleId = o.id;
    if (resizeTitle) resizeTitle.textContent = isWall ? 'Размер стены' : 'Размер ящика';
    resizePanel.setAttribute('aria-label', isWall ? 'Размер стены' : 'Размер ящика');
    for (const input of [sizeX, sizeY, sizeZ]) {
      input.min = String(limits.min);
      input.max = String(limits.max);
    }
    sizeX.value = String(o.width);
    sizeY.value = String(o.height);
    sizeZ.value = String(o.depth);
    updateResizeOutputs(o);
    resizePanel.classList.remove('hidden');
    if (isWall) {
      showHint('Стена выбрана: X / Y / Z до 10 м', 0);
    } else {
      showHint('Ящик выбран: X / Y / Z · ступенька ≤ 0.45 м от текущей высоты', 0);
    }
  }

  function applyCrateSize() {
    const o = obstacles.find((x) => x.id === state.selectedObstacleId);
    if (!o || !RESIZE_LIMITS[o.type]) return;
    const limits = RESIZE_LIMITS[o.type];
    const baseW = o.baseWidth || CRATE_BASE_SIZE;
    const baseH = o.baseHeight || CRATE_BASE_SIZE;
    const baseD = o.baseDepth || CRATE_BASE_SIZE;
    const w = clamp(parseFloat(sizeX.value) || baseW, limits.min, limits.max);
    const h = clamp(parseFloat(sizeY.value) || baseH, limits.min, limits.max);
    const d = clamp(parseFloat(sizeZ.value) || baseD, limits.min, limits.max);
    o.width = w;
    o.height = h;
    o.depth = d;
    o.topHeight = h;
    o.sx = w / baseW;
    o.sy = h / baseH;
    o.sz = d / baseD;
    o.group.scale.set(o.sx, o.sy, o.sz);
    if (o.type === 'wall') {
      o.r = Math.max(0.22, Math.hypot(w / 2, d / 2));
    } else {
      o.r = Math.max(0.22, 0.62 * Math.sqrt((o.sx * o.sx + o.sz * o.sz) / 2));
    }
    if (o.blob) o.blob.position.y = 0.011 / Math.max(0.2, o.sy);
    updateResizeOutputs(o);
    syncObstacles();
  }

  function isOverCrate(o, x, z) {
    const dx = x - o.x;
    const dz = z - o.z;
    const c = Math.cos(o.group.rotation.y);
    const s = Math.sin(o.group.rotation.y);
    const lx = dx * c - dz * s;
    const lz = dx * s + dz * c;
    const margin = 0.34; // запас на зазор между ящиками и радиус машинки, чтобы лестница работала надёжнее
    return Math.abs(lx) <= o.width * 0.5 + margin && Math.abs(lz) <= o.depth * 0.5 + margin;
  }

  // Высота опоры в точке (x,z): максимум из ящиков, которые являются достижимой ступенькой
  // относительно предыдущей опоры refY (подъём не больше 0.45 м).
  function computeSupportHeight(x, z, refY) {
    let h = 0;
    for (const o of obstacles) {
      if (!isOverCrate(o, x, z)) continue;
      if (o.topHeight > refY + CLIMB_MAX_HEIGHT + 1e-4) continue;
      if (o.topHeight > h) h = o.topHeight;
    }
    return h;
  }

  // ---------------------------------------------------------------- goals
  function createGoal(x, z) {
    const group = new THREE.Group();
    group.position.set(x, 0, z);

    const ringMat = new THREE.MeshLambertMaterial({
      color: 0x10b981,
      emissive: 0x10b981,
      emissiveIntensity: 1.7,
    });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.82, 0.065, 6, 28), ringMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.05;
    group.add(ring);

    const discMat = new THREE.MeshBasicMaterial({
      color: 0x34d399,
      transparent: true,
      opacity: 0.18,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const disc = new THREE.Mesh(new THREE.CircleGeometry(0.76, 24), discMat);
    disc.rotation.x = -Math.PI / 2;
    disc.position.y = 0.025;
    group.add(disc);

    const beamMat = new THREE.MeshBasicMaterial({
      color: 0x10b981,
      transparent: true,
      opacity: 0.36,
      depthWrite: false,
      side: THREE.DoubleSide,
      fog: false,
    });
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.24, 7.5, 8, 1, true), beamMat);
    beam.position.y = 3.75;
    beam.renderOrder = 2;
    group.add(beam);

    const diamondMat = new THREE.MeshLambertMaterial({
      color: 0x34d399,
      emissive: 0x10b981,
      emissiveIntensity: 2.2,
    });
    const diamond = new THREE.Mesh(new THREE.OctahedronGeometry(0.28, 0), diamondMat);
    diamond.position.y = 2.2;
    group.add(diamond);

    return {
      id: 0,
      x,
      z,
      group,
      ring,
      disc,
      beam,
      diamond,
      ringMat,
      discMat,
      beamMat,
      diamondMat,
    };
  }

  function addGoal(x, z, { silent = false } = {}) {
    if (goals.length >= 12) {
      if (!silent) showToast('Максимум 12 целей', 'warn');
      return null;
    }
    const wasEmpty = goals.length === 0;
    const g = createGoal(x, z);
    g.id = nextId++;
    g.group.userData = { kind: 'goal', id: g.id };
    scene.add(g.group);
    goals.push(g);
    updateGoalUI(true);

    if (state.mode === 'ai' && !state.paused) {
      if (wasEmpty) {
        cancelAI();
        state.actionQueue.length = 0;
        setStatus('ИИ: думает…', 'thinking');
      }
      state.nextDecisionAt = 0;
    }
    if (!silent) showToast(`Цель #${goals.length} добавлена`, 'success');
    return g;
  }

  function removeGoal(id) {
    const idx = goals.findIndex((g) => g.id === id);
    if (idx < 0) return false;
    const [g] = goals.splice(idx, 1);
    scene.remove(g.group);
    disposeObject3D(g.group);
    if (idx === 0 && state.mode === 'ai') {
      cancelAI();
      state.actionQueue.length = 0;
      state.nextDecisionAt = 0;
      if (!goals.length) {
        setStatus('Цель не задана — поставьте цель', 'idle');
        showThought('');
      }
    }
    updateGoalUI(true);
    return true;
  }

  function spawnGoalBurst(x, z) {
    const mat = new THREE.MeshBasicMaterial({
      color: 0x34d399,
      transparent: true,
      opacity: 0.9,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const mesh = new THREE.Mesh(new THREE.RingGeometry(0.72, 0.92, 40), mat);
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.set(x, 0.07, z);
    scene.add(mesh);
    effects.push({ mesh, mat, age: 0, life: 0.8 });
  }

  function checkGoals() {
    if (!goals.length) return;
    const g = goals[0];
    const dx = core.x - g.x;
    const dz = core.z - g.z;
    if (dx * dx + dz * dz > GOAL_REACH_RADIUS * GOAL_REACH_RADIUS) return;

    scene.remove(g.group);
    disposeObject3D(g.group);
    goals.shift();
    spawnGoalBurst(g.x, g.z);
    updateGoalUI(true);

    if (goals.length) {
      showToast('Цель достигнута! Следующая цель…', 'success');
    } else {
      showToast('Цель достигнута', 'success');
    }

    if (state.mode === 'ai') {
      cancelAI();
      state.actionQueue.length = 0;
      state.stuckNotice = false;
      state.nextDecisionAt = 0;
      if (!goals.length) {
        setStatus('Цель не задана — поставьте цель', 'idle');
        showThought('');
      }
    }
  }

  function updateGoalUI(force = false) {
    const now = performance.now();
    if (!force && now - lastGoalUi < 250) return;
    lastGoalUi = now;
    if (!goals.length) {
      if (lastGoalChipText !== 'none') {
        lastGoalChipText = 'none';
        goalChipText.textContent = 'Цель не задана';
        goalChip.classList.remove('has-goal');
      }
      return;
    }
    const g = goals[0];
    const d = Math.hypot(g.x - core.x, g.z - core.z);
    const extra = goals.length > 1 ? ` (+${goals.length - 1})` : '';
    const text = `Цель #1${extra} · ${d.toFixed(1)} м`;
    if (text !== lastGoalChipText) {
      lastGoalChipText = text;
      goalChipText.textContent = text;
      goalChip.classList.add('has-goal');
    }
  }

  // ---------------------------------------------------------------- POV render
  function updatePovCameras() {
    const s = Math.sin(core.yaw);
    const c = Math.cos(core.yaw);
    // Камера на крыше машинки, чуть впереди центра.
    const px = core.x - s * 0.08;
    const pz = core.z - c * 0.08;
    const camY = 0.92 + robotY;
    povCam.position.set(px, camY, pz);
    povCam.rotation.set(-0.08, core.yaw, 0);
    povCam.updateMatrixWorld();
    povMainCam.position.set(px, camY, pz);
    povMainCam.rotation.set(-0.08, core.yaw, 0);
    povMainCam.updateMatrixWorld();
  }

  function renderPovFrame() {
    if (!core.ready || state.paused) return;
    updatePovCameras();

    const wasVisible = robotGroup.visible;
    robotGroup.visible = false;
    renderer.setRenderTarget(povTarget);
    renderer.render(scene, povCam);
    renderer.setRenderTarget(null);
    robotGroup.visible = wasVisible;

    try {
      renderer.readRenderTargetPixels(povTarget, 0, 0, POV_W, POV_H, core.getPixelBuffer());
      core.preparePov();
      previewCtx.putImageData(core.getImageData(), 0, 0);
      pushRawFrame();
    } catch {
      // ignore
    }
  }

  function updateWasmBadge(now) {
    if (now - lastBadgeTime < 900) return;
    lastBadgeTime = now;
    const t = core.takeTiming();
    const value = t.avgMs < 0.01 ? '<0.01' : t.avgMs.toFixed(1);
    const fps = Math.max(1, Math.round(perf.fps));
    wasmBadge.textContent = `${fps} FPS · ${core.useWasm ? 'WASM' : 'JS'} ${value}мс`;
    wasmBadge.classList.toggle('fallback', !core.useWasm);
    wasmBadge.title = core.useWasm
      ? `WASM: физика, коллизии, лучи и POV-кадр. Масштаб рендера ${Math.round(perf.renderScale * 100)}%, цель 30 FPS`
      : `JS fallback. Масштаб рендера ${Math.round(perf.renderScale * 100)}%, цель 30 FPS`;
  }

  // ---------------------------------------------------------------- AI
  let aiSeq = 0;
  let aiController = null;

  function cancelAI() {
    aiSeq++;
    state.pendingPlan = null;
    if (aiController) {
      try {
        aiController.abort('cancelled');
      } catch {
        // ignore
      }
      aiController = null;
    }
    state.aiBusy = false;
  }

  function collectPromptData(framesCount) {
    const sensors = core.sense();
    let goal = null;
    if (goals.length) {
      const g = goals[0];
      const dx = g.x - core.x;
      const dz = g.z - core.z;
      const distance = Math.hypot(dx, dz);
      const rel = toRobotFrame(dx, dz, core.yaw);
      goal = {
        x: g.x,
        z: g.z,
        distance,
        ahead: rel.ahead,
        right: rel.right,
        // Пеленг в той же шкале, что yaw/heading: + угол — влево (−X), − угол — вправо (+X).
        bearingDeg: (Math.atan2(-rel.right, rel.ahead) * 180) / Math.PI,
      };
    }

    const obstaclesNear = obstacles
      .map((o) => {
        let nearX = o.x;
        let nearZ = o.z;
        if (o.type === 'wall') {
          const rot = o.group?.rotation?.y || 0;
          const c = Math.cos(rot);
          const sn = Math.sin(rot);
          const dx0 = core.x - o.x;
          const dz0 = core.z - o.z;
          const lx = dx0 * c - dz0 * sn;
          const lz = dx0 * sn + dz0 * c;
          const cx = clamp(lx, -o.width / 2, o.width / 2);
          const cz = clamp(lz, -o.depth / 2, o.depth / 2);
          nearX = o.x + cx * c + cz * sn;
          nearZ = o.z - cx * sn + cz * c;
        }
        const ndx = nearX - core.x;
        const ndz = nearZ - core.z;
        const distance = Math.hypot(ndx, ndz);
        const rel = toRobotFrame(ndx, ndz, core.yaw);
        const item = {
          type: o.type,
          x: o.x,
          z: o.z,
          distance,
          ahead: rel.ahead,
          right: rel.right,
          r: o.r,
          width: o.width,
          depth: o.depth,
          height: o.topHeight ?? o.height ?? 0,
          climbable: isReachableCrate(o, supportY),
        };
        if (o.type === 'wall') {
          const rot = o.group?.rotation?.y || 0;
          const c = Math.cos(rot);
          const sn = Math.sin(rot);
          const hw = o.width / 2;
          const hd = o.depth / 2;
          let xMin = Infinity, xMax = -Infinity, zMin = Infinity, zMax = -Infinity;
          for (const [lx, lz] of [[-hw, -hd], [hw, -hd], [hw, hd], [-hw, hd]]) {
            const wx = o.x + lx * c + lz * sn;
            const wz = o.z - lx * sn + lz * c;
            if (wx < xMin) xMin = wx;
            if (wx > xMax) xMax = wx;
            if (wz < zMin) zMin = wz;
            if (wz > zMax) zMax = wz;
          }
          item.xMin = xMin;
          item.xMax = xMax;
          item.zMin = zMin;
          item.zMax = zMax;
        }
        return item;
      })
      .filter((o) => o.distance <= 14)
      .sort((a, b) => a.distance - b.distance)
      .slice(0, 8);

    return {
      robot: { x: core.x, z: core.z, yaw: core.yaw, y: supportY },
      arenaRadius: ARENA_RADIUS,
      goal,
      extraGoals: Math.max(0, goals.length - 1),
      obstacles: obstaclesNear,
      sensors,
      framesCount,
      stuck: !!state.stuckNotice,
    };
  }

  function describeActions(actions) {
    const names = { forward: 'вперёд', backward: 'назад', left: 'влево', right: 'вправо', stop: 'стоп', goto: 'к точке', face: 'курс' };
    return actions
      .map((a) => {
        if (a.type === 'goto') return `точка (${a.x}, ${a.z})`;
        if (a.type === 'face') return `курс ${a.heading}°`;
        return `${names[a.type] || a.type} ${a.ms} мс`;
      })
      .join(' → ');
  }

  function setAIError(message) {
    state.lastError = message;
    setStatus('Ошибка ИИ', 'error');
    showThought(message, true);
    showToast(`ИИ: ${String(message).slice(0, 120)}`, 'error');
  }

  function parseRetryAfterMs(value) {
    if (!value) return 0;
    const n = Number(value);
    if (Number.isFinite(n) && n > 0) return Math.min(180000, Math.round(n * 1000));
    const date = Date.parse(value);
    if (Number.isFinite(date)) return Math.min(180000, Math.max(0, date - Date.now()));
    return 0;
  }

  function handleRateLimit(err) {
    const now = performance.now();
    state.waitLabel = 'API 429: лимит';
    state.conservative = true; // дальше шлём 1 кадр и реже
    const retryMs = parseRetryAfterMs(err?.retryAfter);
    const delay = Math.max(retryMs, state.backoffMs, 5000);
    state.rateLimitedUntil = now + delay;
    state.nextDecisionAt = state.rateLimitedUntil;
    state.backoffMs = Math.min(90000, Math.max(8000, Math.round(state.backoffMs * 1.8)));
    state.lastError = err?.message || 'HTTP 429';
    const sec = Math.ceil(delay / 1000);
    setStatus(`API 429: лимит, повтор через ${sec} с`, 'error');
    showThought(
      `Лимит API (429). Пауза ${sec} с; запросы теперь по 1 кадру и реже. Если 429 повторяется — увеличьте паузу между запросами, проверьте лимиты/баланс тарифа или смените модель.`,
      true
    );
    if (now - state.last429Notice > 12000) {
      state.last429Notice = now;
      showToast('API 429 (слишком много запросов): пауза увеличена, 1 кадр на запрос', 'warn');
    }
  }

  function handleTransientError(err, status) {
    const now = performance.now();
    state.waitLabel = `API ${status}: сервис недоступен`;
    const retryMs = parseRetryAfterMs(err?.retryAfter);
    const delay = Math.max(retryMs, state.transientBackoffMs, 3000);
    state.rateLimitedUntil = now + delay;
    state.nextDecisionAt = state.rateLimitedUntil;
    state.transientBackoffMs = Math.min(60000, Math.max(5000, Math.round(state.transientBackoffMs * 1.8)));
    state.lastError = err?.message || `HTTP ${status}`;
    const sec = Math.ceil(delay / 1000);
    setStatus(`API ${status}: сервис недоступен, повтор через ${sec} с`, 'error');
    const shortErr = String(err?.message || '').replace(/\s+/g, ' ').slice(0, 220);
    if (/safety screening/i.test(shortErr)) {
      showThought(
        `Провайдер (${err?.provider || 'API'}) вернул 503: сервис проверки изображений временно недоступен. Это сбой на стороне API, не запроса. POV-кадры не принимаются; повтор через ${sec} с.`,
        true
      );
    } else {
      showThought(
        `Vision-запрос: API ${status}. Повтор через ${sec} с. ${shortErr ? `Ответ: ${shortErr}. ` : ''}Проверьте «Проверить API» (текст + vision), статус провайдера или смените модель на vision-совместимую.`,
        true
      );
    }
    if (now - state.lastTransientNotice > 15000) {
      state.lastTransientNotice = now;
      showToast(`API ${status}: сервер временно недоступен, пауза ${sec} с`, 'warn');
    }
  }

  function deliverPlan(plan, opts = {}, wasTelemetry = false) {
    if (state.actionQueue.length) {
      state.pendingPlan = { plan, opts, wasTelemetry };
      setStatus(telemetryStatusLabel(), 'executing');
      return;
    }
    applyPlanFromAI(plan, opts);
    if (wasTelemetry) showToast('POV-кадры снова работают', 'success');
  }

  function telemetryStatusLabel() {
    return state.telemetryMode ? 'ИИ: телеметрия (vision 503)' : 'ИИ: выполняет';
  }

  function noteAiLatency(ms) {
    const value = Math.max(50, Number(ms) || 0);
    state.lastAiLatencyMs = value;
    const prev = Number(state.avgAiLatencyMs) || 0;
    state.avgAiLatencyMs = prev > 0 ? prev * 0.65 + value * 0.35 : value;
  }

  function captureOrigin(promptData) {
    return {
      x: core.x,
      z: core.z,
      yaw: core.yaw,
      goalX: promptData?.goal ? promptData.goal.x : null,
      goalZ: promptData?.goal ? promptData.goal.z : null,
    };
  }

  function reanchorGoto(action, origin) {
    if (action.type !== 'goto' || !origin) return action;
    const activeGoal = goals.length ? goals[0] : null;
    // Точку у цели не сдвигаем: она должна остаться реальной координатой цели.
    if (origin.goalX !== null && origin.goalZ !== null) {
      const toGoal = Math.hypot(action.x - origin.goalX, action.z - origin.goalZ);
      if (toGoal <= 2.2 && activeGoal) {
        return { ...action, x: activeGoal.x, z: activeGoal.z };
      }
    }
    const movedDist = Math.hypot(core.x - origin.x, core.z - origin.z);
    let dyaw = core.yaw - origin.yaw;
    while (dyaw > Math.PI) dyaw -= Math.PI * 2;
    while (dyaw < -Math.PI) dyaw += Math.PI * 2;
    if (movedDist < 0.05 && Math.abs(dyaw) < 0.03) return action;
    // Переносим запланированную точку в систему текущей позиции/курса робота:
    // план, построенный заранее (prefetch), остаётся актуальным и не тянет назад.
    const rel = toRobotFrame(action.x - origin.x, action.z - origin.z, origin.yaw);
    const nx = core.x - Math.sin(core.yaw) * rel.ahead + Math.cos(core.yaw) * rel.right;
    const nz = core.z - Math.cos(core.yaw) * rel.ahead - Math.sin(core.yaw) * rel.right;
    return {
      ...action,
      x: Math.round(clamp(nx, -17.2, 17.2) * 100) / 100,
      z: Math.round(clamp(nz, -17.2, 17.2) * 100) / 100,
    };
  }

  function applyPlanFromAI(plan, opts = {}) {
    state.pendingPlan = null;
    state.stuckNotice = false;
    const origin = opts.origin || null;
    state.actionQueue = plan.actions.map((raw) => {
      const a = reanchorGoto(raw, origin);
      const ms = Number.isFinite(Number(a.ms)) && Number(a.ms) > 0 ? Number(a.ms) : (a.type === 'goto' ? 6000 : a.type === 'face' ? 3000 : 300);
      return { ...a, remaining: ms / 1000 };
    });
    state.backoffMs = 8000;
    state.transientBackoffMs = 5000;
    state.rateLimitedUntil = 0;
    const now = performance.now();
    const telemetry = !!opts.telemetry;

    if (telemetry) {
      state.telemetryMode = true;
      if (opts.freshFailure) {
        state.visionBlockedUntil = now + state.visionRetryDelayMs;
        state.visionRetryDelayMs = Math.min(120000, Math.round(state.visionRetryDelayMs * 1.8));
      } else if (!state.visionBlockedUntil) {
        state.visionBlockedUntil = now + state.visionRetryDelayMs;
      }
      if (!state.telemetryNoticeShown) {
        state.telemetryNoticeShown = true;
        const sec = Math.ceil((state.visionBlockedUntil - now) / 1000);
        showToast(`Vision 503 у провайдера — временно по телеметрии; POV-кадры повторю через ${sec} с`, 'warn');
      }
    } else {
      if (state.telemetryMode) {
        state.telemetryMode = false;
        state.visionBlockedUntil = 0;
        state.visionRetryDelayMs = 30000;
        state.telemetryNoticeShown = false;
        state.visionFallbackNoticed = false;
      }
      if (opts.kind && opts.kind !== 'std' && !state.conservative) {
        state.conservative = true;
        if (!state.visionFallbackNoticed) {
          state.visionFallbackNoticed = true;
          const labels = {
            one: 'Vision: перешёл на 1 POV-кадр',
            merged: 'Vision: совместимый формат (merged prompt)',
            compact: 'Vision: компактный промпт',
            'image-first': 'Vision: изображение перед текстом',
            'image-string': 'Vision: image_url строкой',
          };
          showToast(labels[opts.kind] || 'Vision: совместимый формат', 'info');
        }
      }
    }

    const interval = telemetry
      ? Math.max(1000, settings.intervalMs)
      : state.conservative
        ? Math.max(settings.intervalMs, 1600)
        : settings.intervalMs;
    state.nextDecisionAt = now + interval;
    const baseThought = plan.thought || describeActions(plan.actions);
    state.lastThought = baseThought;
    showThought(telemetry ? `Телеметрия (vision 503). ${baseThought}` : baseThought);
    setStatus(telemetry ? 'ИИ: телеметрия (vision 503)' : 'ИИ: выполняет', 'executing');
  }

  async function requestDecision(options = {}) {
    const prefetch = !!options.prefetch;
    if (state.aiBusy || state.paused || state.mode !== 'ai') return;
    if (prefetch && (state.pendingPlan || !state.actionQueue.length)) return;
    if (!goals.length) {
      setStatus('Цель не задана — поставьте цель', 'idle');
      return;
    }
    if (!settings.endpoint.trim() || !settings.model.trim()) {
      setAIError('Укажите эндпоинт и модель в настройках');
      state.nextDecisionAt = performance.now() + 6000;
      return;
    }

    const startNow = performance.now();
    const telemetryOnly = state.telemetryMode && startNow < state.visionBlockedUntil;
    if (!telemetryOnly && !rawFrameCount) {
      // Не ждём очередных 350 мс POV-рендера: делаем свежий кадр прямо сейчас.
      if (core.ready && !state.paused) renderPovFrame();
      if (!rawFrameCount) {
        state.nextDecisionAt = performance.now() + 150;
        return;
      }
    }

    const seq = ++aiSeq;
    const startedAt = performance.now();
    state.aiBusy = true;
    // При prefetch робот ещё выполняет текущий план — не показываем «думает»,
    // чтобы интерфейс не выглядел зависшим.
    if (!prefetch) setStatus(telemetryOnly ? 'ИИ: телеметрия (vision 503)…' : 'ИИ: думает…', 'thinking');

    const ac = new AbortController();
    aiController = ac;
    const timeout = setTimeout(() => {
      try {
        ac.abort('timeout');
      } catch {
        // ignore
      }
    }, 30000);
    let encodedFrames = [];

    try {
      if (telemetryOnly) {
        const promptData = collectPromptData(0);
        const origin = captureOrigin(promptData);
        const promptText = buildCompactUserPrompt({ ...promptData, framesCount: 0 });
        const reqStarted = performance.now();
        const result = await requestPlan(settings, promptText, [], ac.signal, {
          compact: true,
          mergeSystem: true,
          omitCompatParams: state.compatDisabled,
        });
        if (seq !== aiSeq || state.mode !== 'ai' || state.paused) return;
        noteAiLatency(performance.now() - reqStarted);
        deliverPlan(result.plan, { telemetry: true, freshFailure: false, origin });
        return;
      }

      const count = state.conservative ? 1 : clamp(Number(settings.frames) || 1, 1, 3);
      const frames = await encodeFrames(count);
      encodedFrames = frames;
      if (seq !== aiSeq || state.mode !== 'ai' || state.paused) return;
      if (!frames.length) {
        state.nextDecisionAt = performance.now() + 250;
        return;
      }

      // Совместимые vision-форматы (POV-кадры остаются всегда), detail:low первым.
      // Список сокращён до реально нужных форматов, чтобы не делать 6–7 запросов подряд.
      const single = frames.slice(-1);
      const attempts = [{ frames, kind: 'std', detailLow: true }];
      if (frames.length > 1) attempts.push({ frames: single, single: true, kind: 'one', detailLow: true });
      attempts.push({ frames: single, single: true, mergeSystem: true, compact: true, kind: 'merged', detailLow: true });
      attempts.push({ frames: single, single: true, mergeSystem: true, compact: true, imageString: true, kind: 'image-string', detailLow: true });
      attempts.push({ frames: single, single: true, mergeSystem: true, kind: 'full-fallback', detailLow: false });
      if (state.lastVisionFormat) {
        const cachedIdx = attempts.findIndex((a) => a.kind === state.lastVisionFormat);
        if (cachedIdx > 0) {
          const [cached] = attempts.splice(cachedIdx, 1);
          attempts.unshift(cached);
        }
      }

      for (let i = 0; i < attempts.length; i++) {
        const attempt = attempts[i];
        try {
          const promptData = collectPromptData(attempt.frames.length);
          const origin = captureOrigin(promptData);
          const promptPayload = { ...promptData, framesCount: attempt.frames.length };
          const promptText = attempt.compact
            ? buildCompactUserPrompt(promptPayload)
            : buildUserPrompt(promptPayload);
          const reqStarted = performance.now();
          const result = await requestPlan(settings, promptText, attempt.frames, ac.signal, {
            mergeSystem: !!attempt.mergeSystem,
            compact: !!attempt.compact,
            imageFirst: !!attempt.imageFirst,
            imageString: !!attempt.imageString,
            detailLow: !!attempt.detailLow && !state.detailLowDisabled,
            omitMaxTokens: !!attempt.omitMaxTokens,
            omitCompatParams: !!state.compatDisabled,
          });
          if (seq !== aiSeq) return;
          if (state.mode !== 'ai' || state.paused) return;
          noteAiLatency(performance.now() - reqStarted);
          state.lastVisionFormat = attempt.kind;
          const wasTelemetry = state.telemetryMode;
          deliverPlan(result.plan, { telemetry: false, kind: attempt.kind, origin }, wasTelemetry);
          return;
        } catch (err) {
          if (seq !== aiSeq) return;
          if (ac.signal.aborted || err?.name === 'AbortError') throw err;
          const status = Number(err?.status || 0);
          const msgText = String(err?.message || '');
          const is429 = status === 429 || /\b429\b/.test(msgText);
          if (is429) throw err;
          // Сбой safety screening у провайдера не зависит от формата запроса — не жжём попытки.
          if (/safety screening/i.test(msgText)) throw err;
          const formatRetryable = [400, 404, 415, 422].includes(status);
          // Точечный повтор без проблемного поля вместо перебора всех форматов.
          if (formatRetryable && attempt.detailLow && !state.detailLowDisabled && /detail/i.test(msgText)) {
            state.detailLowDisabled = true;
            i -= 1;
            continue;
          }
          const paramProblem = /reasoning|unknown (?:field|parameter)|unrecognized|unsupported (?:param|field)|invalid (?:param|field)|extra inputs|unexpected keyword/i.test(msgText);
          if (formatRetryable && paramProblem && !state.compatDisabled) {
            state.compatDisabled = true;
            i -= 1;
            continue;
          }
          if (formatRetryable && i < attempts.length - 1) {
            continue;
          }
          throw err;
        }
      }
    } catch (err) {
      if (seq !== aiSeq) return;
      let curErr = err;
      let status = Number(curErr?.status || 0);
      let msgText = String(curErr?.message || '');
      let is429 = status === 429 || /\b429\b/.test(msgText);
      const payloadError = [400, 404, 415, 422].includes(status);
      let retryable = payloadError || (status >= 500 && status <= 599);

      // 1) Если все vision-форматы упали из-за формата — ищем vision-модель на том же эндпоинте.
      if (!telemetryOnly && !is429 && payloadError && !state.autoModelTried && encodedFrames.length) {
        state.autoModelTried = true;
        setStatus('Подбираю vision-модель на эндпоинте…', 'thinking');
        let candidates = [];
        try {
          candidates = await suggestVisionModels(settings, ac.signal);
        } catch {
          candidates = [];
        }
        candidates = candidates.filter((m) => m && m !== settings.model).slice(0, 1);
        for (const cand of candidates) {
          if (seq !== aiSeq || state.mode !== 'ai' || state.paused) return;
          try {
            const testSettings = { ...settings, model: cand };
            await testVision(testSettings, encodedFrames[encodedFrames.length - 1], ac.signal, { quick: true });
            if (seq !== aiSeq || state.mode !== 'ai' || state.paused) return;
            settings = sanitizeSettings({ ...settings, model: cand });
            saveSettingsToCookies(settings);
            if (inModel) inModel.value = cand;
            state.conservative = false;
            state.visionFallbackNoticed = false;
            state.telemetryMode = false;
            state.visionBlockedUntil = 0;
            state.visionRetryDelayMs = 30000;
            state.telemetryNoticeShown = false;
            state.lastVisionFormat = null;
            state.compatDisabled = false;
            state.detailLowDisabled = false;
            state.nextDecisionAt = 0;
            state.rateLimitedUntil = 0;
            state.backoffMs = 8000;
            state.transientBackoffMs = 5000;
            showToast(`Модель не приняла изображение — переключил на ${cand} (vision OK)`, 'success');
            showThought(`Автопереключение на vision-модель: ${cand}. Повторяю запрос с POV-кадром…`);
            setStatus('ИИ: думает…', 'thinking');
            return;
          } catch (e) {
            if (seq !== aiSeq || ac.signal.aborted || e?.name === 'AbortError') return;
          }
        }
      }

      // 2) Vision недоступен у провайдера — временно едем по телеметрии (текстовый запрос),
      //    POV-кадры автоматически проверяются снова позже.
      if (!telemetryOnly && !is429 && retryable) {
        try {
          const promptData = collectPromptData(0);
          const origin = captureOrigin(promptData);
          const promptText = buildCompactUserPrompt({ ...promptData, framesCount: 0 });
          const reqStarted = performance.now();
          const result = await requestPlan(settings, promptText, [], ac.signal, {
            compact: true,
            mergeSystem: true,
            omitCompatParams: state.compatDisabled,
          });
          if (seq !== aiSeq || state.mode !== 'ai' || state.paused) return;
          noteAiLatency(performance.now() - reqStarted);
          deliverPlan(result.plan, { telemetry: true, freshFailure: true, origin });
          return;
        } catch (te) {
          if (seq !== aiSeq) return;
          if (ac.signal.aborted || te?.name === 'AbortError') {
            if (ac.signal.reason === 'timeout') {
              setAIError('Таймаут запроса (30 с)');
              state.nextDecisionAt = performance.now() + 5000;
            }
            return;
          }
          curErr = te;
          status = Number(curErr?.status || 0);
          msgText = String(curErr?.message || '');
          is429 = status === 429 || /\b429\b/.test(msgText);
        }
      }

      if (is429) {
        handleRateLimit(curErr);
      } else if (status >= 500 && status <= 599) {
        handleTransientError(curErr, status);
      } else if (ac.signal.aborted || curErr?.name === 'AbortError') {
        if (ac.signal.reason === 'timeout') {
          setAIError('Таймаут запроса (30 с)');
          state.nextDecisionAt = performance.now() + 5000;
        }
      } else {
        setAIError(curErr?.message || String(curErr));
        state.nextDecisionAt = performance.now() + 5000;
      }
    } finally {
      clearTimeout(timeout);
      if (seq === aiSeq) {
        state.aiBusy = false;
        aiController = null;
      }
    }
  }

  function estimateActionRemaining(action) {
    const rem = Math.max(0, Number(action.remaining) || 0);
    if (action.type === 'goto') {
      const dist = Math.hypot(action.x - core.x, action.z - core.z);
      const speed = action.reverse ? 1.6 : 2.8;
      return Math.min(rem, dist / speed + 0.35);
    }
    if (action.type === 'face') {
      const target = (Number(action.heading) || 0) * Math.PI / 180;
      let delta = target - core.yaw;
      while (delta > Math.PI) delta -= Math.PI * 2;
      while (delta < -Math.PI) delta += Math.PI * 2;
      return Math.min(rem, Math.abs(delta) / 1.0 + 0.25);
    }
    return rem;
  }

  function executeActionControl(action) {
    if (action.type === 'goto') {
      // Как только активная цель в радиусе достижения — тормозим, чтобы не проскочить и не уехать.
      if (goals.length) {
        const g = goals[0];
        if (Math.hypot(g.x - core.x, g.z - core.z) <= GOAL_REACH_RADIUS) {
          return { throttle: 0, turn: 0, done: true };
        }
      }
      const dx = action.x - core.x;
      const dz = action.z - core.z;
      const dist = Math.hypot(dx, dz);
      if (dist <= 0.55) return { throttle: 0, turn: 0, done: true };
      const rel = toRobotFrame(dx, dz, core.yaw);
      // Задний ход принимаем только для короткого отъезда от препятствия/края,
      // когда цель сзади. Иначе едем вперёд дугой — без «беспричинных» разворотов назад.
      let reverse = !!action.reverse;
      if (reverse && (dist > 2.5 || rel.ahead > 0.2)) reverse = false;
      // Радиус разворота машинки ~1.34 м: если точка сзади и ближе 2.8 м,
      // вперёд по дуге до неё не добраться — она будет вечно кружить вокруг.
      // В таком случае коротко сдаём назад (это не меняет маршрут модели).
      if (!reverse && rel.ahead < -0.05 && dist < 2.8) reverse = true;
      const tRight = reverse ? -rel.right : rel.right;
      const tAhead = reverse ? -rel.ahead : rel.ahead;
      const tb = Math.atan2(tRight, tAhead);
      if (Math.abs(tb) < 0.08 && dist <= 0.8) return { throttle: 0, turn: 0, done: true };
      const mag = clamp(Math.abs(tb) / 0.35, 0, 1);
      const turn = (reverse ? -Math.sign(tb) : Math.sign(tb)) * mag;
      let throttle = reverse ? -0.8 : 1;
      if (dist < 1.4) throttle = reverse ? -0.55 : 0.65;
      else if (!reverse && Math.abs(tb) > 2.0) throttle = 0.8;
      return { throttle, turn, done: false };
    }

    if (action.type === 'face') {
      const target = (Number(action.heading) || 0) * Math.PI / 180;
      let delta = target - core.yaw;
      while (delta > Math.PI) delta -= Math.PI * 2;
      while (delta < -Math.PI) delta += Math.PI * 2;
      if (Math.abs(delta) <= 0.1) return { throttle: 0, turn: 0, done: true };
      // Поворот всегда дугой вперёд — без заднего хода.
      const turn = delta < 0 ? 1 : -1;
      return { throttle: 0.55, turn, done: false };
    }

    let throttle = 0;
    let turn = 0;
    if (action.type === 'forward') throttle = 1;
    else if (action.type === 'backward') throttle = -1;
    else if (action.type === 'left') { throttle = 0.8; turn = -1; }
    else if (action.type === 'right') { throttle = 0.8; turn = 1; }
    return { throttle, turn, done: action.remaining <= 0 };
  }

  function finishCurrentAction(input) {
    state.actionQueue.shift();
    if (!state.actionQueue.length) {
      if (state.pendingPlan) {
        const pending = state.pendingPlan;
        state.pendingPlan = null;
        applyPlanFromAI(pending.plan, pending.opts);
        if (pending.wasTelemetry) showToast('POV-кадры снова работают', 'success');
      } else {
        setStatus('ИИ: думает…', 'thinking');
        state.nextDecisionAt = 0;
      }
    }
    return { throttle: input.done ? 0 : input.throttle, turn: input.done ? 0 : input.turn };
  }

  function handleAIStuck() {
    const now = performance.now();
    state.stuckNotice = true;
    cancelAI();
    state.actionQueue.length = 0;
    state.nextDecisionAt = 0;
    setStatus('ИИ: препятствие — перестраиваю…', 'thinking');
    if (now - state.lastStuckNoticeAt > 2500) {
      state.lastStuckNoticeAt = now;
      showToast('ИИ упёрся в препятствие — перестраивает маршрут', 'warn');
    }
  }

  function updateAI(dt) {
    if (state.mode !== 'ai' || state.paused) return { throttle: 0, turn: 0 };

    if (!goals.length) {
      setStatus('Цель не задана — поставьте цель', 'idle');
      return { throttle: 0, turn: 0 };
    }

    const now = performance.now();

    if (state.actionQueue.length) {
      // Prefetch следующего плана ближе к концу очереди. Координаты плана при применении
      // пересчитываются в систему текущей позиции (reanchorGoto), поэтому он не тянет назад,
      // а машинка не ждёт ответа модели на месте между планами.
      if (!state.pendingPlan && !state.aiBusy && state.rateLimitedUntil <= now) {
        const remainingEst = state.actionQueue.reduce((sum, a) => sum + estimateActionRemaining(a), 0);
        const latencyMs = Number(state.avgAiLatencyMs) || Number(state.lastAiLatencyMs) || 1800;
        const lead = clamp(latencyMs / 1000 + 0.5, 1.2, 10);
        if (remainingEst <= lead) requestDecision({ prefetch: true });
      }
      const action = state.actionQueue[0];
      action.remaining -= dt;
      const input = executeActionControl(action);

      // Детектор «упёрся»: едем, но за 0.9 с почти не сдвинулись с места.
      if (!action.progress) {
        action.progress = { x: core.x, z: core.z, t: now };
      } else if (now - action.progress.t >= 900) {
        const moved = Math.hypot(core.x - action.progress.x, core.z - action.progress.z);
        if (Math.abs(input.throttle) > 0.15 && moved < 0.12) {
          handleAIStuck();
          return { throttle: 0, turn: 0 };
        }
        action.progress.x = core.x;
        action.progress.z = core.z;
        action.progress.t = now;
      }

      if (input.done || action.remaining <= 0) {
        return finishCurrentAction(input);
      }
      return { throttle: input.throttle, turn: input.turn };
    }

    if (state.pendingPlan) {
      const pending = state.pendingPlan;
      state.pendingPlan = null;
      applyPlanFromAI(pending.plan, pending.opts);
      if (pending.wasTelemetry) showToast('POV-кадры снова работают', 'success');
      return { throttle: 0, turn: 0 };
    }

    if (state.rateLimitedUntil > now) {
      const sec = Math.ceil((state.rateLimitedUntil - now) / 1000);
      setStatus(`${state.waitLabel}, повтор через ${sec} с`, 'error');
      return { throttle: 0, turn: 0 };
    }
    if (now >= state.nextDecisionAt) {
      requestDecision();
    }
    return { throttle: 0, turn: 0 };
  }

  // ---------------------------------------------------------------- manual input
  const KEY_ACTIONS = {
    ArrowUp: 'forward',
    KeyW: 'forward',
    ArrowDown: 'backward',
    KeyS: 'backward',
    ArrowLeft: 'left',
    KeyA: 'left',
    ArrowRight: 'right',
    KeyD: 'right',
  };
  const keysDown = new Set();
  const pointerDrive = new Map();
  const driveButtons = [...document.querySelectorAll('[data-drive]')];

  function updateDriveHighlight() {
    for (const btn of driveButtons) {
      const act = btn.dataset.drive;
      btn.classList.toggle('key-active', keysDown.has(act));
    }
  }

  function clearDriveInputs() {
    keysDown.clear();
    pointerDrive.clear();
    for (const btn of driveButtons) btn.classList.remove('pressed', 'key-active');
  }

  function getManualInput() {
    if (state.mode !== 'manual' || state.paused) return { throttle: 0, turn: 0 };
    const active = new Set(keysDown);
    for (const act of pointerDrive.values()) active.add(act);
    const throttle = (active.has('forward') ? 1 : 0) - (active.has('backward') ? 1 : 0);
    const turn = (active.has('right') ? 1 : 0) - (active.has('left') ? 1 : 0);
    return { throttle, turn };
  }

  driveButtons.forEach((btn) => {
    const action = btn.dataset.drive;
    btn.addEventListener('pointerdown', (e) => {
      if (state.mode !== 'manual' || state.paused) return;
      e.preventDefault();
      try {
        btn.setPointerCapture(e.pointerId);
      } catch {
        // ignore
      }
      pointerDrive.set(e.pointerId, action);
      btn.classList.add('pressed');
    });
    const release = (e) => {
      pointerDrive.delete(e.pointerId);
      if (![...pointerDrive.values()].includes(action) && !keysDown.has(action)) {
        btn.classList.remove('pressed');
      }
    };
    btn.addEventListener('pointerup', release);
    btn.addEventListener('pointercancel', release);
    btn.addEventListener('lostpointercapture', release);
    btn.addEventListener('contextmenu', (e) => e.preventDefault());
  });

  window.addEventListener('keydown', (e) => {
    if (isEditableTarget(e.target)) return;
    if (e.code === 'Escape') {
      if (!modal.classList.contains('hidden')) {
        e.preventDefault();
        closePause();
      }
      return;
    }
    if (e.code === 'Space') {
      e.preventDefault();
      if (modal.classList.contains('hidden')) openPause();
      return;
    }
    const action = KEY_ACTIONS[e.code];
    if (!action) return;
    if (state.mode === 'manual' && !state.paused) {
      e.preventDefault();
      keysDown.add(action);
      updateDriveHighlight();
    }
  });

  window.addEventListener('keyup', (e) => {
    const action = KEY_ACTIONS[e.code];
    if (action) {
      keysDown.delete(action);
      updateDriveHighlight();
    }
  });

  window.addEventListener('blur', () => {
    keysDown.clear();
    pointerDrive.clear();
    updateDriveHighlight();
    for (const btn of driveButtons) btn.classList.remove('pressed');
  });

  // ---------------------------------------------------------------- modes / pause / camera
  function updateModeUI() {
    app.dataset.mode = state.mode;
    document.querySelectorAll('.mode-switch button').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.mode === state.mode);
    });
  }

  function setMode(mode, { silent = false } = {}) {
    if (mode !== 'ai' && mode !== 'manual') return;
    if (state.mode === mode) {
      updateModeUI();
      return;
    }
    state.mode = mode;
    clearDriveInputs();

    if (mode === 'manual') {
      cancelAI();
      state.actionQueue.length = 0;
      setStatus('Ручной режим', 'manual');
      showThought('');
    } else {
      cancelAI();
      state.actionQueue.length = 0;
      state.stuckNotice = false;
      state.nextDecisionAt = 0;
      state.visionFallbackNoticed = false;
      state.autoModelTried = false;
      state.telemetryMode = false;
      state.visionBlockedUntil = 0;
      state.visionRetryDelayMs = 30000;
      state.telemetryNoticeShown = false;
      if (!goals.length) {
        setStatus('Цель не задана — поставьте цель', 'idle');
      } else {
        setStatus('ИИ: думает…', 'thinking');
      }
      const lacksConfig = !settings.endpoint.trim() || !settings.model.trim();
      const needsKey = !settings.apiKey.trim() && /api\.openai\.com|openrouter\.ai/i.test(settings.endpoint);
      if (lacksConfig || needsKey) {
        updateModeUI();
        showToast(needsKey ? 'Укажите API-ключ в настройках' : 'Проверьте эндпоинт и модель в настройках', 'warn');
        openPause();
        return;
      }
    }
    updateModeUI();
    if (!silent) {
      showToast(mode === 'manual' ? 'Ручной режим: руль слева, газ справа' : 'ИИ-режим включён', 'info');
    }
  }

  function setCameraMode(mode) {
    state.camera = mode;
    app.dataset.camera = mode;
    btnPov.classList.toggle('active', mode === 'pov');
    controls.enabled = mode === 'orbit';
    if (mode === 'pov') {
      updatePovCameras();
      showHint('Вид от первого лица робота · ручной режим не изменён', 1800);
    } else {
      controls.update();
    }
  }

  function syncFormFromSettings() {
    inEndpoint.value = settings.endpoint;
    inApiKey.value = settings.apiKey;
    inApiKey.type = 'password';
    btnShowKey.dataset.shown = 'false';
    inModel.value = settings.model;
    if (inUseProxy) inUseProxy.checked = !!settings.useProxy;
    if (inProxyBase) inProxyBase.value = settings.proxyBase || '';
    inInterval.value = String(settings.intervalMs);
    inFrames.value = String(settings.frames);
    testResult.textContent = '';
    testResult.className = 'test-result';
  }

  function readFormRaw() {
    return {
      endpoint: inEndpoint.value.trim(),
      apiKey: inApiKey.value.trim(),
      model: inModel.value.trim(),
      intervalMs: clamp(Math.round(Number(inInterval.value) || 600), 300, 15000),
      frames: clamp(Math.round(Number(inFrames.value) || 2), 1, 3),
      useProxy: !!(inUseProxy && inUseProxy.checked),
      proxyBase: inProxyBase ? inProxyBase.value.trim() : '',
    };
  }

  function applyFormToSettings() {
    const next = readFormRaw();
    if (!next.endpoint) {
      setTestResult('Укажите эндпоинт API', 'error');
      showToast('Укажите эндпоинт API', 'warn');
      return false;
    }
    if (!/^https?:\/\//i.test(next.endpoint)) {
      setTestResult('Укажите полный URL эндпоинта, начиная с http:// или https:// (CORS-прокси включается галочкой ниже)', 'error');
      return false;
    }
    if (!next.model) {
      setTestResult('Укажите модель (vision)', 'error');
      showToast('Укажите модель', 'warn');
      return false;
    }
    if (next.useProxy && next.proxyBase && !/^(https?:\/\/|\/)/i.test(next.proxyBase)) {
      setTestResult('URL прокси должен начинаться с http://, https:// или /', 'error');
      return false;
    }
    const prevEndpoint = settings.endpoint;
    const prevModel = settings.model;
    settings = sanitizeSettings(next);
    saveSettingsToCookies(settings);
    if (settings.endpoint !== prevEndpoint || settings.model !== prevModel) {
      state.lastVisionFormat = null;
      state.compatDisabled = false;
      state.detailLowDisabled = false;
      state.autoModelTried = false;
    }
    return true;
  }

  function openPause() {
    if (state.paused) return;
    state.paused = true;
    cancelAI();
    state.actionQueue.length = 0;
    clearDriveInputs();
    app.dataset.paused = 'true';
    setStatus('Пауза', 'paused');
    rawFrameCount = 0;
    lastPovRender = -1e9;
    syncFormFromSettings();
    modal.classList.remove('hidden');
  }

  function closePause({ save = true } = {}) {
    if (save && !applyFormToSettings()) return;
    if (testController) {
      try {
        testController.abort('cancelled');
      } catch {
        // ignore
      }
      testController = null;
      btnTest.disabled = false;
      btnTest.textContent = 'Проверить API';
    }
    modal.classList.add('hidden');
    app.dataset.paused = 'false';
    state.paused = false;
    lastDrawTime = performance.now();
    perfWindowStart = lastDrawTime;
    perfFrames = 0;
    perf.adaptAfter = lastDrawTime + 1500;
    if (state.mode === 'manual') {
      setStatus('Ручной режим', 'manual');
    } else if (!goals.length) {
      setStatus('Цель не задана — поставьте цель', 'idle');
    } else {
      state.nextDecisionAt = 0;
      state.rateLimitedUntil = 0;
      state.backoffMs = 8000;
      state.transientBackoffMs = 5000;
      state.waitLabel = 'API 429: лимит';
      state.conservative = false;
      state.visionFallbackNoticed = false;
      state.autoModelTried = false;
      state.telemetryMode = false;
      state.visionBlockedUntil = 0;
      state.visionRetryDelayMs = 30000;
      state.telemetryNoticeShown = false;
      setStatus('ИИ: думает…', 'thinking');
    }
    state.lastError = '';
  }

  function setTestResult(text, tone = '') {
    testResult.textContent = text;
    testResult.className = `test-result ${tone}`.trim();
  }

  // ---------------------------------------------------------------- placement/tap
  const raycaster = new THREE.Raycaster();
  const pointerNdc = new THREE.Vector2();
  const groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  const groundHit = new THREE.Vector3();

  function activeCamera() {
    return state.camera === 'pov' ? povMainCam : observerCam;
  }

  function screenToGround(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointerNdc, activeCamera());
    const hit = raycaster.ray.intersectPlane(groundPlane, groundHit);
    if (!hit) return null;
    if (Math.hypot(hit.x, hit.z) > ARENA_RADIUS - 0.9) return null;
    return { x: hit.x, z: hit.z };
  }

  function pickDeletable(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointerNdc, activeCamera());
    const targets = [];
    for (const o of obstacles) targets.push(o.group);
    for (const g of goals) targets.push(g.group);
    const hits = raycaster.intersectObjects(targets, true);
    if (!hits.length) return null;
    let obj = hits[0].object;
    while (obj && !obj.userData?.kind) obj = obj.parent;
    if (!obj?.userData?.kind) return null;
    return { kind: obj.userData.kind, id: obj.userData.id };
  }

  function pickObstacle(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointerNdc, activeCamera());
    const targets = obstacles.map((o) => o.group);
    const hits = raycaster.intersectObjects(targets, true);
    if (!hits.length) return null;
    let obj = hits[0].object;
    while (obj && !obj.userData?.kind) obj = obj.parent;
    if (!obj?.userData?.kind || obj.userData.kind !== 'obstacle') return null;
    return obstacles.find((o) => o.id === obj.userData.id) || null;
  }

  const TOOL_HINTS = {
    view: '1 палец — вращение · 2 пальца — зум и поворот',
    object: 'Тапните по полу, чтобы поставить объект',
    goal: 'Тапните по полу, чтобы поставить цель',
    delete: 'Тапните по объекту или цели, чтобы удалить',
  };

  function updateObjectHint() {
    const type = state.objectType;
    showHint(`Тап по полу: ${OBJECT_NAMES[type]} · тап по ящику/стене — размер`, 0);
  }

  function setObjectType(type) {
    if (!OBJECT_NAMES[type]) return;
    state.objectType = type;
    objectButtons.forEach((btn) => btn.classList.toggle('active', btn.dataset.object === type));
    if (state.tool === 'object') updateObjectHint();
  }

  function setTool(tool) {
    if (tool === 'clear') {
      clearAll();
      return;
    }
    state.tool = tool;
    app.dataset.tool = tool;
    if (tool !== 'object') deselectCrate();
    document.querySelectorAll('.tool[data-tool]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tool === tool);
    });
    if (tool === 'object') {
      updateObjectHint();
    } else {
      showHint(TOOL_HINTS[tool] || '', tool === 'view' ? 4500 : 0);
    }
  }

  function clearAll() {
    if (!obstacles.length && !goals.length) {
      showToast('Сцена уже пуста', 'info');
      return;
    }
    if (!window.confirm('Удалить все объекты и цели?')) return;
    for (const o of obstacles) {
      scene.remove(o.group);
      disposeObject3D(o.group);
    }
    obstacles.length = 0;
    deselectCrate();
    syncObstacles();
    for (const g of goals) {
      scene.remove(g.group);
      disposeObject3D(g.group);
    }
    goals.length = 0;
    if (state.mode === 'ai') {
      cancelAI();
      state.actionQueue.length = 0;
      state.nextDecisionAt = 0;
      setStatus('Цель не задана — поставьте цель', 'idle');
      showThought('');
    }
    updateGoalUI(true);
    showToast('Сцена очищена', 'info');
  }

  function handleTap(clientX, clientY) {
    if (state.paused) return;
    if (state.tool === 'view') return;

    if (state.tool === 'delete') {
      const hit = pickDeletable(clientX, clientY);
      if (!hit) {
        showToast('Тапните по объекту или цели', 'info');
        return;
      }
      if (hit.kind === 'obstacle') {
        if (removeObstacle(hit.id)) showToast('Объект удалён', 'info');
      } else if (hit.kind === 'goal') {
        if (removeGoal(hit.id)) showToast('Цель удалена', 'info');
      }
      return;
    }

    if (state.tool === 'object') {
      const hit = pickObstacle(clientX, clientY);
      if (hit) {
        if (RESIZE_LIMITS[hit.type]) {
          selectCrate(hit);
        } else {
          showToast('Менять размер можно только у ящика и стены', 'info');
        }
        return;
      }
    }

    const p = screenToGround(clientX, clientY);
    if (!p) {
      showToast('Тапните по полу внутри арены', 'warn');
      return;
    }

    if (state.tool === 'object') {
      deselectCrate();
      const type = state.objectType;
      const def = OBSTACLE_DEFS[type];
      if (!def) return;
      if (isNearRobot(type, p.x, p.z, def)) {
        showToast('Слишком близко к роботу', 'warn');
        return;
      }
      if (overlapsExisting(type, p.x, p.z, def)) {
        showToast('Здесь уже есть объект', 'warn');
        return;
      }
      if (goals.some((g) => Math.hypot(g.x - p.x, g.z - p.z) < 1.25)) {
        showToast('Слишком близко к цели', 'warn');
        return;
      }
      if (addObstacle(type, p.x, p.z)) {
        showToast(`Поставлен объект: ${OBJECT_NAMES[type]}`, 'info');
        updateObjectHint();
      }
      return;
    }

    if (state.tool === 'goal') {
      if (Math.hypot(p.x - core.x, p.z - core.z) < 1.2) {
        showToast('Слишком близко к роботу', 'warn');
        return;
      }
      if (goals.some((g) => Math.hypot(g.x - p.x, g.z - p.z) < 1.6)) {
        showToast('Слишком близко к другой цели', 'warn');
        return;
      }
      if (pointBlockedByObstacle(p.x, p.z, 0.75)) {
        showToast('Цель внутри препятствия', 'warn');
        return;
      }
      addGoal(p.x, p.z);
      showHint(TOOL_HINTS.goal, 0);
    }
  }

  // Тап = короткое касание одним пальцем без смещения. Двухпальцевые жесты игнорируются.
  const activePointers = new Map();
  let tapStart = null;

  canvas.addEventListener('pointerdown', (e) => {
    activePointers.set(e.pointerId, true);
    if (activePointers.size === 1 && e.isPrimary) {
      tapStart = { id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now() };
    } else {
      tapStart = null;
    }
  });

  canvas.addEventListener('pointerup', (e) => {
    const single = activePointers.size === 1;
    activePointers.delete(e.pointerId);
    if (tapStart && single && tapStart.id === e.pointerId) {
      const dist = Math.hypot(e.clientX - tapStart.x, e.clientY - tapStart.y);
      const elapsed = performance.now() - tapStart.t;
      tapStart = null;
      if (dist < 10 && elapsed < 450) handleTap(e.clientX, e.clientY);
    }
  });

  canvas.addEventListener('pointercancel', (e) => {
    activePointers.delete(e.pointerId);
    tapStart = null;
  });

  canvas.addEventListener('contextmenu', (e) => e.preventDefault());

  // ---------------------------------------------------------------- fullscreen
  const rootEl = document.documentElement;
  // В Android-приложении системные панели прячутся нативно (MainActivity).
  const androidFs =
    typeof window.AndroidFullscreen !== 'undefined' && window.AndroidFullscreen ? window.AndroidFullscreen : null;
  const fsSupported = !!androidFs || !!(rootEl.requestFullscreen || rootEl.webkitRequestFullscreen);
  let fsCtaDismissed = false;
  let nativeFull = false;

  function isFullscreen() {
    if (nativeFull) return true;
    return !!(document.fullscreenElement || document.webkitFullscreenElement);
  }

  async function enterFullscreen() {
    if (!fsSupported) return;
    if (androidFs) {
      try {
        androidFs.setFullscreen(true);
      } catch {
        showToast('Не удалось войти в полноэкранный режим', 'warn');
        return;
      }
      nativeFull = true;
    } else {
      try {
        if (rootEl.requestFullscreen) {
          await rootEl.requestFullscreen({ navigationUI: 'hide' });
        } else if (rootEl.webkitRequestFullscreen) {
          rootEl.webkitRequestFullscreen();
        }
      } catch {
        showToast('Не удалось войти в полноэкранный режим', 'warn');
        return;
      }
    }
    // Блокировка ландшафта работает не во всех браузерах — тихо игнорируем.
    try {
      if (screen.orientation && screen.orientation.lock) {
        await screen.orientation.lock('landscape');
      }
    } catch {
      // пользователь может просто повернуть телефон
    }
    updateFullscreenUI();
  }

  async function exitFullscreen() {
    if (androidFs) {
      try {
        androidFs.setFullscreen(false);
      } catch {
        // ignore
      }
      nativeFull = false;
    } else {
      try {
        if (document.exitFullscreen) await document.exitFullscreen();
        else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
      } catch {
        // ignore
      }
    }
    try {
      if (screen.orientation && screen.orientation.unlock) screen.orientation.unlock();
    } catch {
      // ignore
    }
    updateFullscreenUI();
  }

  function toggleFullscreen() {
    if (isFullscreen()) exitFullscreen();
    else enterFullscreen();
  }

  function updateFullscreenUI() {
    if (!fsSupported) {
      btnFullscreen.classList.add('hidden');
      fsCta.classList.add('hidden');
      return;
    }
    const full = isFullscreen();
    btnFullscreen.classList.toggle('active', full);
    btnFullscreen.removeAttribute('title');
    btnFullscreen.setAttribute('aria-label', full ? 'Выйти из полноэкранного режима' : 'Во весь экран');
    btnFullscreen.dataset.full = full ? 'true' : 'false';
    if (full || fsCtaDismissed) fsCta.classList.add('hidden');
    else fsCta.classList.remove('hidden');
  }

  document.addEventListener('fullscreenchange', updateFullscreenUI);
  document.addEventListener('webkitfullscreenchange', updateFullscreenUI);

  // ---------------------------------------------------------------- UI events
  document.querySelectorAll('.mode-switch button').forEach((btn) => {
    btn.addEventListener('click', () => setMode(btn.dataset.mode));
  });

  btnPause.addEventListener('click', openPause);
  btnCloseModal.addEventListener('click', () => closePause());
  btnResume.addEventListener('click', () => closePause());

  modal.addEventListener('click', (e) => {
    // Клик по подложке не закрывает паузу случайно.
    if (e.target === modal) {
      // намеренно ничего не делаем
    }
  });

  btnShowKey.addEventListener('click', () => {
    const show = inApiKey.type === 'password';
    inApiKey.type = show ? 'text' : 'password';
    btnShowKey.dataset.shown = show ? 'true' : 'false';
    btnShowKey.setAttribute('aria-label', show ? 'Скрыть ключ' : 'Показать ключ');
  });

  btnTest.addEventListener('click', async () => {
    const testSettings = readFormRaw();
    if (!testSettings.endpoint) {
      setTestResult('Укажите эндпоинт API', 'error');
      return;
    }
    if (!/^https?:\/\//i.test(testSettings.endpoint)) {
      setTestResult('Укажите полный URL эндпоинта, начиная с http:// или https:// (CORS-прокси включается галочкой ниже)', 'error');
      return;
    }
    if (!testSettings.model) {
      setTestResult('Укажите модель', 'error');
      return;
    }
    if (testController) {
      try {
        testController.abort('cancelled');
      } catch {
        // ignore
      }
    }
    const ac = new AbortController();
    testController = ac;
    const timer = setTimeout(() => {
      try {
        ac.abort('timeout');
      } catch {
        // ignore
      }
    }, 30000);

    btnTest.disabled = true;
    btnTest.textContent = 'Проверяем…';
    setTestResult('1/2: проверяем текстовый запрос…', 'loading');

    try {
      const res = await testConnection(testSettings, ac.signal);
      if (testController !== ac) return;
      setTestResult(`Текст OK (${res.latencyMs} мс) · проверяем Vision…`, 'loading');

      // Маленькая тестовая картинка: оранжевый фон + синий квадрат.
      const tc = document.createElement('canvas');
      tc.width = 64;
      tc.height = 64;
      const tctx = tc.getContext('2d');
      tctx.fillStyle = '#f59e0b';
      tctx.fillRect(0, 0, 64, 64);
      tctx.fillStyle = '#2563eb';
      tctx.fillRect(16, 16, 32, 32);
      const testImage = tc.toDataURL('image/jpeg', 0.7);

      try {
        const vr = await testVision(testSettings, testImage, ac.signal);
        if (testController !== ac) return;
        const reply = vr.reply ? ` («${vr.reply.slice(0, 40)}»)` : '';
        const modeInfo = vr.mode && vr.mode !== 'standard' ? ` · формат ${vr.mode}` : '';
        setTestResult(
          `Текст OK (${res.latencyMs} мс) · Vision OK (${vr.latencyMs} мс)${reply}${modeInfo} · ${vr.model}`,
          'success'
        );
      } catch (verr) {
        if (testController !== ac) return;
        let vmsg;
        if (ac.signal.aborted || verr?.name === 'AbortError') {
          vmsg = ac.signal.reason === 'timeout' ? 'Таймаут 30 с' : 'Отменено';
        } else {
          vmsg = verr?.message || String(verr);
        }
        let hint = 'Похоже, выбранная модель/провайдер не принимает изображения — нужна vision-модель.';
        try {
          const models = await suggestVisionModels(testSettings, ac.signal);
          if (models.length) {
            hint = `Возможные vision-модели на эндпоинте: ${models.slice(0, 5).join(', ')}.`;
            const dl = $('#modelSuggestions');
            if (dl) dl.innerHTML = models.map((m) => `<option value="${String(m).replace(/"/g, '&quot;')}"></option>`).join('');
          }
        } catch {
          // ignore
        }
        setTestResult(`Текст OK (${res.latencyMs} мс), Vision: ${vmsg}. ${hint}`, 'warn');
      }
    } catch (err) {
      if (testController !== ac) return;
      let msg;
      if (ac.signal.aborted || err?.name === 'AbortError') {
        msg = ac.signal.reason === 'timeout' ? 'Таймаут 30 с' : 'Отменено';
      } else {
        msg = err?.message || String(err);
      }
      setTestResult(msg, 'error');
    } finally {
      clearTimeout(timer);
      if (testController === ac) {
        testController = null;
        btnTest.disabled = false;
        btnTest.textContent = 'Проверить API';
      }
    }
  });

  document.querySelectorAll('.tool[data-tool]').forEach((btn) => {
    btn.addEventListener('click', () => setTool(btn.dataset.tool));
  });

  objectButtons.forEach((btn) => {
    btn.addEventListener('click', () => setObjectType(btn.dataset.object));
  });

  btnPov.addEventListener('click', () => {
    setCameraMode(state.camera === 'pov' ? 'orbit' : 'pov');
  });

  btnFullscreen.addEventListener('click', toggleFullscreen);
  btnFsCta.addEventListener('click', enterFullscreen);
  btnFsCtaClose.addEventListener('click', (e) => {
    e.stopPropagation();
    fsCtaDismissed = true;
    updateFullscreenUI();
  });

  sizeX.addEventListener('input', applyCrateSize);
  sizeY.addEventListener('input', applyCrateSize);
  sizeZ.addEventListener('input', applyCrateSize);
  btnResizeClose.addEventListener('click', deselectCrate);

  inApiKey.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      closePause();
    }
  });

  // ---------------------------------------------------------------- resize
  function applyRenderScale() {
    const base = Math.min(window.devicePixelRatio || 1, 1);
    renderer.setPixelRatio(base * perf.renderScale);
    renderer.setSize(window.innerWidth, window.innerHeight, false);
  }

  function onResize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    observerCam.aspect = w / h;
    observerCam.updateProjectionMatrix();
    povMainCam.aspect = w / h;
    povMainCam.updateProjectionMatrix();
    applyRenderScale();
  }
  window.addEventListener('resize', onResize);
  window.addEventListener('orientationchange', () => setTimeout(onResize, 180));

  // ---------------------------------------------------------------- initial scene
  core.reset(0, 0, 0);
  const INITIAL_OBSTACLES = [
    ['crate', 2.2, -3.0, 0.35],
    ['barrel', -2.2, -5.0, 0],
    ['cone', 0.0, -6.6, 0],
    ['crate', 4.8, -8.0, 0.8],
    ['barrel', -4.6, -9.0, 0],
  ];
  for (const [type, x, z, rot] of INITIAL_OBSTACLES) {
    addObstacle(type, x, z, { silent: true, rotation: rot });
  }
  addGoal(2.0, -12.5, { silent: true });

  // Начальный режим: ИИ — если уже есть сохранённый ключ или локальный эндпоинт.
  const hasSaved = hasStoredSettings();
  const localEndpoint = /localhost|127\.0\.0\.1|0\.0\.0\.0|192\.168\.|10\./i.test(settings.endpoint);
  const startMode = hasSaved && (settings.apiKey || localEndpoint) ? 'ai' : 'manual';
  state.mode = startMode;
  updateModeUI();
  if (startMode === 'ai') {
    setStatus('ИИ: думает…', 'thinking');
  } else {
    setStatus('Ручной режим', 'manual');
  }

  showHint('1 палец — вращение · 2 — масштаб', 5000);
  syncObstacles();
  updateGoalUI(true);
  updatePovCameras();
  updateFullscreenUI();

  // ---------------------------------------------------------------- animation loop
  let lastDrawTime = performance.now();
  let perfWindowStart = lastDrawTime;
  let perfFrames = 0;
  perf.adaptAfter = lastDrawTime + 2500;

  function animate() {
    requestAnimationFrame(animate);
    const now = performance.now();
    // На паузе (открыты настройки) вообще не тратим GPU на рендер сцены.
    if (state.paused) {
      lastDrawTime = now;
      perfWindowStart = now;
      perfFrames = 0;
      return;
    }
    // Жёсткий лимит 30 FPS: на 60/90/120 Гц рендерим не чаще ~30 раз в секунду.
    if (now - lastDrawTime < perf.frameInterval - 1.5) return;

    let dt = (now - lastDrawTime) / 1000;
    lastDrawTime = now;
    if (!Number.isFinite(dt) || dt < 0) dt = 0;
    dt = Math.min(dt, 0.05);

    // Адаптивное разрешение без частых resize: снижаем масштаб только при
    // устойчивой просадке (2 окна подряд), обратно не повышаем — это убирает микролаги.
    perfFrames++;
    const winElapsed = now - perfWindowStart;
    if (winElapsed >= 1200 && now >= perf.adaptAfter) {
      const fps = (perfFrames * 1000) / winElapsed;
      perf.fps = fps;
      if (fps < 26.5 && perf.renderScale > perf.minScale) {
        perf.lowWindows++;
        if (perf.lowWindows >= 2) {
          perf.renderScale = Math.max(perf.minScale, perf.renderScale - 0.1);
          perf.lowWindows = 0;
          applyRenderScale();
          perf.adaptAfter = now + 2500;
        }
      } else {
        perf.lowWindows = 0;
      }
      perfWindowStart = now;
      perfFrames = 0;
    }

    // 1. Управление и физика (WASM).
    if (core.ready && !state.paused) {
      let input = { throttle: 0, turn: 0 };
      if (state.mode === 'manual') {
        input = getManualInput();
      } else {
        input = updateAI(dt);
      }

      // Список блокирующих препятствий зависит от текущей высоты опоры.
      updateBlockingObstacles();

      const oldX = core.x;
      const oldZ = core.z;
      core.step(input.throttle, input.turn, dt);
      const dx = core.x - oldX;
      const dz = core.z - oldZ;

      // Пересчитываем опору под машинкой: можно подняться максимум на 0.45 м за ступеньку.
      const newSupport = computeSupportHeight(core.x, core.z, supportY);
      if (newSupport !== supportY) {
        supportY = newSupport;
        updateBlockingObstacles();
      }

      if (dx !== 0 || dz !== 0) {
        observerCam.position.x += dx;
        observerCam.position.z += dz;
        controls.target.x += dx;
        controls.target.z += dz;
      }

      // 4WD: все колёса крутятся, передние поворачиваются по рулю.
      const wheelSpin = (-input.throttle * SPEED * dt) / robotParts.wheelRadius;
      for (const w of robotParts.wheelGroups) {
        w.spin.rotation.x += wheelSpin;
      }

      checkGoals();
    }

    // Руль визуально поворачивается даже на месте/на паузе.
    for (const pivot of robotParts.frontWheels) {
      pivot.rotation.y = -core.steer;
    }

    // 2. Карабканье по ступенькам: плавно поднимаем/опускаем машинку к высоте опоры.
    const prevRobotY = robotY;
    robotY += (supportY - robotY) * (1 - Math.exp(-16 * dt));
    if (Math.abs(supportY - robotY) < 0.002) robotY = supportY;
    const elevDelta = robotY - prevRobotY;
    if (elevDelta !== 0) {
      observerCam.position.y += elevDelta;
      controls.target.y += elevDelta;
    }

    // Трансформация машинки.
    robotGroup.position.set(core.x, robotY, core.z);
    robotGroup.rotation.y = core.yaw;

    // 3. Камера наблюдателя (следует за машинкой).
    if (state.camera === 'orbit') {
      controls.update();
    }

    // 4. Визуальные эффекты и «настроение» машинки.
    const wobble = state.aiBusy ? 7 : 3;
    const eyeHex = state.mode === 'manual' ? 0xffb020 : state.aiBusy ? 0xa78bfa : 0x22d3ee;
    robotParts.eyeMat.color.setHex(eyeHex);
    robotParts.eyeMat.emissive.setHex(eyeHex);
    robotParts.eyeMat.emissiveIntensity = 1.9 + Math.sin(now * 0.001 * wobble) * 0.55;
    robotParts.antennaTip.material.emissiveIntensity = 1.6 + 0.8 * Math.sin(now * 0.006);

    const tSec = now / 1000;
    goals.forEach((g, i) => {
      const active = i === 0;
      const pulse = 0.5 + 0.5 * Math.sin(tSec * 4 + i * 0.7);
      if (active) {
        g.beamMat.opacity = 0.32 + 0.18 * pulse;
        g.ringMat.emissiveIntensity = 1.5 + 1.3 * pulse;
        g.diamondMat.emissiveIntensity = 2.0 + 1.4 * pulse;
        g.ring.scale.setScalar(1 + 0.08 * pulse);
        g.diamond.rotation.y = tSec * 1.8;
        g.diamond.position.y = 2.2 + Math.sin(tSec * 2.2) * 0.12;
        g.discMat.opacity = 0.2;
      } else {
        g.beamMat.opacity = 0.13;
        g.ringMat.emissiveIntensity = 0.85;
        g.diamondMat.emissiveIntensity = 0.8;
        g.ring.scale.setScalar(1);
        g.diamond.rotation.y = tSec * 0.6;
        g.diamond.position.y = 2.2 + Math.sin(tSec * 1.2 + i) * 0.06;
        g.discMat.opacity = 0.09;
      }
    });

    for (let i = effects.length - 1; i >= 0; i--) {
      const e = effects[i];
      e.age += dt;
      const p = Math.min(1, e.age / e.life);
      e.mesh.scale.setScalar(1 + p * 4.8);
      e.mat.opacity = (1 - p) * 0.9;
      if (p >= 1) {
        scene.remove(e.mesh);
        e.mesh.geometry.dispose();
        e.mat.dispose();
        effects.splice(i, 1);
      }
    }

    // 5. POV-превью и сырой буфер кадров для ИИ (низкая частота).
    if (core.ready) {
      updatePovCameras();
      const previewInterval =
        perf.renderScale < 0.62 ? 650 : perf.renderScale <= 0.82 ? 500 : 350;
      if (now - lastPovRender >= previewInterval) {
        lastPovRender = now;
        renderPovFrame();
      }
      updateWasmBadge(now);
    }

    // 6. Основной рендер.
    if (state.camera === 'pov' && core.ready) {
      robotGroup.visible = false;
      renderer.render(scene, povMainCam);
      robotGroup.visible = true;
    } else {
      renderer.render(scene, observerCam);
    }

    // 7. Периодическое обновление HUD.
    if (now - lastGoalUi >= 250) updateGoalUI(true);
  }

  // Если приложение свернули — не тратим запросы; при возврате продолжим.
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      cancelAI();
      state.actionQueue.length = 0;
    } else {
      state.nextDecisionAt = 0;
      lastDrawTime = performance.now();
      perfWindowStart = lastDrawTime;
      perfFrames = 0;
    }
  });

  requestAnimationFrame(animate);
}

boot().catch((err) => {
  console.error('[RoboVision] Ошибка запуска:', err);
  const el = document.createElement('pre');
  el.style.cssText = 'position:fixed;inset:0;z-index:999;padding:24px;background:#0b1220;color:#fca5a5;white-space:pre-wrap;overflow:auto;font:14px/1.5 monospace;';
  el.textContent = `Не удалось запустить RoboVision:\n${err?.stack || err}`;
  document.body.appendChild(el);
});

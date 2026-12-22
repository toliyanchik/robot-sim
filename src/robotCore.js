import wasmUrl from './wasm/robot_core.wasm?url';

export const POV_W = 224;
export const POV_H = 126;
export const ARENA_RADIUS = 17.5;
export const ROBOT_RADIUS = 0.6;
export const MAX_OBSTACLES = 96;

const MAX_OBS = MAX_OBSTACLES;
const TWO_PI = Math.PI * 2;

function makeSrgbLut() {
  const lut = new Uint8Array(256);
  for (let i = 0; i < 256; i++) {
    const c = i / 255;
    const s = c <= 0.0031308 ? 12.92 * c : 1.055 * Math.pow(c, 1 / 2.4) - 0.055;
    lut[i] = Math.max(0, Math.min(255, Math.round(s * 255)));
  }
  return lut;
}

/**
 * Обёртка над WASM-ядром (с JS fallback).
 * WASM: кинематика + коллизии + 8 лучей + флип/sRGB POV-кадра.
 */
export class RobotCore {
  constructor() {
    this.ready = false;
    this.useWasm = false;
    this.x = 0;
    this.z = 0;
    this.yaw = 0;
    this.steer = 0;
    this.obstacleCount = 0;
    this.obstacles = [];
    this.rayCount = 8;
    this.timing = { totalMs: 0, calls: 0, lastMs: 0 };
    this.srgbLut = makeSrgbLut();
  }

  async init() {
    try {
      const res = await fetch(wasmUrl);
      if (!res.ok) throw new Error(`WASM HTTP ${res.status}`);
      let instance;
      try {
        const cloned = res.clone();
        const result = await WebAssembly.instantiateStreaming(cloned, {});
        instance = result.instance;
      } catch {
        const buffer = await res.arrayBuffer();
        const result = await WebAssembly.instantiate(buffer, {});
        instance = result.instance;
      }
      this._setupWasm(instance);
      this.useWasm = true;
    } catch (err) {
      console.warn('[RoboVision] WASM недоступен, включён JS fallback:', err);
      this.useWasm = false;
      this._setupFallback();
    }
    this.ready = true;
    return this;
  }

  _setupWasm(instance) {
    const ex = instance.exports;
    this.wasm = ex;
    const imagePtr = ex.image_ptr();
    const imageCap = ex.image_capacity();
    const scratchBase = (imagePtr + imageCap + 15) & ~15;
    const needed = scratchBase + 64 + MAX_OBS * 12 + 128;
    if (needed > ex.memory.buffer.byteLength) {
      const pages = Math.ceil((needed - ex.memory.buffer.byteLength) / 65536);
      ex.memory.grow(pages);
    }
    const buffer = ex.memory.buffer;
    this.statePtr = scratchBase;
    this.obsPtr = scratchBase + 64;
    this.raysPtr = this.obsPtr + MAX_OBS * 12;
    this.stateView = new Float32Array(buffer, this.statePtr, 4);
    this.obsView = new Float32Array(buffer, this.obsPtr, MAX_OBS * 3);
    this.raysView = new Float32Array(buffer, this.raysPtr, 8);
    this.imagePtr = imagePtr;
    this.pixelBuffer = new Uint8Array(buffer, imagePtr, POV_W * POV_H * 4);
    this.pixelClamped = new Uint8ClampedArray(buffer, imagePtr, POV_W * POV_H * 4);
    this.imageData = new ImageData(this.pixelClamped, POV_W, POV_H);
  }

  _setupFallback() {
    this.jsPixels = new Uint8Array(POV_W * POV_H * 4);
    this.pixelBuffer = this.jsPixels;
    this.imageData = new ImageData(new Uint8ClampedArray(POV_W * POV_H * 4), POV_W, POV_H);
    this.obsFlat = new Float32Array(MAX_OBS * 3);
    this.raysJs = new Float32Array(8);
  }

  reset(x = 0, z = 0, yaw = 0) {
    this.x = x;
    this.z = z;
    this.yaw = yaw;
    this.steer = 0;
    if (this.useWasm) {
      this.stateView[0] = x;
      this.stateView[1] = z;
      this.stateView[2] = yaw;
      this.stateView[3] = 0;
    }
  }

  setObstacles(list) {
    const n = Math.min(list.length, MAX_OBS);
    this.obstacleCount = n;
    this.obstacles = list;
    if (this.useWasm) {
      for (let i = 0; i < n; i++) {
        const o = list[i];
        this.obsView[i * 3] = o.x;
        this.obsView[i * 3 + 1] = o.z;
        this.obsView[i * 3 + 2] = o.r;
      }
    } else {
      for (let i = 0; i < n; i++) {
        const o = list[i];
        this.obsFlat[i * 3] = o.x;
        this.obsFlat[i * 3 + 1] = o.z;
        this.obsFlat[i * 3 + 2] = o.r;
      }
    }
  }

  _record(ms) {
    this.timing.totalMs += ms;
    this.timing.calls += 1;
    this.timing.lastMs = ms;
  }

  step(throttle, turn, dt) {
    if (!Number.isFinite(dt)) dt = 0;
    dt = Math.max(0, Math.min(0.05, dt));
    throttle = Math.max(-1, Math.min(1, throttle || 0));
    turn = Math.max(-1, Math.min(1, turn || 0));

    const t0 = nowMs();
    if (this.useWasm) {
      const sv = this.stateView;
      sv[0] = this.x;
      sv[1] = this.z;
      sv[2] = this.yaw;
      sv[3] = this.steer;
      this.wasm.sim_step(this.statePtr, throttle, turn, dt, this.obsPtr, this.obstacleCount, ARENA_RADIUS, ROBOT_RADIUS);
      this.x = sv[0];
      this.z = sv[1];
      this.yaw = sv[2];
      this.steer = sv[3];
    } else {
      this._stepJs(throttle, turn, dt);
    }
    this._record(nowMs() - t0);
  }

  _stepJs(throttle, turn, dt) {
    let x = this.x;
    let z = this.z;
    let yaw = this.yaw;
    let steer = this.steer;
    const speed = 3.0;
    const maxSteer = 0.55;
    const steerRate = 6.0;
    const wheelbase = 0.82;

    const targetSteer = turn * maxSteer;
    const maxDelta = steerRate * dt;
    let delta = targetSteer - steer;
    if (delta > maxDelta) delta = maxDelta;
    if (delta < -maxDelta) delta = -maxDelta;
    steer = Math.max(-maxSteer, Math.min(maxSteer, steer + delta));

    let v = throttle * speed;
    if (v < 0) v *= 0.65;
    x += -Math.sin(yaw) * v * dt;
    z += -Math.cos(yaw) * v * dt;
    if (steer !== 0 && v !== 0) {
      yaw -= (v / wheelbase) * Math.tan(steer) * dt;
    }
    const obs = this.obsFlat;
    for (let pass = 0; pass < 2; pass++) {
      for (let i = 0; i < this.obstacleCount; i++) {
        const ox = obs[i * 3];
        const oz = obs[i * 3 + 1];
        const rr = obs[i * 3 + 2] + ROBOT_RADIUS;
        let dx = x - ox;
        let dz = z - oz;
        const d2 = dx * dx + dz * dz;
        if (d2 < rr * rr) {
          let d = Math.sqrt(d2);
          if (d < 1e-4) {
            dx = 1;
            dz = 0;
            d = 1;
          }
          const push = rr - d;
          x += (dx / d) * push;
          z += (dz / d) * push;
        }
      }
      const lim = Math.max(0, ARENA_RADIUS - ROBOT_RADIUS);
      const d2c = x * x + z * z;
      if (d2c > lim * lim) {
        const d = Math.sqrt(d2c);
        if (d > 1e-4) {
          x = (x / d) * lim;
          z = (z / d) * lim;
        }
      }
    }
    while (yaw > Math.PI) yaw -= TWO_PI;
    while (yaw < -Math.PI) yaw += TWO_PI;
    this.x = x;
    this.z = z;
    this.yaw = yaw;
    this.steer = steer;
  }

  /** 8 лучей: [-135, -90, -45, 0, 45, 90, 135, 180]° (0° — вперёд, + — вправо). */
  sense(maxRange = 20) {
    if (this.useWasm) {
      const sv = this.stateView;
      sv[0] = this.x;
      sv[1] = this.z;
      sv[2] = this.yaw;
      this.wasm.sense_rays(this.statePtr, this.obsPtr, this.obstacleCount, ARENA_RADIUS, maxRange, this.raysPtr, 8);
      return Array.from(this.raysView);
    }
    return this._senseJs(maxRange);
  }

  _senseJs(maxRange) {
    const out = this.raysJs;
    const x = this.x;
    const z = this.z;
    const yaw = this.yaw;
    const sy = Math.sin(yaw);
    const cy = Math.cos(yaw);
    const obs = this.obsFlat;
    const deg2rad = Math.PI / 180;
    for (let k = 0; k < 8; k++) {
      const a = (-135 + k * 45) * deg2rad;
      const sa = Math.sin(a);
      const ca = Math.cos(a);
      const lx = sa;
      const lz = -ca;
      const dx = lx * cy + lz * sy;
      const dz = -lx * sy + lz * cy;
      let best = maxRange;
      for (let i = 0; i < this.obstacleCount; i++) {
        const ox = x - obs[i * 3];
        const oz = z - obs[i * 3 + 1];
        const r = obs[i * 3 + 2];
        const c = ox * ox + oz * oz - r * r;
        if (c < 0) {
          best = 0;
          break;
        }
        const b = ox * dx + oz * dz;
        const disc = b * b - c;
        if (disc >= 0) {
          const t = -b - Math.sqrt(disc);
          if (t >= 0 && t < best) best = t;
        }
      }
      const b2 = x * dx + z * dz;
      const c2 = x * x + z * z - ARENA_RADIUS * ARENA_RADIUS;
      const disc2 = b2 * b2 - c2;
      if (disc2 >= 0) {
        const t2 = -b2 + Math.sqrt(disc2);
        if (t2 >= 0 && t2 < best) best = t2;
      }
      out[k] = best;
    }
    return Array.from(out);
  }

  /** Буфер, в который WebGLRenderer.readRenderTargetPixels пишет кадр (RGBA, bottom-up). */
  getPixelBuffer() {
    return this.pixelBuffer;
  }

  /** Флип + linear->sRGB на месте (WASM: prepare_pov). */
  preparePov() {
    const t0 = nowMs();
    if (this.useWasm) {
      this.wasm.prepare_pov(this.imagePtr, POV_W, POV_H);
    } else {
      const px = this.jsPixels;
      const row = POV_W * 4;
      for (let y = 0; y < POV_H / 2; y++) {
        const a = y * row;
        const b = (POV_H - 1 - y) * row;
        for (let i = 0; i < row; i++) {
          const t = px[a + i];
          px[a + i] = px[b + i];
          px[b + i] = t;
        }
      }
      const lut = this.srgbLut;
      for (let i = 0; i < px.length; i++) px[i] = lut[px[i]];
    }
    this._record(nowMs() - t0);
  }

  getImageData() {
    if (this.useWasm) return this.imageData;
    const target = this.imageData.data;
    const src = this.jsPixels;
    for (let i = 0; i < src.length; i++) target[i] = src[i];
    return this.imageData;
  }

  /** Среднее время ядра в мс и сброс счётчиков. */
  takeTiming() {
    const t = this.timing;
    const avg = t.calls ? t.totalMs / t.calls : 0;
    const result = { avgMs: avg, calls: t.calls, lastMs: t.lastMs };
    t.totalMs = 0;
    t.calls = 0;
    return result;
  }
}

function nowMs() {
  return typeof performance !== 'undefined' ? performance.now() : Date.now();
}

/*
 * RoboVision WASM core
 * --------------------
 * Горячий контур симуляции: кинематика/коллизии робота, сенсоры (8 лучей),
 * вертикальный флип и гамма-коррекция linear -> sRGB для POV-кадров.
 * Компилируется без libc/libm: все trig-функции приближённые (Bhaskara I),
 * sqrt — нативная инструкция WebAssembly f32.sqrt.
 */
#include <stdint.h>

#include "srgb_lut.inc"

#define PI_F 3.14159265358979323846f
#define TWO_PI_F 6.28318530717958647692f
#define POV_BUFFER_BYTES (384 * 216 * 4)

static uint8_t g_pov_pixels[POV_BUFFER_BYTES];

__attribute__((export_name("image_ptr")))
uint8_t *image_ptr(void) {
    return g_pov_pixels;
}

__attribute__((export_name("image_capacity")))
int image_capacity(void) {
    return POV_BUFFER_BYTES;
}

static float fast_sin(float x) {
    if (x > PI_F) x -= TWO_PI_F * (float)(int)((x + PI_F) / TWO_PI_F);
    if (x < -PI_F) x += TWO_PI_F * (float)(int)((-x + PI_F) / TWO_PI_F);
    float sign = 1.0f;
    if (x < 0.0f) {
        x = -x;
        sign = -1.0f;
    }
    // Bhaskara I: sin(x) ~= 16x(pi-x) / (5pi^2 - 4x(pi-x)), x in [0, pi]
    float p = PI_F - x;
    float num = 16.0f * x * p;
    float den = 5.0f * PI_F * PI_F - 4.0f * x * p;
    return sign * (num / den);
}

static float fast_cos(float x) {
    return fast_sin(x + PI_F * 0.5f);
}

/*
 * state: [x, z, yaw, steer] (float), modified in place.
 * Полноприводная машинка: throttle: -1..1 (вперёд +), turn: -1..1 (руль вправо +).
 * Передние колёса поворачиваются, задние/передние вращаются; разворот на месте невозможен.
 * obstacles: [x, z, radius] * obs_count.
 */
__attribute__((export_name("sim_step")))
void sim_step(float *state, float throttle, float turn, float dt,
              const float *obs, int obs_count, float arena_radius, float robot_radius) {
    float x = state[0];
    float z = state[1];
    float yaw = state[2];
    float steer = state[3];

    if (throttle > 1.0f) throttle = 1.0f;
    if (throttle < -1.0f) throttle = -1.0f;
    if (turn > 1.0f) turn = 1.0f;
    if (turn < -1.0f) turn = -1.0f;
    if (dt < 0.0f) dt = 0.0f;
    if (dt > 0.05f) dt = 0.05f;

    const float speed = 3.0f;
    const float reverse_factor = 0.65f;
    const float max_steer = 0.55f;   // ~31 градус
    const float steer_rate = 6.0f;   // рад/с
    const float wheelbase = 0.82f;   // м

    // Плавный поворот передних колёс к целевому углу.
    float target_steer = turn * max_steer;
    float max_delta = steer_rate * dt;
    float delta = target_steer - steer;
    if (delta > max_delta) delta = max_delta;
    if (delta < -max_delta) delta = -max_delta;
    steer += delta;
    if (steer > max_steer) steer = max_steer;
    if (steer < -max_steer) steer = -max_steer;

    float v = throttle * speed;
    if (v < 0.0f) v *= reverse_factor;

    // Движение по курсу; yaw уменьшается при повороте вправо (steer > 0, v > 0).
    x += -fast_sin(yaw) * v * dt;
    z += -fast_cos(yaw) * v * dt;

    if (steer != 0.0f && v != 0.0f) {
        float sy = fast_sin(steer);
        float cy = fast_cos(steer);
        if (cy < 0.2f) cy = 0.2f;
        float tan_steer = sy / cy;
        yaw -= (v / wheelbase) * tan_steer * dt;
    }

    // Два прохода: препятствия <-> граница арены.
    for (int pass = 0; pass < 2; pass++) {
        for (int i = 0; i < obs_count; i++) {
            float ox = obs[i * 3 + 0];
            float oz = obs[i * 3 + 1];
            float rr = obs[i * 3 + 2] + robot_radius;
            float dx = x - ox;
            float dz = z - oz;
            float d2 = dx * dx + dz * dz;
            if (d2 < rr * rr) {
                float d = __builtin_sqrtf(d2);
                if (d < 1e-4f) {
                    dx = 1.0f;
                    dz = 0.0f;
                    d = 1.0f;
                }
                float push = rr - d;
                x += (dx / d) * push;
                z += (dz / d) * push;
            }
        }
        float lim = arena_radius - robot_radius;
        if (lim < 0.0f) lim = 0.0f;
        float d2c = x * x + z * z;
        if (d2c > lim * lim) {
            float d = __builtin_sqrtf(d2c);
            if (d > 1e-4f) {
                x = x / d * lim;
                z = z / d * lim;
            }
        }
    }

    while (yaw > PI_F) yaw -= TWO_PI_F;
    while (yaw < -PI_F) yaw += TWO_PI_F;

    state[0] = x;
    state[1] = z;
    state[2] = yaw;
    state[3] = steer;
}

/*
 * 8 лучей: углы относительно носа [-135, -90, -45, 0, 45, 90, 135, 180]°
 * (положительный угол — вправо). out[k] = расстояние до ближайшего препятствия
 * или границы арены, либо max_range.
 */
__attribute__((export_name("sense_rays")))
void sense_rays(const float *state, const float *obs, int obs_count,
                float arena_radius, float max_range, float *out, int ray_count) {
    float x = state[0];
    float z = state[1];
    float yaw = state[2];
    float sy = fast_sin(yaw);
    float cy = fast_cos(yaw);
    float deg2rad = PI_F / 180.0f;

    for (int k = 0; k < ray_count; k++) {
        float angle = (ray_count == 8)
            ? (float)(-135 + k * 45) * deg2rad
            : (-PI_F + (TWO_PI_F * (float)k) / (float)ray_count);

        // Локальные оси: forward = (0,-1), right = (1,0).
        float sa = fast_sin(angle);
        float ca = fast_cos(angle);
        float lx = sa;
        float lz = -ca;
        // Поворот на yaw.
        float dx = lx * cy + lz * sy;
        float dz = -lx * sy + lz * cy;

        float best = max_range;

        for (int i = 0; i < obs_count; i++) {
            float ox = x - obs[i * 3 + 0];
            float oz = z - obs[i * 3 + 1];
            float r = obs[i * 3 + 2];
            float c = ox * ox + oz * oz - r * r;
            if (c < 0.0f) {
                best = 0.0f;
                break;
            }
            float b = ox * dx + oz * dz;
            float disc = b * b - c;
            if (disc >= 0.0f) {
                float t = -b - __builtin_sqrtf(disc);
                if (t >= 0.0f && t < best) best = t;
            }
        }

        // Выход из круглой арены.
        float b2 = x * dx + z * dz;
        float c2 = x * x + z * z - arena_radius * arena_radius;
        float disc2 = b2 * b2 - c2;
        if (disc2 >= 0.0f) {
            float t2 = -b2 + __builtin_sqrtf(disc2);
            if (t2 >= 0.0f && t2 < best) best = t2;
        }

        out[k] = best;
    }
}

/*
 * POV-кадр из readRenderTargetPixels приходит снизу вверх в линейном цвете.
 * Флип по вертикали + перевод linear 8-bit -> sRGB (LUT) на месте.
 */
__attribute__((export_name("prepare_pov")))
void prepare_pov(uint8_t *pixels, int width, int height) {
    int row = width * 4;
    for (int y = 0; y < height / 2; y++) {
        uint32_t *a = (uint32_t *)(pixels + y * row);
        uint32_t *b = (uint32_t *)(pixels + (height - 1 - y) * row);
        for (int x = 0; x < width; x++) {
            uint32_t t = a[x];
            a[x] = b[x];
            b[x] = t;
        }
    }
    int total = width * height * 4;
    for (int i = 0; i < total; i++) {
        pixels[i] = SRGB_LUT[pixels[i]];
    }
}

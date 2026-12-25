/**
 * Работа с OpenAI-compatible API: POV-кадры + телеметрия -> JSON-план действий.
 */

export const SYSTEM_PROMPT = `Ты — ИИ-пилот 4WD машинки (передние колёса поворотные) в 3D-симуляции. Получаешь POV-кадры с камеры на крыше и телеметрию; карты сверху нет.

Координаты X/Z в метрах, арена — круг R=17.5 с центром (0,0). heading/пеленг: 0°=−Z, +90°=−X, −90°=+X. Машинка не разворачивается на месте; обычный goto сам рулит дугой вперёд.
Команды JSON:
- {"type":"goto","x":X,"z":Z} — ехать к мировой точке; для обхода стен/препятствий задай 1–4 промежуточные точки и точку цели. reverse:true — только для короткого (≤2.5 м) отъезда задом, когда впереди нет места; не начинай маршрут с reverse/backward.
- {"type":"face","heading":DEG} — повернуться дугой вперёд до курса DEG (без reverse).
- {"type":"forward|backward","ms":N} и {"type":"left|right","ms":N} — короткие доводки 150–2500 мс.
- {"type":"stop","ms":300} — только когда до цели ≤0.95 м или цель не задана.
Сцена: зелёная цель активна; оранжевые ящики, серые стены (по осям X/Z), малиновые бочки, синие конусы; край — граница арены.
Правила:
1. План 2–6 больших команд goto/face на весь путь (10–25 с), сразу движение вперёд к цели, без лишних разворотов назад.
2. Стены и препятствия не тарань: обходи промежуточными goto с запасом ≥1.2 м.
3. Если датчики спереди <1.2 м или предупреждение «упёрся» — не повторяй тот же goto/forward: объедь/коротко отъедь и перестрой маршрут.
4. Ящики «ступенька» (верх ≤ текущая высота +0.45 м) можно переезжать; стены, бочки, конусы, высокие ящики объезжай.
5. Цель достигнута только при ≤0.95 м; не ставь stop дальше 1.1 м; доехал — stop, не уезжай.
6. Не выезжай за край арены; при цели у края объезжай с внутренней стороны.
7. Координаты бери из телеметрии, не выдумывай.
Ответ строго JSON без markdown: {"thought":"кратко по-русски","actions":[{"type":"goto","x":0,"z":-4}]}`;

export const COMPACT_SYSTEM_PROMPT = `Ты управляешь 4WD машинкой в 3D. Координаты X/Z в метрах, арена R=17.5 с центром (0,0). heading и пеленг: 0°=−Z, +90°=−X, −90°=+X. Команды: {"type":"goto","x":X,"z":Z} — ехать к точке (исполнитель сам рулит вперёд дугой; reverse:true только для короткого отъезда ≤2.5 м, не начинай с него); {"type":"face","heading":DEG} — поворот дугой вперёд; forward/backward/left/right + ms (150–2500) для доводки; stop только при цели ≤0.95 м. Строй 2–6 больших команд на 10–25 с. Стены серые, по осям X/Z; обходи их промежуточными goto с запасом ≥1.2 м. Если датчики спереди <1.2 м или предупреждение «упёрся» — не тарань, объедь/отъедь и перестрой маршрут. Доехал до цели — stop, не уезжай. Отвечай строго JSON без markdown: {"thought":"...","actions":[{"type":"goto","x":0,"z":-4},{"type":"goto","x":4,"z":-8}]}`;

const OBSTACLE_LABELS = {
  crate: 'ящик',
  wall: 'стена',
  barrel: 'бочка',
  cone: 'конус',
};

function bearingText(deg) {
  const abs = Math.abs(deg);
  // Та же шкала, что heading/yaw: + угол — влево, − угол — вправо.
  const side = deg >= 0 ? 'слева' : 'справа';
  if (abs <= 18) return 'прямо впереди';
  if (abs <= 65) return `впереди ${side}`;
  if (abs <= 120) return side;
  if (abs <= 162) return `позади ${side}`;
  return 'позади';
}

export function buildUserPrompt({ robot, arenaRadius, goal, extraGoals = 0, obstacles = [], sensors, framesCount = 1, stuck = false }) {
  const lines = [];
  lines.push(
    `РОБОТ: x=${robot.x.toFixed(2)} z=${robot.z.toFixed(2)} yaw=${((robot.yaw * 180) / Math.PI).toFixed(0)}° (0°=−Z, +90°=−X, −90°=+X)` +
      ((robot.y || 0) > 0.02 ? ` высота=${robot.y.toFixed(2)} м` : '') +
      `. Арена R=${arenaRadius}.`
  );
  if (stuck) {
    lines.push('ВНИМАНИЕ: упёрся в препятствие и не двигался. Не повторяй тот же прямой goto/forward — объедь или коротко отъедь и перестрой маршрут.');
  }
  if (goal) {
    lines.push(
      `ЦЕЛЬ: x=${Number(goal.x).toFixed(2)} z=${Number(goal.z).toFixed(2)}; ${goal.distance.toFixed(2)} м, пеленг ${goal.bearingDeg.toFixed(0)}° (${bearingText(goal.bearingDeg)}; шкала как heading), впереди ${goal.ahead.toFixed(2)}, справа ${goal.right.toFixed(2)}.` +
        (extraGoals > 0 ? ` Ещё целей в очереди: ${extraGoals}.` : '')
    );
  } else {
    lines.push('ЦЕЛЬ: не задана — stop.');
  }
  if (sensors && sensors.length >= 8) {
    lines.push(
      `ДАТЧИКИ (м): спереди ${sensors[3].toFixed(1)}, спереди-справа ${sensors[4].toFixed(1)}, справа ${sensors[5].toFixed(1)}, сзади-справа ${sensors[6].toFixed(1)}, сзади ${sensors[7].toFixed(1)}, сзади-слева ${sensors[0].toFixed(1)}, слева ${sensors[1].toFixed(1)}, спереди-слева ${sensors[2].toFixed(1)}.`
    );
  }
  if (obstacles.length) {
    lines.push('ОБЪЕКТЫ (x,z; до края; впереди/справа; высота; статус):');
    for (const o of obstacles) {
      const label = OBSTACLE_LABELS[o.type] || 'препятствие';
      const h = Number(o.height || 0).toFixed(2);
      const pass = o.climbable ? 'ступенька' : 'блок';
      const wall = o.type === 'wall'
        ? ` X[${Number(o.xMin ?? 0).toFixed(1)}..${Number(o.xMax ?? 0).toFixed(1)}] Z[${Number(o.zMin ?? 0).toFixed(1)}..${Number(o.zMax ?? 0).toFixed(1)}]`
        : ` r=${Number(o.r || 0).toFixed(1)}`;
      lines.push(
        `- ${label} (${Number(o.x).toFixed(1)},${Number(o.z).toFixed(1)})${wall} до ${o.distance.toFixed(1)} (${o.ahead.toFixed(1)}/${o.right.toFixed(1)}) h=${h} ${pass}`
      );
    }
  } else {
    lines.push('ОБЪЕКТОВ рядом нет.');
  }
  lines.push(framesCount > 0 ? `POV-кадров: ${framesCount} (старые→новые).` : 'POV-кадры недоступны: ориентируйся по телеметрии.');
  lines.push('Составь план 2–6 больших goto/face на весь путь (10–25 с), начиная движением вперёд к цели; стены обходи промежуточными точками с запасом. Ответ строго JSON {"thought":"...","actions":[...]}.');
  return lines.join('\n');
}

export function buildCompactUserPrompt({ robot, goal, obstacles = [], sensors, framesCount = 1, stuck = false }) {
  const lines = [];
  lines.push(
    `Робот: x=${robot.x.toFixed(1)} z=${robot.z.toFixed(1)} высота=${(robot.y || 0).toFixed(2)} курс=${((robot.yaw * 180) / Math.PI).toFixed(0)}° (0°=−Z, +90°=−X, −90°=+X).`
  );
  if (stuck) {
    lines.push('ВНИМАНИЕ: упёрся в препятствие и не двигался. Не повторяй прямой goto/forward — объедь или коротко отъедь назад и перестрой маршрут.');
  }
  if (goal) {
    lines.push(`Цель: x=${Number(goal.x).toFixed(1)} z=${Number(goal.z).toFixed(1)}, ${goal.distance.toFixed(1)} м, пеленг ${goal.bearingDeg.toFixed(0)}° (${bearingText(goal.bearingDeg)}; шкала как heading: 0°=−Z, +90°=−X, −90°=+X).`);
  } else {
    lines.push('Цель не задана: stop.');
  }
  if (obstacles.length) {
    const list = obstacles.slice(0, 4).map((o) => {
      const label = OBSTACLE_LABELS[o.type] || 'препятствие';
      const tag = o.climbable ? '[ступенька]' : '[блок]';
      const dims = o.type === 'wall'
        ? ` X[${Number(o.xMin ?? 0).toFixed(1)}..${Number(o.xMax ?? 0).toFixed(1)}] Z[${Number(o.zMin ?? 0).toFixed(1)}..${Number(o.zMax ?? 0).toFixed(1)}]`
        : '';
      return `${label} (x=${Number(o.x).toFixed(1)}, z=${Number(o.z).toFixed(1)}, r=${Number(o.r || 0).toFixed(1)}${dims}) ${o.distance.toFixed(1)}м ${tag}`;
    });
    lines.push(`Препятствия: ${list.join('; ')}.`);
  }
  if (sensors && sensors.length >= 8) {
    lines.push(
      `Датчики м: перед ${sensors[3].toFixed(1)}, перед-право ${sensors[4].toFixed(1)}, право ${sensors[5].toFixed(1)}, сзади ${sensors[7].toFixed(1)}, лево ${sensors[1].toFixed(1)}.`
    );
  }
  lines.push(framesCount > 0 ? `POV-кадров: ${framesCount}.` : 'POV-кадры недоступны.');
  lines.push('Строй 2–6 больших команд goto/face на весь путь (10–25 с): начинай движением вперёд, стены обходи промежуточными goto с запасом. Верни JSON: {"thought":"...","actions":[{"type":"goto","x":0,"z":-4}]}');
  return lines.join('\n');
}

export function normalizeEndpoint(endpoint) {
  let e = String(endpoint || '').trim();
  if (!e) return '';
  e = e.replace(/\/+$/, '');
  if (/\/chat\/completions$/i.test(e)) return e;
  try {
    const u = new URL(e);
    if (!u.pathname || u.pathname === '/') e += '/v1';
  } catch {
    // не URL — оставляем как есть, fetch сам сообщит об ошибке
  }
  if (/\/v\d+[a-z0-9]*$/i.test(e)) return `${e}/chat/completions`;
  return `${e}/chat/completions`;
}

function toBase64Url(text) {
  const bytes = new TextEncoder().encode(String(text));
  let bin = '';
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function isStaticHosting() {
  try {
    return /\.github\.io$/i.test(location.hostname) || /\.pages\.dev$/i.test(location.hostname);
  } catch {
    return false;
  }
}

function isNativeApp() {
  try {
    const cap = window.Capacitor;
    if (!cap) return false;
    if (typeof cap.isNativePlatform === 'function') return cap.isNativePlatform();
    if (typeof cap.getPlatform === 'function') return cap.getPlatform() !== 'web';
  } catch {
    // ignore
  }
  return false;
}

/**
 * Если включён CORS-прокси, абсолютный URL запроса кодируется в
 * <proxyBase>/<base64url>. proxyBase по умолчанию /proxy (Go-сервер рядом),
 * но можно указать внешний прокси, например https://host.example/proxy.
 */
function wireUrl(settings, url) {
  // В Android-приложении включён CapacitorHttp: fetch идёт через нативный HTTP
  // и не ограничен CORS, поэтому прокси там не нужен и не используется.
  if (isNativeApp()) return url;
  if (!settings?.useProxy) return url;
  if (!/^https?:\/\//i.test(url)) return url;
  let base = String(settings.proxyBase || '').trim().replace(/\/+$/, '');
  if (!base) base = '/proxy';
  if (base === '/proxy' && isStaticHosting()) {
    throw new Error(
      'CORS-прокси недоступен на GitHub Pages: это статический хостинг без Go-сервера. ' +
        'Выключите CORS-прокси и укажите эндпоинт, который сам разрешает CORS, ' +
        'или укажите URL внешнего прокси в настройках.'
    );
  }
  return `${base}/${toBase64Url(url)}`;
}

function buildHeaders(settings) {
  const headers = { 'Content-Type': 'application/json' };
  const key = String(settings.apiKey || '').trim();
  if (key) headers.Authorization = `Bearer ${key}`;
  return headers;
}

function getNativeCap() {
  try {
    const cap = window.Capacitor;
    if (!cap) return null;
    const native =
      typeof cap.isNativePlatform === 'function'
        ? cap.isNativePlatform()
        : typeof cap.getPlatform === 'function'
          ? cap.getPlatform() !== 'web'
          : false;
    if (!native || typeof cap.nativePromise !== 'function') return null;
    return cap;
  } catch {
    return null;
  }
}

function abortError() {
  const err = new Error('Aborted');
  err.name = 'AbortError';
  return err;
}

function waitWithSignal(promise, signal) {
  if (!signal || typeof signal.addEventListener !== 'function') return promise;
  if (signal.aborted) {
    return Promise.reject(abortError());
  }
  return new Promise((resolve, reject) => {
    let settled = false;
    const onAbort = () => {
      if (settled) return;
      settled = true;
      reject(abortError());
    };
    signal.addEventListener('abort', onAbort);
    promise.then(
      (value) => {
        if (settled) return;
        settled = true;
        if (typeof signal.removeEventListener === 'function') signal.removeEventListener('abort', onAbort);
        resolve(value);
      },
      (err) => {
        if (settled) return;
        settled = true;
        if (typeof signal.removeEventListener === 'function') signal.removeEventListener('abort', onAbort);
        reject(err);
      }
    );
  });
}

function nativeResponseToResponse(nativeRes) {
  const status = Number(nativeRes?.status || 0);
  const rawHeaders = nativeRes?.headers || {};
  const lower = {};
  Object.keys(rawHeaders).forEach((k) => {
    lower[String(k).toLowerCase()] = String(rawHeaders[k] ?? '');
  });
  let data = nativeRes?.data;
  if (data === undefined || data === null) data = '';
  const textValue = typeof data === 'string' ? data : JSON.stringify(data);
  return {
    ok: status >= 200 && status < 300,
    status,
    statusText: '',
    url: nativeRes?.url || '',
    headers: {
      get(name) {
        return lower[String(name || '').toLowerCase()] || '';
      },
    },
    async text() {
      return textValue;
    },
    async json() {
      if (typeof data !== 'string') return data;
      return JSON.parse(textValue);
    },
  };
}

/**
 * В Android-приложении идём напрямую в CapacitorHttp.request (через nativePromise),
 * минуя патч fetch: нет лишних Headers/Request/Response и двойного JSON.stringify,
 * зато работают connectTimeout/readTimeout и путь короче на старом WebView.
 */
async function apiFetch(url, init = {}, signal, options = {}) {
  const cap = getNativeCap();
  if (!cap) return fetch(url, { ...init, signal });
  const method = String(init.method || 'GET').toUpperCase();
  const payload = {
    url,
    method,
    headers: init.headers || {},
    connectTimeout: Number(options.connectTimeout) || 5000,
    readTimeout: Number(options.readTimeout) || 25000,
    responseType: 'text',
  };
  if (init.body !== undefined && init.body !== null) {
    payload.data = init.body;
    payload.dataType = 'json';
  }
  const nativeRes = await waitWithSignal(
    cap.nativePromise('CapacitorHttp', 'request', payload),
    signal
  );
  return nativeResponseToResponse(nativeRes);
}

async function httpError(res) {
  let body = '';
  try {
    body = await res.text();
  } catch {
    // ignore
  }
  let msg = body;
  let code = '';
  let provider = '';
  let upstream = '';
  try {
    const j = JSON.parse(body);
    const e = j?.error || j;
    msg = e?.message || j?.message || body;
    code = e?.code || e?.type || j?.code || '';
    provider = e?.metadata?.provider_name || '';
    const raw = e?.metadata?.raw;
    if (raw) {
      try {
        const r = JSON.parse(raw);
        const inner = r?.error?.message || r?.message;
        if (inner) upstream = String(inner);
      } catch {
        // raw не JSON
      }
    }
    if (e?.title) msg = `${e.title}${msg ? `: ${msg}` : ''}`;
  } catch {
    // not json
  }
  const wasHtml = /<\s*(?:!doctype|html|head|body)\b/i.test(String(body || '')) || /text\/html/i.test(res.headers.get('content-type') || '');
  msg = String(msg || res.statusText || 'ошибка').replace(/\s+/g, ' ').trim();
  if (wasHtml) msg = '';
  if (upstream && !msg.includes(upstream)) {
    msg += ` (${provider ? `${provider}: ` : ''}${upstream})`;
  }
  msg = msg.slice(0, 420);
  const hint = wasHtml
    ? 'сервер вернул HTML вместо JSON — проверьте URL эндпоинта/прокси (на GitHub Pages локальный /proxy недоступен)'
    : '';
  const err = new Error(`HTTP ${res.status}${msg ? `: ${msg}` : ''}${hint ? ` (${hint})` : ''}`);
  err.status = res.status;
  err.code = String(code || '');
  err.provider = provider;
  err.upstream = upstream;
  const retryAfter = res.headers.get('retry-after');
  if (retryAfter) err.retryAfter = retryAfter;
  return err;
}

function extractContent(data) {
  const choice = data?.choices?.[0];
  let content = choice?.message?.content ?? choice?.text ?? '';
  if (Array.isArray(content)) {
    content = content
      .map((part) => {
        if (typeof part === 'string') return part;
        if (part && typeof part === 'object') return part.text ?? part.content ?? part.output_text ?? '';
        return '';
      })
      .join('\n');
  }
  if (typeof content !== 'string') content = String(content ?? '');
  return content;
}

/**
 * Запрос плана действий у vision-модели.
 * @param {object} settings {endpoint, apiKey, model}
 * @param {string} promptText
 * @param {string[]} frames data-url JPEG (от старых к новым)
 * @param {AbortSignal} signal
 */
function applyCompatParams(body, settings) {
  const model = String(settings.model || '');
  // Nemotron 3.5 Super VL по умолчанию тратит весь max_tokens на reasoning и возвращает пустой content.
  if (/nemotron/i.test(model)) {
    body.reasoning = { enabled: false };
  }
  // DeepSeek Vision: без отключения reasoning модель тратит весь max_tokens на рассуждения
  // и возвращает пустой content. reasoning_effort: "none" даёт чистый JSON за ~1.5 с.
  if (/deepseek/i.test(model) && /(v4|vision|(?:^|[-_/])vl(?:[-_.]|$))/i.test(model)) {
    body.reasoning_effort = 'none';
  }
  // Прочие reasoning-capable vision-модели: не тратим время на скрытые рассуждения.
  if (/(?:^|[\/:])(?:o1|o3|o4|gpt-5)|gemini|qwen|qwq|glm|grok/i.test(model)) {
    body.reasoning_effort = 'none';
  }
  return body;
}

export async function requestPlan(settings, promptText, frames, signal, options = {}) {
  const endpointUrl = normalizeEndpoint(settings.endpoint);
  if (!endpointUrl) throw new Error('Не указан эндпоинт API');
  if (!String(settings.model || '').trim()) throw new Error('Не указана модель');
  const url = wireUrl(settings, endpointUrl);

  const systemText = options.compact ? COMPACT_SYSTEM_PROMPT : SYSTEM_PROMPT;
  const userText = options.mergeSystem ? `${systemText}\n\n${promptText}` : promptText;

  const imagePart = (frame) => {
    if (options.imageString) return { type: 'image_url', image_url: frame };
    const urlObj = { url: frame };
    if (options.detailLow) urlObj.detail = 'low';
    return { type: 'image_url', image_url: urlObj };
  };

  let content;
  if (frames.length) {
    const textPart = { type: 'text', text: userText };
    const imageParts = frames.map(imagePart);
    content = options.imageFirst ? [...imageParts, textPart] : [textPart, ...imageParts];
  } else {
    content = userText;
  }

  const messages = options.mergeSystem
    ? [{ role: 'user', content }]
    : [
        { role: 'system', content: systemText },
        { role: 'user', content },
      ];

  const body = { model: String(settings.model).trim(), messages };
  if (!options.omitMaxTokens) {
    // 700 токенов достаточно для thought + 6 действий и ограничивает лишнюю генерацию.
    body.max_tokens = Math.max(256, Number(options.maxTokens) || 700);
  }
  if (!options.omitCompatParams) applyCompatParams(body, settings);

  let res;
  try {
    res = await apiFetch(
      url,
      {
        method: 'POST',
        headers: buildHeaders(settings),
        body: JSON.stringify(body),
      },
      signal,
      { readTimeout: options.readTimeout }
    );
  } catch (err) {
    if (signal?.aborted || err?.name === 'AbortError') throw err;
    throw new Error(`Сетевая ошибка (CORS/сеть): ${err?.message || err}`);
  }
  if (!res.ok) throw await httpError(res);

  let data;
  try {
    data = await res.json();
  } catch {
    throw new Error('API вернул не JSON');
  }
  if (data?.error) {
    throw new Error(String(data.error.message || data.error).slice(0, 260));
  }
  const raw = extractContent(data);
  if (!raw.trim()) {
    const choice = data?.choices?.[0];
    const reason = choice?.finish_reason ? `finish=${choice.finish_reason}` : 'пустой content';
    const hasReasoning = !!(choice?.message?.reasoning_content || choice?.message?.reasoning);
    throw new Error(
      `Модель вернула пустой ответ (${reason}${hasReasoning ? ', весь бюджет ушёл в reasoning' : ''}).`
    );
  }
  const plan = parsePlan(raw);
  return { plan, raw, usage: data?.usage || null };
}

/** Проверка соединения и ключа без отправки изображения. */
export async function testConnection(settings, signal) {
  const endpointUrl = normalizeEndpoint(settings.endpoint);
  if (!endpointUrl) throw new Error('Не указан эндпоинт API');
  if (!String(settings.model || '').trim()) throw new Error('Не указана модель');
  const url = wireUrl(settings, endpointUrl);

  const t0 = performance.now();
  let res;
  try {
    const tcBody = applyCompatParams(
      {
        model: String(settings.model).trim(),
        messages: [{ role: 'user', content: 'Reply with the single word: ok' }],
        max_tokens: 256,
      },
      settings
    );
    res = await apiFetch(
      url,
      {
        method: 'POST',
        headers: buildHeaders(settings),
        body: JSON.stringify(tcBody),
      },
      signal,
      { readTimeout: 15000 }
    );
  } catch (err) {
    if (signal?.aborted || err?.name === 'AbortError') throw err;
    throw new Error(`Сетевая ошибка (CORS/сеть): ${err?.message || err}`);
  }
  if (!res.ok) throw await httpError(res);
  const data = await res.json();
  const reply = extractContent(data).trim();
  return { reply, latencyMs: Math.round(performance.now() - t0), model: data?.model || settings.model };
}

/** Проверка vision: перебирает совместимые форматы запроса с изображением. */
export async function testVision(settings, imageDataUrl, signal, options = {}) {
  const endpointUrl = normalizeEndpoint(settings.endpoint);
  if (!endpointUrl) throw new Error('Не указан эндпоинт API');
  if (!String(settings.model || '').trim()) throw new Error('Не указана модель');
  const url = wireUrl(settings, endpointUrl);

  const sys = 'You are a vision test. Answer briefly.';
  const text = 'What color is the square in this image? Answer with one word.';
  const imgObj = { type: 'image_url', image_url: { url: imageDataUrl } };
  const imgStr = { type: 'image_url', image_url: imageDataUrl };
  const formats = [
    {
      mode: 'standard',
      messages: [
        { role: 'system', content: sys },
        { role: 'user', content: [{ type: 'text', text }, imgObj] },
      ],
    },
    {
      mode: 'merged',
      messages: [{ role: 'user', content: [{ type: 'text', text: `${sys} ${text}` }, imgObj] }],
    },
    {
      mode: 'image_first',
      messages: [{ role: 'user', content: [imgObj, { type: 'text', text: `${sys} ${text}` }] }],
    },
    {
      mode: 'image_string',
      messages: [{ role: 'user', content: [{ type: 'text', text: `${sys} ${text}` }, imgStr] }],
    },
  ];

  const list = options.quick ? [formats[0], formats[1], formats[3]] : formats;
  let lastErr = null;
  for (const fmt of list) {
    const t0 = performance.now();
    let res;
    try {
      const tvBody = applyCompatParams(
        {
          model: String(settings.model).trim(),
          messages: fmt.messages,
          max_tokens: 512,
        },
        settings
      );
      res = await apiFetch(
        url,
        {
          method: 'POST',
          headers: buildHeaders(settings),
          body: JSON.stringify(tvBody),
        },
        signal,
        { readTimeout: 15000 }
      );
    } catch (err) {
      if (signal?.aborted || err?.name === 'AbortError') throw err;
      lastErr = new Error(`Сетевая ошибка (CORS/сеть): ${err?.message || err}`);
      break;
    }
    if (!res.ok) {
      const httpErr = await httpError(res);
      lastErr = httpErr;
      const st = Number(httpErr?.status || 0);
      // 401/403/429 и прочие неретраибельные — дальше форматы пробовать бессмысленно.
      const retryable = [400, 404, 415, 422].includes(st) || (st >= 500 && st <= 599);
      if (!retryable) throw httpErr;
      continue;
    }
    let data;
    try {
      data = await res.json();
    } catch {
      lastErr = new Error('API вернул не JSON');
      continue;
    }
    if (data?.error) {
      lastErr = new Error(String(data.error.message || data.error).slice(0, 260));
      continue;
    }
    const reply = extractContent(data).trim();
    if (!reply) {
      const choice = data?.choices?.[0];
      const hasReasoning = !!(choice?.message?.reasoning_content || choice?.message?.reasoning);
      lastErr = new Error(
        `HTTP 200, но пустой ответ модели${choice?.finish_reason ? ` (finish=${choice.finish_reason})` : ''}${hasReasoning ? ': весь бюджет ушёл в reasoning' : ''}`
      );
      continue;
    }
    return {
      reply,
      latencyMs: Math.round(performance.now() - t0),
      model: data?.model || settings.model,
      mode: fmt.mode,
    };
  }
  throw lastErr || new Error('Vision-запрос не удался');
}

const modelsCache = new Map();

/** Пытается получить с эндпоинта список моделей и отобрать похожие на vision. */
export async function suggestVisionModels(settings, signal) {
  try {
    const chatUrl = normalizeEndpoint(settings.endpoint);
    if (!chatUrl) return [];
    const base = chatUrl.replace(/\/chat\/completions$/i, '');
    const cacheKey = `${base}|${settings.apiKey || ''}`;
    const cached = modelsCache.get(cacheKey);
    if (cached && Date.now() - cached.t < 5 * 60 * 1000) return cached.ids;
    const res = await apiFetch(
      wireUrl(settings, `${base}/models`),
      { method: 'GET', headers: buildHeaders(settings) },
      signal,
      { readTimeout: 10000 }
    );
    if (!res.ok) return [];
    const data = await res.json();
    const raw = Array.isArray(data?.data) ? data.data : Array.isArray(data?.models) ? data.models : [];
    const ids = raw
      .map((m) => (typeof m === 'string' ? m : m?.id || m?.name || ''))
      .filter(Boolean);
    // Убираем дубли, оставляем похожие на vision.
    const uniq = [...new Set(ids)];
    const visionRe = /(vision|\bvl\b|[-_]vl|4o|4\.1|4\.5|gpt-5|gemini|claude|pixtral|llava|minicpm|internvl|qvq|glm-4v|grok.*vision|omni)/i;
    const cur = String(settings.model || '').toLowerCase();
    const curFree = /:free|free/.test(cur);
    const score = (id) => {
      const low = id.toLowerCase();
      let n = 0;
      if (curFree && /:free|free/.test(low)) n += 5;
      if (/vision|[-_]vl|llava|pixtral|minicpm|internvl|glm-4v|qvq/.test(low)) n += 3;
      if (/gpt-4o|gpt-4\.1|gemini|claude/.test(low)) n += 2;
      if (/:free|free/.test(low)) n += 1;
      return n;
    };
    const likely = uniq.filter((id) => visionRe.test(id)).sort((a, b) => score(b) - score(a));
    const resultIds = likely.slice(0, 8);
    modelsCache.set(cacheKey, { t: Date.now(), ids: resultIds });
    return resultIds;
  } catch {
    return [];
  }
}

function normalizeType(raw) {
  let s = String(raw ?? '').trim().toLowerCase().replace(/[\s-]+/g, '_');
  if (!s) return null;
  const map = {
    forward: 'forward', fwd: 'forward', straight: 'forward', go: 'forward', move: 'forward',
    вперёд: 'forward', вперед: 'forward', ехать: 'forward',
    backward: 'backward', back: 'backward', reverse: 'backward', назад: 'backward',
    left: 'left', влево: 'left', turn_left: 'left', turnleft: 'left', rotate_left: 'left',
    right: 'right', вправо: 'right', turn_right: 'right', turnright: 'right', rotate_right: 'right',
    stop: 'stop', wait: 'stop', idle: 'stop', halt: 'stop', стоп: 'stop',
    goto: 'goto', go_to: 'goto', moveto: 'goto', move_to: 'goto', drive_to: 'goto',
    waypoint: 'goto', to_point: 'goto', point: 'goto', дойти: 'goto', идти_к: 'goto',
    ехать_к: 'goto', к_точке: 'goto', точка: 'goto',
    face: 'face', turn_to: 'face', rotate_to: 'face', heading: 'face', set_heading: 'face',
    повернуться: 'face', поворот: 'face', курс: 'face',
  };
  if (map[s]) return map[s];
  if (/^(goto|go_to|move_to|moveto|drive_to|waypoint|to_point|дойти|идти_к|ехать_к)/.test(s)) return 'goto';
  if (/^(face|turn_to|rotate_to|set_heading|heading|повернуться|поворот|курс)/.test(s)) return 'face';
  if (/^(forward|go_forward|move_forward|drive_forward|впер[её]д)/.test(s)) return 'forward';
  if (/^(back|backward|go_back|move_back|drive_back|reverse|назад)/.test(s)) return 'backward';
  if (/^(left|turn_left|rotate_left|влево)/.test(s)) return 'left';
  if (/^(right|turn_right|rotate_right|вправо)/.test(s)) return 'right';
  if (/^(stop|halt|wait|idle|стоп)/.test(s)) return 'stop';
  return null;
}

function extractJsonBlocks(text) {
  const blocks = [];
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch !== '{' && ch !== '[') continue;
    const open = ch;
    const close = ch === '{' ? '}' : ']';
    let depth = 0;
    let inStr = false;
    let quote = '';
    let esc = false;
    for (let j = i; j < text.length; j++) {
      const c = text[j];
      if (inStr) {
        if (esc) {
          esc = false;
          continue;
        }
        if (c === '\\') {
          esc = true;
          continue;
        }
        if (c === quote) inStr = false;
        continue;
      }
      if (c === '"' || c === "'") {
        inStr = true;
        quote = c;
        continue;
      }
      if (c === open) depth++;
      else if (c === close) {
        depth--;
        if (depth === 0) {
          blocks.push(text.slice(i, j + 1));
          i = j;
          break;
        }
      }
    }
  }
  return blocks;
}

function tryParseJson(text) {
  const cleaned = text
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/```\s*$/i, '')
    .trim();
  if (!cleaned) return null;

  const candidates = [cleaned, ...extractJsonBlocks(cleaned)];
  const firstBrace = cleaned.indexOf('{');
  const lastBrace = cleaned.lastIndexOf('}');
  if (firstBrace >= 0 && lastBrace > firstBrace) {
    candidates.push(cleaned.slice(firstBrace, lastBrace + 1));
  }
  const firstBracket = cleaned.indexOf('[');
  const lastBracket = cleaned.lastIndexOf(']');
  if (firstBracket >= 0 && lastBracket > firstBracket) {
    candidates.push(cleaned.slice(firstBracket, lastBracket + 1));
  }

  const seen = new Set();
  for (const cand of candidates) {
    if (!cand || seen.has(cand)) continue;
    seen.add(cand);
    const variants = [
      cand,
      cand.replace(/,\s*([}\]])/g, '$1'),
      cand.replace(/[\u201c\u201d]/g, '"'),
    ];
    // Однокавычковый JSON-подобный ответ.
    if (/'[a-zA-Z_а-яА-ЯёЁ]+'\s*:/.test(cand)) {
      variants.push(cand.replace(/'/g, '"'));
    }
    for (const v of variants) {
      try {
        const parsed = JSON.parse(v);
        if (parsed && (Array.isArray(parsed) || typeof parsed === 'object')) return parsed;
      } catch {
        // пробуем следующий вариант
      }
    }
  }
  return null;
}

/** Достаём действия из обычного текста или сломанного JSON по ключевым словам. */
function extractActionsFromText(text) {
  const actions = [];
  const re = /(forward|backward|back|left|right|stop|впер[её]д|назад|влево|вправо|стоп)([^a-zA-Zа-яА-ЯёЁ]{0,24}?(\d{2,4}))?/gi;
  let m;
  let total = 0;
  while ((m = re.exec(text)) !== null && actions.length < 4) {
    const type = normalizeType(m[1]);
    if (!type) continue;
    let ms = m[2] ? Number(m[3]) : 0;
    if (type === 'stop') {
      ms = 300;
    } else {
      if (!Number.isFinite(ms) || ms <= 0) ms = (type === 'left' || type === 'right') ? 550 : 850;
      ms = Math.round(Math.max(150, Math.min(2500, ms)));
    }
    if (total + ms > 6300) {
      ms = 6300 - total;
      if (ms < 150) break;
    }
    actions.push({ type, ms });
    total += ms;
  }
  return actions;
}

/**
 * Устойчивый парсер ответа модели.
 * Поддерживает JSON, code fences, сломанный JSON, однокавычковый JSON,
 * русские ключи, а также обычный текст/перечисление действий.
 * Никогда не бросает исключение — в худшем случае вернёт stop.
 */
export function parsePlan(rawText) {
  const text = String(rawText ?? '').trim();
  const obj = tryParseJson(text);

  let thought = '';
  let rawActions = [];
  if (Array.isArray(obj)) {
    rawActions = obj;
  } else if (obj && typeof obj === 'object') {
    thought = obj.thought ?? obj.reason ?? obj.explanation ?? obj.plan ?? obj.мысль ?? '';
    if (Array.isArray(obj.actions)) {
      rawActions = obj.actions;
    } else if (Array.isArray(obj.steps)) {
      rawActions = obj.steps;
    } else if (Array.isArray(obj.действия)) {
      rawActions = obj.действия;
    } else if (obj.action || obj.type || obj.command) {
      rawActions = [obj];
    }
  }

  const actions = [];
  let total = 0;
  const num = (v) => {
    const n = typeof v === 'string' ? parseFloat(v.replace(',', '.')) : Number(v);
    return Number.isFinite(n) ? n : null;
  };
  const list = Array.isArray(rawActions) ? rawActions : [];
  for (const item of list) {
    let type = null;
    let ms;
    let obj = null;
    if (typeof item === 'string') {
      type = normalizeType(item);
    } else if (item && typeof item === 'object') {
      obj = item;
      type = normalizeType(item.type ?? item.action ?? item.command ?? item.тип);
      ms = Number(item.ms ?? item.duration_ms ?? item.duration ?? item.time ?? item.мс);
    }
    if (!type) continue;

    const rawRev = obj ? (obj.reverse ?? obj.backward ?? obj.rear ?? obj.назад) : false;
    const rev = rawRev === true || rawRev === 1 || rawRev === '1' || String(rawRev).toLowerCase() === 'true';

    if (type === 'goto') {
      const to = obj?.to ?? obj?.target ?? obj?.point ?? obj?.точка;
      let x = num(obj?.x ?? obj?.tx ?? (Array.isArray(to) ? to[0] : to?.x));
      let z = num(obj?.z ?? obj?.tz ?? (Array.isArray(to) ? to[1] : to?.z));
      if (x === null || z === null) continue;
      x = Math.max(-17.5, Math.min(17.5, x));
      z = Math.max(-17.5, Math.min(17.5, z));
      let timeout = Number.isFinite(ms) && ms > 0 ? ms : 6000;
      timeout = Math.round(Math.max(1500, Math.min(20000, timeout)));
      if (total + timeout > 30000) timeout = 30000 - total;
      if (timeout < 1500) break;
      actions.push({ type: 'goto', x: Math.round(x * 100) / 100, z: Math.round(z * 100) / 100, ms: timeout, reverse: rev });
      total += timeout;
      if (actions.length >= 10) break;
      continue;
    }

    if (type === 'face') {
      let h = num(obj?.heading ?? obj?.deg ?? obj?.degrees ?? obj?.angle ?? obj?.yaw ?? obj?.target);
      if (h === null) continue;
      h = ((h % 360) + 360) % 360;
      if (h > 180) h -= 360;
      let timeout = Number.isFinite(ms) && ms > 0 ? ms : 3000;
      timeout = Math.round(Math.max(800, Math.min(8000, timeout)));
      if (total + timeout > 30000) timeout = 30000 - total;
      if (timeout < 800) break;
      actions.push({ type: 'face', heading: Math.round(h * 10) / 10, ms: timeout, reverse: false });
      total += timeout;
      if (actions.length >= 10) break;
      continue;
    }

    if (type === 'stop') {
      ms = 300;
    } else {
      if (!Number.isFinite(ms) || ms <= 0) ms = (type === 'left' || type === 'right') ? 550 : 850;
      ms = Math.round(Math.max(150, Math.min(5000, ms)));
    }
    if (total + ms > 30000) {
      ms = 30000 - total;
      if (ms < 150) break;
      if (type === 'stop') ms = 150;
    }
    actions.push({ type, ms });
    total += ms;
    if (actions.length >= 10) break;
  }

  // Если JSON не распознан или в нём нет валидных действий — вытаскиваем из текста.
  if (!actions.length) {
    const extracted = extractActionsFromText(text);
    if (extracted.length) {
      actions.push(...extracted);
      if (!thought) thought = text.replace(/```/g, '').trim().slice(0, 300);
    }
  }

  if (!actions.length) {
    const clean = text.replace(/```/g, '').replace(/\s+/g, ' ').trim();
    if (!thought) {
      thought = clean
        ? clean.slice(0, 260)
        : 'Модель вернула пустой ответ (попробуйте увеличить max_tokens или сменить модель)';
    }
    actions.push({ type: 'stop', ms: 300 });
    if (text) console.warn('[RoboVision] Ответ модели без действий, fallback stop:', text.slice(0, 300));
  }

  return { thought: String(thought).trim().slice(0, 400), actions };
}

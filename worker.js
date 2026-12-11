/* ============================================================================
 * xiaoyu-grade — Cloudflare Worker chấm 造句 (看图造句) cho SBT HSK3
 * Sửa lỗi: "chưa dùng từ bắt buộc" khi thực tế ĐÃ dùng.
 *  -> Việc "có chứa từ bắt buộc không" kiểm tra bằng CODE (chính xác 100%).
 *  -> Gemini chỉ chấm NGỮ PHÁP + câu có hợp tình huống/tranh không.
 *
 * Contract (giữ nguyên, sbt.js không cần đổi):
 *   POST JSON  { word, sentence, unit, scene }
 *   -> JSON    { correct: bool, score: 0..10, feedback: "..." }
 *
 * Cấu hình: đặt secret GEMINI_API_KEY (xem hướng dẫn deploy ở cuối file).
 * ========================================================================== */

// 'gemini-flash-latest' = alias luôn trỏ tới bản Flash mới nhất (không lo model bị khai tử).
// Muốn rẻ/nhẹ & ổn định hơn có thể đổi thành 'gemini-3.5-flash-lite'.
const MODEL = 'gemini-flash-latest';

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

// ===== Cấu hình giọng đọc (TTS) =====
const TTS_MODEL = 'gemini-3.1-flash-tts-preview';
// Giọng nữ chuẩn, rõ. Có thể đổi: 'Kore','Leda','Aoede','Sulafat','Zephyr'...
const TTS_VOICE = 'Kore';

const json = (obj, status = 200) =>
  new Response(JSON.stringify(obj), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', ...CORS },
  });

// Bỏ khoảng trắng để so khớp từ bắt buộc cho chắc
const norm = (s) => String(s || '').replace(/\s+/g, '');

/* ===================== GIỌNG ĐỌC (TTS) =====================
 * GET/POST /tts?text=<chữ Hán>&voice=<tùy chọn>
 *   -> trả về audio/wav. Mỗi câu chỉ gọi Gemini 1 lần rồi lưu cache (tái dùng).
 * ========================================================== */
async function handleTTS(request, env, ctx) {
  const url = new URL(request.url);
  let text = url.searchParams.get('text');
  if (!text && request.method === 'POST') {
    try { const b = await request.json(); text = b.text; } catch (e) {}
  }
  text = String(text || '').trim();
  if (!text) return new Response('missing text', { status: 400, headers: CORS });
  if (text.length > 240) text = text.slice(0, 240);
  const voice = (url.searchParams.get('voice') || TTS_VOICE).trim();

  // Cache theo (voice + text): tạo 1 lần, dùng mãi
  const cache = caches.default;
  const cacheKey = new Request('https://tts.cache/' + encodeURIComponent(voice) + '/' + encodeURIComponent(text));
  const hit = await cache.match(cacheKey);
  if (hit) return hit;

  if (!env.GEMINI_API_KEY) return new Response('Chưa cấu hình GEMINI_API_KEY', { status: 500, headers: CORS });

  const api = `https://generativelanguage.googleapis.com/v1beta/models/${TTS_MODEL}:generateContent?key=${env.GEMINI_API_KEY}`;
  const payload = {
    contents: [{ parts: [{ text }] }],
    generationConfig: {
      responseModalities: ['AUDIO'],
      speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: voice } } },
    },
  };

  let r;
  try {
    r = await fetch(api, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
  } catch (e) {
    return new Response('TTS fetch lỗi', { status: 502, headers: CORS });
  }
  if (!r.ok) {
    const t = await r.text();
    return new Response('TTS lỗi ' + r.status + ': ' + t.slice(0, 200), { status: 502, headers: CORS });
  }

  const data = await r.json();
  const part = data && data.candidates && data.candidates[0] &&
    data.candidates[0].content && data.candidates[0].content.parts && data.candidates[0].content.parts[0];
  const b64 = part && part.inlineData && part.inlineData.data;
  if (!b64) return new Response('Không có audio', { status: 502, headers: CORS });

  // base64 -> bytes PCM
  const bin = atob(b64);
  const pcm = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) pcm[i] = bin.charCodeAt(i);

  // sample rate từ mimeType (vd audio/L16;rate=24000), mặc định 24000
  let rate = 24000;
  const mt = (part.inlineData.mimeType || '');
  const mm = mt.match(/rate=(\d+)/);
  if (mm) rate = parseInt(mm[1], 10);

  const wav = pcmToWav(pcm, rate);
  const resp = new Response(wav, {
    status: 200,
    headers: {
      'Content-Type': 'audio/wav',
      'Cache-Control': 'public, max-age=31536000, immutable',
      ...CORS,
    },
  });
  try { ctx.waitUntil(cache.put(cacheKey, resp.clone())); } catch (e) {}
  return resp;
}

// Bọc PCM 16-bit mono thành file WAV
function pcmToWav(pcm, sampleRate) {
  const numCh = 1, bps = 16;
  const blockAlign = numCh * bps / 8, byteRate = sampleRate * blockAlign;
  const dataSize = pcm.length;
  const buf = new ArrayBuffer(44 + dataSize);
  const v = new DataView(buf);
  const ws = (o, s) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
  ws(0, 'RIFF'); v.setUint32(4, 36 + dataSize, true); ws(8, 'WAVE'); ws(12, 'fmt ');
  v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, numCh, true);
  v.setUint32(24, sampleRate, true); v.setUint32(28, byteRate, true);
  v.setUint16(32, blockAlign, true); v.setUint16(34, bps, true);
  ws(36, 'data'); v.setUint32(40, dataSize, true);
  new Uint8Array(buf, 44).set(pcm);
  return buf;
}

export default {
  async fetch(request, env, ctx) {
    if (request.method === 'OPTIONS') return new Response(null, { headers: CORS });
    const _url = new URL(request.url);
    if (_url.pathname === '/tts') return handleTTS(request, env, ctx);
    if (request.method !== 'POST') return json({ error: 'POST only' }, 405);

    let body;
    try { body = await request.json(); }
    catch { return json({ error: 'JSON không hợp lệ' }, 400); }

    const word = String(body.word || '').trim();
    const sentence = String(body.sentence || '').trim();
    const scene = String(body.scene || '').trim();
    const unit = body.unit;

    if (!word || !sentence) return json({ correct: false, score: 0, feedback: 'Thiếu từ hoặc câu.' });

    /* ---------- BƯỚC 1: kiểm tra từ bắt buộc bằng CODE ---------- */
    const hasWord = norm(sentence).includes(norm(word));
    if (!hasWord) {
      return json({
        correct: false,
        score: 2,
        feedback: `Chưa dùng từ bắt buộc "${word}". Hãy viết lại câu có chứa "${word}" nhé.`,
      });
    }

    /* ---------- BƯỚC 2: Gemini chấm ngữ pháp + độ hợp ---------- */
    if (!env.GEMINI_API_KEY) {
      // Chưa cấu hình key: coi như đạt mức cơ bản vì đã có từ bắt buộc
      return json({ correct: true, score: 7, feedback: 'Đã dùng đúng từ bắt buộc. (AI chấm ngữ pháp chưa được bật.)' });
    }

    const prompt =
`Bạn là giáo viên tiếng Trung, đang chấm bài 看图造句 (nhìn tranh đặt câu) trình độ HSK3 cho người Việt mới học.

Từ bắt buộc: "${word}"
Mô tả tranh/tình huống: ${scene || '(không có)'}
Câu học sinh viết: "${sentence}"

LƯU Ý QUAN TRỌNG: Học sinh ĐÃ dùng từ bắt buộc "${word}" trong câu (điều này đã được kiểm tra, ĐÚNG). Tuyệt đối KHÔNG nhận xét là "chưa dùng từ bắt buộc".

Hãy chấm dựa trên:
1. Ngữ pháp có đúng không.
2. Câu có nghĩa và có hợp với tranh/tình huống không.
3. Dùng từ "${word}" có tự nhiên, đúng nghĩa không.

Cho điểm 0-10 (câu đúng ngữ pháp, hợp tình huống, tự nhiên = 8-10; có nghĩa nhưng hơi lệch tranh = 6-7; sai ngữ pháp = dưới 5).
Nhận xét NGẮN GỌN bằng tiếng Việt (1-2 câu), nêu rõ lỗi nếu có, và đưa 1 câu mẫu đúng bằng tiếng Trung.

Trả lời DUY NHẤT bằng JSON đúng định dạng:
{"score": <số 0-10>, "feedback": "<nhận xét tiếng Việt, có kèm câu mẫu tiếng Trung>"}`;

    const url = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${env.GEMINI_API_KEY}`;
    const req = {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { responseMimeType: 'application/json' },
      }),
    };

    // Gọi Gemini, tự thử lại tối đa 3 lần khi model bận (429/500/503)
    let resp = null, lastStatus = 0;
    for (let i = 0; i < 3; i++) {
      try { resp = await fetch(url, req); }
      catch (e) { resp = null; }
      if (resp && resp.ok) break;
      lastStatus = resp ? resp.status : 0;
      const busy = (!resp || lastStatus === 429 || lastStatus === 500 || lastStatus === 503);
      if (i < 2 && busy) { await new Promise(r => setTimeout(r, 900 * (i + 1))); continue; }
      break;
    }

    if (!resp || !resp.ok) {
      const busy = (!resp || lastStatus === 429 || lastStatus === 500 || lastStatus === 503);
      const msg = busy
        ? 'Đã dùng đúng từ bắt buộc. (AI đang bận, bấm "Làm lại bài này" để chấm lại sau giây lát nhé.)'
        : 'Đã dùng đúng từ bắt buộc. (Lỗi gọi AI ' + lastStatus + ')';
      return json({ correct: true, score: 7, feedback: msg });
    }

    try {
      const data = await resp.json();
      const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
      let parsed;
      try { parsed = JSON.parse(text); }
      catch {
        const m = text.match(/\{[\s\S]*\}/);
        parsed = m ? JSON.parse(m[0]) : null;
      }
      if (!parsed || typeof parsed.score === 'undefined') {
        return json({ correct: true, score: 7, feedback: 'Đã dùng đúng từ bắt buộc. (Không đọc được kết quả AI.)' });
      }
      const score = Math.max(0, Math.min(10, Math.round(Number(parsed.score))));
      const feedback = String(parsed.feedback || '').trim() || 'Đã chấm.';
      return json({ correct: score >= 6, score, feedback });
    } catch (e) {
      return json({ correct: true, score: 7, feedback: 'Đã dùng đúng từ bắt buộc. (Không đọc được kết quả AI.)' });
    }
  },
};

/* ============================================================================
 * HƯỚNG DẪN DEPLOY
 * ----------------------------------------------------------------------------
 * CÁCH A — Dashboard (không cần cài gì):
 *   1. Cloudflare Dashboard -> Workers & Pages -> mở worker "xiaoyu-grade".
 *   2. Edit code -> dán toàn bộ file này -> Save and Deploy.
 *   3. Settings -> Variables and Secrets -> Add -> loại "Secret":
 *         Name = GEMINI_API_KEY ,  Value = <khóa Gemini của cô>  -> Save.
 *
 * CÁCH B — Wrangler (dòng lệnh):
 *   npx wrangler deploy worker.js --name xiaoyu-grade
 *   npx wrangler secret put GEMINI_API_KEY   (dán khóa khi được hỏi)
 *
 * Xong! URL giữ nguyên https://xiaoyu-grade.tvtt8888.workers.dev
 * sbt.js KHÔNG cần sửa gì.
 * ========================================================================== */

// السمع والنطق: المتصفح بيسمع، والردود تسجيلات جاهزة، واللي مالوش تسجيل بينطقه صوت الجهاز
import CLIPS from './clips.json';
import { clipId } from './team.js';

const Rec = globalThis.SpeechRecognition ?? globalThis.webkitSpeechRecognition;
// نفس المشغّل لكل الردود: الآيفون بيسمح بيه بعد ما يشتغل مرة جوه دوسة
const player = globalThis.Audio ? new Audio() : null; if (player) player.preload = 'auto';
// الآيفون بيوطّي الصوت أو يكتمه بعد المايك، إلا لو قلناله إن ده تشغيل
const session = type => { try { if (navigator.audioSession) navigator.audioSession.type = type; } catch { /* متصفح قديم */ } };
const known = new Set(CLIPS);

const url = p => { const id = clipId(p.to, p.text); return known.has(id) ? `voice/${id}.mp3` : ''; };

/* سفاري على الآيفون ساعات بيطرش المايك بعد ما عنصر <audio> يشتغل. فالأساس إن الصوت يطلع من Web Audio والجهاز يفضل على وضع «تشغيل وتسجيل» طول المكالمة.
   ولو المايك طرش برضو بنلف على الطرق دي، واللي تنجح بتتحفظ للمرة الجاية */
const WAYS = [{ eng: 'web', sess: 'play-and-record' }, { eng: 'web', sess: 'play-and-record', pause: true }, { eng: 'tag', sess: 'auto' }, { eng: 'tag', sess: 'play-and-record' }];
const keep = { get: () => { try { return Number(localStorage.getItem('asya-way')) || 0; } catch { return 0; } }, set: v => { try { localStorage.setItem('asya-way', v); } catch { /* مفيش تخزين */ } } };
const AC = globalThis.AudioContext ?? globalThis.webkitAudioContext; let ctx = null; const bufs = new Map();
const load = u => { if (!bufs.has(u)) { const p = fetch(u).then(r => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); }).then(b => ctx.decodeAudioData(b)); p.catch(() => bufs.delete(u)); bufs.set(u, p); if (bufs.size > 12) bufs.delete(bufs.keys().next().value); } return bufs.get(u); };
let worked = false; // المايك اشتغل مرة في الصفحة دي، فأي رفض بعدها عابر
const wait = ms => new Promise(r => setTimeout(r, ms));

export function voiceCall({ onPart, onMode, onNote, onHeard, onPartial, onMute }) {
  const tts = globalThis.speechSynthesis; let rec = null, over = false, muted = false, speaking = false, quiet = 0, deaf = 0, ever = false, way = keep.get() % WAYS.length, guard = 0, after = 0, turn = 0, last = [], line = null, node = null, timers = [], log = '';
  const W = () => WAYS[AC ? way : 2 + way % 2];
  const wake = () => { if (!AC) return; if (!ctx || ctx.state === 'closed') { ctx = new AC(); bufs.clear(); } if (ctx.state !== 'running') ctx.resume().catch(() => {}); };
  const voice = () => { const a = (tts?.getVoices() ?? []).filter(v => /^ar/i.test(v.lang)), girl = /female|salma|hoda|laila|layla|mariam|amira|zariyah|fatima/i; return a.find(v => girl.test(v.name)) ?? a.find(v => /EG/i.test(v.lang)) ?? a[0]; };
  const setMute = m => { muted = m; onMute(); };
  const later = (f, ms) => { timers.push(setTimeout(f, ms)); }, calm = () => { timers.forEach(clearTimeout); timers = []; };
  const closed = () => { setMute(true); onMode('idle', 'المايك مقفول'); onNote('دوس «افتح المايك» ووافق. على الآيفون لازم الإملاء يكون شغال: الإعدادات، عام، لوحة المفاتيح، تفعيل الإملاء.'); };

  function listen() {
    clearTimeout(after); if (over || speaking || rec) return;
    if (muted) return onMode('idle', 'المايك مكتوم');
    if (!Rec) { setMute(true); onMode('idle', 'اكتب سؤالك تحت'); return onNote('المتصفح ده مش بيفهم الكلام. افتح الصفحة من سفاري على الآيفون أو كروم على الأندرويد، أو دوس على أي متخصص، أو اكتب سؤالك تحت.'); }
    const me = rec = new Rec(); me.lang = 'ar-EG'; me.interimResults = true; me.continuous = false; me.maxAlternatives = 1; let heard = '', bad = '', alive = false, pause = 0; log = '';
    const mark = c => { log += c; };
    // مش بنستنى من المتصفح إشارة النهاية: لو سكت، بنقفله ونفتح واحد جديد
    const finish = why => {
      if (rec !== me) return; mark(why); calm(); clearTimeout(pause); drop(); onPartial(''); if (over || speaking) return;
      if (heard) { quiet = deaf = 0; ever = worked = true; keep.set(way); onNote(''); return onHeard(heard); }
      if (/not-allowed/.test(bad) && !worked) return closed();
      if (alive) { deaf = 0; quiet++; } else { deaf++; if (!log.includes('A') || deaf % 2 === 0) way = (way + 1) % WAYS.length; }
      if (quiet + deaf >= 45) { setMute(true); return onMode('idle', 'دوس «افتح المايك» لما تحب تتكلم'); }
      if (deaf >= 3) onNote(`لو اتكلمت وما ردتش، دوس على آسية مرة واتكلم. (${way}${log})`);
      after = setTimeout(listen, alive ? 150 : 450);
    };
    me.onstart = () => mark('S'); me.onaudiostart = () => { worked = true; mark('A'); }; me.onspeechstart = () => { alive = true; mark('V'); };
    me.onresult = e => { const t = [...e.results].map(x => x[0].transcript).join(' ').replace(/\s+/g, ' ').trim(); if (!t) return; alive = true; if (!heard) mark('R'); heard = t; onPartial(t); clearTimeout(pause); pause = setTimeout(() => finish('T'), e.results[e.results.length - 1].isFinal ? 350 : 1400); };
    me.onerror = e => { bad = e.error; mark(`E:${bad} `); if (bad === 'no-speech') alive = true; later(() => finish('X'), 300); };
    me.onend = () => { if (log.includes('A') && !bad) alive = true; finish('N'); };
    session(W().sess); if (W().pause) ctx?.suspend().catch(() => {});
    try { me.start(); onMode('listening', 'سامعاك، اتكلم'); } catch { mark('!'); return finish('C'); }
    later(() => { if (!/[SA]/.test(log)) finish('0'); }, 2500); later(() => { if (!alive) finish('W'); }, 6500); later(() => { if (!heard) finish('Q'); }, 11000); later(() => finish('L'), 40000);
  }
  function drop() { const m = rec; rec = null; if (!m) return; m.onresult = m.onerror = m.onend = m.onstart = m.onaudiostart = m.onspeechstart = null; try { m.abort(); } catch { /* واقف أصلًا */ } }
  function hush() { clearTimeout(after); calm(); drop(); onPartial(''); }
  function silence() {
    clearTimeout(guard); clearTimeout(after); line = null;
    if (node) { node.onended = null; try { node.stop(); } catch { /* خلص */ } node.disconnect(); node = null; }
    if (player?.src) { player.onended = player.onerror = null; player.pause(); player.removeAttribute('src'); player.load(); }
    if (tts?.speaking || tts?.pending) tts.cancel();
  }
  /** بيقول الأجزاء ورا بعض، كل واحد بصوت صاحبه */
  function say(parts, repeat) {
    hush(); silence(); const mine = ++turn; speaking = true; last = parts; onNote(''); session(W().sess); if (W().eng === 'web') wake();
    const live = () => mine === turn && !over;
    const play = async i => {
      if (!live()) return; clearTimeout(guard);
      if (i >= parts.length) { silence(); speaking = false; onMode('listening', 'لحظة واتكلم'); after = setTimeout(listen, 300); return; }
      let gone = false; const p = parts[i], src = url(p), next = () => { if (gone || !live()) return; gone = true; clearTimeout(guard); after = setTimeout(() => play(i + 1), i + 1 < parts.length ? 160 : 0); };
      const blocked = () => { if (gone || !live()) return; onNote('الصوت ما اشتغلش، والرد مكتوب قدامك. دوس «سمّعني تاني».'); next(); };
      onPart({ ...p, repeat }); const nxt = parts[i + 1] && url(parts[i + 1]);
      if (!src) return robot(p.text, next, blocked);
      if (W().eng === 'web') {
        try {
          const b = await Promise.race([load(src), wait(8000).then(() => { throw new Error('slow'); })]); if (!live()) return;
          for (let n = 0; ctx.state !== 'running' && n < 6; n++) { ctx.resume().catch(() => {}); await wait(100); if (!live()) return; }
          if (ctx.state !== 'running') throw new Error(ctx.state);
          node = ctx.createBufferSource(); node.buffer = b; node.connect(ctx.destination); node.onended = next; node.start(); guard = setTimeout(next, b.duration * 1000 + 1500); if (nxt) load(nxt).catch(() => {}); return;
        } catch { if (!live()) return; }
      }
      if (!player) return robot(p.text, next, blocked); if (nxt) fetch(nxt).catch(() => {});
      player.onended = next; player.onerror = () => { if (!gone && live()) robot(p.text, next, blocked); };
      player.src = src; guard = setTimeout(blocked, 45000); player.play().catch(e => { if (e.name === 'NotAllowedError') blocked(); });
    };
    play(0);
  }
  function robot(text, next, blocked) {
    clearTimeout(guard); if (!tts) return blocked();
    if (tts.speaking || tts.pending) tts.cancel();
    let began = false; const v = voice(), u = line = new SpeechSynthesisUtterance(text.replace(/(\d),(?=\d)/g, '$1')); u.lang = v?.lang ?? 'ar-SA'; if (v) u.voice = v;
    u.onstart = () => { began = true; }; u.onend = () => { if (line === u) next(); }; u.onerror = e => { if (line === u && !['canceled', 'interrupted'].includes(e.error)) blocked(); };
    tts.resume?.(); tts.speak(u);
    guard = setTimeout(() => { if (!began) { line = null; tts.cancel(); blocked(); } else guard = setTimeout(next, 3000 + text.length * 130); }, 3000);
  }
  return {
    get muted() { return muted; }, say: parts => say(parts),
    /** لو لسه ما سمعناش منه حاجة، ممكن يكون الصوت نفسه مش طالع: جرّب الطريقة التانية */
    again() { if (!last.length) return; if (!ever) way = W().eng === 'web' ? 2 : 0; say(last, true); },
    cut() { turn++; silence(); speaking = false; quiet = deaf = 0; if (muted) setMute(false); listen(); },
    /** دوسة وهي بتسمع: مايك جديد بإذن جديد من الدوسة */
    retry() { if (!muted) way = (way + 1) % WAYS.length; hush(); quiet = deaf = 0; onNote(''); if (W().eng === 'web') wake(); if (muted) setMute(false); listen(); },
    back() { if (speaking || muted || over) return; hush(); wake(); listen(); },
    mute(m) { setMute(m); quiet = deaf = 0; if (m) { hush(); if (!speaking) onMode('idle', 'المايك مكتوم'); } else { onNote(''); listen(); } },
    end() { over = true; turn++; hush(); silence(); },
  };
}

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

export function voiceCall({ onPart, onMode, onNote, onHeard, onPartial, onMute }) {
  const tts = globalThis.speechSynthesis; let rec = null, over = false, muted = false, speaking = false, quiet = 0, guard = 0, after = 0, turn = 0, last = [], line = null;
  const voice = () => { const a = (tts?.getVoices() ?? []).filter(v => /^ar/i.test(v.lang)), girl = /female|salma|hoda|laila|layla|mariam|amira|zariyah|fatima/i; return a.find(v => girl.test(v.name)) ?? a.find(v => /EG/i.test(v.lang)) ?? a[0]; };
  const setMute = m => { muted = m; onMute(); };
  // سفاري على الآيفون ساعات بيفتح المايك ومايبعتش أي حاجة بعد ما الصفحة تشغّل صوت. فمش بنستنى منه إشارة النهاية: لو سكت، بنقفله ونفتح واحد جديد
  const SESS = ['play-and-record', 'auto']; let sess = 0, deaf = 0, timers = [], log = '';
  const later = (f, ms) => { const t = setTimeout(f, ms); timers.push(t); return t; }, calm = () => { timers.forEach(clearTimeout); timers = []; };
  function listen() {
    clearTimeout(after); if (over || speaking || rec) return;
    if (muted) return onMode('idle', 'المايك مكتوم');
    if (!Rec) { setMute(true); onMode('idle', 'اكتب سؤالك تحت'); return onNote('المتصفح ده مش بيفهم الكلام. افتح الصفحة من سفاري على الآيفون أو كروم على الأندرويد، أو دوس على أي متخصص، أو اكتب سؤالك تحت.'); }
    const me = rec = new Rec(); me.lang = 'ar-EG'; me.interimResults = true; me.continuous = false; me.maxAlternatives = 1; let heard = '', bad = '', alive = false, hush1 = 0, done = false; log = '';
    const mark = c => { log += c; };
    const finish = why => {
      if (done || rec !== me) return; done = true; mark(why); calm(); clearTimeout(hush1); rec = null; me.onresult = me.onerror = me.onend = me.onstart = me.onaudiostart = me.onspeechstart = null; try { me.abort(); } catch { /* واقف أصلًا */ }
      onPartial(''); if (over || speaking) return;
      if (heard) { quiet = deaf = 0; return onHeard(heard); }
      if (bad === 'not-allowed' || bad === 'service-not-allowed') { setMute(true); onMode('idle', 'المايك مقفول'); return onNote('دوس «افتح المايك» ووافق. على الآيفون لازم الإملاء يكون شغال: الإعدادات، عام، لوحة المفاتيح، تفعيل الإملاء.'); }
      if (bad && !['no-speech', 'aborted'].includes(bad)) { setMute(true); onMode('idle', 'اكتب سؤالك تحت'); return onNote('التعرف على الكلام مش شغال دلوقتي. اتأكد من النت ودوس «افتح المايك»، أو اكتب سؤالك تحت.'); }
      if (!alive) { sess++; if (++deaf >= (log.includes('A') ? 3 : 2)) { onMode('idle', 'دوس على آسية واتكلم'); onNote(`مش سامعة حاجة من المايك. دوس على آسية مرة واتكلم. (${log})`); return; } }
      else if (++quiet >= 6) { setMute(true); return onMode('idle', 'دوس «افتح المايك» لما تحب تتكلم'); }
      after = setTimeout(listen, alive ? 200 : 500);
    };
    me.onstart = () => mark('S'); me.onaudiostart = () => { mark('A'); }; me.onspeechstart = () => { alive = true; mark('V'); };
    me.onresult = e => { alive = true; const t = [...e.results].map(x => x[0].transcript).join(' ').replace(/\s+/g, ' ').trim(); if (!t) return; if (!heard) mark('R'); heard = t; onPartial(t); clearTimeout(hush1); hush1 = setTimeout(() => finish('T'), e.results[e.results.length - 1].isFinal ? 350 : 1300); };
    me.onerror = e => { bad = e.error; mark(`E:${bad} `); if (bad === 'no-speech') alive = true; later(() => finish('X'), 400); };
    me.onend = () => { if (log.includes('A')) alive ||= bad === ''; finish('N'); };
    session(SESS[sess % SESS.length]);
    try { me.start(); onMode('listening', 'سامعاك، اتكلم'); } catch { mark('!'); return finish('C'); }
    later(() => { if (!/[SA]/.test(log)) finish('0'); }, 3500); later(() => { if (!alive) finish('W'); }, 6500); later(() => { if (!heard) finish('Q'); }, 11000); later(() => finish('L'), 30000);
  }
  function hush() { const m = rec; rec = null; calm(); onPartial(''); try { m?.abort(); } catch { /* واقف أصلًا */ } }
  /** بيقفل الصوت خالص قبل ما المايك يفتح، عشان الآيفون يسيب المايك */
  function release() { if (!player) return; player.onended = player.onerror = null; player.pause(); player.removeAttribute('src'); player.load(); }
  function silence() { clearTimeout(guard); clearTimeout(after); line = null; if (player) { player.onended = player.onerror = null; player.pause(); } if (tts?.speaking || tts?.pending) tts.cancel(); }
  /** بيقول الأجزاء ورا بعض، كل واحد بصوت صاحبه */
  function say(parts, repeat) {
    hush(); silence(); const mine = ++turn; speaking = true; last = parts; onNote(''); session('playback');
    parts.slice(1).forEach(p => { const u = url(p); if (u) fetch(u).catch(() => {}); });
    const play = i => {
      if (mine !== turn || over) return; clearTimeout(guard);
      if (i >= parts.length) { speaking = false; release(); onMode('listening', 'لحظة واتكلم'); after = setTimeout(listen, 350); return; }
      let gone = false; const p = parts[i], next = () => { if (gone || mine !== turn || over) return; gone = true; clearTimeout(guard); after = setTimeout(() => play(i + 1), i + 1 < parts.length ? 180 : 0); };
      const blocked = () => { if (gone || mine !== turn || over) return; onNote('الصوت ما اشتغلش، والرد مكتوب قدامك. دوس «سمّعني تاني».'); next(); };
      onPart({ ...p, repeat }); const src = url(p);
      if (!player || !src) return robot(p.text, next, blocked);
      player.onended = next; player.onerror = () => { if (!gone && mine === turn && !over) robot(p.text, next, blocked); };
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
    get muted() { return muted; }, say: parts => say(parts), again: () => last.length && say(last, true),
    cut() { turn++; silence(); release(); speaking = false; deaf = 0; if (muted) setMute(false); listen(); },
    /** دوسة على آسية وهي ساكتة: مايك جديد */
    retry() { hush(); clearTimeout(after); deaf = quiet = 0; onNote(''); if (muted) setMute(false); listen(); },
    mute(m) { setMute(m); quiet = deaf = 0; if (m) { hush(); if (!speaking) onMode('idle', 'المايك مكتوم'); } else { onNote(''); listen(); } },
    end() { over = true; turn++; hush(); silence(); session('auto'); },
  };
}

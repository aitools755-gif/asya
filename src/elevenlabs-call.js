// المكالمة جوه الصفحة: صوت آسية من ElevenLabs، والكلام بيظهر مكتوب وإنتوا بتتكلموا
import { Conversation } from '@elevenlabs/client';
import { freeCall } from './free.js';

const AGENT = 'agent_5501mb939d2pehp8dazg7gzbt2dt';
const CHIPS = ['إزيك يا آسية؟', 'أداء الأسبوع عامل إيه؟', 'أنهي حملة بتخسّرني وليه؟', 'أوزع الميزانية إزاي؟'];
// الرصيد خلصان لحد التاريخ ده، فبنبدأ بالصوت المجاني على طول. لو الرصيد اتشحن قبلها، قدّم التاريخ
const PAID_FROM = Date.parse('2027-01-29T22:05:00Z');
const IDLE = 'دوس على آسية وكلّمها';
// الروبوت اللي بينوّر حسب الكلام. أول تطابق بيكسب
const TOPICS = [['analysis', /ليه|سبب|مقارن|نسبة الشراء|نسبة النقر/], ['budget', /ميزاني|أوزع|توزيع|أزود|أقلل/], ['report', /تقرير|ملخص/], ['content', /اكتب|إعلان واحد|بوست/], ['performance', /أداء|صرف|إيراد|أوردر|بيرجّع|كسب/], ['campaigns', /حملة|حملات|ريلز|سلة|واتساب|أحذية|الأحذية|جاكيت/]];

export function startChat({ $, S }) {
  let live = null, starting = null, wanted = false, frame = 0, hideTimer = 0, last = '', queue = [];
  const status = (s, t) => { document.body.dataset.state = s; $('status').textContent = t; };
  const note = (t, err) => { $('note').textContent = $('live-note').textContent = t; $('note').hidden = $('live-note').hidden = !t; for (const n of ['note', 'live-note']) $(n).classList.toggle('err', Boolean(err)); };
  const lit = id => document.querySelectorAll('.dept').forEach(e => e.classList.toggle('on', e.id === `d-${id}`));
  const topic = t => { const hit = TOPICS.find(([, r]) => r.test(t)); lit(hit?.[0]); };
  const buttons = () => { const on = Boolean(live || starting); $('call').textContent = on ? 'اقفل المكالمة' : 'كلّم آسية'; $('call').classList.toggle('main', !on); $('mute').hidden = !live; $('again').hidden = !live?.again; if (!live) { $('mute').textContent = 'اقفل المايك'; $('mute').setAttribute('aria-pressed', 'false'); } $('core').setAttribute('aria-label', on ? 'اقفل المكالمة مع آسية' : 'كلّم آسية بالصوت'); };
  function bubble(text, me) {
    const d = document.createElement('div'); d.className = `msg${me ? ' me' : ''}`; d.textContent = text; $('log').append(d); $('log').scrollTop = $('log').scrollHeight;
    $('caption').textContent = `${me ? 'إنت' : 'آسية'}: ${text}`; $('caption').hidden = false; return d;
  }
  function pulse() {
    cancelAnimationFrame(frame);
    const step = () => { if (!live) { $('core').style.boxShadow = ''; return; } const v = Math.min(1, (document.body.dataset.state === 'speaking' ? live.getOutputVolume() : live.getInputVolume()) * 2.2); $('core').style.boxShadow = `0 0 0 ${Math.round(v * 22)}px color-mix(in srgb, var(--state) 28%, transparent)`; frame = requestAnimationFrame(step); };
    step();
  }
  const WHY = { NotAllowedError: 'المايك مقفول. اسمح بيه من إعدادات الموقع في المتصفح، وبعدها دوس على آسية.', NotFoundError: 'مفيش مايك على الجهاز ده.', NotReadableError: 'المايك مستخدم في برنامج تاني. اقفله وجرّب تاني.' };
  function ended(d) {
    live = null; starting = null; buttons(); lit(); status('idle', IDLE); $('core').style.boxShadow = '';
    if (d?.reason === 'error') note('المكالمة قفلت. ممكن تكون حد المكالمات أو الرصيد خلص، أو النت قطع. جرّب تاني.', true);
  }
  function start() {
    if (live) return Promise.resolve(live); if (starting) return starting;
    note(''); wanted = true; if (Date.now() < PAID_FROM) return Promise.resolve(free()); status('thinking', 'بوصّلك بآسية');
    if (!navigator.mediaDevices?.getUserMedia) { status('idle', IDLE); note('المايك مش شغال من هنا. افتح الصفحة من لينكها على كروم أو سفاري.', true); return Promise.resolve(null); }
    const mine = starting = Conversation.startSession({
      agentId: AGENT, connectionType: 'websocket',
      onMessage: ({ message, source }) => { const t = message?.trim(); if (!t) return; const me = source === 'user'; if (me && t === last) { last = ''; return; } bubble(t, me); if (me) topic(t); },
      onModeChange: ({ mode }) => { if (wanted) mode === 'speaking' ? status('speaking', 'آسية بتتكلم') : status('listening', 'اتكلم، آسية سامعاك'); },
      onInterruption: () => wanted && status('listening', 'اتكلم، آسية سامعاك'),
      onDisconnect: d => { if (wanted) { wanted = false; ended(d); } },
      onError: m => console.warn('call', m),
    }).then(c => {
      if (starting !== mine) { c.endSession().catch(() => {}); return null; }
      live = c; starting = null; buttons(); pulse(); if (document.body.dataset.state === 'thinking') status('listening', 'اتكلم، آسية سامعاك');
      for (const t of queue.splice(0)) send(t); return c;
    }).catch(e => {
      if (starting !== mine) return null;
      console.warn('call failed', e);
      if (/not available|quota|limit/i.test(`${e?.message} ${e?.closeReason ?? ''}`)) return free();
      wanted = false; queue = []; ended(); note(WHY[e?.name] ?? 'المكالمة ما اشتغلتش. اتأكد من النت وجرّب تاني.', true); return null;
    });
    buttons(); return mine;
  }
  // رصيد ElevenLabs خلص: نكمل بصوت المتصفح المجاني
  function free() {
    const said = 'الصوت المجاني شغال لحد ما رصيد ElevenLabs يرجع. مش سامع؟ علّي الصوت ودوس «سمّعني تاني».';
    live = freeCall({ S, onMessage: (t, me) => { bubble(t, me); if (me) topic(t); }, onMode: status,
      onNote: (t, off) => { if (off) { $('mute').setAttribute('aria-pressed', 'true'); $('mute').textContent = 'افتح المايك'; } if (t) note(t, true); } });
    starting = null; buttons(); pulse(); note(said);
    const q = queue.splice(0); if (q.length) q.forEach(send); else live.greet();
    return live;
  }
  function stop() { const c = live; wanted = false; queue = []; ended(); c?.endSession().catch(() => {}); }
  function send(t) { last = t; bubble(t, true); topic(t); live.sendUserMessage(t); }
  function ask(t) { t = t.trim(); if (!t) return; if (live) return send(t); queue.push(t); start(); }

  $('chips').innerHTML = CHIPS.map(c => `<button type="button" data-ask="${c}">${c}</button>`).join('');
  $('form').onsubmit = e => { e.preventDefault(); const t = $('text').value; $('text').value = ''; ask(t); };
  $('text').oninput = () => live?.sendUserActivity();
  $('call').onclick = $('core').onclick = () => live || starting ? stop() : start();
  $('again').onclick = () => live?.again?.();
  $('mute').onclick = () => { const on = $('mute').getAttribute('aria-pressed') !== 'true'; live?.setMicMuted(on); $('mute').setAttribute('aria-pressed', on); $('mute').textContent = on ? 'افتح المايك' : 'اقفل المايك'; };
  $('adform').onsubmit = e => { e.preventDefault(); const v = id => $(id).value.trim(); ask(`اكتبيلي إعلان. المنتج: ${v('ad-product')}. الجمهور: ${v('ad-audience') || 'مش محدد'}. العرض: ${v('ad-offer') || 'مفيش'}.`); location.hash = 'home'; setTimeout(() => $('chat').scrollIntoView({ block: 'start' }), 50); };
  // المكالمة بتتحسب من الرصيد، فبتقفل لو الصفحة اتقفلت أو اتسابت في الخلفية
  addEventListener('pagehide', () => live && stop());
  document.addEventListener('visibilitychange', () => { clearTimeout(hideTimer); if (document.hidden && (live || starting)) hideTimer = setTimeout(stop, 20000); });

  // أول ما الصفحة تفتح: لو المتصفح سامح بالصوت نبدأ لوحدنا، ولو لأ أول دوسة في أي حتة بتبدأ
  (async () => {
    buttons(); let heard = false; const mic = await navigator.permissions?.query({ name: 'microphone' }).then(p => p.state, () => 'prompt') ?? 'prompt';
    try { const a = new AudioContext(); await Promise.race([a.resume(), new Promise(r => setTimeout(r, 400))]); heard = a.state === 'running'; a.close(); } catch { /* نستنى الدوسة */ }
    if (mic === 'denied') return note(WHY.NotAllowedError, true);
    if (live || starting || document.hidden) return;
    if (heard && Date.now() >= PAID_FROM) return void start();
    status('idle', 'دوس في أي حتة وابدأ الكلام');
    document.addEventListener('click', function first(e) { if (e.target.closest('input,label,header,.bar')) return; document.removeEventListener('click', first); if (!e.target.closest('#core,#call,[data-ask],#send,#ad-go')) start(); });
  })();
  return { ask, forget() {} };
}

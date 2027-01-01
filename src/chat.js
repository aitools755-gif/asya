// المكالمة: آسية بتسمع، وتحوّل على المتخصص، والمسرح بيوري مين بيتكلم
import { voiceCall } from './voice.js';
import { TEAM, NAME, GREET, BACK, periodOf } from './team.js';
import { reply, tap } from './consult.js';

const CHIPS = ['معايا عميل في مجال العطور', 'عندي مشكلة في الحملة', 'اعمل ميديا بلان', 'معايا عميل عايز موقع', 'خوارزمية ميتا بتشتغل إزاي؟', 'خطة سيو', 'إزاي أكتب كوبي رايتنج؟', 'بريف مونتاج', 'أطلب من العميل كام؟', 'الكورسات'];
const COLOR = Object.fromEntries(TEAM.map(([id, , c]) => [id, c])), BARS = 41;

export function startChat({ $, esc, S, mini, setDays, sync }) {
  let live = null, frame = 0, hideTimer = 0, level = 0, who = 'asya'; const ctx = {}, body = document.body;
  const note = t => { for (const n of ['note', 'live-note']) { $(n).textContent = t; $(n).hidden = !t; } };
  $('wave').innerHTML = '<i></i>'.repeat(BARS); const bars = [...$('wave').children];

  function buttons() {
    const on = Boolean(live), st = body.dataset.state; $('end').hidden = !on; $('cut').hidden = !on; $('cut').textContent = st === 'speaking' ? 'قاطع' : 'سمّعني تاني';
    $('call').textContent = !on ? 'كلّم آسية' : live.muted ? 'افتح المايك' : 'اكتم المايك'; $('call').setAttribute('aria-pressed', String(on && !live.muted));
    $('core').setAttribute('aria-label', !on ? 'كلّم آسية بالصوت' : st === 'speaking' ? 'قاطع الكلام' : 'آسية');
  }
  /** وإنت في قسم تاني، المكالمة شغالة وده بيرجّعك */
  function float() { const home = ['', '#home'].includes(location.hash), qk = $('quick'); if (home !== !qk.classList.contains('sheet')) { qk.classList.toggle('sheet', !home); home ? document.querySelector('.dock').before(qk) : body.append(qk); } const f = $('float'); f.hidden = !live || ['', '#home'].includes(location.hash); f.textContent = `${$('who').textContent}: ${$('status').textContent}`; }
  addEventListener('hashchange', float); new MutationObserver(float).observe($('status'), { childList: true });
  function mode(state, text) { body.dataset.state = state; $('status').textContent = text; if (state !== 'speaking') point(null); buttons(); }
  /** السهم والإضاءة. talking: المتخصص نفسه بيتكلم */
  function point(id, talking) {
    who = talking ? id : 'asya'; body.dataset.who = talking ? 'agent' : 'asya'; $('orbit').classList.toggle('aim', Boolean(id));
    document.querySelectorAll('.dept').forEach(e => { const on = e.dataset.dept === id; e.classList.toggle('on', on); e.classList.toggle('talk', on && Boolean(talking)); });
    if (id) { $('ray').setAttribute('transform', `rotate(${$(`d-${id}`).dataset.turn} 50 50)`); $('beam').style.color = COLOR[id]; }
    if (talking) body.style.setProperty('--state', COLOR[id]); else body.style.removeProperty('--state');
    $('who').textContent = talking ? NAME[id] : 'آسية';
  }
  function bubble(text, from) {
    const d = document.createElement('div'); d.className = `msg${from === 'me' ? ' me' : ''}`; if (from !== 'me') { const b = document.createElement('b'); b.textContent = NAME[from] ?? 'آسية'; b.style.color = COLOR[from] ?? 'var(--noor)'; d.append(b); } d.append(text); $('log').append(d); $('log').scrollTop = $('log').scrollHeight;
  }
  function card(p) {
    const c = COLOR[p.to] ?? '#ff7f47', name = NAME[p.to]; $('card').hidden = false; $('card').style.setProperty('--c', c);
    $('card').innerHTML = `<header><span>${mini(c)}</span><b>${name ?? 'آسية'}</b>${name || p.link ? `<a href="#${p.link || p.to}">${p.link ? 'افتح الخطة المكتوبة' : 'افتح القسم'}</a>` : ''}</header><p>${esc(p.text)}</p>${p.facts?.length ? `<dl>${p.facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>` : ''}`;
  }
  /** اختيارات سريعة: لو المايك ما لقطش، دوسة تكفي */
  function quick(p) { $('quick').hidden = false; $('quick').innerHTML = `<p>${esc(p.text)}</p><div>${p.q.map(x => `<button type="button" data-ask="${x}">${x}</button>`).join('')}${p.link ? `<a href="#${p.link}">افتحها مكتوبة</a>` : ''}</div>`; }
  function show(p) { if (location.hash !== `#${p.open}`) location.hash = p.open; if (p.open === 'learn' && p.at >= 0) setTimeout(() => $(`course-${p.at}`)?.scrollIntoView({ block: 'start', behavior: 'smooth' }), 120); if (p.open === 'plan') setTimeout(() => $('plan-tabs')?.scrollIntoView({ block: 'start', behavior: 'smooth' }), 120); }
  /** لو قاطعها قبل ما توصل للسؤال أو للخطة، يظهروا على طول */
  let due = [];
  function cut() { live.cut(); for (const p of due) { if (p.open) show(p); if (p.q) { quick(p); $('card').hidden = true; } } due = []; }
  function onPart(p) { // بداية كل جملة
    if (p.open && !p.repeat) show(p); due = due.filter(x => x !== p);
    const agent = Boolean(NAME[p.to]); body.dataset.state = 'speaking'; point(agent ? p.to : p.via ?? null, agent);
    $('status').textContent = p.via ? `بتحوّلك على ${NAME[p.via]}` : 'بيرد عليك'; if (!agent && !p.via) $('status').textContent = 'بترد عليك'; if (p.q) { quick(p); $('card').hidden = true; } else if (!p.via) { card(p); $('quick').hidden = true; } if (!p.repeat) bubble(p.text, p.to); buttons();
  }
  function loop() {
    cancelAnimationFrame(frame); const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
    const step = now => {
      const st = body.dataset.state, talk = st === 'speaking', t = now / 1000, want = talk ? .5 + .28 * Math.sin(t * 9.1) + .22 * Math.sin(t * 15.7) : st === 'listening' ? .2 + .08 * Math.sin(t * 2.4) : .04; level += (want - level) * .25;
      if (!calm) { $('halo').style.setProperty('--v', level.toFixed(3)); body.style.setProperty('--mouth', talk ? (.3 + level).toFixed(2) : '0');
        bars.forEach((b, i) => { const mid = 1 - Math.abs(i - (BARS - 1) / 2) / (BARS / 2); b.style.transform = `scaleY(${(.08 + level * mid * (.55 + .45 * Math.sin(t * 11 + i * 1.7))).toFixed(3)})`; }); }
      frame = live ? requestAnimationFrame(step) : 0;
    };
    frame = requestAnimationFrame(step);
  }
  const ask4 = text => { $('quick').hidden = true; const d = ctx.ask && ctx.ask !== 'offer' ? null : periodOf(text); if (d && d !== S.days) setDays(d); try { const r = reply(text, S, ctx); sync(ctx); due = r.filter(p => p.q || p.open); return r; } catch (e) { console.error(e); return [{ to: 'asya', text: 'حصلت مشكلة في قراية الأرقام. جرّب تاني.', facts: [] }]; } };
  function open(first) {
    if (live) return live.say(first); note('');
    live = voiceCall({ onPart, onMode: mode, onNote: note, onPartial: t => { $('heard').textContent = t; $('heard').hidden = !t; }, onHeard: t => { bubble(t, 'me'); live.say(ask4(t)); }, onMute: buttons }); loop(); live.say(first);
  }
  function stop() { const c = live; live = null; $('quick').hidden = true; c?.end(); note(''); mode('idle', 'دوس على آسية وكلّمها'); }
  let met = false; const hello = () => { open([{ to: 'asya', text: met ? BACK : GREET, facts: [] }]); met = true; };
  const ask = t => { t = t.trim(); if (!t) return; bubble(t, 'me'); open(ask4(t)); };

  $('chips').innerHTML = CHIPS.map(c => `<button type="button" data-ask="${c}">${c}</button>`).join('');
  $('form').onsubmit = e => { e.preventDefault(); const t = $('text').value; $('text').value = ''; ask(t); };
  $('core').onclick = () => !live ? hello() : body.dataset.state === 'speaking' ? cut() : live.retry();
  $('call').onclick = () => live ? live.mute(!live.muted) : hello();
  $('end').onclick = stop; $('cut').onclick = () => body.dataset.state === 'speaking' ? cut() : live?.again();
  $('talk').onclick = () => $('chat').scrollIntoView({ block: 'start', behavior: 'smooth' }); $('src').onclick = () => $('data').scrollIntoView({ block: 'start', behavior: 'smooth' });
  $('orbit').addEventListener('click', e => { const d = e.target.closest('.dept'); if (d) { const v = tap(d.dataset.dept, S, ctx); sync(ctx); open(v); } });
  $('adform').onsubmit = e => { e.preventDefault(); const v = id => $(id).value.trim(); location.hash = 'home'; ask(`اكتب إعلان. المنتج: ${v('ad-product')}. الجمهور: ${v('ad-audience') || 'مش محدد'}. العرض: ${v('ad-offer') || 'مفيش'}.`); };
  addEventListener('pagehide', stop);
  document.addEventListener('visibilitychange', () => { clearTimeout(hideTimer); if (document.hidden && live) hideTimer = setTimeout(stop, 120000); else live?.back(); });
  // المتصفح بيمنع الصوت قبل أول دوسة، فأول دوسة في المسرح بتبدأ
  $('stage').addEventListener('click', e => { if (e.target.closest('button,a,.card')) return; !live ? hello() : body.dataset.state === 'speaking' ? cut() : live.retry(); });
  mode('idle', 'دوس في أي حتة وابدأ الكلام'); loop();
  return { ask, forget() { delete ctx.offer; if (live) stop(); delete ctx.camp; } };
}

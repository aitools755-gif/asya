import { parseCsv, performance as perf, compare, budget, daily, diagnose, growth, scaling, months, STEPS } from './calc.js';
import { TEAM, weekdays } from './team.js';
import { researchDoc, copyDoc, videoDoc, motionDoc, artDoc } from './craft.js';
import { seoDoc, socialDoc, webDoc, appDoc, designDoc, auditDoc, COURSES } from './expert.js';
import { NICHES, planDoc, mediaDoc, contentDoc, offerDoc, feeOf, SOURCES, SVC, egypt, local } from './market.js';
import CSV from './campaigns.csv';
import { startChat } from './chat.js';

export const $ = id => document.getElementById(id);
export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const DEPTS = TEAM;
const STAGE = { cpm: 'سعر ألف ظهور', ctr: 'نسبة النقر', cvr: 'نسبة الشراء', aov: 'متوسط الأوردر' };
const WHY = {
  cpm: ['سعر الظهور غلي', 'ممكن المنافسة زادت أو الجمهور ضيق. جرّب توسّع الجمهور أو أماكن الظهور.'],
  ctr: ['الناس بتنقر أقل', 'احتمال الإعلان اتكرر على نفس الناس. راجع معدل التكرار في مدير الإعلانات، وجرّب فيديو بأول تلات ثواني مختلفة.'],
  cvr: ['اللي بينقر بيشتري أقل', 'راجع صفحة المنتج: السرعة على الموبايل والسعر والشحن والمخزون. وممكن الإعلان بيجيب ناس مش مهتمة.'],
  aov: ['الأوردر الواحد بقى أصغر', 'جرّب عرض قطعتين، أو شحن مجاني فوق مبلغ معين.'],
};
const GOOD = { cpm: 'سعر الظهور رخص', ctr: 'الناس بتنقر أكتر', cvr: 'اللي بينقر بيشتري أكتر', aov: 'الأوردر الواحد بقى أكبر' };

// ---- الرسومات ----
const mini = c => `<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 14v10" stroke="${c}" stroke-width="4"/><circle cx="50" cy="12" r="5" fill="#fff"/><path d="M20 104c0-24 12-31 30-31s30 7 30 31z" fill="${c}"/><rect x="20" y="23" width="60" height="47" rx="21" fill="${c}"/><rect x="28" y="31" width="44" height="30" rx="14" fill="#17131f"/><rect x="38" y="38" width="7" height="13" rx="3.5" fill="#fff"/><rect x="55" y="38" width="7" height="13" rx="3.5" fill="#fff"/><rect class="mouth" x="45" y="53" width="10" height="5" rx="2.5" fill="#fff"/></svg>`;
const noor = `<svg viewBox="0 0 200 200" aria-hidden="true"><defs><linearGradient id="g1" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#ffa26f"/><stop offset="1" stop-color="#ee5f2b"/></linearGradient><linearGradient id="g2" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#a33a1c"/><stop offset="1" stop-color="#6d2415"/></linearGradient></defs>
<path d="M44 148C30 76 54 30 100 30s70 46 56 118c-4 14-22 14-28 4H72c-6 10-24 10-28-4z" fill="url(#g2)"/><path d="M34 212c0-38 26-52 66-52s66 14 66 52z" fill="url(#g1)"/><path d="M84 162l16 20 16-20z" fill="#fff3ec"/>
<rect x="52" y="52" width="96" height="88" rx="42" fill="url(#g1)"/><path d="M52 92c0-34 20-50 48-50s48 16 48 50c-12-20-30-28-62-26-16 2-28 10-34 26z" fill="url(#g2)"/>
<rect x="62" y="80" width="76" height="46" rx="22" fill="#17131f"/><rect class="eye" x="80" y="90" width="10" height="17" rx="5" fill="#fff"/><rect class="eye" x="110" y="90" width="10" height="17" rx="5" fill="#fff"/><circle cx="74" cy="112" r="4.5" fill="#ff7f47" opacity=".7"/><circle cx="126" cy="112" r="4.5" fill="#ff7f47" opacity=".7"/><path class="smile" d="M92 113q8 6 16 0" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/><rect class="mouth" x="91" y="110" width="18" height="10" rx="5" fill="#fff"/>
<path d="M46 98C42 50 66 26 100 26s58 24 54 72" fill="none" stroke="#f5f2ee" stroke-width="5"/><rect x="39" y="88" width="15" height="30" rx="7" fill="#f5f2ee"/><rect x="146" y="88" width="15" height="30" rx="7" fill="#f5f2ee"/><path d="M153 118c0 18-14 24-32 24" fill="none" stroke="#f5f2ee" stroke-width="3.5"/><circle cx="119" cy="142" r="5" fill="#f5f2ee"/></svg>`;
const ICON = { down: '<svg viewBox="0 0 28 28" aria-hidden="true"><path d="M14 3l12 22H2z" fill="#ff8f8f"/><path d="M14 11v6M14 20v1" stroke="#1c0f12" stroke-width="2.6" stroke-linecap="round"/></svg>', up: '<svg viewBox="0 0 28 28" aria-hidden="true"><circle cx="14" cy="14" r="12" fill="#53c556"/><path d="M14 20V8M9 13l5-5 5 5" fill="none" stroke="#0c1f0d" stroke-width="2.6" stroke-linecap="round"/></svg>', hold: '<svg viewBox="0 0 28 28" aria-hidden="true"><circle cx="14" cy="14" r="12" fill="#b3aebf"/><path d="M9 14l4 4 7-8" fill="none" stroke="#1b1822" stroke-width="2.6" stroke-linecap="round"/></svg>' };
$('core').innerHTML = noor; $('logo').innerHTML = mini('#ff7f47');
const R = 41; $('ticks').innerHTML = Array.from({ length: 72 }, (_, i) => `<path d="M50 ${i % 9 ? 21 : 19.5}V23" transform="rotate(${i * 5} 50 50)"/>`).join('');
DEPTS.forEach(([id, name, c], i) => { const d = i * 360 / DEPTS.length, a = (d - 90) * Math.PI / 180, x = 50 + R * Math.cos(a), y = 50 + R * Math.sin(a);
  $('spokes').insertAdjacentHTML('beforeend', `<path d="M50 26V33" transform="rotate(${d} 50 50)"/>`);
  $('orbit').insertAdjacentHTML('beforeend', `<button type="button" class="dept" id="d-${id}" data-dept="${id}" data-turn="${d}" aria-label="اسأل ${name}" style="left:${x}%;top:${y}%;--c:${c}"><i class="dots" aria-hidden="true"><u></u><u></u><u></u></i><span>${mini(c)}</span><b>${name}</b></button>`); });
$('nav').innerHTML = [['home', 'المكتب'], ['plan', 'خطط العميل'], ...DEPTS, ['learn', 'الكورسات']].map(([id, n]) => `<a href="#${id}">${n}</a>`).join('');

// ---- الحالة ----
const store = { get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); return true; } catch { return false; } } };
export const S = { rows: [], days: 30, margin: 40, marginSet: false, file: '', sim: {} };
const savedMargin = Number(store.get('noor-margin')); if (savedMargin >= 1 && savedMargin <= 95) { S.margin = savedMargin; S.marginSet = true; }
$('margin').value = S.margin;
export const even = () => Math.round(1e4 / S.margin) / 100;
const profit = t => t.revenue * S.margin / 100 - t.spend;

// ---- تنسيق ----
const num = (x, d = 0) => x == null ? 'مش متاح' : Number(x).toLocaleString('en', { maximumFractionDigits: d });
const egp = x => x == null ? 'مش متاح' : `<bdi>${x < 0 ? '−' : ''}${num(Math.abs(x))}</bdi> ر.س`;
const xr = x => x == null ? 'مش متاح' : `<bdi>${num(x, 2)}</bdi>`;
/** good: 1 الزيادة حلوة، -1 الزيادة وحشة، 0 محايد */
const chg = (x, good = 1) => x == null ? '' : x === 0 ? '<span class="chg">ثابت</span>' : `<span class="chg ${!good ? '' : x * good > 0 ? 'up' : 'down'}">${x > 0 ? '▲ زاد' : '▼ قل'} <bdi>${Math.abs(x)}%</bdi></span>`;
const md = d => `${+d.slice(8)}/${+d.slice(5, 7)}`;
const span = (a, b) => a === b ? `<bdi>${md(a)}</bdi>` : `من <bdi>${md(a)}</bdi> لـ<bdi>${md(b)}</bdi>`;
const TAG = { 1: ['up', 'كبّرها'], 0: ['hold', 'سيبها'], '-1': ['down', 'قلّلها'] };
const tag = p => { const [c, t] = TAG[Math.sign(p)]; return `<span class="tag ${c}">${t}</span>`; };

function model() {
  const o = { days: S.days }, p = perf(S.rows, o), c = compare(S.rows, o), plan = budget(S.rows, { ...o, breakeven: even() }), dx = diagnose(S.rows, o);
  const act = new Map(plan.plan.map(x => [x.campaign, x])), why = new Map(dx.campaigns.map(x => [x.campaign, x]));
  const list = p.campaigns.map(x => ({ ...x, profit: profit(x), act: act.get(x.campaign)?.change_percent ?? 0, plan: act.get(x.campaign), dx: why.get(x.campaign), chg: c.campaigns.find(y => y.campaign === x.campaign)?.change_percent ?? {} }));
  return { ...p, list, c, plan, has: c.hasPrevious, profit: profit(p.total), low: list.filter(x => x.act < 0), high: list.filter(x => x.act > 0) };
}
export function decisions(m) {
  const d = [];
  for (const x of m.low) d.push({ k: 'down', c: x.campaign, t: `قلّل ميزانية «${x.campaign}» 20%`, w: `كل ريال بيرجّع ${num(x.roas, 2)}، ونقطة التعادل ${num(even(), 2)}. ${x.conversions < 10 ? `عدد الأوردرات ${x.conversions} بس، فتابعها كام يوم قبل ما توقفها.` : 'لو ما اتحسنتش في كام يوم، وقّفها.'}` });
  for (const x of m.high) d.push({ k: 'up', c: x.campaign, t: `زوّد ميزانية «${x.campaign}» 20%`, w: `أعلى من المتوسط: كل ريال بيرجّع ${num(x.roas, 2)}. زوّد بالتدريج، لأن العائد ممكن يقل لما الجمهور يوسع.` });
  for (const x of m.list) if (x.dx?.direction < 0 && x.act >= 0) d.push({ k: 'down', c: x.campaign, t: `راجع «${x.campaign}»`, w: `العائد قل ${Math.abs(x.dx.change_percent.roas)}%. أكبر سبب في الأرقام: ${WHY[x.dx.driver][0]}.` });
  return d.length ? d : [{ k: 'hold', t: 'كمّل زي ما إنت', w: 'مفيش حملة محتاجة تغيير دلوقتي.' }];
}
const kpis = m => [
  ['الصرف', egp(m.total.spend), chg(m.c.change_percent.spend, 0)], ['الإيراد', egp(m.total.revenue), chg(m.c.change_percent.revenue)],
  ['كل ريال بيرجّع', xr(m.total.roas), chg(m.c.change_percent.roas)], ['ربح بعد الإعلانات', egp(m.profit), `<small>بهامش ${S.margin}%</small>`],
].map(([l, v, c]) => `<div class="kpi"><small>${l}</small><span class="big">${v}</span>${c}</div>`).join('');
const verdict = m => m.profit < 0 ? 'الإعلانات بتخسّرك في الفترة دي' : m.low.length === 1 ? `الحسابات كسبانة، و«${m.low[0].campaign}» بتاكل من الربح` : m.low.length ? `الحسابات كسبانة، و${m.low.length === 2 ? 'حملتين' : `${m.low.length} حملات`} محتاجين تقليل` : 'الحسابات كسبانة وكل الحملات ماشية كويس';

// ---- الشاشات ----
let M;
function home(m) {
  $('headline').textContent = verdict(m);
  $('lead').innerHTML = `${span(m.from, m.to)}: صرفت ${egp(m.total.spend)} وجابوا ${egp(m.total.revenue)} من <bdi>${num(m.total.conversions)}</bdi> أوردر.${m.has ? '' : ' مفيش فترة قبلها كاملة للمقارنة.'}`;
  $('kpis').innerHTML = kpis(m);
  $('decisions').innerHTML = decisions(m).slice(0, 4).map(d => `<div class="dec">${ICON[d.k]}<div><h3>${esc(d.t)}</h3><p>${esc(d.w)}</p>${d.c ? `<button type="button" class="link" data-ask="ليه «${esc(d.c)}» محتاجة القرار ده؟ وأنفذه إزاي خطوة بخطوة؟">اسأل آسية عنها</button>` : ''}</div></div>`).join('');
  $('call-note').textContent = S.file ? 'الردود من ملفك. إنت بتكلم موظفين ذكاء اصطناعي.' : 'الأرقام تجريبية. إنت بتكلم موظفين ذكاء اصطناعي.';
}
function performanceView(m) {
  const t = m.total, sp = t.spend || 1, rv = t.revenue || 1, big = Math.max(1, ...m.list.flatMap(x => [x.spend / sp * 100, x.revenue / rv * 100]));
  $('v-performance').innerHTML = `<h1>كل ريال رجّع ${xr(t.roas)} ريال</h1><p class="sub">${span(m.from, m.to)}، ونقطة التعادل عند ${xr(even())} بهامش ${S.margin}%.</p><div class="kpis">${[
    ['الأوردرات', `<bdi>${num(t.conversions)}</bdi>`, chg(m.c.change_percent.conversions)], ['تكلفة الأوردر', egp(t.cpa), chg(m.c.change_percent.cpa, -1)], ['نسبة النقر', `<bdi>${num(t.ctr_percent, 2)}%</bdi>`, chg(m.c.change_percent.ctr_percent)], ['ربح بعد الإعلانات', egp(m.profit), '']].map(([l, v, c]) => `<div class="kpi"><small>${l}</small><span class="big">${v}</span>${c}</div>`).join('')}</div>
  <figure class="fig"><h2>الصرف والإيراد يوم بيوم</h2><div class="legend"><span><i style="background:var(--rev)"></i>الإيراد</span><span><i style="background:var(--spend)"></i>الصرف</span></div><svg id="trend" tabindex="0" role="img" aria-label="خط الإيراد وخط الصرف لكل يوم، والأرقام في الجدول تحت"></svg>
  <details><summary>الأرقام في جدول</summary><div class="scroll"><table><thead><tr><th>اليوم</th><th>الصرف</th><th>الإيراد</th><th>أوردرات</th></tr></thead><tbody>${daily(S.rows, { days: S.days }).map(d => `<tr><td><bdi>${md(d.date)}</bdi></td><td>${egp(d.spend)}</td><td>${egp(d.revenue)}</td><td><bdi>${d.conversions}</bdi></td></tr>`).join('')}</tbody></table></div></details></figure>
  <h2>فلوسك رايحة فين، وجاية منين</h2><div class="legend"><span><i style="background:var(--spend)"></i>نصيبها من الصرف</span><span><i style="background:var(--rev)"></i>نصيبها من الإيراد</span></div>
  <div class="bars">${m.list.map(x => { const a = x.spend / sp * 100, b = x.revenue / rv * 100; return `<div class="row"><b>${esc(x.campaign)}</b><div class="pair"><i style="width:${a / big * 100}%;background:var(--spend)"></i><bdi>${Math.round(a)}%</bdi><i style="width:${b / big * 100}%;background:var(--rev)"></i><bdi>${Math.round(b)}%</bdi></div></div>`; }).join('')}</div>`;
  ro.disconnect(); ro.observe($('trend'));
}
let pts = [];
function drawTrend() {
  const s = $('trend'); if (!s || !s.clientWidth) return; const W = s.clientWidth, H = s.clientHeight, L = 44, R = 12, T = 12, B = 28, D = daily(S.rows, { days: S.days });
  const raw = Math.max(1, ...D.flatMap(d => [d.spend, d.revenue])) / 4, mag = 10 ** Math.floor(Math.log10(raw)), step = [1, 2, 2.5, 5, 10].find(k => k * mag >= raw) * mag, top = step * 4;
  const X = i => D.length < 2 ? (L + W - R) / 2 : L + i * (W - L - R) / (D.length - 1), Y = v => T + (H - T - B) * (1 - v / top), lab = v => top >= 4000 ? `${num(v / 1000, 1)}K` : num(v, 1);
  let h = ''; for (let i = 0; i <= 4; i++) h += `<path d="M${L} ${Y(step * i)}H${W - R}" stroke="#39334a"/><text x="${L - 8}" y="${Y(step * i) + 4}" text-anchor="end">${lab(step * i)}</text>`;
  const every = Math.ceil(D.length / Math.max(2, Math.floor((W - L) / 58))); D.forEach((d, i) => { if ((D.length - 1 - i) % every === 0) h += `<text x="${X(i)}" y="${H - 6}" text-anchor="${i === D.length - 1 && D.length > 1 ? 'end' : 'middle'}">${md(d.date)}</text>`; });
  for (const [k, c] of [['revenue', 'var(--rev)'], ['spend', 'var(--spend)']]) { h += `<path d="M${D.map((d, i) => `${X(i)} ${Y(d[k])}`).join('L')}" fill="none" stroke="${c}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>`; const i = D.length - 1; h += `<circle cx="${X(i)}" cy="${Y(D[i][k])}" r="5" fill="${c}" stroke="var(--bg)" stroke-width="2"/>`; }
  s.innerHTML = `${h}<path id="cross" stroke="#b3aebf" d=""/>`; pts = D.map((d, i) => ({ d, x: X(i), T, B: H - B }));
}
const ro = new ResizeObserver(drawTrend);
function tip(i, r) {
  const p = pts[i], t = $('tip'); if (!p) return; $('cross')?.setAttribute('d', `M${p.x} ${p.T}V${p.B}`);
  t.innerHTML = `<b>${md(p.d.date)}</b><br><i style="background:var(--rev)"></i>الإيراد ${egp(p.d.revenue)}<br><i style="background:var(--spend)"></i>الصرف ${egp(p.d.spend)}<br>أوردرات <bdi>${p.d.conversions}</bdi>`; t.hidden = false;
  const x = r.left + p.x; t.style.left = `${Math.max(8, x + t.offsetWidth + 20 > innerWidth ? x - t.offsetWidth - 12 : x + 12)}px`; t.style.top = `${Math.max(8, r.top + 16)}px`;
}
let at = -1; const noTip = () => { $('tip').hidden = true; at = -1; $('cross')?.setAttribute('d', ''); };
const over = e => { const s = e.target.closest?.('#trend'); if (!s) return noTip(); const r = s.getBoundingClientRect(), x = e.clientX - r.left; at = pts.reduce((m, p, i) => Math.abs(p.x - x) < Math.abs(pts[m].x - x) ? i : m, 0); tip(at, r); };
addEventListener('pointermove', over); addEventListener('pointerdown', over); addEventListener('scroll', noTip, { passive: true });
addEventListener('keydown', e => { if (e.target.id !== 'trend' || !/^Arrow(Left|Right)$/.test(e.key)) return; e.preventDefault(); at = at < 0 ? pts.length - 1 : Math.min(pts.length - 1, Math.max(0, at + (e.key === 'ArrowRight' ? 1 : -1))); tip(at, e.target.getBoundingClientRect()); });

const reason = x => { const d = x.dx; if (!d) return ''; if (d.driver && d.direction < 0) return `${WHY[d.driver][0]}. ${WHY[d.driver][1]}`; if (d.driver) return `${GOOD[d.driver]}، وده أكبر سبب للتحسن.`; return d.change_percent.roas == null ? 'مفيش فترة قبلها كاملة للمقارنة.' : 'العائد قريب من الفترة اللي قبلها.'; };
function salesView(m) {
  const t = m.total, D = daily(S.rows, { days: S.days }), aov = t.conversions ? t.revenue / t.conversions : null, list = [...m.list].sort((a, b) => b.revenue - a.revenue), big = Math.max(1, list[0]?.revenue), w = weekdays(S.rows), mo = months(S.rows), topMo = Math.max(1, ...mo.map(x => x.revenue)), best = D.reduce((a, b) => b.revenue > a.revenue ? b : a);
  const bars = (rows, max) => `<div class="bars">${rows.map(([n, v, c]) => `<div class="row"><b>${n}</b><div class="pair wide"><i style="width:${v / max * 100}%;background:var(--rev)"></i><span>${egp(v)} ${c ?? ''}</span></div></div>`).join('')}</div>`;
  $('v-sales').innerHTML = `<h1>بعت بـ${egp(t.revenue)}</h1><p class="sub">${span(m.from, m.to)}. دي المبيعات اللي جت من الإعلانات بس. مبيعات المتجر كلها بتيجي من سلة أو زد.</p><div class="kpis">${[['الأوردرات', `<bdi>${num(t.conversions)}</bdi>`, chg(m.c.change_percent.conversions)], ['أوردرات في اليوم', `<bdi>${num(t.conversions / D.length, 1)}</bdi>`, ''], ['متوسط الأوردر', egp(aov), ''], ['أعلى يوم', egp(best.revenue), `<small>${md(best.date)}</small>`]].map(([l, v, c]) => `<div class="kpi"><small>${l}</small><span class="big">${v}</span>${c}</div>`).join('')}</div>
  <h2 class="gap">مين باع أكتر</h2>${bars(list.map(x => [esc(x.campaign), x.revenue, chg(x.chg.revenue)]), big)}
  ${mo.length > 1 ? `<h2 class="gap">شهر بشهر</h2>${bars(mo.map((x, i) => [span(x.from, x.to), x.revenue, i ? chg(Math.round((x.revenue / mo[i - 1].revenue - 1) * 100)) : '']), topMo)}` : ''}
  <h2 class="gap">أقوى أيام الأسبوع</h2>${bars(w.map(x => [x.name, x.avg]), Math.max(1, w[0]?.avg))}<p class="note">متوسط البيع في اليوم، من آخر 90 يوم.</p>`;
}
const chips = () => `<div class="chips" role="group" aria-label="المجال">${NICHES.map(n => `<button type="button" data-niche="${n.id}" aria-pressed="${n.id === pick}" ${n.id === pick ? 'style="background:var(--raise)"' : ''}>${n.name}</button>`).join('')}</div>`;
function rivalsView() {
  const x = niche(), q = encodeURIComponent(x.q), L = [['إعلانات فيسبوك وإنستجرام', `https://www.facebook.com/ads/library/?active_status=active&ad_type=all&country=${x.eg ? 'EG' : 'SA'}&q=${q}&search_type=keyword_unordered`, `الإعلانات الشغالة دلوقتي في ${x.eg ? 'مصر' : 'السعودية'} بكلمة «${x.q}»`], ['أفضل إعلانات تيك توك', 'https://ads.tiktok.com/business/creativecenter/inspiration/topads/pc/ar', 'اختار البلد والمجال من الفلتر'], ['بحث جوجل', `https://www.google.com/search?q=${q}&gl=sa&hl=ar`, 'شوف مين بيعلن في أول الصفحة']];
  $('v-rivals').innerHTML = `<h1>منافسين ${x.name}</h1><p class="sub">افتح اللينك وشوف إعلاناتهم الحقيقية. الصفحة دي مش بتسحب بيانات المنافسين لوحدها.</p>${mkSeg()}${chips()}<div class="links">${L.map(([n, u, d]) => `<a href="${u}" target="_blank" rel="noopener"><b>${n}</b><small>${d}</small></a>`).join('')}</div><h2 class="gap">بص على إيه</h2><p>${x.look}.</p><h2 class="gap">فرصتك</h2><p>${x.gap}.</p><h2 class="gap">اكتب عن كل منافس</h2><ul><li>أول جملة في إعلانه</li><li>العرض والسعر بالشحن</li><li>شغال من إمتى. الإعلان القديم غالبًا بيكسب</li><li>شكاوى عملائه في التعليقات</li></ul>`;
}
const plan = { budget: 10000, aov: 250, margin: 40, client: '', fee: 0, mk: 'sa', svc: 'ads' };
let tab = 'media'; const TABS = { media: ['ميديا بلان', mediaDoc], strategy: ['استراتيجي بلان', planDoc], content: ['كونتنت بلان', contentDoc], offer: ['عرض السعر', offerDoc], audit: ['قايمة الفحص', auditDoc], seo: ['سيو', seoDoc], social: ['سوشيال', socialDoc], design: ['تصميمات', designDoc], web: ['موقع', webDoc], app: ['تطبيق', appDoc], research: ['ريسيرش', researchDoc], copy: ['كوبي', copyDoc], video: ['مونتاج', videoDoc], motion: ['موشن', motionDoc], art: ['آرت دايركشن', artDoc] };
const niche = () => { const x = NICHES.find(n => n.id === pick); return plan.mk === 'eg' ? egypt(x) : x; }, cur = () => plan.mk === 'eg' ? 'بالجنيه' : 'بالريال';
const mkSeg = () => `<div class="seg mk" role="group" aria-label="السوق">${[['sa', 'السعودية'], ['eg', 'مصر']].map(([k, n]) => `<button type="button" data-mk="${k}" aria-pressed="${k === plan.mk}">${n}</button>`).join('')}</div>`;
function planView() {
  const f = (k, l, t = 'number') => `<label for="p-${k}">${l}<input id="p-${k}" data-p="${k}" type="${t}" ${t === 'number' ? 'inputmode="numeric" min="1"' : ''} value="${esc(plan[k])}"></label>`;
  const ads = ['media', 'strategy'].includes(tab) || tab === 'offer' && plan.svc === 'ads', money = ads || tab === 'audit';
  $('v-plan').innerHTML = `<h1>خطط العميل</h1><p class="sub">اختار السوق والمجال، واكتب الأرقام، والخطة تتحسب قدامك.</p>${mkSeg()}${chips()}<div class="pform">${money ? `${ads ? f('budget', `الميزانية في الشهر ${cur()}`) : ''}${f('aov', `${niche().lead ? 'قيمة العميل' : 'متوسط الطلب'} ${cur()}`)}${f('margin', 'هامش الربح %')}` : ''}${f('client', 'اسم العميل، لو عايز', 'text')}${tab === 'offer' ? f('fee', `أتعابك ${cur()}`).replace('value="0"', `value="${plan.svc === 'ads' ? feeOf(plan.budget) : ''}"`) : ''}</div>
  <div class="tabs" id="plan-tabs" role="group" aria-label="نوع الخطة">${Object.entries(TABS).map(([k, [n]]) => `<button type="button" data-tab="${k}" aria-pressed="${k === tab}">${n}</button>`).join('')}</div>${tab === 'offer' ? `<div class="seg svc" role="group" aria-label="الخدمة">${Object.entries(SVC).map(([k, n]) => `<button type="button" data-svc="${k}" aria-pressed="${k === plan.svc}">${n}</button>`).join('')}</div>${plan.svc === 'ads' ? '<p class="note">رقم الأتعاب بداية مقترحة: 15% من الميزانية، وما يقلش عن 2,000. غيّره على حسب وقتك وخبرتك.</p>' : ''}` : ''}
  <div class="acts"><button type="button" class="main" id="plan-copy">انسخ الخطة</button><button type="button" id="plan-save">نزّلها ملف</button></div><article class="paper" id="plan-doc"></article><details class="src"><summary>مصادر أجنبية للمراجعة</summary><ul>${SOURCES.map(([n, u]) => `<li><a href="${u}" target="_blank" rel="noopener">${n}</a></li>`).join('')}</ul></details>`; planPaper();
}
const planNow = () => local(TABS[tab][1](niche(), plan), niche());
const planHtml = d => `<h1>${esc(d.title)}</h1>${d.sections.map(([h, l]) => `<h2>${h}</h2><ul>${l.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`).join('')}<small>${d.note}</small>`;
function planPaper() { $('plan-doc').innerHTML = planHtml(planNow()); }
let pick = 'perfume';
const paper = d => `<article class="paper">${planHtml(local(d, niche()))}</article>`;
function skillViews() {
  const go = (k, n) => `<p><button type="button" class="main" data-open="${k}">${n}</button></p>`;
  $('v-seo').innerHTML = `<h1>السيو</h1><p class="sub">خطة 3 شهور على حسب المجال والسوق.</p>${mkSeg()}${chips()}${go('seo', 'افتحها في خطط العميل')}${paper(seoDoc(niche(), plan))}`;
  $('v-social').innerHTML = `<h1>السوشيال والتصميم</h1><p class="sub">خطة المحتوى الشهرية، وبريف التصميمات.</p>${mkSeg()}${chips()}${go('social', 'افتحها في خطط العميل')}${paper(socialDoc(niche(), plan))}${paper(designDoc(niche(), plan))}`;
  $('v-web').innerHTML = `<h1>المواقع والتطبيقات</h1><p class="sub">أسئلة العميل، والخطوات، وقايمة التسليم.</p>${go('web', 'افتحها في خطط العميل')}${paper(webDoc(niche(), plan))}${paper(appDoc(niche(), plan))}`;
}
$('v-learn').innerHTML = `<h1>مكتبة الكورسات</h1><p class="sub">كورسات يوتيوب مجانية، متقسمة على شغلك. اختيارها من العنوان والقناة والمدة، مش من مشاهدة الفيديوهات.</p><nav class="jump" aria-label="مواضيع الكورسات">${COURSES.map(([h], k) => `<button type="button" data-jump="${k}">${h}</button>`).join('')}</nav>${COURSES.map(([h, l], k) => `<h2 class="gap" id="course-${k}">${h}</h2><div class="links">${l.map(([n, d, v]) => `<a href="https://www.youtube.com/watch?v=${v}" target="_blank" rel="noopener"><b>${n.includes(': ') ? `<bdi>${n.split(': ')[0]}</bdi>: ${n.split(': ').slice(1).join(': ')}` : n}</b><small>${d}</small></a>`).join('')}</div>`).join('')}`;
/** الأرقام الافتراضية بس هي اللي بتتغير مع السوق، مش اللي المستخدم كتبه */
const DEF = { sa: { budget: 10000, aov: 250 }, eg: { budget: 30000, aov: 700 } };
function setMk(mk) { for (const k of ['budget', 'aov']) if (plan[k] === DEF[plan.mk][k]) plan[k] = DEF[mk][k]; plan.mk = mk; }
const redo = () => { marketView(); rivalsView(); planView(); skillViews(); };
function marketView() {
  const x = niche(), P = { 'فيسبوك وإنستجرام': '#8fa3ff', 'لينكدإن': '#7fd4ff', 'سناب': '#f4bd3d', 'تيك توك': '#3fd0c9', 'إنستجرام': '#f277b6', 'جوجل': '#62b6ff' }, body = s => s.replace(/^[^.]*\. (?=الأولى)/, '');
  $('v-market').innerHTML = `<h1>${x.name} في ${x.eg ? 'مصر' : 'السعودية'}</h1><p class="sub">اختار المجال وشوف تعلن فين وتقول إيه.</p>${mkSeg()}${chips()}
  <h2 class="gap">تعلن فين</h2><p>${x.why}</p><div class="bars">${x.split.map(([p, v]) => `<div class="row"><b>${p}</b><div class="pair"><i style="width:${v * 1.8}%;background:${P[p]}"></i><bdi>${v}%</bdi></div></div>`).join('')}</div><p class="note">تقسيمة بداية للتجربة من خبرة عامة، مش أرقام مقاسة. بعد أسبوعين وزّع على حسب تكلفة الأوردر عندك.</p>
  <h2 class="gap">أفكار الإعلانات</h2><p>${body(x.say)}</p><h2 class="gap">المواسم والعروض</h2><p>${x.when}</p><h2 class="gap">خد بالك</h2><p>${x.care}</p><p><button type="button" class="link" data-ask="كلمني عن نيتش ${x.name}">خليه يشرحلي بصوته</button></p>`;
}
function analysisView(m) {
  const worst = m.list.filter(x => x.dx?.direction < 0).sort((a, b) => a.dx.change_percent.roas - b.dx.change_percent.roas)[0];
  $('v-analysis').innerHTML = `<h1>${worst ? `«${esc(worst.campaign)}» أكتر حملة وقعت` : m.has ? 'مفيش حملة عائدها وقع' : 'أرقام كل مرحلة'}</h1><p class="sub">العائد بيتحدد بأربع حاجات: سعر الظهور، النقر، الشراء، وقيمة الأوردر. الإطار البرتقالي على أكتر واحدة أثرت. الأرقام بتقول فين المشكلة، أما السبب نفسه فاحتمال محتاج مراجعة.</p>${m.list.map(x => `<div class="why"><div><h2>${esc(x.campaign)}</h2>كل ريال بيرجّع ${xr(x.roas)} ${chg(x.dx?.change_percent.roas)}<p>${esc(reason(x))}${x.conversions < 10 ? ` عدد الأوردرات ${x.conversions} بس، فالحكم لسه بدري.` : ''}</p></div><div class="steps">${Object.entries(STAGE).map(([k, n]) => `<div class="step ${x.dx?.driver === k ? 'hit' : ''}"><small>${n}</small><b>${x.dx?.now[k] == null ? '<small>مش متاح</small>' : k === 'ctr' || k === 'cvr' ? `<bdi>${num(x.dx.now[k], 2)}%</bdi>` : egp(x.dx.now[k])}</b>${chg(x.dx?.change_percent[k], k === 'cpm' ? -1 : 1)}</div>`).join('')}</div></div>`).join('')}`;
}
let sort = 'spend';
function campaignsView(m) {
  const rows = [...m.list].sort((a, b) => (b[sort] ?? -Infinity) - (a[sort] ?? -Infinity)), H = ['الحملة', 'الصرف', 'الإيراد', 'أوردرات', 'تكلفة الأوردر', 'كل ريال بيرجّع', 'الربح', 'القرار'];
  $('v-campaigns').innerHTML = `<h1><bdi>${m.list.filter(x => x.profit > 0).length}</bdi> من <bdi>${m.list.length}</bdi> حملات كسبانة</h1><p class="sub">الربح محسوب بهامش ${S.margin}%، بعد خصم مصاريف الإعلان.</p><div class="chips" role="group" aria-label="الترتيب">${[['spend', 'الأعلى صرف'], ['revenue', 'الأعلى إيراد'], ['roas', 'الأعلى عائد'], ['profit', 'الأعلى ربح']].map(([k, n]) => `<button type="button" data-sort="${k}" aria-pressed="${k === sort}" ${k === sort ? 'style="background:var(--raise)"' : ''}>${n}</button>`).join('')}</div>
  <div class="scroll"><table class="stack"><thead><tr>${H.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(x => `<tr>${[esc(x.campaign), egp(x.spend), `${egp(x.revenue)}<br>${chg(x.chg.revenue)}`, `<bdi>${num(x.conversions)}</bdi>`, `${egp(x.cpa)}<br>${chg(x.chg.cpa, -1)}`, xr(x.roas), egp(x.profit), tag(x.act)].map((v, i) => `<td ${i ? 'class="n"' : ''} data-l="${H[i]}">${v}</td>`).join('')}</tr>`).join('')}</tbody><tfoot><tr>${['الإجمالي', egp(m.total.spend), egp(m.total.revenue), `<bdi>${num(m.total.conversions)}</bdi>`, egp(m.total.cpa), xr(m.total.roas), egp(m.profit), ''].map((v, i) => `<td data-l="${H[i]}" ${i === 7 ? 'hidden' : 'class="n"'}>${v}</td>`).join('')}</tr></tfoot></table></div>`;
}
function budgetView(m) {
  for (const x of m.plan.plan) S.sim[x.campaign] ??= x.suggested_daily;
  $('v-budget').innerHTML = `<h2 class="gap">وزّع ميزانيتك اليومية</h2><p class="sub">حرّك الميزانية وشوف التأثير. دي تجربة على الورق، والتنفيذ من مدير الإعلانات.</p><div class="sim"><div><div class="acts"><button type="button" data-plan="noor">اقتراح آسية</button><button type="button" data-plan="now">الميزانية الحالية</button></div>${m.plan.plan.map((x, i) => `<div class="slide"><div><label for="s${i}">${esc(x.campaign)}</label><span id="o${i}"></span></div><input type="range" id="s${i}" data-i="${i}" min="0" max="${Math.max(10, Math.ceil(x.daily_spend * 2))}" step="1" value="${S.sim[x.campaign]}"><small>الحالي ${egp(x.daily_spend)}، وكل ريال بيرجّع ${xr(x.roas)}</small></div>`).join('')}</div><div class="sum" id="sum"></div></div>`;
  simulate();
}
function simulate() {
  let now = 0, next = 0, rev0 = 0, rev1 = 0, jump = false;
  M.plan.plan.forEach((x, i) => { const v = S.sim[x.campaign], c = x.daily_spend ? Math.round((v / x.daily_spend - 1) * 100) : 0; now += x.daily_spend; next += v; rev0 += x.daily_spend * x.roas; rev1 += v * x.roas; if (c > 21) jump = true; $(`o${i}`).innerHTML = `${egp(v)} ${chg(c, 0)}`; });
  const p0 = rev0 * S.margin / 100 - now, p1 = rev1 * S.margin / 100 - next, diff = (p1 - p0) * 30;
  $('sum').innerHTML = `<h2>لو العائد فضل زي ما هو</h2><dl><div><dt>الصرف في اليوم</dt><dd>${egp(next)}</dd><small>بدل ${egp(now)}</small></div><div><dt>الإيراد في اليوم</dt><dd>${egp(rev1)}</dd><small>بدل ${egp(rev0)}</small></div><div><dt>فرق الربح في 30 يوم</dt><dd>${diff > 0 ? '+' : ''}${egp(diff)}</dd></div></dl><small>${jump ? 'فيه زيادة أكبر من 20% مرة واحدة، والعائد ممكن يقل. ' : ''}ده حساب تقريبي مش وعد: لما الميزانية تزيد، العائد غالبًا بيقل.</small>`;
}
const STATE = { ready: ['up', 'جاهزة تكبر'], hold: ['hold', 'ثبّتها وراقب'], data: ['hold', 'محتاجة أوردرات أكتر'], stop: ['down', 'ما تتوسعش'] };
function scaleView(m) {
  const list = scaling(S.rows, { days: S.days, breakeven: even(), margin: S.margin }), lead = list.find(x => x.state === 'ready');
  $('scale-main').innerHTML = `<h1>${lead ? `كبّر «${esc(lead.campaign)}» الأول` : 'مفيش حملة جاهزة تكبر دلوقتي'}</h1><p class="sub">الجاهزة للتوسيع: عائدها أعلى من التعادل بـ20% على الأقل، وجابت 10 أوردرات أو أكتر، وعائدها مش بيقع.</p>
  ${lead ? `<h2>سلم الزيادة</h2><div class="ladder">${lead.ladder.map(s => `<div class="rung"><small>${s.step ? `اليوم ${s.step * 3}` : 'دلوقتي'}</small><b>${egp(s.spend)}</b><small>في اليوم</small><dl><div><dt>الربح لو العائد ثبت</dt><dd>${egp(s.same)}</dd></div><div><dt>لو قل 10% كل مرة</dt><dd>${egp(s.careful)}</dd></div></dl></div>`).join('')}</div><p class="note">زوّد 20% كل 3 أيام، ${STEPS} مرات. لو كل ريال رجّع أقل من ${xr(even())}، ارجع للخطوة اللي قبلها. الربح تقديري مش وعد.</p>` : ''}
  <h2 class="gap">مين يكبر ومين لأ</h2><div class="scroll"><table class="stack"><thead><tr><th>الحملة</th><th>كل ريال بيرجّع</th><th>أوردرات</th><th>في اليوم</th><th>الحكم</th></tr></thead><tbody>${list.map(x => `<tr><td>${esc(x.campaign)}</td><td class="n" data-l="كل ريال بيرجّع">${xr(x.roas)}</td><td class="n" data-l="أوردرات"><bdi>${num(x.orders)}</bdi></td><td class="n" data-l="في اليوم">${egp(x.daily)}</td><td class="n" data-l="الحكم"><span class="tag ${STATE[x.state][0]}">${STATE[x.state][1]}</span></td></tr>`).join('')}</tbody></table></div>`;
}
let goal = 0;
function growthView(m) {
  const g = growth(S.rows, { days: S.days }), mo = months(S.rows), t = g.now, big = Math.max(1, ...g.moves.map(x => Math.abs(x.diff))), top = Math.max(1, ...mo.map(x => x.revenue)), per = m.total.revenue / daily(S.rows, { days: S.days }).length * 30; goal ||= Math.ceil(per * 1.3 / 1e4) * 1e4;
  const fun = [['ظهور', t.impressions, null, ''], ['نقرة', t.clicks, g.stage_change.ctr, `${num(g.stages.ctr, 2)}% من اللي شافوا`], ['أوردر', t.conversions, g.stage_change.cvr, `${num(g.stages.cvr, 2)}% من اللي داسوا`]];
  $('v-growth').innerHTML = `<h1>${g.has ? g.revenue_change === 0 ? 'الإيراد ثابت' : `الإيراد ${g.revenue_change > 0 ? 'زاد' : 'قل'} <bdi>${Math.abs(g.revenue_change)}%</bdi>` : 'الإيراد جاي منين'}</h1><p class="sub">${g.has ? 'مقارنة بنفس المدة اللي قبلها.' : 'مفيش فترة قبلها كاملة للمقارنة.'}${g.top ? ` أكبر مصدر «${esc(g.top.campaign)}»، بنسبة <bdi>${g.top.share}%</bdi> من الإيراد.${g.top.share >= 50 ? ' الاعتماد على حملة واحدة خطر، ابني مصدر تاني.' : ''}` : ''}</p>
  ${mo.length > 1 ? `<h2>شهر بشهر</h2><div class="bars">${mo.map((x, i) => `<div class="row"><b>${span(x.from, x.to)}</b><div class="pair wide"><i style="width:${x.revenue / top * 100}%;background:var(--rev)"></i><span>${egp(x.revenue)} ${i ? chg(Math.round((x.revenue / mo[i - 1].revenue - 1) * 100)) : ''}</span></div></div>`).join('')}</div><p class="note">الشهر هنا 30 يوم. العائد: ${mo.map(x => xr(x.roas)).join('، ')}.</p>` : ''}
  ${g.moves.length ? `<h2 class="gap">مين زوّد الإيراد ومين نقّصه</h2><div class="bars">${g.moves.map(x => `<div class="row"><b>${esc(x.campaign)}</b><div class="pair wide"><i style="width:${Math.abs(x.diff) / big * 100}%;background:var(${x.diff < 0 ? '--spend' : '--rev'})"></i><span>${x.diff > 0 ? '+' : ''}${egp(x.diff)}</span></div></div>`).join('')}</div>` : ''}
  <h2 class="gap">رحلة العميل</h2><div class="steps three">${fun.map(([n, v, c, s]) => `<div class="step"><small>${n}</small><b><bdi>${num(v)}</bdi></b><small>${s}</small>${chg(c)}</div>`).join('')}</div>
  <h2 class="gap">عايز توصل لإيراد كام في الشهر؟</h2><div class="target"><label for="goal">الهدف بالريال<input id="goal" type="number" inputmode="numeric" min="1000" step="1000" value="${goal}"></label><div class="sum" id="plan"></div></div><p class="note">لقياس النمو بالكامل، هات من متجرك عدد العملاء الجداد وكام واحد رجع اشترى. ملف الإعلانات مفيهوش ده.</p>`;
  target();
}
function target() {
  const t = M.total, aov = t.conversions ? t.revenue / t.conversions : 0; if (!aov || !t.roas) { $('plan').textContent = 'محتاج مبيعات في الفترة عشان أحسب.'; return; }
  const need = goal / aov, a = goal / t.roas, b = goal / (t.roas * .8);
  $('plan').innerHTML = `<dl><div><dt>أوردرات في اليوم</dt><dd><bdi>${num(need / 30, 1)}</bdi></dd></div><div><dt>ميزانية الشهر لو العائد ثبت</dt><dd>${egp(a)}</dd></div><div><dt>لو العائد قل 20%</dt><dd>${egp(b)}</dd></div></dl><small>الربح بعد الإعلانات: من ${egp(goal * S.margin / 100 - b)} لـ${egp(goal * S.margin / 100 - a)}. حساب تقريبي.</small>`;
}
function reportData(m) {
  const t = m.total, plain = h => h.replace(/<[^>]+>/g, '');
  return { title: 'تقرير أداء الحملات الإعلانية', when: plain(span(m.from, m.to)), sample: !S.file, sections: [
    ['الخلاصة', [`${verdict(m)}.`, `الصرف ${num(t.spend)} ر.س، والإيراد ${num(t.revenue)} ر.س من ${num(t.conversions)} أوردر. كل ريال رجّع ${num(t.roas, 2)}.`, `الربح بعد الإعلانات ${plain(egp(m.profit))}، بهامش ربح ${S.margin}%${S.marginSet ? '' : ' (افتراضي، عدّله لهامشك)'}.`]],
    ...(m.has ? [['مقارنة بالفترة اللي قبلها', [['الصرف', 'spend'], ['الإيراد', 'revenue'], ['الأوردرات', 'conversions'], ['تكلفة الأوردر', 'cpa']].map(([n, k]) => { const v = m.c.change_percent[k]; return `${n}: ${v == null ? 'مش متاح' : v === 0 ? 'ثابت' : `${v > 0 ? 'زيادة' : 'انخفاض'} ${Math.abs(v)}%`}`; })]] : []),
    ['الحملات', null],
    ['التشخيص', m.list.filter(x => x.dx?.driver).map(x => `${x.campaign}: العائد ${x.dx.direction < 0 ? 'قل' : 'زاد'} ${Math.abs(x.dx.change_percent.roas)}%. ${reason(x)}`)],
    ['الخطوات الجاية', decisions(m).map(d => `${d.t}. ${d.w}`)],
  ].filter(([, l]) => l === null || l.length) };
}
const repTable = m => `<div class="scroll"><table><thead><tr><th>الحملة</th><th>الصرف</th><th>الإيراد</th><th>العائد</th><th>القرار</th></tr></thead><tbody>${m.list.map(x => `<tr><td>${esc(x.campaign)}</td><td>${num(x.spend)}</td><td>${num(x.revenue)}</td><td>${num(x.roas, 2)}</td><td>${TAG[Math.sign(x.act)][1]}</td></tr>`).join('')}</tbody></table></div>`;
const reportHtml = m => { const r = reportData(m); return `<h1>${r.title}</h1><small>${r.when}${r.sample ? '، على أرقام تجريبية مش حقيقية' : ''}</small>${r.sections.map(([h, l]) => `<h2>${h}</h2>${l ? `<ul>${l.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : repTable(m)}`).join('')}`; };
const reportText = m => { const r = reportData(m); return `${r.title}\n${r.when}${r.sample ? ' (أرقام تجريبية مش حقيقية)' : ''}\n\n${r.sections.map(([h, l]) => `*${h}*\n${(l ?? m.list.map(x => `${x.campaign}: صرف ${num(x.spend)} ر.س، إيراد ${num(x.revenue)} ر.س، كل ريال رجّع ${num(x.roas, 2)}، القرار: ${TAG[Math.sign(x.act)][1]}`)).map(x => `- ${x}`).join('\n')}`).join('\n\n')}`; };
const page = (t, h) => `<!DOCTYPE html><html lang="ar" dir="rtl"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${t}</title><style>body{font:16px/1.7 Tahoma,sans-serif;max-width:800px;margin:24px auto;padding:0 16px}table{width:100%;border-collapse:collapse}th,td{text-align:start;padding:8px;border-bottom:1px solid #ddd}</style>${h}</html>`;
const save = (filename, data) => { const a = document.createElement('a'); a.href = URL.createObjectURL(data); a.download = filename; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); };
function reportView(m) {
  $('v-report').innerHTML = `<div class="acts"><button type="button" class="main" id="copy">انسخ التقرير</button><button type="button" id="save">نزّله ملف</button></div><p class="note" id="rep-note" role="status">بيتكتب لوحده من أرقام الفترة اللي فوق. انسخه وابعته على واتساب.</p><article class="paper">${reportHtml(m)}</article>`;
}
export async function copy(text, btn) {
  const was = btn.textContent; try { await navigator.clipboard.writeText(text); btn.textContent = 'اتنسخ'; } catch { btn.textContent = 'النسخ اتمنع، حدد النص وانسخه'; } setTimeout(() => { btn.textContent = was; }, 2500);
}

// ---- الرسم والتنقل ----
const VIEWS = ['home', 'plan', 'learn', ...DEPTS.map(d => d[0])];
function render() {
  if (!S.rows.length) return; M = model();
  $('days').innerHTML = [[7, 'أسبوع'], [30, 'شهر'], [90, '3 شهور']].map(([d, n]) => `<button type="button" data-days="${d}" aria-pressed="${d === S.days}">${n}</button>`).join('');
  $('source').textContent = S.file ? `ملفك: ${S.file}` : 'أرقام تجريبية مش حقيقية'; $('reset').hidden = !S.file;
  $('margin-note').textContent = S.marginSet ? '' : 'افتراضي، اكتب هامشك';
  home(M); performanceView(M); analysisView(M); campaignsView(M); budgetView(M); scaleView(M); salesView(M); redo(); growthView(M); reportView(M);
}
let now = 'home';
/** وقت المكالمة ما نلمسش عنوان الصفحة: سفاري ممكن يقفل المايك مع أي تنقل */
const go = v => { if (chat.on) route(v); else if (location.hash === `#${v}`) route(v); else location.hash = v; };
function route(to) {
  const id = typeof to === 'string' ? to : location.hash.slice(1), v = now = VIEWS.includes(id) ? id : 'home'; noTip();
  for (const x of VIEWS) $(`v-${x}`).hidden = x !== v; $('stage').hidden = v !== 'home'; document.querySelector('.bar').hidden = ['plan', 'market', 'rivals', 'content', 'seo', 'social', 'web', 'learn'].includes(v);
  for (const a of $('nav').children) { const on = a.hash === `#${v}`; on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); if (on) a.scrollIntoView({ block: 'nearest', inline: 'center' }); }
  scrollTo(0, 0); chat.float();
}
addEventListener('hashchange', route);
document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (!a || !chat.on || e.defaultPrevented) return; e.preventDefault(); route(a.hash.slice(1)); });

// ---- الأحداث ----
const chat = startChat({ $, esc, S, mini, store, go: v => go(v), view: () => now, sync: c => { let f = false; const id = c.plan ?? c.niche; if (id && id !== pick) { pick = id; f = true; } if (c.budget && c.budget !== plan.budget) { plan.budget = c.budget; f = true; } if (c.tab && c.tab !== tab) { tab = c.tab; f = true; } if (c.market && c.market !== plan.mk) { setMk(c.market); f = true; } if (c.svc && c.svc !== plan.svc) { plan.svc = c.svc; plan.fee = 0; f = true; } if (f) redo(); }, setDays: d => { S.days = d; S.sim = {}; render(); } });
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
  if (d.tab) { const y = scrollY; tab = d.tab; if (TABS[d.tab] && SVC[d.tab]) plan.svc = d.tab; planView(); scrollTo(0, y); }
  else if (d.jump) $(`course-${d.jump}`).scrollIntoView({ block: 'start', behavior: 'smooth' });
  else if (d.mk) { setMk(d.mk); redo(); }
  else if (d.svc) { plan.svc = d.svc; plan.fee = 0; planView(); }
  else if (d.open) { tab = d.open; planView(); go('plan'); }
  else if (d.days) { S.days = +d.days; S.sim = {}; render(); }
  else if (d.niche) { pick = d.niche; redo(); }
  else if (d.sort) { sort = d.sort; campaignsView(M); }
  else if (d.plan) { for (const x of M.plan.plan) S.sim[x.campaign] = d.plan === 'noor' ? x.suggested_daily : Math.round(x.daily_spend); budgetView(M); }
  else if (d.ask && b.closest('#quick')) chat.ask(d.ask);
  else if (d.ask) { go('home'); scrollTo({ top: 0, behavior: 'smooth' }); chat.ask(d.ask); }
  else if (b.id === 'plan-copy') { const d = planNow(); copy(`${d.title}\n\n${d.sections.map(([h, l]) => `*${h}*\n${l.map(x => `- ${x}`).join('\n')}`).join('\n\n')}\n\n${d.note}`, b); }
  else if (b.id === 'plan-save') save(`asya-${tab}.html`, new Blob([page('خطة إعلانات', planHtml(planNow()))], { type: 'text/html' }));
  else if (b.id === 'copy') copy(reportText(M), b);
  else if (b.id === 'save') save(`asya-report-${M.to}.html`, new Blob([page('تقرير الحملات', reportHtml(M))], { type: 'text/html' }));
});
$('v-budget').addEventListener('input', e => { if (e.target.dataset.i) { S.sim[M.plan.plan[e.target.dataset.i].campaign] = +e.target.value; simulate(); } });
$('v-plan').addEventListener('input', e => { const k = e.target.dataset.p; if (!k) return; const v = e.target.value; if (k === 'client') plan.client = v.trim(); else if (+v > 0 && !(k === 'margin' && +v > 95)) plan[k] = +v; else return; planPaper(); });
$('v-growth').addEventListener('input', e => { const v = Number(e.target.value); if (e.target.id === 'goal' && v > 0) { goal = v; target(); } });
$('margin').onchange = e => { const v = Number(e.target.value); if (!(v >= 1 && v <= 95)) { e.target.value = S.margin; return; } S.margin = v; S.marginSet = true; S.sim = {}; store.set('noor-margin', v); render(); };
function fileNote(t, err) { const n = $('file-note'); n.textContent = t; n.hidden = !t; n.classList.toggle('err', Boolean(err)); }
function load(text, name) { const r = parseCsv(text); if (!r.length) throw new Error('الملف مفيهوش صفوف حملات'); S.rows = r; S.file = name; S.sim = {}; chat.forget(); render(); }
$('file').onchange = async e => {
  const f = e.target.files[0]; e.target.value = ''; if (!f) return;
  try { const t = await f.text(); load(t, f.name); const ok = store.set('noor-csv', JSON.stringify([f.name, t])); fileNote(`اتقرا ${num(S.rows.length)} صف، وكل الأقسام بقت على أرقامك.${ok ? '' : ' الملف كبير على الحفظ، هترفعه تاني لما تفتح الصفحة.'}`); if (!ok) store.set('noor-csv', null); }
  catch (err) { fileNote(err.message, true); }
};
let demo = ''; $('reset').onclick = () => { store.set('noor-csv', null); load(demo, ''); fileNote(''); };
Promise.resolve(CSV).then(t => {
  demo = t; let saved; try { saved = JSON.parse(store.get('noor-csv')); } catch { /* فاضي */ }
  try { saved ? load(saved[1], saved[0]) : load(t, ''); } catch { store.set('noor-csv', null); load(t, ''); } route();
}).catch(() => { $('headline').textContent = 'البيانات ما حملتش. حدّث الصفحة.'; });

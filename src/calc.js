// كل الحسابات. الموديل ما بيحسبش حاجة بنفسه.

const ALIASES = {
  date: ['date', 'day', 'reporting starts', 'اليوم'],
  campaign: ['campaign', 'campaign name', 'اسم الحملة'],
  status: ['status', 'campaign delivery'],
  spend: ['spend', 'amount spent'],
  impressions: ['impressions'],
  clicks: ['clicks', 'link clicks', 'clicks (all)'],
  conversions: ['conversions', 'purchases', 'results'],
  revenue: ['revenue', 'purchases conversion value', 'conversion value'],
};
const REQUIRED = ['date', 'campaign', 'spend', 'impressions', 'clicks', 'conversions', 'revenue'];

export function parseCsv(text) {
  const rows = []; let row = [], cell = '', q = false;
  text = text.replace(/^\uFEFF/, '');
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) { if (c === '"') { if (text[i + 1] === '"') { cell += '"'; i++; } else q = false; } else cell += c; }
    else if (c === '"') q = true;
    else if (c === ',') { row.push(cell); cell = ''; }
    else if (c === '\n') { row.push(cell.replace(/\r$/, '')); rows.push(row); row = []; cell = ''; }
    else cell += c;
  }
  if (cell || row.length) { row.push(cell.replace(/\r$/, '')); rows.push(row); }
  const head = (rows.shift() ?? []).map(h => h.trim().toLowerCase().replace(/\s*\((?!all)[^)]*\)$/, ''));
  const at = {};
  for (const [k, names] of Object.entries(ALIASES)) {
    at[k] = names.map(n => head.indexOf(n)).find(i => i >= 0) ?? -1;
  }
  const missing = REQUIRED.filter(k => at[k] < 0);
  if (missing.length) throw new Error(`ملف الحملات ناقصه أعمدة: ${missing.join(', ')}`);
  const num = v => Number(String(v ?? '').replace(/,/g, '')) || 0;
  return rows.filter(r => r[at.date]?.trim() && r[at.campaign]?.trim()).map(r => {
    const date = r[at.date].trim();
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) throw new Error(`التاريخ لازم يكون بالشكل 2026-12-31، لقيت: ${date}`);
    return {
      date, campaign: r[at.campaign].trim(), status: at.status < 0 ? '' : r[at.status],
      spend: num(r[at.spend]), impressions: num(r[at.impressions]), clicks: num(r[at.clicks]),
      conversions: num(r[at.conversions]), revenue: num(r[at.revenue]),
    };
  });
}

const r2 = n => Math.round(n * 100) / 100;
const div = (a, b) => b ? r2(a / b) : null;
const shift = (date, n) => new Date(Date.parse(date) + n * 864e5).toISOString().slice(0, 10);

function summarize(rows) {
  const t = { spend: 0, impressions: 0, clicks: 0, conversions: 0, revenue: 0 };
  for (const r of rows) for (const k in t) t[k] += r[k];
  return { ...t, spend: r2(t.spend), revenue: r2(t.revenue), roas: div(t.revenue, t.spend), cpa: div(t.spend, t.conversions),
    ctr_percent: div(t.clicks * 100, t.impressions), cpc: div(t.spend, t.clicks) };
}
function windowed(rows, days, back = 0) {
  if (!rows.length) throw new Error('مفيش بيانات حملات');
  const last = rows.reduce((m, r) => r.date > m ? r.date : m, '');
  const to = shift(last, -back), from = shift(to, 1 - days);
  return { from, to, rows: rows.filter(r => r.date >= from && r.date <= to) };
}
/** أيام الفترة الموجودة فعلًا في الملف، عشان المتوسط اليومي يبقى صح */
export const span = (all, days) => all.length ? Math.min(days, Math.round((Date.parse(all.reduce((m, r) => r.date > m ? r.date : m, '')) - Date.parse(all.reduce((m, r) => r.date < m ? r.date : m, '9999'))) / 864e5) + 1) : days;
function byCampaign(rows) {
  const g = Map.groupBy ? Map.groupBy(rows, r => r.campaign)
    : rows.reduce((m, r) => m.set(r.campaign, [...(m.get(r.campaign) ?? []), r]), new Map());
  return [...g].map(([campaign, rs]) => ({ campaign, ...summarize(rs) })).sort((a, b) => b.spend - a.spend);
}
const change = (a, b) => a == null || !b ? null : Math.round((a - b) / b * 100);

export function performance(all, { days }) {
  const w = windowed(all, days);
  return { from: w.from, to: w.to, total: summarize(w.rows), campaigns: byCampaign(w.rows) };
}
export function compare(all, { days }) {
  const a = windowed(all, days), b = windowed(all, days, days);
  // لو الفترة اللي قبلها مش كاملة في البيانات، المقارنة تبقى مضللة
  if (all.some(r => r.date <= b.from) === false) b.rows = [];
  const old = new Map(byCampaign(b.rows).map(c => [c.campaign, c]));
  const diff = (x, y) => Object.fromEntries(['spend', 'conversions', 'revenue', 'roas', 'cpa', 'ctr_percent'].map(k => [k, change(x[k], y?.[k])]));
  const ta = summarize(a.rows), tb = summarize(b.rows);
  return { hasPrevious: b.rows.length > 0, current: { from: a.from, to: a.to, ...ta }, previous: { from: b.from, to: b.to, ...tb }, change_percent: diff(ta, tb),
    campaigns: byCampaign(a.rows).map(c => ({ campaign: c.campaign, roas: c.roas, cpa: c.cpa, change_percent: diff(c, old.get(c.campaign)) })) };
}
export function alerts(all) {
  const c = compare(all, { days: 7 }), out = [];
  const perf = new Map(performance(all, { days: 7 }).campaigns.map(x => [x.campaign, x]));
  for (const x of c.campaigns) {
    const p = perf.get(x.campaign);
    if (p.spend > 0 && p.conversions === 0) out.push({ campaign: x.campaign, severity: 'high', issue: 'صرف من غير أي تحويلات', spend: p.spend });
    else if (p.revenue > 0 && p.roas < 1) out.push({ campaign: x.campaign, severity: 'high', issue: 'العائد أقل من المصروف', roas: p.roas });
    if (x.change_percent.cpa >= 30) out.push({ campaign: x.campaign, severity: 'medium', issue: 'تكلفة التحويل زادت', change_percent: x.change_percent.cpa });
    if (x.change_percent.ctr_percent <= -15) out.push({ campaign: x.campaign, severity: 'medium', issue: 'نسبة النقر نزلت، ممكن الإعلان اتحرق', change_percent: x.change_percent.ctr_percent });
  }
  return { from: c.current.from, to: c.current.to, compared_with: 'الـ7 أيام اللي قبلها', alerts: out };
}
export function budget(all, { days, breakeven = 0 }) {
  const w = performance(all, { days });
  const ranked = w.campaigns.filter(c => c.roas != null).sort((a, b) => b.roas - a.roas);
  const avg = w.total.roas;
  const plan = ranked.map(c => {
    const daily = r2(c.spend / span(all, days));
    // تغييرات 20% بس في المرة
    const step = c.roas < breakeven || c.roas <= avg * 0.6 ? -0.2 : c.roas >= avg * 1.2 ? 0.2 : 0;
    return { campaign: c.campaign, roas: c.roas, daily_spend: daily, suggested_daily: Math.round(daily * (1 + step)), change_percent: step * 100 };
  });
  return { from: w.from, to: w.to, average_roas: avg, rule: 'زود 20% للي أعلى من المتوسط بـ20%، وقلل 20% للي أقل من 60% من المتوسط أو تحت نقطة التعادل', plan, note: 'اقتراح فقط، مفيش حاجة اتغيرت في الحساب' };
}

/** إجمالي كل يوم، والأيام الفاضية بصفر */
export function daily(all, { days }, campaign) {
  const w = windowed(all, days), first = all.reduce((m, r) => r.date < m ? r.date : m, w.to), out = [];
  for (let d = w.from < first ? first : w.from; d <= w.to; d = shift(d, 1)) out.push({ date: d, ...summarize(w.rows.filter(r => r.date === d && (!campaign || r.campaign === campaign))) });
  return out;
}
const STAGES = ['cpm', 'ctr', 'cvr', 'aov'];
const stages = t => ({ cpm: t.impressions ? t.spend * 1000 / t.impressions : null, ctr: t.impressions ? t.clicks * 100 / t.impressions : null,
  cvr: t.clicks ? t.conversions * 100 / t.clicks : null, aov: t.conversions ? t.revenue / t.conversions : null });
/** ليه العائد اتغير: سعر الظهور، النقر، الشراء، قيمة الأوردر. العائد = النقر × الشراء × قيمة الأوردر ÷ سعر الظهور */
export function diagnose(all, { days }) {
  const a = windowed(all, days), c = compare(all, { days }), prev = new Map(c.hasPrevious ? byCampaign(windowed(all, days, days).rows).map(x => [x.campaign, x]) : []);
  return { from: a.from, to: a.to, campaigns: byCampaign(a.rows).map(x => {
    const now = stages(x), p = prev.get(x.campaign), old = p ? stages(p) : {}, ch = {}, push = {};
    for (const k of STAGES) { ch[k] = change(now[k], old[k]); push[k] = now[k] > 0 && old[k] > 0 ? Math.log(now[k] / old[k]) * (k === 'cpm' ? -1 : 1) : 0; }
    const roas = change(x.roas, p?.roas), dir = roas == null || Math.abs(roas) < 10 ? 0 : Math.sign(roas);
    const driver = dir ? STAGES.reduce((m, k) => push[k] * dir > push[m] * dir ? k : m) : null;
    return { campaign: x.campaign, now: Object.fromEntries(STAGES.map(k => [k, now[k] == null ? null : r2(now[k])])), change_percent: { ...ch, roas }, driver, direction: dir, orders: x.conversions, previous_orders: p?.conversions ?? null };
  }) };
}

/** النمو: الإيراد اتغير منين، والقمع من الظهور للأوردر، وتركيز الإيراد */
export function growth(all, { days }) {
  const c = compare(all, { days }), now = summarize(windowed(all, days).rows), old = c.hasPrevious ? summarize(windowed(all, days, days).rows) : null;
  const a = byCampaign(windowed(all, days).rows), b = new Map(c.hasPrevious ? byCampaign(windowed(all, days, days).rows).map(x => [x.campaign, x]) : []);
  const moves = old ? [...new Set([...a.map(x => x.campaign), ...b.keys()])].map(k => ({ campaign: k, diff: Math.round((a.find(x => x.campaign === k)?.revenue ?? 0) - (b.get(k)?.revenue ?? 0)) })).sort((x, y) => y.diff - x.diff) : [];
  const top = [...a].sort((x, y) => y.revenue - x.revenue)[0], s = stages(now), p = old ? stages(old) : {};
  return { has: c.hasPrevious, now, old, moves, revenue_change: old ? change(now.revenue, old.revenue) : null, orders_change: old ? change(now.conversions, old.conversions) : null,
    top: top && now.revenue ? { campaign: top.campaign, share: Math.round(top.revenue / now.revenue * 100) } : null, stages: s, stage_change: Object.fromEntries(STAGES.map(k => [k, change(s[k], p[k])])) };
}
export const STEPS = 3, STEP = 1.2;
/** التوسيع: مين جاهز يكبر، وسلم زيادة 20% كل 3 أيام */
export function scaling(all, { days, breakeven, margin }) {
  const dx = new Map(diagnose(all, { days }).campaigns.map(x => [x.campaign, x]));
  return performance(all, { days }).campaigns.filter(c => c.roas != null).sort((a, b) => b.roas - a.roas).map(c => {
    const daily = c.spend / span(all, days), dir = dx.get(c.campaign)?.direction ?? 0;
    const state = c.roas < breakeven ? 'stop' : c.conversions < 10 ? 'data' : c.roas < breakeven * 1.2 || dir < 0 ? 'hold' : 'ready';
    // الحذر: العائد بيقل 10% مع كل زيادة. ده افتراض مش قياس
    const ladder = Array.from({ length: STEPS + 1 }, (_, i) => { const spend = daily * STEP ** i, low = c.roas * .9 ** i; return { step: i, spend, same: spend * (c.roas * margin / 100 - 1), careful: spend * (low * margin / 100 - 1) }; });
    return { campaign: c.campaign, roas: c.roas, orders: c.conversions, daily, state, ladder };
  });
}
/** آخر 3 شهور، كل شهر 30 يوم، والشهر الناقص مش بيتحسب */
export function months(all) {
  return [2, 1, 0].filter(i => span(all, 30 * (i + 1)) === 30 * (i + 1)).map(i => { const w = windowed(all, 30, 30 * i); return { from: w.from, to: w.to, ...summarize(w.rows) }; });
}

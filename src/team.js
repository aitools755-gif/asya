// الفريق: مين بيرد على إيه. كل الأرقام من calc.js، والنصوص دي بتتقال زي ما هي
import { performance as perf, diagnose, alerts, budget, compare, daily, growth, scaling, months, span, STEPS } from './calc.js';
import { NICHES, LINES, ANY, OPEN, nicheText, nicheFacts } from './market.js';

export const TEAM = [
  ['performance', 'الأداء', '#62b6ff'], ['sales', 'المبيعات', '#3fd0c9'], ['analysis', 'التحليل', '#5fd38a'], ['market', 'السوق', '#ff6f8f'], ['scale', 'التوسيع', '#ff9b5c'],
  ['growth', 'النمو', '#c6e04f'], ['report', 'التقرير', '#b79bff'], ['content', 'المحتوى', '#f277b6'], ['campaigns', 'الحملات', '#f4bd3d'],
];
export const NAME = Object.fromEntries(TEAM.map(([id, n]) => [id, n]));
/** كل رد ليه تسجيل، واسمه من صاحب الصوت والنص */
export const clipId = (who, t) => { let h = 2166136261; for (const c of `${who}|${t}`) h = Math.imul(h ^ c.codePointAt(0), 16777619) >>> 0; return h.toString(36); };
export const GREET = 'أهلًا بيك، أنا آسية، ومعايا فريق التسويق كله. اسألني عن أي حاجة.';
export const handoff = id => `حاضر. هحوّلك على ${NAME[id]}.`;

const norm = t => t.toLowerCase().replace(/[\u064B-\u0652\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/[؟?!.,،؛:"«»\-]/g, ' ').replace(/\s+/g, ' ').trim();
const n = x => Math.round(x).toLocaleString('en-US');
/** تقريب للكلام: 19,304 بتتقال 19,300 */
const k = x => { const a = Math.abs(x), s = a >= 1e4 ? 100 : a >= 1e3 ? 10 : 1; return n(Math.round(x / s) * s); };
const r = x => String(Math.round(x * 10) / 10);
const ord = x => `${n(x)} ${x > 2 && x < 11 ? 'أوردرات' : 'أوردر'}`;
const say = name => name.replace(/\s*-\s*/g, '، ');
const DOWN = { cpm: 'الظهور بقى أغلى', ctr: 'الناس بقت تدوس على الإعلان أقل', cvr: 'اللي بيدخلوا بيشتروا أقل', aov: 'قيمة الأوردر نزلت' };
const UP = { cpm: 'الظهور بقى أرخص', ctr: 'الناس بقت تدوس على الإعلان أكتر', cvr: 'اللي بيدخلوا بيشتروا أكتر', aov: 'قيمة الأوردر زادت' };
const FIX = { cpm: 'الحل: جرّب جمهور أوسع.', ctr: 'الحل: غيّر أول تلات ثواني في الإعلان.', cvr: 'الحل: راجع صفحة المنتج والسعر والشحن.', aov: 'الحل: جرّب عرض قطعتين.' };
const SMALL = new Set(['حمله', 'حملات', 'الحمله', 'الحملات', 'اعاده', 'استهداف', 'جديد', 'جمهور', 'عروض', 'اعلان', 'فيديو']);

// أسئلة عامة في التسويق. أول تطابق بيكسب
const KNOW = [
  [/(^| )(ال)?(روس|رواس|roas)( |$)|العايد علي الاعلان/, 'performance', 'العائد على الإعلان يعني كل ريال صرفته رجّعلك كام. لو صرفت مية ريال وبعت بتلتمية، يبقى العائد تلاتة.'],
  [/يعني ايه.*(سي بي ايه|cpa|تكلفه الاوردر)|(سي بي ايه|cpa)/, 'performance', 'تكلفة الأوردر يعني دفعت كام إعلانات عشان أوردر واحد. اقسم الصرف على عدد الأوردرات. لازم تبقى أقل من ربحك في الأوردر.'],
  [/نقطه التعادل|بريك ايفن|break ?even/, 'performance', 'نقطة التعادل هي العائد اللي عنده لا بتكسب ولا بتخسر. اقسم مية على هامش ربحك. لو هامشك أربعين، يبقى محتاج كل ريال يرجّع اتنين ونص.'],
  [/يعني ايه.*(النقر|سي تي ار|ctr)|سي تي ار|ctr/, 'analysis', 'نسبة النقر يعني من كل مية شافوا الإعلان، كام واحد داس. لو قليلة، المشكلة غالبًا في الإعلان نفسه أو في الجمهور.'],
  [/يعني ايه.*(سي بي ام|cpm)|سي بي ام|cpm/, 'analysis', 'سعر ألف ظهور يعني بتدفع كام عشان إعلانك يظهر ألف مرة. بيغلى في المواسم، ولما الجمهور يبقى ضيق.'],
  [/مرحله التعلم|ليرنينج|learning/, 'scale', 'مرحلة التعلم هي الأيام اللي فيسبوك بيجرب فيها إعلانك على ناس مختلفة. محتاجة حوالي خمسين نتيجة في الأسبوع. ما تعدّلش كتير وقتها.'],
  [/كام.*(ابدا|بدايه)|ابدا.*(بكام|ميزانيه)|ميزانيه البدايه/, 'scale', 'ابدأ بميزانية يومية تساوي من مرتين لتلاتة تكلفة الأوردر اللي تقدر عليها. وسيبها تلات أيام على الأقل قبل ما تحكم.'],
  [/ريتارجت|retarget|اعاده الاستهداف|يعني ايه.*استهداف/, 'campaigns', 'إعادة الاستهداف يعني إعلان للناس اللي زاروا موقعك أو سابوا السلة. بترجّع عالي، بس جمهورها صغير، فما ينفعش تعتمد عليها لوحدها.'],
  [/اختبار|ا بي|ab test|a b|اجرب كام اعلان|كام اعلان/, 'content', 'جرّب من تلاتة لخمسة إعلانات، وغيّر حاجة واحدة بس بينهم، زي أول جملة أو الصورة. واحكم بعد ما كل إعلان ياخد صرف كفاية.'],
  [/هوك|hook|اول.*ثواني/, 'content', 'أول تلات ثواني هم اللي بيوقفوا الناس. ابدأ بمشكلة العميل، أو بالنتيجة، أو بالمنتج وهو شغال. وسيب اسم البراند لبعدين.'],
  [/ltv|ال تي في|قيمه العميل|تكرار الشراء|عملاء.*(يرجع|قدام)|يشتري تاني/, 'growth', 'قيمة العميل يعني بيشتري منك بكام طول ما هو معاك. لو العميل بيرجع يشتري، تقدر تدفع أكتر عشان تجيبه. ابدأ برسالة بعد أول أوردر.'],
  [/cac|سي اي سي|تكلفه العميل/, 'growth', 'تكلفة العميل الجديد يعني كل مصاريف التسويق مقسومة على عدد العملاء الجداد. لازم تبقى أقل من اللي بتكسبه من العميل.'],
  [/فانل|funnel|قمع/, 'growth', 'القمع هو رحلة العميل: يشوف الإعلان، يدوس، وبعدين يشتري. دوّر على أكتر مرحلة الناس بتقع فيها، وصلّحها قبل ما تزوّد الميزانية.'],
  [/مش بتصرف|مبتصرفش|ما بتصرفش|واقفه/, 'campaigns', 'لو الحملة مش بتصرف، راجع بالترتيب: طريقة الدفع، وموافقة الإعلان، وحجم الجمهور، وحد التكلفة لو حاططه.'],
  [/مرفوض|اترفض|رفض/, 'content', 'لو الإعلان اترفض، افتح سبب الرفض في مدير الإعلانات. غالبًا وعد مبالغ فيه، أو كلام عن صفات شخصية، أو صورة قبل وبعد. عدّله، أو اطلب مراجعة.'],
  [/اتحرق|محروق|فريكونسي|frequency|معدل التكرار|بيتكرر/, 'analysis', 'الإعلان بيتحرق لما نفس الناس تشوفه كتير. العلامة إن التكرار بيزيد، والنقر بيقل، وسعر الظهور بيعلى. ساعتها غيّر الإعلان نفسه، مش الميزانية.'],
  [/بيكسل|بكسل|pixel|تتبع|تراكينج|كونفيرجن ?ايه|capi/, 'analysis', 'قبل أي قرار، اتأكد إن البيكسل بيسجل الشراء مرة واحدة وبقيمته الصح. قارن أوردرات فيسبوك بأوردرات المتجر. لو الفرق أكتر من 20%، صلّح التتبع الأول.'],
  [/cbo|abo|سي بي او|ايه بي او/, 'scale', 'حط الميزانية على مستوى المجموعة وقت الاختبار، عشان كل جمهور ياخد فرصته. ولما تعرف الكسبان، انقلها لمستوى الحملة وسيب النظام يوزّع.'],
  [/لاندينج|landing|صفحه المنتج|الموقع بط/, 'analysis', 'صفحة المنتج لازم تفتح في أقل من تلات ثواني، والسعر والشحن يبانوا من غير نزول. وحط آراء عملاء، وزرار شراء واحد واضح. دي أرخص طريقة تزوّد بيها المبيعات.'],
  [/زيارات.*(مبيعات|بيشتري|طلبات)|بيدخلوا.*(مش|ما)|محدش بيشتري|مفيش مبيعات/, 'analysis', 'زيارات كتير ومبيعات قليلة يعني المشكلة بعد الإعلان. جرّب تشتري من متجرك بنفسك من الموبايل. راجع السرعة، والسعر النهائي بالشحن، وطرق الدفع، وآراء العملاء. ولو كله سليم، يبقى الإعلان بيجيب ناس غلط.'],
  [/متروكه|سابوا السله|كارت/, 'sales', 'السلة المتروكة أسهل مبيعات ترجعها. ابعت تذكير بعد ساعة من غير خصم، وبعد يوم رد على سؤال الشحن أو المقاس، وبعد تلات أيام اعرض ميزة صغيرة. وشغّل إعلان للي سابوا السلة في آخر أسبوع.'],
  [/اقنع|اعتراض|غالي|السعر عالي/, 'sales', 'لما العميل يقول غالي، ما تنزّلش السعر على طول. اسأله بيقارن بإيه، ووضّح الفرق في الخامة والضمان والتوصيل. ولو لسه متردد، اعرض تقسيط أو حجم أصغر. الخصم آخر حل.'],
  [/كام.*منصه|منصات.*كام/, 'scale', 'منصة واحدة لحد ما تكسب، وبعدها التانية. لو ميزانيتك أقل من تلتمية ريال في اليوم، ما توزعهاش على أكتر من منصتين، عشان كل منصة تاخد بيانات كفاية.'],
  [/ugc|يو جي سي|محتوي عملاء/, 'content', 'محتوى العملاء يعني ناس عادية بتصوّر المنتج بطريقتها. بيكسب لأنه شكله حقيقي. اطلب من خمس عملاء فيديو قصير مقابل هدية، واستأذنهم تستخدمه في الإعلان.'],
  [/منافس/, 'content', 'شوف إعلانات منافسينك في مكتبة إعلانات فيسبوك وتيك توك. الإعلان اللي شغال بقاله شهور غالبًا بيكسب. خد الفكرة والزاوية، وما تنسخش الإعلان.'],
  [/اوتوماتيك|ادفانتج|advantage|جمهور واسع|برود|broad/, 'campaigns', 'الجمهور الواسع بيشتغل كويس لما يبقى عندك بيانات شراء كفاية وإعلانات قوية. لو حسابك جديد، ابدأ باهتمامات واضحة، وبعدها وسّع.'],
  [/خصم|عرض ايه|اعمل عرض/, 'growth', 'الخصم أسهل حل وأغلاهم. قبله جرّب عرض قطعتين، أو شحن مجاني فوق مبلغ معين. كده الأوردر بيكبر وهامشك يفضل سليم.'],
];
const ROUTES = [
  ['content', /اكتب|محتوي|كونتنت|كرياتيف|كريتيف|بوست|فكره اعلان|افكار|زاويه|زوايا/], ['scale', /سكيل|سكيلينج|scal|توسيع|توسع|اوسع|وسع|اكبر الحمل|تكبير|نكبر|اكبر ايه|اكبرها/],
  ['growth', /جروس|جروث|قروث|قروس|growth|نمو|ننمو|انمو|اكبر البيزنس|اكبر شغلي|ازود المبيعات|نزود المبيعات|ازود الايراد|عملاء جداد/],
  ['analysis', /(مبيعات|ايراد|طلبات|اوردر).*(ليه|نزل|قلت|وقع)|ليه.*(مبيعات|ايراد|طلبات|اوردر)/], ['sales', /مبيعات|(^| )(بعنا|بعت|بيعنا|نبيع|ابيع|البيع)( |$)|ايراد|دخلنا|دخل|اوردر|طلبات|sales|سيلز/],
  ['budget', /ميزاني|بادجت|اوزع|توزيع|ازود|اقلل|ازيد|احط الفلوس/], ['report', /تقرير|ريبورت|ملخص|خلاصه/],
  ['analysis', /تحليل|حلل|اناليس|ليه|سبب|مشكل|تنبيه|قلق/], ['campaigns', /احسن|افضل|اقوي|انجح|اوحش|اسوا|اضعف|بتخسر|بتكسب|خسار|حملات|الحمله|حمله|كامبين/],
  ['performance', /اداء|ادا |ادائ|برفورم|بيرفورم|perform|صرف|ربح|كسب|نتايج|نتائج|ارقام|الاسبوع/],
];
export const route = t => { const s = norm(t); return ROUTES.find(x => x[1].test(s))?.[0] ?? null; };

const DAYS = ['الأحد', 'الاتنين', 'التلات', 'الأربع', 'الخميس', 'الجمعة', 'السبت'];
/** متوسط بيع كل يوم في الأسبوع من آخر 90 يوم، الأقوى الأول */
export function weekdays(rows) { const w = DAYS.map(name => ({ name, sum: 0, n: 0 })); for (const d of daily(rows, { days: 90 })) { const x = w[new Date(`${d.date}T00:00:00Z`).getUTCDay()]; x.sum += d.revenue; x.n++; } return w.filter(x => x.n).map(x => ({ name: x.name, avg: x.sum / x.n })).sort((a, b) => b.avg - a.avg); }

function desk(S) {
  const { days, rows, margin } = S, even = 100 / margin, p = perf(rows, { days }), c = compare(rows, { days }), ranked = p.campaigns.filter(x => x.roas != null).sort((a, b) => b.roas - a.roas);
  if (!ranked.length) return null;
  const real = span(rows, days), period = real < days ? `آخر ${real} ${real > 2 && real < 11 ? 'أيام' : 'يوم'}` : days === 7 ? 'آخر أسبوع' : days === 30 ? 'آخر شهر' : 'آخر 3 شهور', mo = months(rows), t = p.total, best = ranked[0], worst = ranked.at(-1), dx = new Map(diagnose(rows, { days }).campaigns.map(x => [x.campaign, x])), profit = t.revenue * margin / 100 - t.spend;
  const why = (x, fix) => { const d = dx.get(x.campaign); return d?.driver ? `السبب الأقرب إن ${(d.direction < 0 ? DOWN : UP)[d.driver]}.${fix && d.direction < 0 ? ` ${FIX[d.driver]}` : ''}` : ''; };
  const trend = (x, w) => x == null ? '' : Math.abs(x) < 3 ? ` ${w} ثابت تقريبًا عن الفترة اللي قبلها.` : ` ${w} ${x > 0 ? 'زاد' : 'قل'} ${Math.abs(x)}% عن الفترة اللي قبلها.`;
  const gain = profit >= 0 ? `الربح بعد الإعلانات حوالي ${k(profit)} ريال` : `الإعلانات خسّرتك حوالي ${k(-profit)} ريال`;
  const A = (to, text, facts = []) => ({ to, text: text.replace(/\s+/g, ' ').trim(), facts });
  const one = x => A('campaigns', `${say(x.campaign)}: صرفت ${k(x.spend)} ريال، وجابت ${ord(x.conversions)}. كل ريال رجّع ${r(x.roas)}. ${why(x)} ${x.roas >= even ? 'دي كسبانة.' : r(x.roas) === r(even) ? 'يعني تحت التعادل بحاجة بسيطة، فقلل ميزانيتها 20%.' : 'دي بتخسر، فقلل ميزانيتها 20%.'}`, [['الصرف', `${n(x.spend)} ر.س`], ['الأوردرات', n(x.conversions)], ['كل ريال بيرجّع', r(x.roas)]]);
  const plan = budget(rows, { days, breakeven: even }).plan, up = plan.filter(x => x.change_percent > 0), low = plan.filter(x => x.change_percent < 0), sc = scaling(rows, { days, breakeven: even, margin }), ready = sc.filter(x => x.state === 'ready'), g = growth(rows, { days });
  const list = a => a.map(x => `${say(x.campaign)}، لـ${n(x.suggested_daily)} ريال في اليوم`).join('، و');
  const aov = t.conversions ? t.revenue / t.conversions : 0, wins = ranked.filter(x => x.roas >= even).length, today = plan.reduce((a, x) => a + x.daily_spend, 0), next = plan.reduce((a, x) => a + x.suggested_daily, 0), lift = plan.reduce((a, x) => a + (x.suggested_daily - x.daily_spend) * (x.roas * margin / 100 - 1), 0) * 30;
  const byDay = daily(rows, { days }), top = byDay.reduce((a, b) => b.revenue > a.revenue ? b : a), lastDay = byDay.at(-1), week = weekdays(rows), strong = week[0], lead0 = [...p.campaigns].sort((a, b) => b.revenue - a.revenue)[0], share = Math.round(lead0.revenue / (t.revenue || 1) * 100);
  const decision = worst.roas < even ? `قلل ميزانية ${say(worst.campaign)} 20%` : up.length ? `زوّد ${say(up[0].campaign)} 20%` : 'كمّل زي ما إنت';
  const lead = ready[0], end = lead?.ladder[STEPS];
  return { one, campaigns: p.campaigns, best, worst, main: {
    performance: () => A('performance', `في ${period} صرفت ${k(t.spend)} ريال، ودخلك ${k(t.revenue)}. كل ريال رجّع ${r(t.roas)}، ونقطة التعادل ${r(even)}.${trend(c.change_percent.revenue, 'الإيراد')}`, [['الصرف', `${n(t.spend)} ر.س`], ['الإيراد', `${n(t.revenue)} ر.س`], ['كل ريال بيرجّع', r(t.roas)]]),
    sales: () => A('sales', `في ${period} بعت بـ${k(t.revenue)} ريال، من ${ord(t.conversions)}. يعني حوالي ${ord(Math.round(t.conversions / byDay.length))} في اليوم، ومتوسط الأوردر ${n(aov)} ريال.${trend(c.change_percent.revenue, 'البيع')} أقولك مين باع أكتر؟`, [['المبيعات', `${n(t.revenue)} ر.س`], ['الأوردرات', n(t.conversions)], ['متوسط الأوردر', `${n(aov)} ر.س`]]),
    market: () => A('market', OPEN),
    analysis: () => worst.roas < even ? A('analysis', `أكبر مشكلة في ${say(worst.campaign)}. كل ريال فيها بيرجّع ${r(worst.roas)} بس. ${why(worst, true)}`, [['الحملة', worst.campaign], ['كل ريال بيرجّع', r(worst.roas)], ['نقطة التعادل', r(even)]]) : A('analysis', `مفيش حملة بتخسر دلوقتي. أقل واحدة هي ${say(worst.campaign)}، وكل ريال فيها بيرجّع ${r(worst.roas)}.`, [['الأقل', worst.campaign], ['كل ريال بيرجّع', r(worst.roas)]]),
    campaigns: () => A('campaigns', `من ${ranked.length} حملات، ${wins === ranked.length ? 'كلهم كسبانين' : `${wins} كسبانين`}. الأقوى ${say(best.campaign)}، كل ريال رجّع ${r(best.roas)}. والأضعف ${say(worst.campaign)}، رجّع ${r(worst.roas)}.`, [['كسبانة', `${wins} من ${ranked.length}`], ['الأقوى', best.campaign], ['الأضعف', worst.campaign]]),
    budget: () => A('scale', [up.length && `زوّد 20% على ${list(up)}.`, low.length && `وقلل 20% من ${list(low)}.`, !up.length && !low.length && 'سيب الميزانيات زي ما هي، الفرق بين الحملات مش كبير.', 'وراجع بعد 3 أيام.'].filter(Boolean).join(' '), [['دلوقتي في اليوم', `${n(today)} ر.س`], ['بعد الاقتراح', `${n(next)} ر.س`]]),
    scale: () => lead ? A('scale', `الجاهزة للتوسيع هي ${say(lead.campaign)}. ابدأ من ${n(lead.daily)} ريال في اليوم، وزوّد 20% كل 3 أيام، لحد ${n(end.spend)} ريال. ولو كل ريال رجّع أقل من ${r(even)}، وقّف الزيادة.`, [['ابدأ من', `${n(lead.daily)} ر.س`], ['بعد 3 زيادات', `${n(end.spend)} ر.س`], ['وقّف تحت', r(even)]]) : A('scale', 'مفيش حملة جاهزة للتوسيع دلوقتي. صلّح العائد الأول، وبعدها نكبّر.'),
    growth: () => A('growth', `${days === 90 && mo.length === 3 ? `على 3 شهور، إيراد الشهر بقى ${k(mo[2].revenue)} ريال بعد ما كان ${k(mo[0].revenue)}. ` : g.has ? `الإيراد ${Math.abs(g.revenue_change) < 3 ? 'ثابت تقريبًا' : `${g.revenue_change > 0 ? 'زاد' : 'قل'} ${Math.abs(g.revenue_change)}%`} عن الفترة اللي قبلها. ` : ''}${g.top ? `${g.top.share}% من إيرادك جاي من ${say(g.top.campaign)}. ` : ''}متوسط الأوردر ${n(aov)} ريال. لو رفعته 10% بعرض قطعتين، الإيراد يزيد حوالي ${k(t.revenue * .1)} ريال.`, [['متوسط الأوردر', `${n(aov)} ر.س`], ['أكبر مصدر', `${g.top?.share ?? 0}%`], ['لو زاد 10%', `+${n(t.revenue * .1)} ر.س`]]),
    content: () => { const tired = ranked.filter(x => dx.get(x.campaign)?.change_percent.ctr <= -10).sort((a, b) => dx.get(a.campaign).change_percent.ctr - dx.get(b.campaign).change_percent.ctr)[0] ?? worst; return A('content', `${say(tired.campaign)} أولى حملة بإعلان جديد. جرّب تلات زوايا: مشكلة العميل، والعرض، ورأي عميل حقيقي. وافتح قسم المحتوى لو عايزني أكتبلك إعلان.`, [['ابدأ بـ', tired.campaign], ['زوايا', '3']]); },
    report: () => A('report', `ملخص ${period}: ${gain}، من ${ord(t.conversions)}. الأوردر اتكلف ${n(t.cpa ?? 0)} ريال. أهم قرار: ${decision}. والتقرير الكامل جاهز تنسخه من قسم التقرير.`, [['الربح', `${n(profit)} ر.س`], ['الأوردرات', n(t.conversions)], ['تكلفة الأوردر', `${n(t.cpa ?? 0)} ر.س`]]),
  }, more: {
    performance: () => A('performance', `جالك ${ord(t.conversions)}، والأوردر اتكلف ${n(t.cpa ?? 0)} ريال.${trend(c.change_percent.cpa, 'سعر الأوردر')} و${gain}، بهامش ${margin}%.`, [['الأوردرات', n(t.conversions)], ['تكلفة الأوردر', `${n(t.cpa ?? 0)} ر.س`], ['الربح', `${n(profit)} ر.س`]]),
    sales: () => A('sales', `أكتر حملة باعت هي ${say(lead0.campaign)}، بـ${k(lead0.revenue)} ريال، يعني ${share}% من المبيعات. وأقوى يوم في الأسبوع عندك هو ${strong.name}. خلي عروضك تبدأ قبله بيوم.`, [['الأكتر بيعًا', lead0.campaign], ['أقوى يوم', strong.name], ['أعلى يوم', `${n(top.revenue)} ر.س`]]),
    last: () => A('sales', `آخر يوم في أرقامك بعت بـ${k(lastDay.revenue)} ريال، من ${ord(lastDay.conversions)}.`, [['المبيعات', `${n(lastDay.revenue)} ر.س`], ['الأوردرات', n(lastDay.conversions)]]),
    market: () => A('market', ANY),
    analysis: () => { const a = alerts(rows).alerts; return A('analysis', a.length ? `عندك ${a.length} ${a.length > 2 && a.length < 11 ? 'تنبيهات' : 'تنبيه'} الأسبوع ده. أهمهم: ${say(a[0].campaign)}، ${a[0].issue}.` : 'مفيش تنبيهات تانية الأسبوع ده.', [['تنبيهات', n(a.length)]]); },
    campaigns: () => one(p.campaigns[0]),
    budget: () => A('scale', `لو العائد فضل زي ما هو، الاقتراح ده ${lift >= 0 ? 'يزوّد' : 'يقلل'} ربحك حوالي ${k(Math.abs(lift))} ريال في الشهر. ده حساب تقريبي، مش وعد.`, [['فرق الربح في الشهر', `${n(lift)} ر.س`]]),
    scale: () => A('scale', `كل ما الميزانية تكبر، العائد غالبًا بيقل. فما تزوّدش أكتر من 20% في المرة، وما تغيّرش الإعلان والجمهور في نفس اليوم.${worst.roas < even ? ` وما توسّعش ${say(worst.campaign)} خالص دلوقتي.` : ''}`, [['أقصى زيادة', '20%'], ['بين كل زيادة', '3 أيام']]),
    growth: () => A('growth', 'عشان أقيس النمو صح، محتاج عدد العملاء الجداد، وكام واحد رجع اشترى تاني. الأرقام دي مش موجودة في ملف الإعلانات، هاتها من المتجر.'),
    content: () => A('content', 'الزاوية الأولى: ابدأ بسؤال عن مشكلة العميل. التانية: ابدأ بالعرض والسعر. التالتة: عميل بيحكي تجربته. نفس المنتج ونفس الجمهور، عشان تعرف مين كسب.'),
    report: () => A('report', `أقوى حملة ${say(best.campaign)}، وأضعف حملة ${say(worst.campaign)}. الخطوة الجاية: ${decision}، وراجع بعد 3 أيام.`, [['الأقوى', best.campaign], ['الأضعف', worst.campaign]]),
  } };
}

function ad(text) {
  const f = x => text.match(new RegExp(`${x}:\\s*([^.]+)`))?.[1]?.trim(), item = f('المنتج'), who = f('الجمهور'), offer = f('العرض'); if (!item) return null;
  return { to: 'content', text: `${who && who !== 'مش محدد' ? `${who}، هذا لكم. ` : ''}تدوّر على ${item}؟ ${offer && offer !== 'مفيش' ? `الحين عندنا ${offer}. ` : ''}اطلبه الحين ويوصلك لين بيتك.`, facts: [] };
}
// الكلام العادي. أول تطابق بيكسب
const TALK = [
  [/الجو|الطقس|(^| )(حر|برد)( |$)/, 'مش شايفة الجو من هنا، بس حملاتك أنا شايفاها كويس. تحب نبص عليها؟'],
  [/السلام عليكم|سلام عليكم/, 'وعليكم السلام ورحمة الله وبركاته. نورت.'],
  [/ماتش|كوره|الاهلي|الزمالك|سياس|اخبار البلد/, 'دي مش ملعبي، أنا ملعبي الإعلانات. بس قولي، مين كسبان عندك: أقوى حملة ولا أضعف حملة؟'],
  [/بنتي|ابني|ولدي|مراتي|ماما|بابا|بتسلم علي|بيسلم علي/, 'الله يسلمهم، سلّملي عليهم كتير.'],
  [/عامله ايه|عامل ايه|شلونك|كيف الحال|كيف حالك|وش اخبارك|ازيك|ازي|اخبارك|كيفك|ازاي الحال|ازاي حالك/, 'الله يسلمك، أنا بخير الحمد لله. إنت عامل إيه؟'],
  [/سلامه نفسك|الله يسلمك|ربنا يخليك|الله يخليك/, 'الله يخليك، ده من ذوقك.'],
  [/بحبك|حبيبتي|حبيبي|قمر|جميله|شاطره|برافو|عسل|حلوه/, 'ربنا يخليك، كلامك جميل. وأنا هنا أساعدك في أي وقت.'],
  [/نكته|ضحك|هزار/, 'واحد عمل إعلان من غير ما يحدد الجمهور، جاله أوردر من نفسه. نرجع للشغل بقى؟'],
  [/تعبان|زهقان|مضايق|زعلان|مخنوق/, 'سلامتك. خد نفس وارتاح شوية، والشغل مستني. ولما ترجع، أقولك أهم قرار واحد بس.'],
  [/كام سنه|عندك كام|سنك/, 'أنا ذكاء اصطناعي، فماليش سن. بس خبرتي كلها في الإعلانات والأرقام.'],
  [/انت حقيقي|انتي حقيقي|بني ادم|روبوت|ذكاء اصطناعي|انسان/, 'أنا ذكاء اصطناعي، مش بني آدم. بس الأرقام بحسبها بالظبط.'],
  [/مين عملك|مين صنعك|مين مصممك/, 'اتعملت عشان أدير معاك الإعلانات، أنا وفريق من تسع متخصصين.'],
  [/مين انت|انت مين|انتي مين|اسمك|بتعملي ايه|بتعرفي ايه|تقدري|تساعديني/, 'أنا آسية، موظفة ذكاء اصطناعي. معايا فريق للمبيعات، والأداء، والتحليل، والحملات، والتوسيع، والنمو، والمحتوى، والتقرير، وخبير للسوق السعودي.'],
  [/شكر|تسلم|متشكر|يعطيك العافيه/, 'العفو، تحت أمرك في أي وقت.'],
  [/تصبح|مع السلامه|(^| )باي( |$)|^سلام$|هقفل/, 'مع السلامة، في رعاية الله. هستناك.'],
  [/صباح/, 'صباح النور. تحب نبدأ اليوم بخطة النهارده؟'], [/مساء/, 'مساء النور. تحب أقولك ملخص سريع؟'],
  [/الحمد لله|كويس|تمام|بخير|ماشي|اوك/, 'يا رب دايمًا. تحب تسمع الأداء، ولا خطة النهارده؟'],
  [/اهلا|(^| )هاي( |$)|مرحب|هالو|^الو|اسيه/, 'أهلًا بيك. قول اسم القسم اللي عايزه، أو قول خطة النهارده.'],
];
const LOST = 'مش متأكدة إني فهمتك. اسألني مثلًا: بعنا بكام؟ أو نعلن فين عن العطور؟ أو أوسّع أنهي حملة؟';
const LEARN = 'حلو، نذاكر سوا. كل مرة معلومة واحدة، ولما تخلص قول كمّل.', LEARNED = 'كده خلصنا أساسيات الإعلانات. قول علّمني لو عايز نعيد من الأول.';
/** ترتيب المذاكرة، بالكلمة اللي بتوصّل للمعلومة */
const LESSONS = ['roas', 'نقطه التعادل', 'cpa', 'cpm', 'ctr', 'فانل', 'هوك', 'اختبار', 'بيكسل', 'مرحله التعلم', 'cbo', 'ريتارجت', 'اتحرق', 'زيارات كتير مفيش مبيعات', 'cac', 'ltv'].map(w => KNOW.find(x => x[0].test(w)));
/** «على الشهر»، «3 شهور»، «الأسبوع»: بيغيّر الفترة */
export function periodOf(text) { const t = norm(text); return /(3|٣|تلات|تلت|ثلاث|ثلاثه) ?(شهور|اشهر)|ربع سنه|90 يوم/.test(t) ? 90 : /شهر|30 يوم|٣٠ يوم/.test(t) ? 30 : /اسبوع|7 ايام|٧ ايام/.test(t) ? 7 : null; }
/** ctx بيفتكر آخر متخصص وآخر حملة، عشان «ليه؟» و«كمّل» يتفهموا. بيرجّع كلام بالترتيب: مين وبيقول إيه */
export function respond(text, S, ctx = {}) {
  const t = norm(text), has = re => re.test(t), me = s => [{ to: 'asya', text: s, facts: [] }];
  // نفس المتخصص بيكمّل من غير ما آسية تحوّل تاني
  const go = a => { const same = ctx.dept === a.to; ctx.told = null; ctx.dept = a.to; if (a.to !== 'market') ctx.niche = null; ctx.learn = null; return same ? [a] : [{ to: 'asya', text: handoff(a.to), via: a.to, facts: [] }, a]; };
  const niche = (x, i) => { const out = go({ to: 'market', text: nicheText(x, i), facts: nicheFacts(x, i) }); ctx.niche = x.id; ctx.step = i; return out; };
  const lesson = i => { const x = LESSONS[i]; if (!x) { ctx.learn = null; return me(LEARNED); } ctx.dept = x[1]; ctx.niche = null; ctx.learn = i; return [{ to: x[1], text: x[2], facts: [] }]; };
  if (/المنتج:/.test(text)) { const a = ad(text); if (a) return go(a); }
  const next = has(/^(كمل|كملي|كمان|زود|تفاصيل|وبعدين|وايه تاني|ايه تاني|غيره|تاني|اكتر|ايوه|ايوا|اه|اها|نعم|اكيد|ياريت|يلا|قولي|قول|طيب)( |$)|تفاصيل|قول.* اكتر|احكي/) && t.split(' ').length < 4;
  if (next && ctx.learn != null) return lesson(ctx.learn + 1);
  if (has(/علمني|علميني|درس|اتعلم|اذاكر|نذاكر/)) return [{ to: 'asya', text: LEARN, facts: [] }, ...lesson(0)];
  const step = has(/افكار|فكره|محتوي|كونتنت|فيديو|اصور|اكتب|يقول ايه/) ? 1 : has(/موسم|مواسم|امتي|عرض|عروض|خصم|رمضان|العيد|الجمعه|الوطني/) ? 2 : has(/غلط|بالي|نصيح|نصايح|مشاكل|احذر|ممنوع/) ? 3 : 0;
  const found = NICHES.find(x => x.re.test(t)); if (found && (has(/عايز|عاوز|اعمل|نعمل|نطلع|اطلع|ابدا|نبدا|نيتش|نتش|ابغي|ابي /) || !has(/حمله |حمله$|حملتي|كوليكشن|عروض ال|عامل|صرف|بتخسر|بتكسب|مبيعات|بعنا|بعت /))) return niche(found, step);
  const now = NICHES.find(x => x.id === ctx.niche);
  if (now && step) return niche(now, step);
  if (now && next) { if (ctx.step < 3) return niche(now, ctx.step + 1); ctx.niche = null; return go({ to: 'market', text: OPEN, facts: [] }); }
  const line = LINES.find(x => x[0].test(t)); if (line && !has(/مبيعات|بعنا|صرف|حمله |حملات|متروكه|ميزاني/)) return go({ to: 'market', text: line[1], facts: [] });
  const know = KNOW.find(x => x[0].test(t)); if (know && !has(/حملتي|حملاتي/)) return go({ to: know[1], text: know[2], facts: [] });
  if (has(/نيتش|نتش|اعلن فين|نعلن فين|نطلع.*فين|انهي منصه|اي منصه|احسن منصه|افضل منصه/)) return go({ to: 'market', text: ANY, facts: [] });
  const small = TALK.slice(0, 5).find(x => x[0].test(t)); if (small && (small === TALK[2] || !ROUTES.some(x => x[1].test(t)))) return me(small[1]);
  const d = desk(S); if (!d) return me('مفيش صرف في الفترة دي، فمش هقدر أحكم. اختار فترة أطول من فوق.');
  if (has(/الفريق|اجتماع|كلكم|كله يتكلم|خطه|اعمل ايه|ابدا بايه|ابدا منين/)) { ctx.dept = 'scale'; return [{ to: 'asya', text: 'حاضر. الفريق كله هيقولك المهم، واحد واحد.', facts: [] }, d.main.performance(), d.main.analysis(), d.main.scale()]; }
  const camp = d.campaigns.find(c => norm(c.campaign).split(' ').some(w => w.length > 3 && !SMALL.has(w) && t.includes(w.replace(/^ال/, '').slice(0, 5))));
  if (camp) { ctx.camp = camp.campaign; return go(d.one(camp)); }
  if (ctx.dept && next) { // بعد التفاصيل، الدور على المتخصص اللي بعده
    if (ctx.told !== ctx.dept) { ctx.told = ctx.dept; return [d.more[ctx.dept]()]; }
    const to = TEAM[(TEAM.findIndex(x => x[0] === ctx.dept) + 1) % TEAM.length][0]; return go(d.main[to]());
  }
  if (has(/(امبارح|النهارده|اليوم|امس).*(بعنا|بعت|مبيعات|اوردر)|(بعنا|بعت|مبيعات|اوردر).*(امبارح|النهارده|اليوم|امس)/)) return go(d.more.last());
  if (has(/السوق|السعودي|المملكه/) && !has(/مبيعات|بعنا|اداء|تقرير|حمل/)) return go(d.main.market());
  if (has(/تنبيه|قلق/)) return go(d.more.analysis());
  if (has(/اوحش|اسوا|اضعف|بتخسر|خسار/) && !has(/ليه|سبب/)) { ctx.camp = d.worst.campaign; return go(d.one(d.worst)); }
  if (has(/احسن|افضل|اقوي|بتكسب|انجح/) && has(/حمل/)) { ctx.camp = d.best.campaign; return go(d.one(d.best)); }
  if (has(/ربح|كسب|كسبنا/) && !has(/اداء/)) return go(d.more.performance());
  const to = ROUTES.find(x => x[1].test(t))?.[0] ?? (periodOf(text) ? ctx.dept ?? 'performance' : null); if (to) return go(d.main[to]());
  const talk = TALK.find(x => x[0].test(t)); if (talk) return me(talk[1]);
  return me(LOST);
}
/** لما المستخدم يدوس على متخصص في الدايرة */
export function visit(id, S, ctx = {}) { const d = desk(S); ctx.dept = id; ctx.told = ctx.niche = ctx.learn = null; return d ? [d.main[id]()] : [{ to: id, text: 'مفيش صرف في الفترة دي. اختار فترة أطول.', facts: [] }]; }
/** كل النصوص الثابتة، للتسجيل */
export const fixedLines = () => [['asya', LEARN], ['asya', LEARNED], ['market', ANY], ['market', OPEN], ...LINES.map(x => ['market', x[1]]), ...NICHES.flatMap(x => [0, 1, 2, 3].map(i => ['market', nicheText(x, i)])), ...KNOW.map(x => [x[1], x[2]]), ...TALK.map(x => ['asya', x[1]]), ['asya', LOST], ['asya', GREET], ...TEAM.map(x => ['asya', handoff(x[0])])];

// آسية هي اللي بتتكلم: بتفهم، وتسأل اللي ناقصها، وترد بنفسها. والتحويل بس لما المستخدم يوافق أو يطلبه
import { NAME, TEAM, LOST, WHICH_TEAM, norm, respond, visit, handoff, moneyOf, fixedLines } from './team.js';
import { NICHES, splitBudget, choose, egypt, tier, script, EG3 } from './market.js';
import { BRAIN, DIAG, FIX, DIAG_END, diagStep, SERVICES, COURSES } from './expert.js';
import { CRAFT, CRAFT_DOCS } from './craft.js';

const T = {
  ok: 'تمام، فهمتك.',
  niche: 'حلو. العميل ده مجاله إيه؟', nicheDoc: 'أكيد. لأنهي مجال؟',
  type: 'مجال حلو، ونقدر نحسبها. ده منتج بيتباع ويتشحن، ولا خدمة بحجز وتواصل، ولا بيع لشركات؟', market: 'ده للسوق السعودي ولا المصري؟', saudi: 'تمام، السعودية.',
  budget: 'ميزانيته كام في الشهر تقريبًا؟ ولو مش عارف، قول مش عارف.',
  noBudget: 'مفيش مشكلة. ابدأ بتلات تلاف ريال في الشهر على منصة واحدة، ده أقل حد معقول للاختبار. وكل ما ربح الأوردر يكون أعلى، تقدر تبدأ بأكتر.',
  noBudgetEg: 'مفيش مشكلة. في مصر ابدأ بحوالي عشر تلاف جنيه في الشهر على منصة واحدة، وده حد معقول للاختبار. وكل ما ربح الأوردر يكون أعلى، تقدر تبدأ بأكتر.',
  stage: 'العميل شغال وبيبيع، ولا لسه بيبدأ؟',
  freshLead: 'طالما لسه بيبدأ، جهّز الأول صفحة واحدة فيها الخدمة والسعر وزرار واتساب، وملف على خرايط جوجل، وتلات صور من شغل حقيقي. وبعدها حملة واحدة هدفها الرسايل أو المكالمات. وجهّز مين هيرد قبل ما تشغّل الإعلان.',
  runningLead: 'طالما شغال، اسأله: جالك كام عميل الشهر اللي فات، وكام واحد منهم دفع؟ الفرق ده هو اللي هنشتغل عليه. ظبّط الرد السريع الأول، وبعدها زوّد الإعلانات على الخدمة الأكسب.',
  big: 'دي ميزانية كبيرة، فمش هنحطها في حملة واحدة. سبعين في المية لجمهور جديد على تلات منصات، وعشرين لإعادة الاستهداف، وعشرة لاختبار إعلانات جديدة. ولازم تلات لخمس أفكار جديدة كل أسبوع، وتراكنج مظبوط، ونحكم بالعائد الكلي.',
  low: 'لو الميزانية قليلة، منصة واحدة، وحملة واحدة، وتلات إعلانات مختلفين. ما تقسمش الفلوس. اختار المنصة على حسب الزبون: بيدوّر عليك، يبقى جوجل. بيشتري بعينه، يبقى إنستجرام أو تيك توك أو سناب.',
  mid: 'لو الميزانية متوسطة، ابدأ بمنصتين، وبعد أسبوعين افتح التالتة. الأولى تاخد ستين في المية، والتانية أربعين. وسيب جزء صغير لإعادة الاستهداف. واللي الأوردر فيها أرخص، تاخد من التانية.',
  learn: 'فتحتلك مكتبة الكورسات. متقسمة على حسب الموضوع، عربي وأجنبي، وفيها مايند شيفت. ابدأ بالأول في كل قسم.',
  fresh: 'طالما لسه بيبدأ، أول أسبوعين للتأسيس: المتجر، وطرق الدفع، والبيكسل، وأربع فيديوهات. وبعدها حملة شراء واحدة على منصة واحدة. وما توعدوش بأرقام قبل أول خمسين أوردر.',
  running: 'طالما بيبيع، ابدأ بأرقامه القديمة. هات منه المبيعات، وتكلفة الأوردر، وأحسن منتج. شغّل إعادة الاستهداف الأول، لأنها أسرع مكسب. وبعدها افتح جمهور جديد.',
  doc: 'كده الصورة وضحت. أطلعلك إيه الأول؟ الميديا بلان، ولا الاستراتيجي بلان، ولا الكونتنت بلان، ولا عرض السعر؟',
  one: 'المبلغ ده يكفي منصة واحدة بس. لو قسمته، مفيش منصة هتاخد بيانات كفاية. ركّزه كله عليها شهر، وبعدها نقرر.',
  two: 'المبلغ ده مناسب لمنصتين. قسمتهولك قدامك على الشاشة. وأول أسبوعين اختبار، وبعدها نزوّد المنصة اللي الأوردر فيها أرخص.',
  many: 'المبلغ ده يكفي كذا منصة مع بعض. قسمتهولك قدامك على الشاشة. وسيب من عشرة لعشرين في المية منه لاختبار إعلانات جديدة كل شهر.',
  googleYes: 'وجوجل مهم في المجال ده، للناس اللي بتدوّر ومستعدة تشتري.',
  googleLater: 'وجوجل خليه بعدهم. ابدأه بميزانية صغيرة على اسم البراند وأسماء المنتجات، لما الناس تبدأ تدوّر عليك.',
  fees: 'الأتعاب منفصلة عن ميزانية الإعلانات. الشائع عند الوكالات الأجنبية من عشرة لعشرين في المية من الصرف، ومعاها حد أدنى ثابت. ولو الميزانية صغيرة، خد مبلغ ثابت أحسن. تحب أطلعلك عرض سعر للعميل؟',
  feesSvc: 'السيو والسوشيال والتصميم مبلغ شهري ثابت، والموقع والتطبيق مبلغ للمشروع على دفعات. احسبها كده: ساعات الشغل في سعر ساعتك، وزوّد تكاليفك، وعشرين في المية للتعديلات. وقارنها بتلات عروض في سوقك. تحب أطلعلك عرض سعر للعميل؟',
  retry: 'ما لقطتهاش كويس. قولها تاني، أو اختار من الشاشة.',
  no: 'تمام. عايز إيه تاني؟', help: 'أنا معاك. عايز منصات، ولا ميزانية، ولا خطة لعميل، ولا أرقام حملاتك؟',
  compare: 'ما بينهم، سناب أقوى في العروض والبيع السريع، وتيك توك في المنتج اللي محتاج شرح، وجوجل للي بيدوّر ومستعد يشتري. قولّي المجال إيه، وأقولك تبدأ بأنهي واحدة.',
};
/** المستندات: مين بيشرحها، وآسية بتقدمها إزاي، والمتخصص بيقول إيه */
export const DOCS = {
  strategy: ['market', 'الاستراتيجي بلان', 'فتحتلك الاستراتيجي بلان. تحب أحوّلك على خبير السوق يشرحها؟', 'الاستراتيجي بلان مكتوبة قدامك. ماشية على تلات شهور. الأول اختبار، والتاني تثبيت على الإعلان الكسبان، والتالت توسيع. وفيها الهدف، والمنصات، والمنافسين، والمواسم، وامتى نوقف وامتى نزوّد.'],
  media: ['campaigns', 'الميديا بلان', 'فتحتلك الميديا بلان. تحب أحوّلك على مسؤول الحملات يشرحها؟', 'الميديا بلان مكتوبة قدامك. لكل منصة ميزانيتها في الشهر وفي اليوم، وهدفها، وجمهورها، ونوع الإعلان. وفيها جدول الأربع أسابيع، وقواعد واضحة: امتى نوقف الإعلان، وامتى نزوّد ميزانيته.'],
  content: ['content', 'الكونتنت بلان', 'فتحتلك الكونتنت بلان. تحب أحوّلك على مسؤول المحتوى يشرحها؟', 'الكونتنت بلان مكتوبة قدامك. اتناشر فيديو في أربع أسابيع، تلاتة كل أسبوع. كل فكرة بتلات بدايات مختلفة، عشان نعرف أنهي جملة بتوقف الناس. وفيها إعلان جاهز بلهجة السوق، وقايمة التصوير.'],
  offer: ['sales', 'عرض السعر', 'فتحتلك عرض السعر. تحب أحوّلك على مسؤول المبيعات يشرحه؟', 'عرض السعر مكتوب قدامك. فيه شغلك بالتفصيل، والأتعاب منفصلة عن ميزانية الإعلانات، واللي محتاجينه من العميل. غيّر رقم الأتعاب براحتك. وما تكتبش فيه أي وعد بمبيعات.'],
  seo: ['seo', 'خطة السيو', 'فتحتلك خطة السيو. تحب أحوّلك على خبير السيو يشرحها؟', 'خطة السيو مكتوبة قدامك على تلات شهور. الأول الفحص وأسرع مكسب، والتاني المحتوى، والتالت الروابط والثقة. وفيها أمثلة كلمات لمجالك، وإيه اللي نقيسه كل شهر.'],
  social: ['social', 'خطة السوشيال', 'فتحتلك خطة السوشيال. تحب أحوّلك على مسؤول السوشيال يشرحها؟', 'خطة السوشيال مكتوبة قدامك. أربع أعمدة للمحتوى، وجدول للأسبوع كله، وعشر أفكار تبدأ بيهم النهارده، وطريقة الرد على الرسايل. وكل شهر أحسن تلات بوستات ناخدهم إعلان.'],
  web: ['web', 'بريف الموقع', 'فتحتلك بريف الموقع. تحب أحوّلك على مسؤول المواقع يشرحه؟', 'بريف الموقع قدامك. أسئلة تسألها للعميل، والصفحات المطلوبة، وجدول خمس أسابيع، وقايمة مراجعة قبل التسليم. وأهم حاجة: اكتب عدد الصفحات ومرات التعديل في الاتفاق.'],
  app: ['web', 'بريف التطبيق', 'فتحتلك بريف التطبيق. تحب أحوّلك على مسؤول المواقع والتطبيقات يشرحه؟', 'بريف التطبيق قدامك. أسئلة الفكرة، وإيه اللي يدخل أول نسخة وإيه اللي يتأجل، والخطوات، وشروط الرفع على المتاجر. وأي ميزة زيادة بعد الاتفاق، ليها سعر لوحدها.'],
  design: ['social', 'بريف التصميمات', 'فتحتلك بريف التصميمات. تحب أحوّلك على مسؤول السوشيال يشرحه؟', 'بريف التصميمات قدامك. اللي محتاجينه من العميل، وخمس قوالب ثابتة، والمقاسات، وقواعد التصميم. والتعديل مرتين لكل تصميم، عشان الشغل ما يفضلش مفتوح.'],
  audit: ['analysis', 'قايمة الفحص', 'فتحتلك قايمة الفحص. تحب أحوّلك على التحليل يشرحها؟', 'قايمة الفحص قدامك. امشي من فوق لتحت: التراكنج، وبعده تأخير الأرقام، وبعده الصرف، وسعر الظهور، والإعلان، والصفحة والسعر، وآخرهم الدفع والرد. وقف عند أول مشكلة وصلّحها لوحدها.'],
  ...CRAFT_DOCS,
};
const offerText = id => `تحب أحوّلك على ${NAME[id]} يكمّل معاك؟`;
const DATA = ['performance', 'sales', 'analysis', 'campaigns', 'scale', 'growth', 'report'];
const Q = { niche: ['عطور', 'عبايات', 'ملابس', 'مطعم', 'عيادة', 'خدمات', 'مجال تاني'], type: ['منتج', 'خدمة', 'شركات'], market: ['السعودي', 'المصري'], budget: ['3000 ريال', '5000 ريال', '10000 ريال', '20000 ريال', 'مش عارف'], stage: ['شغال وبيبيع', 'لسه بيبدأ'], doc: ['الميديا بلان', 'الاستراتيجي بلان', 'الكونتنت بلان', 'عرض السعر'], yes: ['أيوه', 'لا'], help: ['معايا عميل', 'عندي مشكلة في الحملة', 'اعمل ميديا بلان', 'الكورسات', 'أرقام حملاتي'] };
const ask = (key, text) => ({ to: 'asya', text, facts: [], q: Q[key] }), A = (text, facts = [], link) => ({ to: 'asya', text, facts, link });

// الميكروفون بيكتب الكلمة الواحدة بكذا شكل
const SAME = [[/تيكتوك|تك توك|تيك توك|تيك تك/g, 'تيك توك'], [/سناب شات|سنابشات|اسناب/g, 'سناب'], [/قوقل|غوغل|google/g, 'جوجل'], [/(ال)?(ميديا|ميدا|media) ?(بلان|بلين|بلاين|plan)/g, 'ميديا بلان'], [/(ال)?(كونتنت|كونتينت|كنتنت|content) ?(بلان|بلين|plan)/g, 'كونتنت بلان'], [/(ا|ال)?ستراتيجي\S*|strategy|strategic/g, 'استراتيجي'], [/(^| )(بلين|plan)(?= |$)/g, '$1بلان']];
const WORDS = 'عطور عبايات مكياج ملابس مطعم مطاعم عيادات ميزانيه منصات منصتين محتوي كونتنت منافسين حملات تقرير مبيعات تحليل توسيع سكيلينج سكريبت'.split(' '), LEAVE = new Set('تقدير عملات منصه حمله حملتي محتوايا'.split(' '));
const near = (a, b) => { if (Math.abs(a.length - b.length) > 1) return false; let i = 0; while (i < a.length && a[i] === b[i]) i++; return a.slice(i + 1) === b.slice(i + 1) || a.slice(i) === b.slice(i + 1) || a.slice(i + 1) === b.slice(i); };
export function clean(text) {
  let t = norm(text); for (const [re, to] of SAME) t = t.replace(re, to);
  return t.split(' ').map(w => { const m = w.match(/^(وال|بال|لل|ال|ب|ل|و)?(.+)$/), c = m[2]; if (c.length < 4 || LEAVE.has(c) || WORDS.includes(c) || WORDS.includes(w)) return w; const hit = WORDS.find(x => x[0] === c[0] && near(x, c)); return hit ? (m[1] ?? '') + hit : w; }).join(' ').replace(/\s+/g, ' ').trim();
}
const YES = /^(ايوه|ايوا|ايه|اه|اها|نعم|اكيد|ياريت|يلا|تمام|ماشي|اوك|اوكي|موافق|حولني|حوليني|طيب|ابشر)( |$)/, NO = /^(لا|لأ|مش دلوقتي|بلاش|لسه|سيبك)( |$)/;
const DEPT = [['content', /كوبي|مونتاج|موشن|ايديت/], ['social', /ارت ?داير|براند/], ['market', /ري?سي?رش/], ['rivals', /منافس/], ['seo', /سيو|seo/], ['social', /سوشيال|ديزاين|تصميم/], ['web', /موقع|مواقع|تطبيق/], ['report', /تقرير/], ['campaigns', /حملات|الحمله|ميديا/], ['sales', /مبيعات|بيع/], ['analysis', /تحليل/], ['market', /سوق|سعودي/], ['scale', /توسيع|سكيل|ميزاني/], ['growth', /نمو|جروس/], ['content', /محتوي|كونتنت/], ['performance', /اداء|برفورم/]];
const CRAFTS = Object.keys(CRAFT), craft = t => CRAFTS.find(k => CRAFT[k][0].test(t));
const DOC = t => craft(t) && /(^| )(ال)?(خطه|بلان|بريف|ملف)( |$)|(اعمل|اعملي|اعمليلي|اعملي لي|جهز|جهزي|عايز|عاوز|محتاج).{0,8}ري?سي?رش|(اعمل|جهز)\S* .{0,8}(دراسه|مود)/.test(t) && !/عرض (ال)?سعر/.test(t) ? craft(t) : /(خطه|بلان|استراتيجي\S*|ملف|بريف|عرض).{0,12}(سيو|seo)|(سيو|seo) ?(بلان|خطه)/.test(t) ? (/عرض (ال)?سعر/.test(t) ? 'offer' : 'seo') : /(خطه|بلان|استراتيجي|بريف).{0,12}سوشيال|سوشيال ?(بلان)/.test(t) ? 'social' : /(بريف|خطه).{0,12}(تطبيق|ابلكيشن)/.test(t) ? 'app' : /(بريف|خطه).{0,12}(موقع|ويب ?سايت)/.test(t) ? 'web' : /(بريف|خطه).{0,12}(تصميم|ديزاين)/.test(t) ? 'design' : /قايمه (ال)?فحص|(^| )(اوديت|audit)( |$)|افحص (ال)?حمله/.test(t) ? 'audit' : /ميديا بلان|خطه (ال)?(ميديا|اعلانات|حملات)/.test(t) ? 'media' : /كونتنت بلان|خطه (ال)?محتوي|جدول (ال)?(محتوي|نشر)|كالندر/.test(t) ? 'content' : /عرض (ال)?سعر|عرض اسعار|بروبوزال|proposal/.test(t) ? 'offer' : /استراتيجي|خطه تسويق/.test(t) ? 'strategy' : null;

/** بيرجّع كلام بالترتيب. q: اختيارات تظهر على الشاشة */
export function reply(text, S, ctx = {}) {
  if (/المنتج:/.test(text)) return respond(text, S, ctx);
  const full = clean(text), t = full.replace(/(^| )(يا )?(اسيا|اسيه)(?= |$)/g, '$1').replace(/\s+/g, ' ').trim() || full, has = re => re.test(t), c = ctx.client ??= {}, pending = ctx.ask; ctx.ask = null;
  const hold = (key, parts, q) => { ctx.ask = key; return [...parts, q]; };
  /** السؤال اللي عليه الدور */
  const nextQ = parts => !ctx.niche ? hold('niche', parts, ask('niche', ctx.doc ? T.nicheDoc : T.niche)) : !ctx.market ? hold('market', parts, ask('market', T.market)) : !c.budget ? hold('budget', parts, ask('budget', T.budget)) : !c.stage ? hold('stage', parts, ask('stage', T.stage)) : hold('doc', parts, ask('doc', T.doc));
  const loc = x => x && ctx.market === 'eg' ? egypt(x) : x, job = () => loc(NICHES.find(x => x.id === ctx.niche)), lead = () => job()?.lead;
  const split = () => splitBudget(ctx.budget, job()).map(y => [y.p, `${Math.round(y.month).toLocaleString('en-US')} ${ctx.market === 'eg' ? 'ج.م' : 'ر.س'}`]);
  const setNiche = x => { ctx.niche = ctx.plan = x.id; ctx.step = 0; c.on = true; };
  const agent = id => { ctx.dept = ctx.agent = id; ctx.told = null; };
  const give = doc => { const [id, , , line] = DOCS[doc]; if (SERVICES[doc]) ctx.svc = doc; else if (doc === 'media' || doc === 'strategy') ctx.svc = 'ads'; ctx.tab = doc; ctx.doc = null; ctx.plan = ctx.niche; agent(id); return [{ to: 'asya', text: handoff(id), via: id, facts: [] }, { to: id, text: line, facts: ctx.budget && !SERVICES[doc] && doc !== 'audit' ? split() : [], link: 'plan', open: 'plan' }]; };
  const present = doc => { ctx.doc = doc; if (SERVICES[doc]) ctx.svc = doc; else if (doc === 'media' || doc === 'strategy') ctx.svc = 'ads'; if (!ctx.niche && ['strategy', 'media', 'content'].includes(doc)) { ctx.ask = 'niche'; return [ask('niche', T.nicheDoc)]; } ctx.tab = doc; ctx.plan = ctx.niche; ctx.ask = 'give'; return [{ ...ask('yes', DOCS[doc][2]), link: 'plan', open: 'plan' }]; };
  const transfer = id => { const doc = c.on && ctx.niche && Object.keys(DOCS).find(k => DOCS[k][0] === id); if (doc) return give(doc); const v = visit(id, S, ctx); agent(id); return [{ to: 'asya', text: handoff(id), via: id, facts: [] }, ...v]; };
  const pick = x => choose(loc(x)).line, shares = x => loc(x).split.map(([p, v]) => [p, `${v}%`]);
  const google = x => ctx.market === 'eg' ? [] : !has(/جوجل/) ? [] : choose(x).includes('جوجل') ? [] : [A(x.split.some(([p]) => p === 'جوجل') ? T.googleYes : T.googleLater)];
  const money = v => { ctx.budget = c.budget = v; c.on = true; const n = tier(v, ctx.market === 'eg'); return A([T.one, T.two, T.many, T.big][n], split(), ctx.niche && 'plan'); };

  // «إزيك» لوحدها أو في أول الكلام
  const hi = t.match(/^(اهلا |هاي |الو |مرحبا |السلام عليكم |سلام عليكم )?(ازيك|كيفك|شلونك|كيف حالك|كيف الحال|اخبارك)( ايه)?( انت| انتي)?( عامله ايه| عامل ايه)?( (الحمد لله|انا كويس|انا بخير|تمام))?( |$)/);
  if (hi && t.slice(hi[0].length).split(' ').length > 1) { ctx.ask = pending; const rest = reply(t.slice(hi[0].length), S, ctx); return [A('الحمد لله، أنا معاك.'), ...rest]; }
  if (has(/^(ايه الدنيا|الدنيا (عامله )?ايه|ايه الاخبار|عامله ايه|كله تمام)( |$)/)) return [A(HELLO)];

  // السوق
  const mk = has(/مصر|المصري|القاهره|اسكندريه|جنيه/) ? 'eg' : has(/سعودي|السعوديه|الرياض|جده|الدمام|المملكه|ريال/) ? 'sa' : null, moved = mk && mk !== ctx.market; if (mk) ctx.market = mk;

  const found = has(/بعنا|مبيعات|صرفت|كوليكشن|بتخسر|بتكسب|(حمله|حملات) .*(عامل|اداء)/) ? null : NICHES.find(x => x.re.test(t)), cash = moneyOf(t), spoke = has(/ميزاني|ريال|جنيه|بادجت|معايا|معاه|هيصرف|هصرف|نصرف|يصرف|الف|الاف|تلاف/);
  const doc = DOC(t), plat = has(/منصه|منصات|منصتين|فين|سناب|تيك توك|جوجل|انستا/), start = has(/ابدا|نبدا|مناسب|افضل|احسن|انهي|اختار|اعلن|نعلن|نطلع|ممكن/);

  // طلب تحويل صريح
  if (has(/(^| )(حول|حولي|حولني|حوليني|وديني|ودينى|حوّل|خليني مع|كلمني مع|عايز اكلم|هاتلي)( |$)/)) { const id = DEPT.find(x => x[1].test(t))?.[0]; if (doc) return ctx.niche ? give(doc) : present(doc); if (craft(t)) return give(craft(t)); if (id) return transfer(id); if (ctx.offer) return transfer(ctx.offer); }

  // تشخيص المشاكل
  const step = !found && (!ctx.ask || String(pending).startsWith('diag')) && diagStep(t, String(pending).startsWith('diag') ? pending.slice(5) : null);
  if (step && !has(/اوحش|اسوا|اضعف|بعنا|كوليكشن|اعاده استهداف|عروض الشتا/)) { c.diag = true; if (DIAG[step]) { ctx.ask = `diag:${step}`; return [{ to: 'asya', text: DIAG[step][0], facts: [], q: DIAG[step][1] }]; } ctx.ask = 'audit'; return [A(FIX[step]), ask('yes', DIAG_END)]; }
  if (pending === 'audit') { if (has(YES)) return present('audit'); if (has(NO)) return hold('help', [], ask('help', T.no)); }

  // الكورسات
  if (!has(/عميل/) && !has(/ابيع|بيبيع|اعلن|نعلن|عندي|مجال/) && has(/^(ال)?(كورسات|مكتبه|كورس)$|كورسات (ال)?(اجنبي|عربي|يوتيوب|تاني)\S*|(هات|هاتي|فين|افتح|افتحي|رشح|رشحي|اتعلم|شوف|عايز|عاوز).{0,14}(كورس|كورسات)|كورس\S* (استراتيج|ميزاني|كونتنت|كوبي|مونتاج|موشن|ارت|فيديو|محتوي|تسويق|ري?سي?رش|فوتوشوب|فيجما|جرافيك|سيو|ميديا|تيك|سناب|اعلانات|تصميم|ديزاين|جوجل|ميتا)|مايند ?شيفت|mind ?shift/) || has(/مايند ?شيفت|mind ?shift/)) { return [{ ...A(T.learn), open: 'learn', at: COURSES.findIndex(x => x[2]?.test(t)) }]; }
  // رد على آخر سؤال
  if (pending === 'open' && ctx.doc) { if (has(YES)) return present(ctx.doc); if (has(NO)) { ctx.doc = null; return hold('help', [], ask('help', T.no)); } }
  if (pending === 'market' && mk && !doc) { const x = NICHES.find(y => y.id === ctx.niche); return nextQ(mk === 'eg' ? [A(pick(x), shares(x))] : [A(T.saudi)]); }
  if (pending === 'market' && !doc && !found && !cash && t.split(' ').length < 4) { const e = has(/مصر/); ctx.market = e ? 'eg' : 'sa'; return nextQ([]); }
  if (pending === 'type') { const id = has(/شرك|b2b/) ? 'b2b' : has(/خدم|حجز|تواصل/) ? 'service' : 'other'; setNiche(NICHES.find(x => x.id === id)); return ctx.doc ? present(ctx.doc) : nextQ([A(pick(job()), shares(job()))]); }
  if (pending === 'give' && ctx.doc) { if (has(YES)) return give(ctx.doc); if (has(NO)) { ctx.doc = null; return hold('help', [], ask('help', T.no)); } }
  if (pending === 'offer' && ctx.offer) { const id = ctx.offer; ctx.offer = null; if (has(YES)) { const more = visit(id, S, ctx, true); agent(id); ctx.told = id; return [{ to: 'asya', text: handoff(id), via: id, facts: [] }, ...more]; } if (has(NO)) return hold('help', [], ask('help', T.no)); }
  if (pending === 'niche' && !doc) { const x = found; if (!x && (has(/تاني|غير|مختلف/) || t.split(' ').length <= 3 && !has(NO) && !plat && !cash)) return hold('type', [], ask('type', T.type)); if (x) { setNiche(x); if (ctx.doc) return present(ctx.doc); return nextQ([A(pick(x), shares(x)), ...google(x)]); } }
  if (pending === 'budget' && !found && !doc && !(plat && !cash)) {
    const raw = Number(t.match(/\d+(\.\d+)?/)?.[0] ?? 0), v = cash || (raw && raw <= 200 ? raw * 1000 : 0); if (v) return nextQ([money(v)]);
    if (has(/مش عارف|معرفش|ما اعرفش|مش محدد|لسه|مقالش/)) { const e = ctx.market === 'eg'; c.budget = ctx.budget = e ? 10000 : 3000; return nextQ([A(e ? T.noBudgetEg : T.noBudget)]); }
  }
  if (pending === 'stage' && !found && !doc && !plat) {
    if (has(/لسه|جديد|بيبدا|هيبدا|من الصفر|معندوش|ماعندوش|مفيش/) || has(NO)) { c.stage = 'new'; return nextQ([A(lead() ? T.freshLead : T.fresh)]); }
    if (has(/شغال|بيبيع|عنده|موجود|قديم/) || has(YES)) { c.stage = 'old'; return nextQ([A(lead() ? T.runningLead : T.running)]); }
  }
  if (pending === 'doc') { const d = doc ?? (has(/ميديا|الاول/) ? 'media' : has(/كونتنت|محتوي/) ? 'content' : has(/سعر|اتعاب|فلوس/) ? 'offer' : has(/بلان|خطه/) ? 'strategy' : null); if (d) return give(d); }

  // كلام عن عميل، أو مجال ومعاه منصات أو ميزانية
  if (found && !doc) { const isNew = ctx.niche !== found.id; if (isNew) { c.budget = c.stage = null; } setNiche(found); }
  else if (found) setNiche(found);
  if (has(/(اطلب|نطلب|ناخد|اخد|احاسب|اقبض|سعري).{0,14}(كام|عميل|منه)|كام.{0,10}(من العميل|منه)|اتعاب/)) { const k = Object.keys(SERVICES).find(x => SERVICES[x][0].test(t)); if (k) ctx.svc = k; ctx.doc = 'offer'; ctx.ask = 'open'; return [{ ...A(k || SERVICES[ctx.svc] ? T.feesSvc : T.fees), q: Q.yes }]; }
  if (doc === 'offer') { const k = Object.keys(SERVICES).find(x => SERVICES[x][0].test(t)); if (k) ctx.svc = k; }
  if (doc) return present(doc);
  if (has(/(^| )(بلان|خطه)( |$)/) && !has(/النهارده|اليوم|اختبار|الفريق/)) return ctx.niche ? hold('doc', [], ask('doc', T.doc)) : present('strategy');
  const client = has(/(معايا|عندي|جالي|جايلي|مع|اول|ل) ?(ال)?(عميل|كلاينت)|عميل (جديد|في)|عايز.*عميل/) && !has(/زعلان|راضي|يشتكي|بيقول|يقول|غالي|العميل الجديد|تكلفه|عملاء/);
  if (client && has(/اتصرف|اتعامل|اكلمه|اقوله/)) { const r = core(respond('عميل جديد اتصرف معاه', S, {})).slice(0, 1); c.on = true; return nextQ(r); }
  // الخوارزميات والسيو والسوشيال
  const wise = !craft(t) && BRAIN.find(x => x[0].test(t)); if (wise && !doc) return [{ ...A(wise[1]), ...(wise[2] ? { q: wise[2] } : {}) }];
  // الميزانية بالكلام
  const size = !cash && (has(/ميزاني|بادجت|فلوس/) || pending === 'budget') && (has(/متوسط/) ? 1 : has(/كبير|عالي|ضخم/) ? 2 : has(/قليل|صغير|محدود/) ? 0 : -1);
  if (size !== false && size >= 0) { const l = A([T.low, T.mid, T.big][size]); if (!ctx.niche || c.budget) return [l]; c.budget = ctx.budget = (ctx.market === 'eg' ? [10000, 25000, 150000] : [3000, 8000, 50000])[size]; return nextQ([l]); }
  // سيو وسوشيال ومواقع وتطبيقات وتصميمات
  const svc = [...CRAFTS, 'design', 'seo', 'social', 'web', 'app'].find(k => SERVICES[k][0].test(t)); if (svc && (!found || CRAFT[svc]) && !has(/تحميل|صفحه المنتج/)) { ctx.svc = svc; ctx.doc = svc; ctx.ask = 'open'; return [...(client ? [A(T.ok)] : []), A(SERVICES[svc][1]), ask('yes', `أفتحلك ${DOCS[svc][1]} مكتوب${/^خطة/.test(DOCS[svc][1]) ? 'ة' : ''}؟`)]; }
  const three = has(/(3|٣|تلات|ثلاث|تلاته) ?منص/);
  if (three && !found && !ctx.niche) { c.on = true; return hold('niche', [], ask('niche', 'عشان أقولك أنهي منصة، العميل مجاله إيه؟')); }
  if (found && !three && (client || plat || cash || has(/ميزاني/) || t.split(' ').length <= 3 || start) && !has(/افكار|فكره|موسم|مواسم|سكريبت|اكتب|منافس|غلط/)) {
    const parts = [A(pick(found), shares(found)), ...google(found)]; if (client) parts.unshift(A(T.ok));
    if (cash && spoke) parts.push(money(cash)); return nextQ(parts);
  }
  if (client && !found) { c.on = true; if (has(/جديد|تاني/) || !ctx.niche) { ctx.niche = null; c.budget = c.stage = null; return hold('niche', [], ask('niche', T.niche)); } }
  if (cash && spoke) { const m = money(cash); return ctx.niche ? nextQ([m]) : [m]; }
  if (!found && plat && start && !three && !has(/حمله|حملات.*(اداء|عامل)/)) { if (ctx.niche) { const x = job(); return [A(pick(x), shares(x)), ...google(x)]; } c.on = true; return hold('niche', [], ask('niche', has(/سناب|تيك توك|جوجل/) ? T.compare : 'عشان أقولك أنهي منصة، العميل مجاله إيه؟')); }
  if (ctx.market === 'eg' && ctx.niche) { if (three) return [A(EG3, shares(job()))]; if (has(/سكريبت|اكتب|اعلان جاهز|نص اعلان|كوبي/)) return [A(script(job()))]; if (has(/موسم|مواسم/)) return [A(job().when)]; if (moved && t.split(' ').length < 6) return nextQ([A(pick(job()), shares(job()))]); }
  if (c.on && has(/^(كمل|كملي|يلا|وبعدين|ايوه|طيب|تمام)( |$)/) && !ctx.agent && (!c.budget || !c.stage)) return nextQ([]);
  if (has(/^(ارقام حملاتي|ارقامي|حملاتي)$/)) return core(respond('الاداء', S, ctx), true);

  const follow = ctx.agent && has(/^(كمل|كملي|كمان|تفاصيل|وبعدين|ايه تاني|اكتر)( |$)/); if (follow) { const r = respond(t, S, ctx); if (r.length === 1 && r[0].to === ctx.agent) return r; }
  const r = respond(t, S, ctx);
  if (r[0].text === LOST) { if (pending && ['niche', 'type', 'market', 'budget', 'stage', 'doc'].includes(pending)) { ctx.ask = pending; return [{ ...ask(pending, T.retry) }]; } return hold('help', [], ask('help', T.help)); }
  if (r[0].text === WHICH_TEAM) return r;
  return core(r, true);

  /** نفس الإجابة بس آسية اللي بتقولها، وفي الآخر تعرض التحويل لو فيه حاجة تتكمّل */
  function core(list, offer) {
    ctx.agent = null; const out = list.filter(p => !p.via).map(p => ({ ...p, to: 'asya', from: p.to === 'asya' ? p.from : p.to })); const a = out.at(-1);
    if (offer && a && DATA.includes(a.from) && list.at(-1).data) { ctx.offer = a.from; ctx.ask = 'offer'; out.push(ask('yes', offerText(a.from))); }
    return out;
  }
}
const HELLO = 'الحمد لله، تمام. محتاج تسأل على إيه، ولا أجهّزلك إيه؟';
export function tap(id, S, ctx) { ctx.ask = null; const c = ctx.client ??= {}; if (c.on && ctx.niche) { const k = Object.keys(DOCS).find(x => DOCS[x][0] === id); if (k) { ctx.tab = k; ctx.plan = ctx.niche; ctx.dept = ctx.agent = id; return [{ to: id, text: DOCS[k][3], facts: [], link: 'plan' }]; } } const v = visit(id, S, ctx); ctx.agent = id; return v; }
export const consultLines = () => [...Object.values(T), 'الحمد لله، أنا معاك.', 'عشان أقولك أنهي منصة، العميل مجاله إيه؟', ...Object.values(DOCS).map(d => d[2]), ...DATA.map(offerText), ...NICHES.map(x => choose(x).line), ...NICHES.flatMap(x => [choose(egypt(x)).line, script(egypt(x)), egypt(x).when]), EG3, HELLO, ...BRAIN.map(x => x[1]), ...Object.values(DIAG).map(x => x[0]), ...Object.values(FIX), DIAG_END, ...Object.values(SERVICES).map(x => x[1]), ...Object.keys(SERVICES).map(k => `أفتحلك ${DOCS[k][1]} مكتوب${/^خطة/.test(DOCS[k][1]) ? 'ة' : ''}؟`)].map(x => ['asya', x]).concat(Object.values(DOCS).map(d => [d[0], d[3]]), ['seo', 'social', 'web'].map(k => [k, SERVICES[k][1]]), fixedLines().map(([w, x]) => ['asya', x]), TEAM.map(x => ['asya', handoff(x[0])]));

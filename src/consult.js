// آسية هي اللي بتتكلم: بتفهم، وتسأل اللي ناقصها، وترد بنفسها. والتحويل بس لما المستخدم يوافق أو يطلبه
import { NAME, TEAM, LOST, WHICH_TEAM, norm, respond, visit, handoff, moneyOf, fixedLines } from './team.js';
import { NICHES, splitBudget, choose, egypt, tier, script, EG3 } from './market.js';
import { BRAIN, DIAG, FIX, DIAG_END, diagStep, SERVICES, COURSES } from './expert.js';
import { CRAFT, CRAFT_DOCS } from './craft.js';
import { L, M, READY, CHAIN, CORE, NUDGE, named, nextLine } from './talk.js';
export { NUDGE };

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
const DATA = ['performance', 'sales', 'analysis', 'campaigns', 'scale', 'growth', 'report'];
const Q = { niche: ['عطور', 'عبايات', 'ملابس', 'مطعم', 'عيادة', 'خدمات', 'مجال تاني'], type: ['منتج', 'خدمة', 'شركات'], market: ['السعودي', 'المصري'], budget: ['3000 ريال', '5000 ريال', '10000 ريال', '20000 ريال', 'مش عارف'], stage: ['شغال وبيبيع', 'لسه بيبدأ'], doc: ['الميديا بلان', 'الاستراتيجي بلان', 'الكونتنت بلان', 'عرض السعر'], yes: ['أيوه', 'لا'], help: ['معايا عميل', 'عندي مشكلة في الحملة', 'اعمل ميديا بلان', 'الكورسات', 'أرقام حملاتي'] };
const ask = (key, text) => ({ to: 'asya', text, facts: [], q: Q[key] }), A = (text, facts = [], link) => ({ to: 'asya', text, facts, link });

// الميكروفون بيكتب الكلمة الواحدة بكذا شكل
const SAME = [[/(ال)?(كون ?تنت|كونتنتال|كونتننت|كنتنت|كونتت)(?= |$)/g, 'كونتنت'], [/تيكتوك|تك توك|تيك توك|تيك تك/g, 'تيك توك'], [/سناب شات|سنابشات|اسناب/g, 'سناب'], [/قوقل|غوغل|google/g, 'جوجل'], [/(ال)?(ميديا|ميدا|media) ?(بلان|بلين|بلاين|plan)/g, 'ميديا بلان'], [/(ال)?(كونتنت|كونتينت|كنتنت|content) ?(بلان|بلين|بلاين|plan)/g, 'كونتنت بلان'], [/(ا|ال)?ستراتيجي\S*|strategy|strategic/g, 'استراتيجي'], [/(^| )(بلين|plan)(?= |$)/g, '$1بلان']];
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

const noun = t => DOC(t) ?? craft(t) ?? (/كونتنت|محتوي/.test(t) ? 'content' : /استراتيج/.test(t) ? 'strategy' : /ميديا/.test(t) && !/سوشيال/.test(t) ? 'media' : /ديزاين|تصميم|بوستر/.test(t) ? 'design' : /سوشيال/.test(t) ? 'social' : /(^| )(ال)?(سيو|seo)( |$)/.test(t) ? 'seo' : /موقع|ويب ?سايت/.test(t) ? 'web' : /تطبيق|ابلكيشن/.test(t) ? 'app' : /عرض|سعر|اتعاب/.test(t) ? 'offer' : null);
/** «كونتنت بلان وديزاينات»: كل اللي طلبه، بالترتيب */
const many = t => [...new Set(t.split(/ (?:وكمان |كمان |و ?)(?=\S)/).map(noun).filter(Boolean))];
const ORDER = [/^(ال)?(اولي|اول واحده|اولاني\S*)$/, /^(ال)?(تانيه|تاني واحده)$/, /^(ال)?(تالته|تالت واحده)$/, /^(ال)?(رابعه|اخيره|اخر واحده)$/], DOCQ = ['media', 'strategy', 'content', 'offer'];
const YOU = /^(اي حاجه|اي واحده|زي ما (تحبي|تشوفي|انتي شايفه)|(انت|انتي) (شايفه|شايف|اختاري|رايك|ابدئي)\S*.*|اختاري( انتي)?|ابد(ئ|ا)ي( انتي| بقي)?|علي ذوقك|(طب |طيب )?(ايه )?راي?يك( ايه)?|(طب |طيب )?رايك ايه|نبدا بايه|براحتك|اللي تشوفيه)$/;
/** أول كلمة لما يفتح المكالمة */
export function hello(ctx) { const me = ctx.me, k = ctx.old && ctx.niche ? 'back' : me?.guest ? 'guest' : 'hi'; ctx.ask = { back: 'resume', guest: 'tour', hi: 'howru' }[k]; return [{ to: 'asya', text: named(k, me), facts: [] }]; }

/** بيرجّع كلام بالترتيب. q: اختيارات تظهر على الشاشة */
export function reply(text, S, ctx = {}) {
  if (/المنتج:/.test(text)) return respond(text, S, ctx);
  const full = clean(text), plain = full.replace(/(^| )(يا )?(اسيا|اسيه)(?= |$)/g, '$1').replace(/\s+/g, ' ').trim() || full; let t = plain; const has = re => re.test(t), c = ctx.client ??= {}, pending = ctx.ask; ctx.ask = null;
  // «لا، اعمل كذا»: الطلب أهم من اللا
  const turned = t.match(/^(?:لا|لأ|بلاش|مش عايز|مش عاوز)(?: .*?)? ((?:عايز|عاوز|اعمل|اعملي|هات|هاتي|خلينا|نعمل|جهز|ابدا|نبدا).*)$/); if (turned && noun(turned[1])) t = turned[1];
  const me = ctx.me, hey = (k, then) => { ctx.ask = then ?? pending; return [A(named(k, me))]; };
  const hold = (key, parts, q) => { ctx.ask = key; return [...parts, q]; };
  /** السؤال اللي عليه الدور */
  const nextQ = parts => !ctx.niche ? hold('niche', parts, ask('niche', ctx.doc ? T.nicheDoc : T.niche)) : !ctx.market ? hold('market', parts, ask('market', T.market)) : !c.budget ? hold('budget', parts, { ...ask('budget', T.budget), ...(ctx.market === 'eg' ? { q: ['10000 جنيه', '20000 جنيه', '30000 جنيه', '50000 جنيه', 'مش عارف'] } : {}) }) : !c.stage ? hold('stage', parts, ask('stage', T.stage)) : ctx.want ? [...parts, ...present(ctx.want)] : hold('doc', parts, ask('doc', T.doc));
  const loc = x => x && ctx.market === 'eg' ? egypt(x) : x, job = () => loc(NICHES.find(x => x.id === ctx.niche)), lead = () => job()?.lead;
  const split = () => splitBudget(ctx.budget, job()).map(y => [y.p, `${Math.round(y.month).toLocaleString('en-US')} ${ctx.market === 'eg' ? 'ج.م' : 'ر.س'}`]);
  const setNiche = x => { ctx.niche = ctx.plan = x.id; ctx.step = 0; c.on = true; };
  const agent = id => { ctx.dept = ctx.agent = id; ctx.told = null; };
  const give = doc => { const [id, , , line] = DOCS[doc]; if (SERVICES[doc]) ctx.svc = doc; else if (doc === 'media' || doc === 'strategy') ctx.svc = 'ads'; ctx.tab = doc; ctx.doc = null; ctx.plan = ctx.niche; agent(id); return [{ to: 'asya', text: handoff(id), via: id, facts: [] }, { to: id, text: line, facts: ctx.budget && !SERVICES[doc] && doc !== 'audit' ? split() : [], link: 'plan', open: 'plan' }]; };
  const note = doc => { const r = READY[doc]; return Array.isArray(r) ? r[ctx.budget ? tier(ctx.budget, ctx.market === 'eg') : 1] : r; };
  const nextDoc = doc => { const done = c.done ?? []; let n = CHAIN[doc]; for (let k = 0; n && done.includes(n) && k < 6; k++) n = CHAIN[n]; return n && !done.includes(n) ? n : CORE.find(x => !done.includes(x)); };
  /** آسية بتفتح الملف، وتقول رأيها، وتقترح اللي بعده */
  const present = (doc, now) => {
    if (CORE.includes(doc) && !now && !(doc === 'offer' && SERVICES[ctx.svc])) { if (!ctx.niche) { ctx.want = doc; ctx.ask = 'niche'; return [ask('niche', T.nicheDoc)]; } if (!c.budget && doc !== 'content') { ctx.want = doc; return nextQ([]); } }
    ctx.want = ctx.doc = null; if (SERVICES[doc]) ctx.svc = doc; else if (doc === 'media' || doc === 'strategy') ctx.svc = 'ads'; ctx.tab = doc; ctx.plan = ctx.niche; ctx.agent = null; c.on = true; c.done = [...new Set([...(c.done ?? []), doc])];
    const out = [{ ...A(note(doc), [], 'plan'), open: 'plan' }], q = ctx.queue?.shift(), n = q ?? nextDoc(doc); if (!n) return hold('help', out, ask('help', M.all)); ctx.doc = n; return hold('next', out, ask('yes', q ? M.also : nextLine(DOCS[n][1])));
  };
  const all = list => { ctx.queue = list.slice(1); return present(list[0]); };
  const after = m => c.done?.length && ctx.tab && !ctx.want ? [m, ...present(ctx.tab)] : nextQ([m]);
  const transfer = id => { const doc = c.on && ctx.niche && Object.keys(DOCS).find(k => DOCS[k][0] === id); if (doc) return give(doc); const v = visit(id, S, ctx); agent(id); return [{ to: 'asya', text: handoff(id), via: id, facts: [] }, ...v]; };
  const pick = x => choose(loc(x)).line, shares = x => loc(x).split.map(([p, v]) => [p, `${v}%`]);
  const google = x => ctx.market === 'eg' ? [] : !has(/جوجل/) ? [] : choose(x).includes('جوجل') ? [] : [A(x.split.some(([p]) => p === 'جوجل') ? T.googleYes : T.googleLater)];
  const money = v => { ctx.budget = c.budget = v; c.on = true; const n = tier(v, ctx.market === 'eg'); return A([T.one, T.two, T.many, T.big][n], split(), ctx.niche && 'plan'); };

  const few = t.split(' ').length, work = noun(t) || has(/عميل|حمله|حملات|ميزاني|كورس|مبيعات|منص|اعلان/);
  const nm = t.match(/^(?:انا|معاك|معاكي)(?: (?:اسمي|الباشمهندس|باشمهندس|المهندس|استاذ))? (\S+)$/), who = nm && ctx.people?.find(x => x.name === nm[1]); if (who) { ctx.me = who; ctx.ask = 'howru'; return [A(named('meet', who))]; }
  if (nm && !work && (!pending || ['howru', 'help', 'tour'].includes(pending)) && !/^(عا[يو]ز|محتاج|كويس|تمام|تعبان|زهقان|مضايق|مرهق|قرفان|مش|هنا|موافق|بخير|فاهم|جاهز|معاك|خلصت|لسه|زعلان|مخنوق|كمان)/.test(nm[1])) { ctx.me = null; ctx.ask = 'howru'; return [A(named('meet'))]; }
  if (pending === 'resume') { if (has(/جديد|تاني|غير/) || has(NO) && few < 4) { for (const k of ['niche', 'plan', 'market', 'budget', 'tab', 'svc', 'want', 'queue', 'doc']) ctx[k] = null; ctx.client = {}; if (few < 5) { ctx.client.on = true; ctx.ask = 'niche'; return [ask('niche', M.fresh)]; } return reply(text, S, ctx); } if (has(/نكمل|كمل|فات|القديم|نفس/) || has(YES)) { c.on = true; return ctx.tab && c.done?.length ? present(nextDoc(ctx.tab) ?? ctx.tab) : nextQ([]); } }
  if (pending === 'tour' && (has(YES) || has(/وريني|فرجني|اشوف|حابب|احب|اتفضل/)) || has(/وريني .{0,12}(بتشتغل|شغلك|مثال|تجربه)|اعملي (عرض|جوله|تجربه)|(^| )(ديمو|demo)( |$)/)) return tour();
  if (pending === 'tour' && has(NO) && few < 4) return hold('help', [], ask('help', T.no));
  if (pending === 'howru' && !work && few < 8) { if (has(/تعبان|زهق|مضغوط|مش كويس|وحش|مخنوق|زفت|مرهق|قرفان/)) return hey('tired', 'help'); if (has(/كويس|تمام|الحمد|بخير|ماشي|(^| )فل|زي الفل|حلو|ميه ميه|عال/)) return hey('good', 'help'); }
  if (!work && few < 7) {
    if (has(/صباح/)) return hey('morning', 'howru'); if (has(/مساء/)) return hey('evening', 'howru'); if (has(/سلام عليكم|السلام عليكم/)) return hey('salam', 'howru');
    if (has(/^(شكرا|متشكر\S*|تسلم\S*|يعطيك العافيه|الف شكر)/)) return hey('thanks'); if (has(/مع السلامه|(^| )باي( |$)|تصبح|هقفل|سلام$/)) return hey('bye');
    if (has(/سامعاني|سمعاني|معايا$|انتي هنا|الو$/)) return hey('here'); if (has(/^(استني|ثانيه|لحظه|دقيقه|ثواني)/)) { ctx.ask = pending; return [A(M.wait)]; }
    if (has(/برافو|شاطره|جميل( |$)|حلو( اوي| قوي)?$|عسل|ممتاز|عجبني|الله عليك/)) { ctx.ask = ctx.doc ? 'next' : pending; return [A(M.praise)]; }
  }
  // رأيها، واعتراضه
  if (pending === 'doc' || pending === 'next' && YOU.test(t) || pending === 'help' && YOU.test(t) && ctx.niche && !c.done?.length) {
    if (has(/كله|كلهم|الكل|الاربعه|كل حاجه/)) return all(DOCQ); if (YOU.test(t)) { if (pending === 'next') return present(ctx.doc); const [x, ...y] = present('media', true); return [A(M.start), x, ...y]; }
    if (has(/الفرق|يعني ايه|مش فاهم|اشرح|فهميني|افهم/)) { ctx.doc = 'media'; return hold('next', [], ask('yes', M.diff)); } const k = ORDER.findIndex(x => x.test(t)); if (k >= 0) return present(DOCQ[k]); if (has(YES) && few < 3 && !has(/ليه/)) return present('media'); if (has(NO) && few < 3) return hold('help', [], ask('help', T.no));
  }
  if (YOU.test(t) && !['niche', 'type', 'market', 'budget', 'stage'].includes(pending)) { if (!ctx.niche) return hold('niche', [], ask('niche', M.noOne)); return hold('help', [], A(M.think)); }
  if (has(/مش (عاجب|حلو|مظبوط|كويس|عجب)\S*|وحشه|غيري? (الخطه|البلان)|عدلي?( |$)|نعدل/) && ctx.tab && !has(/حمله|ارقام|داشبورد|تراكنج/) && !moneyOf(t)) { if (has(/ميزاني/)) { c.budget = null; return hold('budget', [], ask('budget', M.newBudget)); } return hold('fix', [], A(M.fix)); }
  if (pending === 'fix') { if (has(/ميزاني|فلوس|الاولي/) && !moneyOf(t)) { c.budget = null; return hold('budget', [], ask('budget', M.newBudget)); } if (has(/منص|سناب|تيك توك|جوجل|انستا|فيس/)) return hold('help', [A(pick(job() ?? NICHES[0]), job() ? shares(job()) : [])], A(M.plat)); if (has(/محتوي|كلام|كونتنت|فيديو/)) return present('copy'); }
  if (ctx.niche && ctx.tab && has(/(^| )(زود|زودي|ضيف|ضيفي|حط|حطي|نضيف|نزود)( |$)/) && has(/سناب|تيك توك|جوجل|انستا|فيس|لينكد|منصه/)) return hold('help', [], A(M.plat));
  if (ctx.niche && !has(/مبيعات|نزل|غلي|حمله|ارقام|اوردر/) && has(/(^| )ليه( |$)/) && (few < 3 || has(/سناب|تيك توك|جوجل|انستا|فيس|منص/))) { ctx.ask = pending; return [A(pick(job()), shares(job()))]; }
  if (ctx.tab && !ctx.agent && !ctx.offer && few < 4 && has(/^(كمل|كملي|وبعدين|وبعد كده|ايه تاني|يلا|اللي بعده|الخطوه الجايه)( |$)/)) { const n = ctx.queue?.shift() ?? nextDoc(ctx.tab); if (n) return present(n); return hold('help', [], ask('help', M.all)); }
  if (ctx.tab && few < 6 && has(/^(اشرح|اشرحي|اشرحيلي|اشرحهالي|وضحي|تفاصيل|احكيلي عنها|قوليلي فيها ايه|فيها ايه)/) && !has(/متخصص/)) { ctx.ask = ctx.doc ? 'next' : null; return [A(DOCS[ctx.tab][3])]; }

  // «إزيك» لوحدها أو في أول الكلام
  const hi = t.match(/^(اهلا |هاي |الو |مرحبا |السلام عليكم |سلام عليكم )?(ازيك|كيفك|شلونك|كيف حالك|كيف الحال|اخبارك)( ايه)?( انت| انتي)?( عامله ايه| عامل ايه)?( (الحمد لله|انا كويس|انا بخير|تمام))?( |$)/);
  if (hi && t.slice(hi[0].length).split(' ').length > 1) { ctx.ask = pending; const rest = reply(t.slice(hi[0].length), S, ctx); return [A('الحمد لله، أنا معاك.'), ...rest]; }
  if (hi && few < 8 && !work) return hey('how', 'howru');
  if (has(/^(ايه الدنيا|الدنيا (عامله )?ايه|ايه الاخبار|عامله ايه|كله تمام)( |$)/)) return hey('how', 'howru');

  // السوق
  const mk = has(/مصر|المصري|القاهره|اسكندريه|جنيه/) ? 'eg' : has(/سعودي|السعوديه|الرياض|جده|الدمام|المملكه|ريال/) ? 'sa' : null, moved = mk && mk !== ctx.market; if (mk) ctx.market = mk;

  const found = has(/بعنا|مبيعات|صرفت|كوليكشن|بتخسر|بتكسب|(حمله|حملات) .*(عامل|اداء)/) ? null : NICHES.find(x => x.re.test(t)), cash = moneyOf(t), spoke = has(/ميزاني|ريال|جنيه|بادجت|معايا|معاه|هيصرف|هصرف|نصرف|يصرف|الف|الاف|تلاف/);
  const doc = DOC(t), plat = has(/منصه|منصات|منصتين|فين|سناب|تيك توك|جوجل|انستا/), start = has(/ابدا|نبدا|مناسب|افضل|احسن|انهي|اختار|اعلن|نعلن|نطلع|ممكن/);

  // طلب تحويل صريح
  if (has(/(^| )(حول|حولي|حولني|حوليني|وديني|ودينى|حوّل|خليني مع|كلمني مع|عايز اكلم|هاتلي)( |$)/)) { const id = DEPT.find(x => x[1].test(t))?.[0]; if (has(/متخصص|خبير|مسؤول|حد يشرح|يشرح/) && !doc && !id && !craft(t) && ctx.tab) return give(ctx.tab); if (doc) return ctx.niche || !CORE.includes(doc) ? give(doc) : present(doc); if (craft(t)) return give(craft(t)); if (id) return transfer(id); if (ctx.offer) return transfer(ctx.offer); }

  // كذا طلب مع بعض، أو رد على الخطوة الجاية
  const list = many(t); if (list.length > 1 && !has(/كورس|عميل (بيقول|زعلان)/) && (['doc', 'next', 'help'].includes(pending) || has(/عايز|عاوز|محتاج|اعمل|نعمل|هات|جهز|ابعت/))) { if (found) { if (ctx.niche !== found.id) c.budget = c.stage = null; setNiche(found); } return all(list); }
  if (pending === 'next') { if (has(YES) && !list.length) return present(ctx.doc); if (list.length === 1 && !has(/كورس|ازاي/)) return present(list[0]); if (has(NO)) { ctx.doc = null; return hold('help', [], ask('help', T.no)); } if (has(/بعدين|استني/)) { ctx.ask = 'next'; return [A(M.wait)]; } }
  if (pending === 'help' && list.length === 1 && few < 4 && ctx.niche) return present(list[0]);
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
  if (pending === 'type') { const id = has(/شرك|b2b/) ? 'b2b' : has(/خدم|حجز|تواصل/) ? 'service' : 'other'; setNiche(NICHES.find(x => x.id === id)); return nextQ([A(pick(job()), shares(job()))]); }
  if (pending === 'offer' && ctx.offer) { const id = ctx.offer; ctx.offer = null; if (has(YES)) { const more = visit(id, S, ctx, true); ctx.agent = null; ctx.told = id; return more.map(p => ({ ...p, to: 'asya', from: p.to })); } if (has(NO)) return hold('help', [], ask('help', T.no)); }
  if (pending === 'niche' && !doc) { const x = found; if (!x && (has(/تاني|غير|مختلف/) || t.split(' ').length <= 3 && !has(NO) && !plat && !cash)) return hold('type', [], ask('type', T.type)); if (x) { setNiche(x); return nextQ([A(pick(x), shares(x)), ...google(x)]); } }
  if (pending === 'budget' && !found && !doc && !(plat && !cash)) {
    const raw = Number(t.match(/\d+(\.\d+)?/)?.[0] ?? 0), v = cash || (raw && raw <= 200 ? raw * 1000 : 0); if (v) return after(money(v));
    if (has(/مش عارف|معرفش|ما اعرفش|مش محدد|لسه|مقالش/)) { const e = ctx.market === 'eg'; c.budget = ctx.budget = e ? 10000 : 3000; return nextQ([A(e ? T.noBudgetEg : T.noBudget)]); }
  }
  if (pending === 'stage' && !found && !doc && !plat) {
    if (has(/لسه|جديد|بيبدا|هيبدا|من الصفر|معندوش|ماعندوش|مفيش/) || has(NO)) { c.stage = 'new'; return nextQ([A(lead() ? T.freshLead : T.fresh)]); }
    if (has(/شغال|بيبيع|عنده|موجود|قديم/) || has(YES)) { c.stage = 'old'; return nextQ([A(lead() ? T.runningLead : T.running)]); }
  }
  if (pending === 'doc') { const d = doc ?? (has(/ميديا/) ? 'media' : has(/كونتنت|محتوي/) ? 'content' : has(/سعر|اتعاب|فلوس/) ? 'offer' : has(/بلان|خطه/) ? 'strategy' : null); const e = d ?? noun(t); if (e) return present(e); }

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
  if (cash && spoke) { const m = money(cash); return ctx.niche ? after(m) : [m]; }
  if (!found && plat && start && !three && !has(/حمله|حملات.*(اداء|عامل)/)) { if (ctx.niche) { const x = job(); return [A(pick(x), shares(x)), ...google(x)]; } c.on = true; return hold('niche', [], ask('niche', has(/سناب|تيك توك|جوجل/) ? T.compare : 'عشان أقولك أنهي منصة، العميل مجاله إيه؟')); }
  if (ctx.market === 'eg' && ctx.niche) { if (three) return [A(EG3, shares(job()))]; if (has(/سكريبت|اكتب|اعلان جاهز|نص اعلان|كوبي/)) return [A(script(job()))]; if (has(/موسم|مواسم/)) return [A(job().when)]; if (moved && t.split(' ').length < 6) return nextQ([A(pick(job()), shares(job()))]); }
  if (c.on && has(/^(كمل|كملي|يلا|وبعدين|ايوه|طيب|تمام)( |$)/) && !ctx.agent && (!c.budget || !c.stage)) return nextQ([]);
  if (has(/^(ارقام حملاتي|ارقامي|حملاتي)$/)) return core(respond('الاداء', S, ctx), true);

  const follow = ctx.agent && has(/^(كمل|كملي|كمان|تفاصيل|وبعدين|ايه تاني|اكتر)( |$)/); if (follow) { const r = respond(t, S, ctx); if (r.length === 1 && r[0].to === ctx.agent) return r; }
  const r = respond(t, S, ctx);
  if (r[0].text === LOST) { if (pending && ['niche', 'type', 'market', 'budget', 'stage', 'doc'].includes(pending)) { ctx.ask = pending; return [{ ...ask(pending, T.retry), miss: true }]; } return hold('help', [], { ...ask('help', T.help), miss: true }); }
  if (r[0].text === WHICH_TEAM) return r;
  return core(r, true);

  /** جولة لحد بيشوفها أول مرة */
  function tour() {
    const x = NICHES.find(y => y.id === 'perfume'), set = tab => ({ niche: 'perfume', market: 'sa', budget: 10000, svc: 'ads', tab }); ctx.niche = ctx.plan = ctx.tab = ctx.market = ctx.budget = null; ctx.client = { on: true }; ctx.ask = 'niche';
    return [A(M.tour1), A(M.tour2), A(choose(x).line, x.split.map(([p, v]) => [p, `${v}%`])), ...[['tour3', 'media'], ['tour4', 'content'], ['tour5', 'offer']].map(([k, tab]) => ({ ...A(M[k], [], 'plan'), open: 'plan', set: set(tab) })), ask('niche', M.tour6)];
  }
  /** نفس الإجابة بس آسية اللي بتقولها، وفي الآخر تعرض التحويل لو فيه حاجة تتكمّل */
  function core(list, offer) {
    ctx.agent = null; const out = list.filter(p => !p.via).map(p => ({ ...p, to: 'asya', from: p.to === 'asya' ? p.from : p.to })); const a = out.at(-1);
    if (offer && a && DATA.includes(a.from) && list.at(-1).data) { ctx.offer = a.from; ctx.ask = 'offer'; out.push(ask('yes', M.more)); }
    return out;
  }
}
export function tap(id, S, ctx) { ctx.ask = null; const c = ctx.client ??= {}; if (c.on && ctx.niche) { const k = Object.keys(DOCS).find(x => DOCS[x][0] === id); if (k) { ctx.tab = k; ctx.plan = ctx.niche; ctx.dept = ctx.agent = id; return [{ to: id, text: DOCS[k][3], facts: [], link: 'plan' }]; } } const v = visit(id, S, ctx); ctx.agent = id; return v; }
export const consultLines = () => [...Object.values(T), 'الحمد لله، أنا معاك.', 'عشان أقولك أنهي منصة، العميل مجاله إيه؟', ...Object.values(DOCS).flatMap(d => [nextLine(d[1]), d[3]]), ...Object.keys(L).map(k => named(k)), ...Object.values(M), ...Object.values(READY).flat(), NUDGE, ...NICHES.map(x => choose(x).line), ...NICHES.flatMap(x => [choose(egypt(x)).line, script(egypt(x)), egypt(x).when]), EG3, ...BRAIN.map(x => x[1]), ...Object.values(DIAG).map(x => x[0]), ...Object.values(FIX), DIAG_END, ...Object.values(SERVICES).map(x => x[1]), ...Object.keys(SERVICES).map(k => `أفتحلك ${DOCS[k][1]} مكتوب${/^خطة/.test(DOCS[k][1]) ? 'ة' : ''}؟`)].map(x => ['asya', x]).concat(Object.values(DOCS).map(d => [d[0], d[3]]), ['seo', 'social', 'web'].map(k => [k, SERVICES[k][1]]), fixedLines().map(([w, x]) => ['asya', x]), TEAM.map(x => ['asya', handoff(x[0])]));

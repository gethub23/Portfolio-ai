/**
 * Every project, once, for both sites and both languages.
 *
 * Images come from assets/work/: <id>.webp is the website, <id>-app.webp the app.
 * featured: shown in the large window. The rest go in the grid, in this order.
 * building: not released yet. soon: finished, launch being prepared.
 * role: "fullstack" means the system, the website and the control panel; "backend" the system only.
 * tech shows on the company site only.
 * "forCompany" is the engineering story, "forClient" is what the owner and customers get.
 */
import { existsSync } from "node:fs";

const play = (id) => `https://play.google.com/store/apps/details?id=${id}`;

const projects = [
  {
    id: "nexon",
    featured: true,
    role: "fullstack",
    links: { site: "https://nexonoil.com.sa/", app: play("com.aait.flutter.nexon") },
    en: {
      name: "NEXON",
      kind: "Loyalty for motor oil",
      lead: "It launched with a million codes. Today it runs on 3.5 million.",
      forCompany: [
        ["The hard part", "Three versions of the app were in customers’ hands at the same time, all on one system, and rewards had to come from an outside coupon provider."],
        ["What I built", "The backend, the website and the control panel. API versioning lets each app version work without breaking the others. Laravel, Node.js, Redis and MySQL."],
        ["What happened", "More than 300,000 scans on the first day at 99.99% uptime, then over 50,000 transactions a day."],
      ],
      forClient: ["Customers scan a code and see their points at once", "Points turn into discount coupons", "A used code can’t earn twice", "Built to survive launch day: 300,000+ scans in the first 24 hours"],
    },
    ar: {
      name: "نيكسون NEXON",
      kind: "برنامج ولاء لزيوت السيارات",
      lead: "انطلق بمليون كود، ويعمل اليوم على 3.5 مليون.",
      forCompany: [
        ["الأصعب", "ثلاث نسخ من التطبيق في أيدي العملاء في وقت واحد، كلها على نظام واحد، ومكافآت تأتي من مزوّد كوبونات خارجي."],
        ["ما بنيته", "النظام الخلفي والموقع ولوحة التحكم. إصدارات الـ API تجعل كل نسخة تعمل دون أن تكسر الأخرى. بـ Laravel وNode.js وRedis وMySQL."],
        ["النتيجة", "أكثر من 300,000 عملية مسح في اليوم الأول بنسبة تشغيل 99.99%، ثم أكثر من 50,000 عملية يوميًا."],
      ],
      forClient: ["يمسح العميل الكود فيرى نقاطه فورًا", "تتحول النقاط إلى قسائم خصم", "الكود المستخدم لا يُحتسب مرتين", "تحمّل يوم الإطلاق: أكثر من 300,000 عملية مسح في أول 24 ساعة"],
    },
  },
  {
    id: "wegclub",
    featured: true,
    role: "fullstack",
    links: { site: "https://wegclub.com/", app: play("com.cs.wegclub") },
    en: {
      name: "Waj Sports Club",
      kind: "A Saudi sports club",
      lead: "A whole club, from match news to complaints, behind one front door.",
      forCompany: [
        ["The problem", "Fans, members, job seekers and the club’s own administration each need something different, in Arabic and in English."],
        ["What I built", "The bilingual website, the backend and the control panel: news, event registration, activities, membership levels, jobs, complaints and annual reports. Laravel, HTML, CSS and Bootstrap."],
        ["AI inside", "In the control panel, AI helps the club’s staff write articles and improve them."],
      ],
      forClient: ["News the club publishes itself, with AI helping to write it", "Event registration from the phone", "Membership levels, from regular to gold", "Jobs and complaints in the same place"],
    },
    ar: {
      name: "نادي وج الرياضي",
      kind: "نادٍ رياضي سعودي",
      lead: "نادٍ كامل، من أخبار المباريات إلى الشكاوى، من باب واحد.",
      forCompany: [
        ["المشكلة", "الجمهور والأعضاء والباحثون عن وظيفة وإدارة النادي نفسها، كلٌّ يحتاج إلى شيء مختلف، بالعربية وبالإنجليزية."],
        ["ما بنيته", "الموقع بلغتين والنظام الخلفي ولوحة التحكم: الأخبار والتسجيل في الفعاليات والأنشطة ومستويات العضوية والوظائف والشكاوى والتقارير السنوية. بـ Laravel وHTML وCSS وBootstrap."],
        ["الذكاء الاصطناعي بداخله", "يساعد فريق النادي من لوحة التحكم على كتابة المقالات وتحسينها."],
      ],
      forClient: ["أخبار ينشرها النادي بنفسه، بمساعدة الذكاء الاصطناعي في كتابتها", "التسجيل في الفعاليات من الهاتف", "مستويات عضوية، من العادية إلى الذهبية", "الوظائف والشكاوى في المكان نفسه"],
    },
  },
  {
    id: "manadib",
    featured: true,
    role: "fullstack",
    building: true,
    links: {},
    en: {
      name: "Manadib",
      kind: "Shipping between cities",
      lead: "Your parcel travels with someone who was already going there.",
      forCompany: [
        ["The hard part", "An operations room inside the control panel: every trip on one map at the same time, next to its delays and complaints."],
        ["What I built", "The backend, the website and the control panel. Couriers bid on each shipment, and the payment is held until the sender confirms delivery. PHP, Node.js, Redis and Tailwind."],
        ["AI inside", "Reports on courier performance, cancellations, delays and how people use the system, with suggested improvements."],
      ],
      forClient: ["Customers compare offers by price, rating and car", "Money is held until the parcel arrives", "Live tracking and chat with the courier", "An operations room with every trip on one map"],
    },
    ar: {
      name: "مناديب",
      kind: "شحن بين المدن",
      lead: "شحنتك تسافر مع من كان ذاهبًا إلى هناك أصلًا.",
      forCompany: [
        ["الأصعب", "غرفة عمليات داخل لوحة التحكم: كل الرحلات على خريطة واحدة في الوقت نفسه، ومعها التأخيرات والشكاوى."],
        ["ما بنيته", "النظام الخلفي والموقع ولوحة التحكم. يقدّم المناديب عروضهم على كل شحنة، ويُحفظ المبلغ حتى يؤكد المرسل التسليم. بـ PHP وNode.js وRedis وTailwind."],
        ["الذكاء الاصطناعي بداخله", "تقارير عن أداء المناديب والإلغاء والتأخير وسلوك المستخدمين، مع اقتراحات لتحسين النظام."],
      ],
      forClient: ["يقارن العميل العروض بالسعر والتقييم والسيارة", "المبلغ محفوظ حتى تصل الشحنة", "تتبّع مباشر ومحادثة مع المندوب", "غرفة عمليات تعرض كل الرحلات على خريطة واحدة"],
    },
  },
  {
    id: "rxprometric",
    featured: true,
    role: "fullstack",
    links: { site: "https://rxprometricmcq.com/" },
    en: {
      name: "RxPrometricMCQ",
      kind: "Exam training for pharmacists",
      lead: "Pharmacists sit the exam here first, before the one that counts.",
      forCompany: [
        ["The hard part", "A simulation that works just like the Saudi commission’s own exam."],
        ["What I built", "All of it, for eight Gulf licensing exams: about 600,000 questions, reports by chapter, packages and referrals. It has reached 7,000 students. Laravel, HTML, CSS and Bootstrap."],
        ["AI inside", "It suggests questions, checks existing ones and finds the fault in those students report. About 12 pharmacists review the questions. It also drafts daily articles and watches the SEO of each page."],
      ],
      forClient: ["Timed exams that feel like the real one", "A report that shows the weak chapters", "About 600,000 questions, reviewed by a team of pharmacists", "AI that finds the mistake in a reported question"],
    },
    ar: {
      name: "RxPrometricMCQ",
      kind: "تدريب الصيادلة على الاختبارات",
      lead: "يدخل الصيدلي الامتحان هنا أولًا، قبل الامتحان الذي يُحتسب.",
      forCompany: [
        ["الأصعب", "محاكاة تعمل بنظام امتحان الهيئة السعودية نفسه."],
        ["ما بنيته", "المشروع كاملًا، لثمانية امتحانات ترخيص خليجية: نحو 600,000 سؤال، وتقارير لكل فصل، وباقات وإحالات. وصل إلى 7,000 طالب. بـ Laravel وHTML وCSS وBootstrap."],
        ["الذكاء الاصطناعي بداخله", "يقترح الأسئلة ويراجع الموجود منها ويحدد الخطأ فيما يبلّغ عنه الطلاب، ويراجع الأسئلة نحو 12 صيدليًا. ويكتب مقالات يومية ويراقب ظهور الصفحات في البحث."],
      ],
      forClient: ["اختبارات بوقت محدد تشبه الحقيقية", "تقرير يوضّح الفصول الضعيفة", "نحو 600,000 سؤال يراجعها فريق من الصيادلة", "ذكاء اصطناعي يحدد الخطأ في السؤال المبلّغ عنه"],
    },
  },
  {
    id: "rabtah",
    featured: true,
    role: "fullstack",
    links: { site: "https://rabtah-app.com/", app: play("com.aait.rabta") },
    en: {
      name: "Rabtah",
      kind: "A business community",
      lead: "The business groups people keep in ten different chats, in one app.",
      forCompany: [
        ["The hard part", "So much of it happens live, for many people at once. Node.js carries that side."],
        ["What I built", "The backend, the website and the control panel: specialised groups, free and paid channels, classified ads, and memberships that decide what each person can do. PHP, Node.js and Firebase."],
        ["Where it is", "Live on the web and on Google Play."],
      ],
      forClient: ["Groups arranged by field and by country", "Channels their owners can charge for", "Silver and gold memberships", "Classified ads for members"],
    },
    ar: {
      name: "رابطة",
      kind: "مجتمع للأعمال",
      lead: "مجموعات الأعمال الموزّعة على عشر محادثات، في تطبيق واحد.",
      forCompany: [
        ["الأصعب", "كثير مما فيه يحدث مباشرة ولعدد كبير من الناس معًا، وهذا الجانب مبني بـ Node.js."],
        ["ما بنيته", "النظام الخلفي والموقع ولوحة التحكم: مجموعات متخصصة، وقنوات مجانية ومدفوعة، وإعلانات مبوّبة، وعضويات تحدد ما يستطيع كل عضو فعله. بـ PHP وNode.js وFirebase."],
        ["أين هو الآن", "يعمل على الويب وعلى Google Play."],
      ],
      forClient: ["مجموعات مرتّبة حسب المجال والدولة", "قنوات يستطيع أصحابها تحصيل اشتراك عنها", "عضويات فضية وذهبية", "إعلانات مبوّبة للأعضاء"],
    },
  },
  {
    id: "a2z",
    featured: true,
    role: "fullstack",
    soon: true,
    links: {},
    en: {
      name: "A2Z Performance",
      kind: "Online coaching, with AI",
      lead: "AI drafts the meal plan. The coach decides what the member eats.",
      forCompany: [
        ["The hard part", "It’s my own product, and the first time I made everything myself, from the design to the mobile app."],
        ["What I built", "The website, the member app, the coach panel and the emails. Laravel and Node.js behind them, Flutter for the app, Tailwind for the web, and Claude alongside me for the design."],
        ["AI inside", "It helps with meals, workouts, alternatives, plans and follow-up, and studies how members use the app. The coach approves each plan. The build is finished, and I’m preparing the launch."],
      ],
      forClient: ["Meals, workouts and check-ins in one app", "A panel that shows the coach what is most urgent", "AI writes the first draft, the coach approves it", "Subscriptions, payments and invoices"],
    },
    ar: {
      name: "A2Z Performance",
      kind: "تدريب أونلاين بالذكاء الاصطناعي",
      lead: "الذكاء الاصطناعي يكتب مسودة الخطة، والمدرّب يقرر ما يأكله المشترك.",
      forCompany: [
        ["الأصعب", "هذا منتجي الخاص، وأول مرة أصنع كل شيء بنفسي، من التصميم إلى تطبيق الموبايل."],
        ["ما بنيته", "الموقع وتطبيق المشترك ولوحة المدرّب والرسائل البريدية. خلفها Laravel وNode.js، والتطبيق بـ Flutter، والويب بـ Tailwind، والتصميم بمساعدة Claude."],
        ["الذكاء الاصطناعي بداخله", "يساعد في الأكل والتمرين والبدائل والخطط والمتابعة، ويحلل سلوك المستخدمين، والمدرّب يعتمد كل خطة. اكتمل البناء، وأجهّز للإطلاق."],
      ],
      forClient: ["الوجبات والتمارين والمتابعة في تطبيق واحد", "لوحة تعرض للمدرّب الأهم أولًا", "الذكاء الاصطناعي يكتب المسودة والمدرّب يعتمدها", "اشتراكات ومدفوعات وفواتير"],
    },
  },

  {
    id: "thimma",
    role: "fullstack",
    tech: "PHP, Laravel",
    links: { site: "https://thimma.jawharalmahwar.sa/", app: play("com.cs.zemmaa") },
    en: { name: "Thimma", kind: "Personal debts", text: "Both sides approve a debt, then get scheduled reminders. The owner switches each package’s features on or off from the control panel." },
    ar: { name: "ذِمّة", kind: "الديون الشخصية", text: "يعتمد الطرفان الدين، ثم تصلهما تذكيرات مجدولة. ومزايا كل باقة تُفتح وتُغلق من لوحة التحكم." },
  },
  {
    id: "arenza",
    role: "backend",
    tech: "PHP, Laravel",
    links: { app: play("com.aait.arenza") },
    en: { name: "Arenza", kind: "Sports field booking", text: "Find a free field, book it on the spot, and let each player pay their own share." },
    ar: { name: "Arenza", kind: "حجز الملاعب", text: "ابحث عن ملعب متاح واحجزه فورًا، وكل لاعب يدفع نصيبه بنفسه." },
  },
  {
    id: "angethni",
    role: "backend",
    tech: "PHP, Laravel, Gemini",
    links: { site: "https://angethni.com/" },
    en: { name: "Angethni", kind: "Blood donation", text: "An AI chat answers donors, gives a first idea of whether they can donate, and helps them book. Urgent calls for blood go out from the same place." },
    ar: { name: "أنقذني", kind: "التبرع بالدم", text: "محادثة ذكية ترد على المتبرعين، وتعطيهم فكرة أولية عن أهليتهم للتبرع، وتساعدهم في الحجز. ومعها نداءات الدم الطارئة." },
  },
  {
    id: "arabtalnour",
    role: "backend",
    tech: "PHP, Laravel",
    links: { site: "https://arabtalnour.com/" },
    en: { name: "Arabat Alnoor", kind: "Car rental", text: "Search by category, model, date and branch, with rent-to-own and chat with the company." },
    ar: { name: "عربة النور", kind: "تأجير السيارات", text: "بحث بالفئة والموديل والتاريخ والفرع، مع إيجار ينتهي بالتمليك ومحادثة مع الشركة." },
  },
  {
    id: "supersalla",
    role: "backend",
    tech: "PHP, Laravel",
    links: {},
    en: { name: "Super Sallah", kind: "Online grocery", text: "A supermarket online, with sections, a basket, orders and a wallet." },
    ar: { name: "سوبر سلة", kind: "بقالة أونلاين", text: "سوبر ماركت كامل على الإنترنت: أقسام وسلة وطلبات ومحفظة." },
  },
  {
    id: "erth",
    role: "fullstack",
    links: { site: "https://erth-cafe.pages.dev/" },
    en: { name: "Café Erth", kind: "Café website", text: "Inspired by historic Cairo, with a menu whose pages turn and a table booking form." },
    ar: { name: "كافيه إرث", kind: "موقع كافيه", text: "مستوحى من القاهرة التاريخية، بمنيو تُقلَّب صفحاته وحجز للطاولات." },
  },
  {
    id: "joffreys",
    role: "fullstack",
    building: true,
    links: {},
    en: { name: "Joffrey’s", kind: "Coffee loyalty", text: "Points arrive straight from the till, connected to a point-of-sale system that leaves little room to adapt. Rewards are redeemed with one-time QR codes." },
    ar: { name: "Joffrey's", kind: "ولاء للقهوة", text: "تصل النقاط من الكاشير مباشرة، بربط مع نظام نقاط بيع محدود المرونة، وتُستبدل المكافآت بأكواد QR مؤقتة." },
  },
  {
    id: "autobis",
    role: "fullstack",
    tech: "PHP, Node.js",
    building: true,
    links: {},
    en: { name: "Autobis", kind: "School transport", text: "Every school trip tracked live from an operations room, with alerts for delays and drivers off their route. Each route is recorded to review later." },
    ar: { name: "أوتوبيس", kind: "نقل الطلاب", text: "كل رحلات المدارس متتبَّعة مباشرة من غرفة عمليات، مع رصد التأخير والخروج عن المسار، وتسجيل مسار كل رحلة للرجوع إليه." },
  },
  {
    id: "emdr",
    role: "fullstack",
    building: true,
    links: {},
    en: { name: "EMDR platform", kind: "Online therapy", text: "A therapy platform built around questions, questionnaires and chat." },
    ar: { name: "منصة EMDR", kind: "العلاج النفسي أونلاين", text: "منصة للعلاج النفسي تقوم على الأسئلة والاستبيانات والمحادثة." },
  },
];

const labels = {
  en: { site: "Visit the website", app: "Google Play", building: "In development", soon: "Launching soon", fullstack: "Full-stack", backend: "Backend" },
  ar: { site: "زيارة الموقع", app: "Google Play", building: "قيد التطوير", soon: "قريبًا", fullstack: "Full-stack", backend: "Backend" },
};

/** The projects in one language, with their images and labelled links resolved. */
export const projectsIn = (lang) =>
  projects.map(({ en, ar, links, ...project }) => {
    const image = (suffix) => [`assets/work/${project.id}${suffix}.webp`].find((file) => existsSync(file));
    return {
      ...project,
      ...{ en, ar }[lang],
      links: Object.entries(links).map(([kind, href]) => ({ href, label: labels[lang][kind] })),
      tag: project.building ? labels[lang].building : project.soon ? labels[lang].soon : "",
      role: labels[lang][project.role] ?? "",
      web: image(""),
      app: image("-app"),
      app2: image("-2-app"),
    };
  });

import { LocalizedText } from "../contexts/LanguageContext";

export interface DailyTipItem {
  id: string;
  category: LocalizedText;
  title: LocalizedText;
  message: LocalizedText;
  source: string;
}

export const DAILY_AWARENESS_TIPS: DailyTipItem[] = [
  {
    id: "tip_01",
    category: { ar: "تنفس وتهدئة", en: "Breath & Calm", ku: "هەناسە و ئارامبوون" },
    title: { ar: "التنهد الفسيولوجي", en: "The Physiological Sigh", ku: "ئاهەکا فیزیۆلۆژی" },
    message: {
      ar: "شهيقان متتاليان من الأنف ثم زفير طويل من الفم ٣ مرات يُخفّض تسارع القلب والتوتر خلال دقيقة واحدة.",
      en: "Take two quick inhales through your nose, then one long exhale through your mouth 3 times to rapidly calm your heart rate.",
      ku: "دوو جاران ب خورتی ژ دفنێ هەناسێ بکێشە و پاشان ب درێژی ژ دەڤی دەرێخە؛ ٣ جاران لێدانا دلی و فشارێ د خولەکەکێ دا کێم دکەت.",
    },
    source: "Stanford Medicine (2023)",
  },
  {
    id: "tip_02",
    category: { ar: "النوم والساعة البيولوجية", en: "Sleep & Circadian", ku: "خەو و دەمێ بایۆلۆژی" },
    title: { ar: "ضوء الصباح الطبيعي", en: "Morning Daylight Reset", ku: "ڕۆناهیا سپێدێ" },
    message: {
      ar: "التعرض لضوء النهار خلال أول ساعة من الاستيقاظ لمدة ١٠ دقائق ينظم الكورتيزول ويساعدك على نوم أعمق ليلاً.",
      en: "Getting 10 minutes of natural daylight within an hour of waking anchors cortisol rhythm and improves nighttime sleep.",
      ku: "دیتنا ڕۆناهیا سرۆشتی یا سپێدێ بۆ ١٠ خولەکان د دەمژمێرا ئێکێ پشتی هشیاربوونێ، خەوا شەڤێ کویرتر و باشتر دکەت.",
    },
    source: "NIH / Circadian Science",
  },
  {
    id: "tip_03",
    category: { ar: "إدارة المشاعر", en: "Emotion Regulation", ku: "ڕێکخستنا هەستان" },
    title: { ar: "سمِّ الشعور لتهدئته", en: "Name It to Tame It", ku: "ناڤی ل هەستێ خۆ بنێ" },
    message: {
      ar: "قولك بهدوء: «أشعر الآن بالقلق» بدلاً من «أنا في خطر» يهدّئ استجابة اللوزة الدماغية فعلياً.",
      en: "Gently labeling an emotion (“I notice anxiety right now”) measurably reduces amygdala reactivity.",
      ku: "بێژە «ئەز نوکە هەست ب دوودلیێ دکەم» ل جهێ «ئەز د مەترسیێ دا مە»؛ ناڤلێنانا هەستان مێشکی ب ڕاستی ئارام دکەت.",
    },
    source: "Lieberman et al., UCLA",
  },
  {
    id: "tip_04",
    category: { ar: "الدراسة والتركيز", en: "Focus & Study", ku: "خواندن و سەرنج" },
    title: { ar: "قاعدة الدقيقتين", en: "The Two-Minute Start", ku: "یاسایا دوو خولەکان" },
    message: {
      ar: "عند المماطلة، لا تجبر نفسك على إنهاء المهمة؛ التزم بالبدء لدقيقتين فقط. البدء هو أصعب جزء.",
      en: "When procrastinating, commit only to starting for 2 minutes. Action quickly dissolves avoidance.",
      ku: "دەمێ تۆ کارەکی پاش دئێخی، ب تنێ دوو خولەکان دەست پێ بکە؛ دەستپێکرن زەحمەتترین بەشە.",
    },
    source: "Behavioral Activation Research",
  },
  {
    id: "tip_05",
    category: { ar: "العلاقات والوعي", en: "Connection", ku: "پەیوەندی و هۆشیاری" },
    title: { ar: "رسالة قصيرة تُحدث فرقاً", en: "A Brief Check-In", ku: "پەیامەکا کورت گوهۆڕینێ چێدکەت" },
    message: {
      ar: "أرسل اليوم رسالة اطمئنان قصيرة لصديق أو فرد من العائلة؛ التواصل الإنساني الصادق من أقوى واقيات الاكتئاب.",
      en: "Send a short check-in message to someone you care about. Warm social ties strongly protect mental health.",
      ku: "ئەڤرۆ پەیامەکا کورت بۆ هەڤالەک یان خێزانێ بهنێرە؛ پەیوەندیێن ساخلەم ئێک ژ بهێزترین پاراستنانە بۆ دەروونێ مرۆڤی.",
    },
    source: "Holt-Lunstad Meta-Analysis",
  },
  {
    id: "tip_06",
    category: { ar: "الوقاية من المنزل", en: "Home Prevention", ku: "خۆپاراستن ل مالێ" },
    title: { ar: "الهدوء الرقمي قبل النوم", en: "Screen-Free Wind-Down", ku: "دوورکەفتن ژ شاشان بەری خەوێ" },
    message: {
      ar: "إبعاد الهاتف قبل النوم بـ ٤٥ دقيقة يقلّل الإثارة الذهنية ويمنح عقلك فرصة لإفراز الميلاتونين الطبيعي.",
      en: "Putting your phone away 45 minutes before bed lowers mental arousal and protects natural melatonin release.",
      ku: "دوورئێخستنا مۆبایلێ ٤٥ خولەکان بەری خەوێ، هزران ئارام دکەت و هاریکاریا دەردانا هۆرمۆنا میلاتۆنین دکەت.",
    },
    source: "Sleep Foundation",
  },
  {
    id: "tip_07",
    category: { ar: "الأفكار والمعتقدات", en: "Cognitive Clarity", ku: "هزر و ڕوونی" },
    title: { ar: "الأفكار ليست حقائق", en: "Thoughts Aren’t Facts", ku: "هزر هەمی ڕاستی نینن" },
    message: {
      ar: "ليس كل ما يخطر ببالك وقت التوتر حقيقة. اسأل نفسك: ما الدليل المؤيد وما الدليل المعارض لهذه الفكرة؟",
      en: "Stressful thoughts often exaggerate danger. Ask calmly: what evidence supports this thought, and what challenges it?",
      ku: "هەر هزرەکا د دەمێ تەنگاڤیێ دا دهێتە مێشکی، مەرج نینە ڕاست بیت؛ ژ خۆ بپرسە: چ بەلگە دگەل و دژی وێ هەنە؟",
    },
    source: "CBT Principles (Beck)",
  },
  {
    id: "tip_08",
    category: { ar: "الحركة والطاقة", en: "Movement", ku: "لڤین و وزە" },
    title: { ar: "مشي ١٥ دقيقة يرفع المزاج", en: "15 Minutes of Walking", ku: "١٥ خولەک ڕێڤەچوون" },
    message: {
      ar: "المشي السريع لمدة ١٥ إلى ٢٠ دقيقة يحفّز الإندورفين ويقلّل هرمونات الضغط مثل الأدرينالين والكورتيزول.",
      en: "A brisk 15–20 minute walk releases mood-lifting endorphins and clears excess stress hormones.",
      ku: "ڕێڤەچوونا ب لەز بۆ ١٥ تا ٢٠ خولەکان هۆرمۆنێن فشارێ کێم دکەت و مەزاجێ مرۆڤی خۆشتر دکەت.",
    },
    source: "WHO Physical Activity Guide",
  },
  {
    id: "tip_09",
    category: { ar: "التعاطف الذاتي", en: "Self-Compassion", ku: "هەڤسۆزی دگەل خۆ" },
    title: { ar: "خاطب نفسك كصديق", en: "Speak Kindly to Yourself", ku: "دگەل خۆ وەکی هەڤالەکێ باخڤە" },
    message: {
      ar: "الجلد الذاتي القاسي يضاعف التوتر ولا يزيد الإنجاز. حدّث نفسك باللطف نفسه الذي تمنحه لصديق مقرّب.",
      en: "Harsh self-criticism drains motivation. Offer yourself the same steady kindness you give a good friend.",
      ku: "ڕەخنەیا دژوار ل خۆ فشارێ زێدە دکەت و هێزێ دئینیتە خوار؛ وێ نەرمیێ دگەل خۆ بکاربینە یا ددەیە هەڤالەکێ خۆشتڤی.",
    },
    source: "Kristin Neff Research",
  },
  {
    id: "tip_10",
    category: { ar: "وعي نفسي", en: "Awareness", ku: "هۆشیاریا دەروونی" },
    title: { ar: "طلب المساعدة قوة", en: "Asking for Help Is Strength", ku: "خواستنا هاریکاریێ هێزە" },
    message: {
      ar: "الاكتئاب والقلق حالتان طبيّتان قابلتان للعلاج، تماماً كأي حالة جسدية؛ مراجعة المختص خطوة شجاعة.",
      en: "Anxiety and depression are real, treatable health conditions. Reaching out to a specialist is a sign of strength.",
      ku: "خەمۆکی و دوودلی ڕەوشێن ساخلەمی یێن چارسەرکری نە؛ پەیوەندیکرن ب پسپۆرەکی نیشانا زیرەکی و هێزێ یە.",
    },
    source: "WHO Mental Health",
  },
  {
    id: "tip_11",
    category: { ar: "تأريض فوري", en: "Grounding", ku: "ئارامکرنا دەستبجێ" },
    title: { ar: "تقنية ٥-٤-٣-٢-١", en: "5-4-3-2-1 Grounding", ku: "تەکنیکا ٥-٤-٣-٢-١" },
    message: {
      ar: "عند تشتّت الأفكار أو القلق: سمِّ ٥ أشياء تراها، ٤ تلمسها، ٣ تسمعها، ٢ تشمّها، و١ تتذوقها لتعود للحظة الحالية.",
      en: "When overwhelmed, name 5 things you see, 4 you touch, 3 you hear, 2 you smell, and 1 you taste.",
      ku: "ل دەمێ دوودلیێ، دیار بکە: ٥ تشت تۆ دبینی، ٤ دەست دکەیێ، ٣ دبهیسی، ٢ بۆن دکەی، و ١ تام دکەی دا بزڤڕیە نوکە.",
    },
    source: "Clinical Grounding Protocol",
  },
  {
    id: "tip_12",
    category: { ar: "الحدود الصحية", en: "Boundaries", ku: "سنۆرێن ساخلەم" },
    title: { ar: "كلمة «لا» اللطيفة", en: "A Calm, Clear ‘No’", ku: "گۆتنا «نە» ب ڕێز" },
    message: {
      ar: "قول «لا» لطلب يفوق طاقتك ليس أنانية؛ إنه حفاظ على صحتك النفسية واستمرار قدرتك على العطاء.",
      en: "Saying no to what exceeds your capacity protects your mental energy and makes your ‘yes’ more genuine.",
      ku: "گۆتنا «نە» بۆ تشتێ ژ هێزا تە زێدەترە، خۆپەرستی نینە؛ بەلکۆ پاراستنا ساخلەمیا دەروونیا تە یە.",
    },
    source: "APA Stress Guidance",
  },
  {
    id: "tip_13",
    category: { ar: "الغذاء والمزاج", en: "Nutrition & Mood", ku: "خۆراک و مەزاج" },
    title: { ar: "الماء قبل القهوة", en: "Water Before Caffeine", ku: "ئاڤ بەری قەهوێ" },
    message: {
      ar: "الجفاف الخفيف يسبّب تعباً وعصبية يشبهان القلق؛ اشرب كوب ماء كبيراً صباحاً قبل المنبهات.",
      en: "Mild dehydration mimics fatigue and irritability. Drink a full glass of water before your first coffee.",
      ku: "کێمئاڤیا سڤک هەستێ ماندووبوون و توڕەبوونێ چێدکەت؛ سپێدێ بەری قەهوێ و چایێ پەرداخەکا ئاڤێ ڤەخۆ.",
    },
    source: "Nutrients / Hydration Studies",
  },
  {
    id: "tip_14",
    category: { ar: "إدارة القلق", en: "Worry Management", ku: "ڕێکخستنا خەمان" },
    title: { ar: "وقت القلق المجدول", en: "Scheduled Worry Time", ku: "دەمێ خەمان یێ دیارکری" },
    message: {
      ar: "خصّص ١٥ دقيقة ثابتة عصراً لكتابة ما يقلقك، وأجّل أي قلق طارئ إلى ذلك الموعد بدلاً من حمله طوال اليوم.",
      en: "Set a 15-minute afternoon window to write down worries so anxious thoughts stop interrupting your entire day.",
      ku: "١٥ خولەکێن دیارکری پشتی نیڤرۆ تەرخان بکە بۆ نڤیسینا خەمێن خۆ، دا هزرێن خەمبار تەڤایا ڕۆژا تە تێک نەدەن.",
    },
    source: "CBT Worry Protocol",
  },
  {
    id: "tip_15",
    category: { ar: "النوم والساعة البيولوجية", en: "Sleep Hygiene", ku: "پاقژیا خەوێ" },
    title: { ar: "الكافيين بعد العصر", en: "Caffeine Cut-Off", ku: "کافایین پشتی نیڤرۆ" },
    message: {
      ar: "يبقى نصف مفعول الكافيين في الجسم لمدة ٥–٧ ساعات؛ تجنّب القهوة والشاي الثقيل قبل النوم بـ ٦–٨ ساعات.",
      en: "Caffeine stays active for hours; stop coffee and strong tea 6–8 hours before bedtime for deeper rest.",
      ku: "نیڤا کاریگەریا کافایینێ ٥ تا ٧ دەمژمێران د لەشی دا دمینیت؛ ٦ تا ٨ دەمژمێران بەری خەوێ خۆ ژ قەهوێ دوور بێخە.",
    },
    source: "Drake et al., JCSM",
  },
  {
    id: "tip_16",
    category: { ar: "الوعي الذاتي", en: "Self-Awareness", ku: "خۆناسین" },
    title: { ar: "دوّن سطراً واحداً فقط", en: "One-Line Journaling", ku: "ب تنێ دێڕەکێ بنڤیسە" },
    message: {
      ar: "كتابة سطر واحد يصف مزاجك وسببه اليوم تخفّف العبء الذهني وتكشف الأنماط الخفية مع مرور الأسابيع.",
      en: "Writing just one line about today’s mood clears mental clutter and reveals patterns over time.",
      ku: "نڤیسینا دێڕەکا ب تنێ ل سەر مەزاجێ ئەڤرۆ بارێ مێشکی سڤک دکەت و شێوازێن تە د ناڤ حەفتیان دا ئاشکرا دکەت.",
    },
    source: "Pennebaker Expressive Writing",
  },
  {
    id: "tip_17",
    category: { ar: "الوقاية من المنزل", en: "Home Prevention", ku: "خۆپاراستن ل مالێ" },
    title: { ar: "ارتخاء الكتفين والفك", en: "Unclench Jaw & Shoulders", ku: "ئارامکرنا شانی و چەنێ" },
    message: {
      ar: "توقّف الآن: أنزل كتفيك، أرخِ فكك، وأبعد لسانك عن سقف فمك؛ الجسد المشدود يرسل إشارة خطر للدماغ.",
      en: "Pause right now: drop your shoulders, soften your jaw, and let your tongue rest—tense muscles keep stress alive.",
      ku: "نوکە ڕاوەستە: شانێن خۆ نزم بکە و چەنا خۆ ئارام بکە؛ لەشێ گرژ ئاماژێن فشارێ ددەتە مێشکی.",
    },
    source: "Progressive Muscle Relaxation",
  },
  {
    id: "tip_18",
    category: { ar: "التفكير المتوازن", en: "Mindset", ku: "هزرکرنا هەڤسەنگ" },
    title: { ar: "التقدّم الصغير يُحتسب", en: "Small Steps Count", ku: "پێنگاڤێن بچووک گرنگن" },
    message: {
      ar: "في الأيام الثقيلة، إكمال ٣٠٪ من خطتك أفضل من الصفر بكثير. الثبات البسيط أقوى من الكمال المؤجل.",
      en: "On heavy days, completing 30% beats waiting for perfection. Gentle consistency builds lasting resilience.",
      ku: "د ڕۆژێن گران دا، تەمامکرنا ٣٠٪ ژ پلانێ گەلەک باشترە ژ سفرێ؛ بەردەوامیا سادە بهێزترە ژ کەمالبوونێ.",
    },
    source: "ACT & Habit Science",
  },
  {
    id: "tip_19",
    category: { ar: "العائلة والمجتمع", en: "Listening", ku: "گوهداریکرن" },
    title: { ar: "استمع لتفهم لا لتردّ", en: "Listen Without Fixing", ku: "گوهداریا بێ بڕیار" },
    message: {
      ar: "حين يبوح لك أحدهم بحزنه، فإن وجودك الهادئ وسؤالك «كيف أستطيع دعمك؟» أغلى من النصائح السريعة.",
      en: "When someone opens up, quiet presence and “How can I support you?” help far more than quick advice.",
      ku: "دەمێ کەسەک خەما خۆ دگەل تە پارڤە دکەت، گوهداریا ئارام و پرسیارا «چاوا دشێم هاریکاریا تە بکەم؟» ژ ئامۆژگاریێن بلەز باشتەرە.",
    },
    source: "Clinical Empathy Studies",
  },
  {
    id: "tip_20",
    category: { ar: "الوقاية من المنزل", en: "Home Routine", ku: "ڕۆتینا مالێ" },
    title: { ar: "المكتب أو السرير", en: "Bed Is for Sleep", ku: "تەخت ب تنێ بۆ خەوێ یە" },
    message: {
      ar: "تجنّب الدراسة أو القلق أو تصفّح الأخبار على السرير حتى يربط دماغك السرير تلقائياً بالراحة والنوم.",
      en: "Avoid working, scrolling, or worrying in bed so your brain pairs the bed strictly with calm sleep.",
      ku: "ل سەر تەختێ خەوێ نەخوینە و هزرێن خەمان نەکە دا مێشکێ تە تەختی ب تنێ ب ئارامی و خەوێ ڤە گرێبدەت.",
    },
    source: "CBT-I Stimulus Control",
  },
  {
    id: "tip_21",
    category: { ar: "تبديد الخرافات", en: "Myth Check", ku: "ڕاستڤەکرنا خەلەتیان" },
    title: { ar: "الاكتئاب ليس ضعفاً", en: "Depression Isn’t Laziness", ku: "خەمۆکی لاوازی نینە" },
    message: {
      ar: "فقدان الدافعية في الاكتئاب ناتج عن تغيّرات عصبية وحياتية حقيقية، وليس قلة إيمان أو إرادة.",
      en: "Low motivation in depression stems from real neurobiological and life factors—never a character flaw.",
      ku: "کێمبوونا هێز و حەزێ د خەمۆکیێ دا ئەنجامێ گوهۆڕینێن دەروونی و مێشکی یە، نە لاوازیا ئیرادێ یە.",
    },
    source: "NIMH / WHO",
  },
  {
    id: "tip_22",
    category: { ar: "الهدوء الرقمي", en: "Digital Wellness", ku: "ساخلەمیا دیگیتال" },
    title: { ar: "إشعارات أقل، بال أهدأ", en: "Quiet Your Notifications", ku: "ئاگەهداریێن کێمتر، مێشکەکێ ئارامتر" },
    message: {
      ar: "عطّل الإشعارات غير الضرورية لمدة يوم واحد؛ ستلاحظ تراجعاً فورياً في التشتّت وتوتّر «الترقّب».",
      en: "Mute non-essential notifications today and notice how fast mental tension and scattered focus drop.",
      ku: "ئەڤرۆ ئاگەهداریێن نەپێتڤی یێن مۆبایلێ بکوژینە؛ دێ هەست ب کێمبوونا بێزاری و بەلاڤبوونا هزرێ کەی.",
    },
    source: "Attention Economy Studies",
  },
  {
    id: "tip_23",
    category: { ar: "الدراسة والتركيز", en: "Study Skill", ku: "فێربوون و خواندن" },
    title: { ar: "قوة الاستراحة الحقيقية", en: "Real Rest Restores Memory", ku: "بێهنڤەدانا ڕاستەقینە بیرێ بهێز دکەت" },
    message: {
      ar: "بعد ٢٥ دقيقة تركيز، استرح ٥ دقائق بعيداً عن الهاتف؛ التمرير السريع يرهق الدماغ ولا يريحه.",
      en: "After 25 minutes of focus, rest for 5 minutes away from screens—endless scrolling fatigues working memory.",
      ku: "پشتی ٢٥ خولەکێن خواندنێ، ٥ خولەکان بێ مۆبایل بێهنا خۆ ڤەدە؛ تەماشاکرنا شاشێ مێشکی ناڤەحەوینیت.",
    },
    source: "Pomodoro & Cognitive Load",
  },
  {
    id: "tip_24",
    category: { ar: "الأمان النفسي", en: "Safety", ku: "تەناهیا دەروونی" },
    title: { ar: "لست وحدك أبداً", en: "You Are Not Alone", ku: "تۆ چ جاران ب تنێ نینی" },
    message: {
      ar: "في لحظات الألم الشديد أو الأفكار المؤذية، تواصل فوراً مع الخط الساخن المجاني في إقليم كوردستان: 80025050.",
      en: "In moments of severe distress or harmful thoughts, reach the free Kurdistan Region hotline anytime: 80025050.",
      ku: "د دەمێن تەنگاڤیا گەلەک دژوار یان هزرێن زیانبەخش دا، یەکسەر پەیوەندیێ ب هێلا گەرم یا بێ بەرامبەر بکە: 80025050.",
    },
    source: "Kurdistan Crisis Hotline",
  },
  {
    id: "tip_25",
    category: { ar: "العناية بالذات", en: "Self-Care", ku: "چاڤدێریا خۆ" },
    title: { ar: "قائمة الامتنان البسيط", en: "Three Small Good Things", ku: "سێ تشتێن باش یێن بچووک" },
    message: {
      ar: "اذكر الليلة ٣ أشياء بسيطة مرّت بخير اليوم، مهما بدت صغيرة؛ هذا يدرّب الانتباه على رؤية الأمان.",
      en: "Before sleeping, note 3 small things that went okay today. It gently widens attention beyond threat.",
      ku: "ئەڤ شەڤ بەری خەوێ سێ تشتێن سادە یێن ئەڤرۆ ب باشی چووین بیرهینان بکە؛ سەرنجا مێشکی ئارام دکەت.",
    },
    source: "Seligman Positive Psychology",
  },
  {
    id: "tip_26",
    category: { ar: "الوعي بالجسم", en: "Body Signals", ku: "ئاماژێن لەشی" },
    title: { ar: "الجسد يخبرك أولاً", en: "Listen to Physical Signs", ku: "گوهداریا ئاماژێن لەشی بکە" },
    message: {
      ar: "الصداع المتكرر، شدّ الرقبة، أو اضطراب المعدة قد تكون إشارة من جسمك أنك بحاجة لراحة أعمق.",
      en: "Recurring headaches, tight neck muscles, or upset stomach can signal accumulated stress needing rest.",
      ku: "سەرئێشا دووبارە، گرژبوونا ستوی، یان تێکچوونا گەدەی دبیت ئاماژە بن کو لەشێ تە پێتڤی ب بێهنڤەدانێ یە.",
    },
    source: "Psychosomatic Medicine",
  },
  {
    id: "tip_27",
    category: { ar: "التواصل الاجتماعي", en: "Comparison", ku: "هەڤبەرکرن" },
    title: { ar: "خلف كل شاشة كواليس", en: "Pause Social Comparison", ku: "هەڤبەرکرنێ ڕاوەستینە" },
    message: {
      ar: "أنت تقارن حياتك الكاملة بأجمل لقطة منتقاة من حياة الآخرين؛ تذكّر ذلك حين تشعر بالتقصير.",
      en: "Social feeds show highlight reels, never the full story. Compare yourself only with your past step.",
      ku: "تۆ ژیانا خۆ یا ڕاستەقینە دگەل جوانترین دیمەنێن ژیانا خەلکی هەڤبەر دکەی؛ ئەم بابەتە ل بیرا خۆ بینە.",
    },
    source: "Social Comparison Research",
  },
  {
    id: "tip_28",
    category: { ar: "إدارة الغضب", en: "Anger Pause", ku: "ڕاوەستانا توڕەبوونێ" },
    title: { ar: "قاعدة التوقّف ١٠ ثوانٍ", en: "Pause Before Reacting", ku: "١٠ چرکان ڕاوەستە بەری بەرسڤێ" },
    message: {
      ar: "قبل إرسال ردّ غاضب أو اتخاذ قرار انفعالي، تنفّس ببطء ١٠ ثوانٍ؛ التوقف يحمي علاقاتك وندمك.",
      en: "Before sending an angry reply, breathe slowly for 10 seconds. A tiny pause prevents lasting regret.",
      ku: "بەری بەرسڤەکا ب توڕەیی بهنێری یان بڕیارەکا بلەز بدەی، ١٠ چرکان هەناسێ بکێشە دا پاشان پەشیمان نەبی.",
    },
    source: "DBT STOP Skill",
  },
  {
    id: "tip_29",
    category: { ar: "النفسية والمجتمع", en: "Age of Onset", ku: "زانستێ دەروونی" },
    title: { ar: "الوقاية المبكرة تصنع الفرق", en: "Early Care Matters", ku: "خۆپاراستنا دەستپێکی" },
    message: {
      ar: "تُظهر بيانات NIMH أن ٥٠٪ من الحالات النفسية تبدأ قبل سن ١٤؛ الوعي الأسري والمدرسي درع حقيقي.",
      en: "NIMH data notes 50% of lifetime mental health conditions begin by age 14—early literacy truly protects.",
      ku: "داتایێن NIMH دیار دکەن کو ٥٠٪ ژ ڕەوشێن دەروونی بەری ژیێ ١٤ سالیێ دەست پێ دکەن؛ هۆشیاریا زوو باشترین پاراستنە.",
    },
    source: "NIMH Epidemiology",
  },
  {
    id: "tip_30",
    category: { ar: "الأمل والتعافي", en: "Recovery", ku: "هیڤی و چارەسەری" },
    title: { ar: "الأيام الصعبة تتغيّر", en: "Hard Seasons Pass", ku: "ڕۆژێن گران دچن" },
    message: {
      ar: "المشاعر موجات ترتفع ثم تهدأ بطبيعتها؛ لا تحكم على مستقبلك كاملاً بناءً على شعور يوم متعب واحد.",
      en: "Emotions rise and fall like waves. Never judge your entire future by one exhausted afternoon.",
      ku: "هەست وەکی شەپۆلانن؛ بلند دبن و پاشان دادکەڤن. ب تنێ ژ بەر ڕۆژەکا ماندوو بڕیارێ ل سەر پاشەڕۆژا خۆ نەدە.",
    },
    source: "ACT & Urge Surfing",
  },
];

export function getTodayKey(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function getDayOfYear(date = new Date()): number {
  const start = new Date(date.getFullYear(), 0, 0);
  return Math.floor((date.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
}

export function getDailyTip(date = new Date()): DailyTipItem {
  return DAILY_AWARENESS_TIPS[getDayOfYear(date) % DAILY_AWARENESS_TIPS.length];
}

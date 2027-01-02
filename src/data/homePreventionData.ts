import { LocalizedText } from "../contexts/LanguageContext";

export interface PreventionPillar {
  id: string;
  title: LocalizedText;
  summary: LocalizedText;
  actions: { ar: string[]; en: string[]; ku: string[] };
  evidence: string;
}

export interface PreventionHabit {
  id: string;
  label: LocalizedText;
  pillarId: string;
}

export const HOME_PREVENTION_PILLARS: PreventionPillar[] = [
  {
    id: "sleep",
    title: { ar: "1. نظافة النوم والساعة البيولوجية", en: "1. Sleep Hygiene & Circadian Health", ku: "١. خەوا ساخلەم و دەمژمێرا بایۆلۆژی" },
    summary: {
      ar: "النوم المنتظم 7–9 ساعات هو خط الدفاع الوقائي الأقوى لتثبيت المزاج والذاكرة وتقليل القلق.",
      en: "Consistent 7–9 hours of sleep is the strongest everyday defense for mood stability, memory, and anxiety buffering.",
      ku: "خەوا ڕێکخستی (٧–٩ دەمژمێر) بهێزترین هێلا پاراستنێ یە بۆ مەزاج و بیرێ.",
    },
    actions: {
      ar: [
        "ثبّت موعد الاستيقاظ يومياً حتى في عطلة نهاية الأسبوع (بفارق لا يتجاوز ساعة).",
        "تعرّض لضوء النهار الطبيعي 10–20 دقيقة خلال الساعة الأولى بعد الاستيقاظ.",
        "أوقف الكافيين قبل النوم بـ 8 ساعات على الأقل (القهوة، الشاي الثقيل، مشروبات الطاقة).",
        "خفّض إضاءة الغرفة وأبعد الهاتف قبل النوم بـ 45–60 دقيقة.",
      ],
      en: [
        "Keep a consistent wake time daily, even on weekends (within ~60 minutes).",
        "Get 10–20 minutes of outdoor daylight within an hour of waking.",
        "Pause caffeine at least 8 hours before bedtime.",
        "Dim indoor lights and put screens away 45–60 minutes before sleep.",
      ],
      ku: [
        "دەمێ هشیاربوونێ هەر ڕۆژ جێگیر بهێلە.",
        "١٠–٢٠ خولەکان ل سپێدێ بچە بەر ڕۆناهیا هەتاڤێ.",
        "٨ دەمژمێران بەری نڤستنێ قاوە و کافایینێ رابگرە.",
        "٤٥–٦٠ خولەکان بەری نڤستنێ شاشا مۆبایلێ دوور بێخە.",
      ],
    },
    evidence: "WHO Sleep & Mental Health Guidance; Walker (2017); AASM CBT-I Guidelines.",
  },
  {
    id: "nutrition",
    title: { ar: "2. التغذية ومحور الأمعاء والدماغ", en: "2. Nutrition & the Gut-Brain Axis", ku: "٢. خۆراک و پەیوەندیا ڕۆڤیک و مێشکی" },
    summary: {
      ar: "تدعم الأطعمة الكاملة إنتاج النواقل العصبية وتخفض الالتهاب المرتبط بتقلب المزاج.",
      en: "Whole foods support neurotransmitter synthesis and lower inflammation linked to mood dips.",
      ku: "خارنێن سروشتی هاریکاریا بەرهەمئینانا مادێن مێشکی و باشترکرنا مەزاجی دکەن.",
    },
    actions: {
      ar: [
        "تناول وجبات منتظمة لتجنب هبوط السكر المفاجئ الذي يحاكي أعراض القلق.",
        "أكثر من الخضروات الورقية والبقوليات والمكسرات وزيت الزيتون والأسماك (أوميغا 3).",
        "اشرب كفايتك من الماء يومياً؛ الجفاف الخفيف يضعف التركيز ويرفع التعب.",
        "قلّل السكريات المكررة والأطعمة فائقة المعالجة خصوصاً مساءً.",
      ],
      en: [
        "Eat regular meals to avoid blood-sugar crashes that mimic anxiety cues.",
        "Include leafy greens, legumes, nuts, olive oil, and omega-3-rich fish.",
        "Stay hydrated; even mild dehydration lowers focus and energy.",
        "Cut back on ultra-processed foods and heavy late-night sugar.",
      ],
      ku: [
        "دانێن خارنێ ب ڕێکی بخۆ دا شەکر نەکەڤیت و دوودلی چێنەبیت.",
        "سەوزە، نیسک و نۆک، ماسی و زەیتا زەیتوونێ زێدەتر بخۆ.",
        "ئاڤێ ب تێرا خۆ ڤەخۆ بۆ پاراستنا تەرکیزێ.",
        "شەکر و خارنێن دەستکرد کێم بکە.",
      ],
    },
    evidence: "Jacka et al. (2017) SMILES Trial, BMC Medicine; Cryan et al. (2019), Physiological Reviews.",
  },
  {
    id: "movement",
    title: { ar: "3. الحركة والنشاط البدني المنزلي", en: "3. Daily Movement & Home Exercise", ku: "٣. لڤین و وەرزشا ل مالێ" },
    summary: {
      ar: "أثبتت التحليلات العلمية أن المشي والتمارين المنتظمة تخفف القلق والمزاج المنخفض بفعالية كبيرة.",
      en: "Meta-analyses confirm consistent walking and resistance movement measurably lift mood and reduce anxiety.",
      ku: "ڤەکۆلینان سەلماندیە کو پیاسەکرن و وەرزشا ڕۆژانە دوودلی و خەمۆکیێ کێم دکەن.",
    },
    actions: {
      ar: [
        "اهدف إلى 150 دقيقة أسبوعياً من النشاط المعتدل (نحو 25–30 دقيقة مشي سريع 5 أيام).",
        "أضف 5 دقائق إطالة أو تمرين منزلي بسيط كل 60 دقيقة جلوس للدراسة.",
        "مارس تنفساً بطيئاً أو مشياً خفيفاً في الهواء الطلق بعد يوم مرهق لتفريغ الكورتيزول.",
        "ابدأ بـ 10 دقائق فقط في الأيام الثقيلة — الاستمرارية أهم من الكمال.",
      ],
      en: [
        "Aim for 150 min/week of moderate activity (e.g., 30-min brisk walk 5 days/week).",
        "Take a 5-minute stretch or movement reset after every 60 minutes seated.",
        "Take an easy outdoor walk after heavy stress to metabolize tension.",
        "Start with just 10 minutes on low-energy days—consistency beats perfection.",
      ],
      ku: [
        "حەفتیانە ١٥٠ خولەکان لڤینا ناڤنجی (نێزیکی ٣٠ خولەک پیاسەکرن ٥ ڕۆژان) ئەنجام بدە.",
        "هەر ٦٠ خولەک روینشتنێ، ٥ خولەکان خۆ بکشێنە و لڤینێ بکە.",
        "پشتی ڕۆژەکا گران پیاسەکا سڤک د هەوایێ پاک دا بکە.",
        "د ڕۆژێن ماندی دا ب تنێ ١٠ خولەکان دەستپێبکە.",
      ],
    },
    evidence: "Singh, B. et al. (2023), British Journal of Sports Medicine; WHO Physical Activity Guidelines.",
  },
  {
    id: "digital",
    title: { ar: "4. النظافة الرقمية وحماية الانتباه", en: "4. Digital Hygiene & Attention Protection", ku: "٤. پاقژیا دجیتال و پاراستنا سەرنجێ" },
    summary: {
      ar: "الحد من التصفح القهري والمقارنة المستمرة يحمي نظام الدوبامين ويخفض التوتر اليومي.",
      en: "Limiting compulsive scrolling and comparison loops protects motivation, sleep, and emotional calm.",
      ku: "کێمکرنا بکارئینانا زێدە یا مۆبایلێ و بەراوردکرنێ مێشک و خەوێ دپارێزیت.",
    },
    actions: {
      ar: [
        "أغلق إشعارات التطبيقات غير الضرورية واجعل الهاتف خارج غرفة النوم ليلاً.",
        "طبّق قاعدة «أول 20 دقيقة صباحاً بلا هاتف» لمنح دماغك بداية هادئة.",
        "راقب محتوى المقارنة المفرط؛ ألغِ متابعة الحسابات التي تثير الضيق أو النقص.",
        "استخدم فترات تصفح محددة بدل الفتح التلقائي عند الملل.",
      ],
      en: [
        "Silence non-essential notifications and keep your phone outside the bedroom.",
        "Protect the first 20 minutes after waking as screen-free morning time.",
        "Unfollow accounts that reliably trigger harsh comparison or distress.",
        "Batch social media checks instead of reflex-opening during boredom.",
      ],
      ku: [
        "ئاگەهداریێن (Notifications) نەگرنگ بگرە و مۆبایلێ ژ ژوورێ خەوێ دوور بێخە.",
        "٢٠ خولەکێن ئێکێ یێن سپێدێ بێ مۆبایل دەرباز بکە.",
        "وان هەژماران لادە یێن کو دوودلیێ یان بەراوردکرنا خراب چێدکەن.",
        "دەمێن دیارکری بۆ تۆرێن جڤاکی دانە.",
      ],
    },
    evidence: "Hunt et al. (2018), Journal of Social and Clinical Psychology; APA Digital Health Guidance.",
  },
  {
    id: "home_safety",
    title: { ar: "5. بيئة منزلية آمنة ودعم أسري", en: "5. Emotionally Safe Home & Connection", ku: "٥. ژینگەها مالا ئەمین و پشتەڤانیا خێزانی" },
    summary: {
      ar: "البيئة الأسرية القائمة على الإصغاء دون حكم تقلل من خطر التفاقم النفسي وتشجع طلب الدعم مبكراً.",
      en: "Warm, non-judgmental communication at home reduces emotional strain and supports early help-seeking.",
      ku: "گوهـداریکرنا ئارام د مالێ دا فشاران کێم دکەت و هاریکارە بۆ داخوازا پشتەڤانیێ.",
    },
    actions: {
      ar: [
        "خصّص وقتاً يومياً قصيراً للحديث الهادئ مع فرد من الأسرة أو صديق موثوق بعيداً عن الشاشات.",
        "استخدم عبارات واضحة غير لائمة عند الخلاف مثل: «أشعر بالتوتر وأحتاج دقائق للهدوء».",
        "أنشئ «ركن هدوء» بسيط في المنزل (إضاءة دافئة، مقعد مريح، دفتر أو ماء).",
        "احتفظ برقم خط الطوارئ 80025050 وقائمة مختصي PSYCHMAP في متناول الأسرة.",
      ],
      en: [
        "Carve out brief daily screen-free check-ins with family or a trusted friend.",
        "Use calm non-blaming phrasing during tension: ‘I feel overwhelmed and need a short pause.’",
        "Keep a quiet corner at home for grounding (soft light, water, journal).",
        "Keep 80025050 and local PSYCHMAP contacts easy for household members to find.",
      ],
      ku: [
        "هەر ڕۆژ دەمەکێ کورت بێ مۆبایل دگەل خێزانێ یان هەڤالەکێ باوەرپێکری باخڤە.",
        "د دەمێ ئاخفتنێن گران دا ب ئارامی بێژە: 'ئەز فشاردارم، چەند خولەکان پێتڤی ب ئارامیێ مە'.",
        "جهەکێ ئارام د مالێ دا بۆ بێهنڤەدانێ ئامادە بکە.",
        "ژمارا 80025050 و لیستا PSYCHMAP ل بەر دەستێ خێزانێ بهێلە.",
      ],
    },
    evidence: "Holt-Lunstad et al. (2015), Perspectives on Psychological Science; WHO Family Mental Health.",
  },
  {
    id: "stress_recovery",
    title: { ar: "6. تفريغ التوتر اليومي والروتين الوقائي", en: "6. Daily Stress Recovery Routine", ku: "٦. ڤالاکرنا فشارا ڕۆژانە و ڕۆتین" },
    summary: {
      ar: "الوقاية الحقيقية تحدث يومياً قبل أن تتراكم الضغوط وتتحول إلى احتراق أو نوبات قلق.",
      en: "Real prevention happens daily—discharging stress before it snowballs into burnout or crisis.",
      ku: "خۆپاراستنا ڕاستەقینە هەر ڕۆژ رووددەت بەری فشار کۆم ببن و ببنە ماندیبوونا دژوار.",
    },
    actions: {
      ar: [
        "مارس 5 دقائق يومياً من التنهد الفسيولوجي (شهيقان بالأنف + زفير طويل من الفم).",
        "خصّص «وقت قلق» محدد (15 دقيقة عصراً) لتدوين ما يقلقك بدل حمله إلى السرير.",
        "اكتب في المساء إنجازاً صغيراً واحداً وأمراً واحداً تشعر بالامتنان له.",
        "افحص نفسك دورياً كل أسبوعين باستخدام مقاييس PHQ-9 / GAD-7 / WHO-5 التعليمية.",
      ],
      en: [
        "Practice 5 minutes daily of physiological sighs (double inhale + long exhale).",
        "Schedule a 15-minute afternoon ‘worry window’ instead of taking worries to bed.",
        "Write one small win and one gratitude item each evening.",
        "Check in every two weeks using educational scales (PHQ-9 / GAD-7 / WHO-5).",
      ],
      ku: [
        "ڕۆژانە ٥ خولەکان هەناسەدانا دوو جاران بکە.",
        "١٥ خولەکان ئێڤاری تەرخان بکە بۆ نڤیسینا خەمان، نە ب بەردەوامی د تەختێ خەوێ دا.",
        "ئێڤاران دەستکەفتەکێ بچویک و سوپاسیەکێ بنڤیسە.",
        "هەر دوو حەفتیان جارەکێ خۆ ب پیڤەرێن فێربوونێ بپێڤە.",
      ],
    },
    evidence: "Balban et al. (2023), Cell Reports Medicine (Stanford); NIMH Stress Prevention.",
  },
];

export const DAILY_HOME_HABITS: PreventionHabit[] = [
  { id: "h_light", pillarId: "sleep", label: { ar: "ضوء نهار صباحي (10–20 دقيقة)", en: "Morning daylight (10–20 min)", ku: "ڕۆناهیا هەتاڤا سپێدێ (١٠–٢٠ خ)" } },
  { id: "h_sleep", pillarId: "sleep", label: { ar: "موعد نوم ثابت وبلا شاشات قبل النوم", en: "Consistent bedtime & screen-free wind-down", ku: "دەمێ خەوێ یێ جێگیر بێ شاشە" } },
  { id: "h_water", pillarId: "nutrition", label: { ar: "شرب الماء ووجبات متوازنة", en: "Hydration & balanced meals", ku: "ڤەخارنا ئاڤێ و خارنا هەڤسەنگ" } },
  { id: "h_move", pillarId: "movement", label: { ar: "مشي أو حركة (20–30 دقيقة)", en: "Walk or movement (20–30 min)", ku: "پیاسە یان وەرزش (٢٠–٣٠ خ)" } },
  { id: "h_breath", pillarId: "stress_recovery", label: { ar: "تمرين تنفس هادئ (5 دقائق)", en: "Paced breathing reset (5 min)", ku: "ڕاهێنانا هەناسێ (٥ خولەک)" } },
  { id: "h_connect", pillarId: "home_safety", label: { ar: "تواصل دافئ مع الأسرة أو صديق", en: "Warm check-in with family/friend", ku: "ئاخفتنا گەرم دگەل خێزان یان هەڤال" } },
  { id: "h_digital", pillarId: "digital", label: { ar: "تقليل التصفح العشوائي وإشعارات الهاتف", en: "Screen & notification boundaries", ku: "کێمکرنا بکارئینانا مۆبایلێ" } },
  { id: "h_reflect", pillarId: "stress_recovery", label: { ar: "تدوين إنجاز صغير أو امتنان مسائي", en: "Evening small win or gratitude note", ku: "نڤیسینا سوپاسیەکێ ئێڤاران" } },
];

import { LocalizedText } from "../contexts/LanguageContext";

export interface ModernTechnique {
  id: string;
  acronym: string;
  modality: LocalizedText;
  title: LocalizedText;
  targets: LocalizedText;
  mechanism: LocalizedText;
  steps: { ar: string[]; en: string[]; ku: string[] };
  reference: string;
}

export const MODERN_TECHNIQUES: ModernTechnique[] = [
  {
    id: "tipp",
    acronym: "TIPP",
    modality: { ar: "العلاج السلوكي الجدلي (DBT)", en: "DBT Crisis Skills", ku: "شارەزاییێن DBT" },
    title: { ar: "مهارات TIPP لخفض التوتر الحاد خلال دقائق", en: "TIPP Skills for Rapid Emotional Down-Regulation", ku: "تەکنیکێن TIPP بۆ ئارامکرنا بلەز" },
    targets: { ar: "نوبات الهلع، الغضب الشديد، الشخصية الحدية (BPD)، الضيق الحاد", en: "Panic spikes, intense anger, BPD crises, acute distress", ku: "نۆبەتێن پانیکێ، تۆڕەبوونا دژوار، تەنگاڤیا ناگهانی" },
    mechanism: {
      ar: "تُفعّل المنعكس الغوصي الثديي عبر الماء البارد لإبطاء ضربات القلب سريعاً عبر العصب الحائر.",
      en: "Cold facial immersion triggers the mammalian dive reflex, rapidly slowing heart rate via vagal activation.",
      ku: "ئاڤا سار ل سەر دێمی لێدانا دلی بلەز هێدی دکەت ب ڕێکا دەمارێ ڤاگۆس.",
    },
    steps: {
      ar: [
        "T — الحرارة: اغسل وجهك بماء بارد أو ضع كمادة باردة على الخدين والجبهة لـ 30 ثانية (مع استشارة الطبيب لمن لديه مشاكل قلبية).",
        "I — حركة مكثفة قصيرة: 2–3 دقائق مشي سريع أو تمارين إحماء لتفريغ الأدرينالين.",
        "P — تنفس منظّم: اجعل الزفير أطول من الشهيق (مثل 4 شهيق / 6–8 زفير).",
        "P — استرخاء عضلي مقترن: شدّ عضلة مع الشهيق وأرخها تماماً مع الزفير.",
      ],
      en: [
        "T — Temperature: Splash cold water or apply a cool pack to cheeks/forehead for 30s (caution if cardiac conditions apply).",
        "I — Intense brief movement: 2–3 minutes of brisk steps or jumping jacks to burn adrenaline.",
        "P — Paced breathing: Exhale longer than you inhale (e.g., 4 in / 6–8 out).",
        "P — Paired muscle relaxation: Gently tense on inhale, completely release on exhale.",
      ],
      ku: [
        "T — سەرما: دێمێ خۆ ب ئاڤا سار بشۆ بۆ ٣٠ چرکان (ئەگەر ئاریشەیا دلی نەبیت).",
        "I — لڤینا بلەز: ٢–٣ خولەکان لڤینا چالاک بکە بۆ ڤالاکرنا ئەدرینالینێ.",
        "P — هەناسەدانا ڕێکخستی: دەرئێخستنا هەناسێ درێژتر بکە ژ کێشانێ.",
        "P — ئارامکرنا ماسولکان: دگەل هەناسێ گرژ بکە و دگەل دەرئێخستنێ بەردە.",
      ],
    },
    reference: "Linehan, M. M. (2015). DBT Skills Training Manual (2nd ed.). Guilford Press.",
  },
  {
    id: "stop",
    acronym: "STOP",
    modality: { ar: "العلاج السلوكي الجدلي (DBT)", en: "DBT Impulse Control", ku: "کۆنترۆلا ڕەفتارێ (DBT)" },
    title: { ar: "مهارة STOP لمنع ردود الفعل الاندفاعية", en: "STOP Skill Against Impulsive Reactions", ku: "شارەزاییا STOP بۆ ڕاگرتنا کارڤەدانێن ب پەلە" },
    targets: { ar: "الاندفاع، نوبات الغضب، ADHD، الخلافات الأسرية", en: "Impulsivity, anger surges, ADHD, interpersonal conflict", ku: "بریارێن ب پەلە، تۆڕەبوون، ADHD" },
    mechanism: {
      ar: "تُنشّط فاصل زمني قصير يعيد تشغيل القشرة الجبهية المسؤولة عن القرار الواعي بدل رد الفعل التلقائي.",
      en: "Inserts a brief pause allowing prefrontal executive control to override automatic amygdala reactions.",
      ku: "ڕاوەستانەکا کورت دروست دکەت دا پێشیا مێشکی بریارەکا هۆشیارانە بدەت.",
    },
    steps: {
      ar: [
        "S — توقف تماماً ولا تتصرف أو ترد الآن.",
        "T — تراجع خطوة للوراء وخُذ نفساً بطيئاً عميقاً.",
        "O — لاحظ داخلك وخارجك: ما أفكاري؟ ما إحساس جسدي؟ وما الحقائق فقط؟",
        "P — امضِ بحكمة: اختر التصرف الذي يناسب قيمك ولا تندم عليه بعد ساعة.",
      ],
      en: [
        "S — Stop immediately; do not react or send that message.",
        "T — Take a step back and slow down with one deep exhale.",
        "O — Observe thoughts, body tension, and objective facts without judgment.",
        "P — Proceed mindfully with an action aligned with your values.",
      ],
      ku: [
        "S — ب تەمامی ڕاوەستە و چ بەرسڤێن ب پەلە نەدە.",
        "T — پێنگاڤەکێ بەرەڤ پاش بچە و هەناسەکا کویر بکێشە.",
        "O — تەماشە بکە: هزر و هەستێن من چ نە و ڕاستی چ یە؟",
        "P — ب حیکمەت بەردەوام بە ل دویف بەهایێن خۆ.",
      ],
    },
    reference: "Linehan, M. M. (2015). DBT Skills Training Manual.",
  },
  {
    id: "ba",
    acronym: "BA",
    modality: { ar: "التفعيل السلوكي (Behavioral Activation)", en: "Behavioral Activation", ku: "چالاککرنا ڕەفتاری" },
    title: { ar: "قاعدة الخطوة الدقيقة لكسر شلل الاكتئاب والمماطلة", en: "Micro-Step Action to Break Depression & Inertia", ku: "یاسایا پێنگاڤا بچویک دژی خەمۆکی و دواخستنێ" },
    targets: { ar: "الاكتئاب، عسر المزاج، المماطلة الشديدة، فقدان الدافعية", en: "Depression, dysthymia, procrastination, low drive", ku: "خەمۆکی، دواخستنا زێدە، کێمیا هاندانێ" },
    mechanism: {
      ar: "يعكس التفعيل السلوكي المعادلة الخاطئة: الفعل الصغير يأتي أولاً فيُنتج الدافعية لاحقاً، لا العكس.",
      en: "Flips the mood-action trap: small doable actions reliably precede and generate motivation.",
      ku: "کریارا بچویک ل دەستپێکێ دهێت و پاشی هاندان و هێزێ دروست دکەت.",
    },
    steps: {
      ar: [
        "اختر مهمة واحدة صغيرة جداً تستغرق 2–5 دقائق فقط (ترتيب المكتب، فتح الكتاب، غسل الوجه).",
        "أنجزها دون انتظار «الشعور بالرغبة» أو الحماس.",
        "سجّل تغيّر مزاجك قبل وبعد المهمة من 0 إلى 10.",
        "كرّر بخطوة صغيرة ثانية فقط إذا توفرت لديك طاقة.",
      ],
      en: [
        "Pick one tiny 2–5 minute action (open the book, tidy a desk corner, wash your face).",
        "Complete it without waiting for motivation to arrive.",
        "Rate mood/energy before and after from 0–10.",
        "Stop or take one more micro-step depending on actual capacity.",
      ],
      ku: [
        "کارەکێ گەلەک بچویک هەلبژێرە کو ب تنێ ٢–٥ خولەکان ببات.",
        "ئەنجام بدە بێی چاڤەرێکرنا حەز و هاندانێ.",
        "مەزاجێ خۆ بەری و پشتی کارێ بچویک ژ ٠ هەتا ١٠ بنرخینە.",
        "ئەگەر هێز هەبوو، پێنگاڤەکا بچویک یا دی هاڤێژە.",
      ],
    },
    reference: "Martell, C. R., Dimidjian, S., & Herman-Dunn, R. (2021). Behavioral Activation for Depression.",
  },
  {
    id: "urge_surfing",
    acronym: "SURF",
    modality: { ar: "الوقاية من الانتكاس واليقظة (MBRP)", en: "Mindfulness / MBRP", ku: "هۆشیاری و ڕێگرتن" },
    title: { ar: "تقنية «ركوب الموجة» لتجاوز الرغبات القهرية", en: "Urge Surfing for Compulsive Cravings & Habits", ku: "تەکنیکا سواربوونا پێلا حەزێ" },
    targets: { ar: "الوسواس، نتف الشعر، الأكل العاطفي، الإدمان الرقمي أو السلوكي", en: "BFRBs, binge urges, gaming/phone cravings, substance recovery", ku: "وەسواس، خارنا هەستی، ئالودەبوونا مۆبایل و یاریان" },
    mechanism: {
      ar: "ترتفع الرغبة القهرية كالموجة وتبلغ ذروتها ثم تنخفض طبيعياً خلال 10–20 دقيقة إذا لم تُعزَّز بالفعل.",
      en: "Cravings peak and naturally subside like a wave within ~10–20 minutes when observed without fighting or yielding.",
      ku: "حەزا دژوار وەکی پێلەکێ بلند دبیت و پشتی ١٠–٢٠ خولەکان ب سروشتی نزم دبیت.",
    },
    steps: {
      ar: [
        "لاحظ الرغبة بمجرد ظهورها وحدّد مكانها في جسدك (صدر، يدين، معدة).",
        "تخيّلها موجة ترتفع بهدوء وتنزل، دون أن تُجبر نفسك على مقاومتها بعنف.",
        "استخدم التنفس البطيء وذكّر نفسك: «هذه موجة مؤقتة وسأنتظر 10 دقائق قبل أي قرار».",
        "بعد انخفاضها، استعد إلى نشاط بديل بسيط ومهدئ.",
      ],
      en: [
        "Notice the urge early and locate its exact bodily sensation.",
        "Picture it as a temporary wave rising and cresting without battling it.",
        "Stay with slow breathing for 10 minutes before making any choice.",
        "Transition into a calm, competing activity once intensity falls.",
      ],
      ku: [
        "دەستبجێ هەست ب حەزێ بکە و جهێ وێ د لەشێ خۆ دا دیار بکە.",
        "وەکی پێلەکا دەریایی ببینە کو بلند دبیت و پاشی دادکەڤیت.",
        "١٠ خولەکان ب هەناسەدانا ئارام چاڤەرێ بکە.",
        "پشتی نزمبوونێ کارەکێ جێگر یێ ئارام ئەنجام بدە.",
      ],
    },
    reference: "Marlatt, G. A. & Donovan, D. M. (2005). Relapse Prevention. Guilford Press.",
  },
  {
    id: "erp_guide",
    acronym: "ERP",
    modality: { ar: "المعيار الذهبي للوسواس والرهاب", en: "ERP (Gold Standard)", ku: "ERP (پێڤەرێ زێرین بۆ وەسواسێ)" },
    title: { ar: "مبدأ التعرض ومنع الاستجابة (ERP — بإشراف مختص للحالات المتوسطة والشديدة)", en: "Exposure & Response Prevention Principles (ERP)", ku: "بنەمایێ بەرەنگاربوون و رێگری ل ریتوالان (ERP)" },
    targets: { ar: "الوسواس القهري (OCD)، القلق الاجتماعي، الرهاب المحدد، تشوه صورة الجسد", en: "OCD, phobias, social anxiety, BDD", ku: "وەسواس (OCD)، فۆبیا، دوودلیا جڤاکی" },
    mechanism: {
      ar: "الامتناع المؤقت عن الطقس التطميني يكسر حلقة الوسواس ويعلّم الدماغ أن القلق ينخفض تلقائياً دون طقوس.",
      en: "Withholding rituals breaks negative reinforcement, letting the brain learn distress falls naturally.",
      ku: "ڕاگرتنا ریتوالان بازنێ وەسواسێ دشکێنیت و مێشک فێر دبیت کو ترس ب خۆ دادکەڤیت.",
    },
    steps: {
      ar: [
        "أنشئ سلّماً متدرجاً للمواقف المثيرة للقلق من الأسهل (2/10) إلى الأصعب.",
        "تعرّض لأسهل موقف وأخّر الفعل القهري (مثل التحقق أو الغسل المتكرر) لدقيقتين ثم زد تدريجياً.",
        "راقب انخفاض القلق تلقائياً مع مرور الوقت دون طلب طمأنينة إضافية.",
        "ملاحظة: في الوسواس الشديد أو الصدمات، يُطبَّق ERP دائماً مع أخصائي نفسي مرخّص.",
      ],
      en: [
        "Build a gentle fear ladder from mildest (2/10) to hardest triggers.",
        "Face a mild cue and delay the compulsive ritual (checking, reassurance) briefly.",
        "Observe anxiety naturally habituating without safety behaviors.",
        "Note: For moderate/severe OCD or trauma, always practice ERP with a trained clinician.",
      ],
      ku: [
        "پێپلیکانەکا هێدی هێدی ژ سڤکترین (٢/١٠) بۆ گرانترین چێکە.",
        "خۆ بدە بەر ئێکەم هێما و کارێ دووبارە بۆ چەند خولەکان پاش بێخە.",
        "ببینە چاوا دوودلی ب خۆ کێم دبیت بێی ریتوالان.",
        "تێبینی: بۆ حالەتێن دژوار ERP دڤێت دگەل پسپۆرێ دەروونی بیت.",
      ],
    },
    reference: "Foa, E. B., Yadin, E., & Lichner, T. K. (2012). Exposure and Response (Ritual) Prevention for OCD.",
  },
  {
    id: "pmr",
    acronym: "PMR",
    modality: { ar: "الاسترخاء العضلي السريري (Jacobson)", en: "Clinical Relaxation", ku: "ئارامکرنا ماسولکان" },
    title: { ar: "الاسترخاء العضلي التدريجي (PMR)", en: "Progressive Muscle Relaxation (PMR)", ku: "ئارامکرنا هێدی هێدی یا ماسولکان" },
    targets: { ar: "التوتر الجسدي، الأرق، الصداع التوتري، القلق العام (GAD)", en: "Somatic tension, insomnia, tension headaches, GAD", ku: "گرژبوونا ماسولکان، بێ خەوی، سەرئێشا فشارێ" },
    mechanism: {
      ar: "التناوب المتعمد بين شد مجموعة عضلية 5 ثوانٍ وإرخائها 15 ثانية يرفع وعي الجسم بالفرق بين التوتر والاسترخاء.",
      en: "Deliberate 5s tension followed by 15s release sharpens body awareness and lowers baseline muscle tone.",
      ku: "گرژکرن بۆ ٥ چرکان و بەردان بۆ ١٥ چرکان جوداهیا گرژی و ئارامیێ نیشانی مێشکی ددەت.",
    },
    steps: {
      ar: [
        "ابدأ بشد عضلات القدمين والساقين بلطف لـ 5 ثوانٍ، ثم أرخها تماماً لـ 15 ثانية.",
        "انتقل للبطن ثم قبضتي اليدين والذراعين (شد 5 ثوانٍ، إرخاء 15 ثانية).",
        "شد الكتفين نحو الأذنين ثم أسقطهما بثقل كامل مع زفير طويل.",
        "اختم بشد الجبهة والفك بلطف ثم إرخائهما قبل النوم مباشرة.",
      ],
      en: [
        "Gently tense feet and calves for 5 seconds, then release completely for 15 seconds.",
        "Move upward through core, hands, and forearms using the same 5s/15s rhythm.",
        "Lift shoulders toward ears, then drop them completely on a slow exhale.",
        "Finish with forehead and jaw—especially helpful before sleep.",
      ],
      ku: [
        "پێ و چۆکان ب نەرمی بۆ ٥ چرکان گرژ بکە و ١٥ چرکان بەردە.",
        "بەرەڤ سەرڤە بچە: زک، دەست و بازک هەمان ریتم.",
        "ملان بەرەڤ گوهان بلند بکە و دگەل دەرئێخستنا هەناسێ بەردە.",
        "ل دوماهیێ ئەنیشک و چەنەگە ئارام بکە بەری نڤستنێ.",
      ],
    },
    reference: "Jacobson, E. (1938). Progressive Relaxation. University of Chicago Press.",
  },
  {
    id: "worry_time",
    acronym: "WT",
    modality: { ar: "العلاج المعرفي للقلق (Borkovec)", en: "CBT Worry Control", ku: "ڕێکخستنا دەمێ دوودلیێ" },
    title: { ar: "تقنية «وقت القلق المجدول» لكسر الاجترار الليلي", en: "Scheduled ‘Worry Time’ to Halt Nighttime Rumination", ku: "تەکنیکا «دەمێ دیارکری بۆ دوودلیێ»" },
    targets: { ar: "اضطراب القلق العام (GAD)، الأرق الناتج عن التفكير، الاجترار الفكري", en: "GAD, racing thoughts at bedtime, chronic rumination", ku: "دوودلیا گشتی (GAD)، هزرێن شەڤێ، دووبارەکرنا هزران" },
    mechanism: {
      ar: "حصر القلق في نافذة زمنية يومية محددة يمنحه مساحة آمنة ويُضعف سيطرته على ساعات النوم والدراسة.",
      en: "Containing worry to one predictable slot weakens intrusive rumination across sleep and focus hours.",
      ku: "قەیدکرنا دوودلیێ د ١٥ خولەکێن دیارکری دا شەڤ و خواندنا تە ئازاد دکەت.",
    },
    steps: {
      ar: [
        "حدد موعداً يومياً ثابتاً (مثلاً 5:00–5:15 عصراً، وليس قبل النوم).",
        "عندما تظهر فكرة قلقة خارج الموعد، دوّنها بكلمة واحدة وأخبر نفسك: «سأفكر بها الساعة 5».",
        "في الموعد المحدد، فرّز القائمة إلى: «أستطيع التصرف فيه الآن» و«خارج سيطرتي حالياً».",
        "بعد مرور 15 دقيقة أغلق الدفتر وانتقل لنشاط حركي أو اجتماعي بسيط.",
      ],
      en: [
        "Pick one daily 15-minute slot (e.g., 5:00 PM—never right before bed).",
        "When worries pop up earlier or at night, jot a keyword and postpone them to 5:00 PM.",
        "During your slot, sort notes into ‘actionable step’ vs. ‘outside my control’.",
        "Close the notebook strictly at 15 minutes and shift to movement or connection.",
      ],
      ku: [
        "١٥ خولەکێن جێگیر ڕۆژانە دانە (نموونە ٥ ئێڤاری، نە بەری نڤستنێ).",
        "هەر دەمێ هزرا دودل هات، ب پەیڤەکێ بنڤیسە و بێژە: 'دەمژمێر ٥ دێ هزر تێدا کەم'.",
        "د دەمێ دیارکری دا جودا بکە: 'تشتێ دشێم چارەسەر بکەم' و 'تشتێ د دەرڤەی شیانا من دایە'.",
        "پشتی ١٥ خولەکان دەفتەرێ بگرە و بچە سەر چالاکیەکا دی.",
      ],
    },
    reference: "Borkovec, T. D. et al. (1983). Stimulus control treatment of worry.",
  },
];

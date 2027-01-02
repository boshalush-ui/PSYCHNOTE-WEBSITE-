import { DisorderCategoryData, DisorderDetail } from "./disordersData";

// Additional evidence-based DSM-5-TR / ICD-11 disorders added to original categories
// and 4 new categories — expanding PSYCHNOTE from 6/16 to 10 categories & 35 topics.

export const EXTRA_DISORDERS_FOR_EXISTING_CATEGORIES: Record<string, DisorderDetail[]> = {
  anxiety: [
    {
      id: "agoraphobia",
      name: { ar: "رهاب الساح (Agoraphobia)", en: "Agoraphobia", ku: "ترسا جهێن ڤەکری و قەرەبالغ (ئەگۆرافۆبیا)" },
      definition: {
        ar: "خوف شديد من الأماكن المفتوحة أو المغلقة أو المواصلات أو الزحام بسبب خشية صعوبة الهروب أو طلب المساعدة عند ظهور أعراض هلع.",
        en: "Marked fear of open/enclosed spaces, public transit, or crowds due to fears that escape or help might be difficult.",
        ku: "ترسا دژوار ژ جهێن ڤەکری، گرتی، یان قەرەبالغ ژ ترسا نەبوونا هاریکاریێ د دەمێ تەنگاڤیێ دا.",
      },
      symptoms: {
        ar: ["تجنب المواصلات العامة أو الأسواق المزدحمة", "الخشية من الخروج من المنزل دون مرافق", "نوبات قلق أو دوخة في الصفوف الطويلة", "انحصار تدريجي في نطاق الحركة اليومية"],
        en: ["Avoiding public transit or crowded markets", "Reliance on a trusted companion to leave home", "Panic cues in queues or enclosed venues", "Shrinking daily comfort zone"],
        ku: ["دوورکەفتن ژ بازار و ترۆمبێلێن گشتی", "ترس ژ دەرکەفتنێ بێی هەڤال", "دوودلی د ڕێزێن درێژ دا", "کێمبوونا جهێن ئارام"],
      },
      factors: {
        ar: ["تاريخ سابق من نوبات الهلع", "حساسية عالية للإشارات الجسدية", "التجنب المتكرر الذي يعزز الخوف"],
        en: ["Prior panic attacks", "High interoceptive anxiety sensitivity", "Avoidance reinforcing fear loops"],
        ku: ["نۆبەتێن پانیکێ یێن بەرێ", "هەستیاریا زێدە بۆ نیشانێن لەشی", "دوورکەفتن کو ترسێ مەزنتر دکەت"],
      },
      scientificExplanation: {
        ar: "يرتبط التجنب المكاني بالتعلم الشرطي السلبي الذي يمنع الدماغ من اختبار أمان تلك الأماكن فعلياً.",
        en: "Safety behaviors and avoidance prevent corrective learning about safety in feared environments.",
        ku: "دوورکەفتن رێگریێ ل مێشکی دکەت کو فێر ببیت ئەو جهە د ئەمینن.",
      },
      diagnosticNote: {
        ar: "يتطلب استمرار الخوف والتجنب لمدة 6 أشهر على الأقل في موقفين أو أكثر.",
        en: "Assessed when fear/avoidance persists ≥6 months across two or more situations.",
        ku: "دڤێت پتر ژ ٦ هەیڤان د دوو رەوشان یان پتر دا بەردەوام بیت.",
      },
      treatments: {
        ar: ["العلاج المعرفي السلوكي بالتعرض التدريجي داخل البيئة", "تمارين تنظيم التنفس ومواجهة الأحاسيس الجسدية", "دعم دوائي بإشراف طبيب نفسي عند اللزوم"],
        en: ["Graduated in-vivo CBT exposure", "Interoceptive exposure and breathing pacing", "Pharmacotherapy when clinically indicated"],
        ku: ["چارەسەریا CBT و بەرەنگاربوونا هێدی هێدی", "ڕاهێنانێن هەناسێ", "دەرمان ل بن سەرپەرشتیا نۆژداری"],
      },
      whenToSeekHelp: {
        ar: "عندما يمنعك القلق من مغادرة المنزل أو الذهاب للدراسة والعمل.",
        en: "When avoidance keeps you confined or blocks study and work.",
        ku: "دەمێ ترس رێگریێ ل دەرکەفتن، خواندن یان کارێ تە دکەت.",
      },
      references: ["APA (2022). DSM-5-TR.", "WHO (2019). ICD-11."],
    },
    {
      id: "separation_anxiety",
      name: { ar: "اضطراب قلق الانفصال", en: "Separation Anxiety Disorder", ku: "تێکچوونا دوودلیا جودابوونێ" },
      definition: {
        ar: "قلق مفرط وغير مناسب للعمر عند الانفصال عن الأشخاص المرتبط بهم عاطفياً أو خشية تعرضهم لأذى.",
        en: "Developmentally excessive fear or anxiety concerning separation from attachment figures.",
        ku: "دوودلیەکا زێدە و نەگونجای دگەل تەمەنی ل دەمێ جودابوون ژ کەسێن نێزیک.",
      },
      symptoms: {
        ar: ["ضيق شديد عند توقع الانفصال أو السفر", "قلق دائم من فقدان أحد الأحباء أو تعرضه لحادث", "صعوبة النوم بعيداً عن المنزل أو الأسرة", "أعراض جسدية كالغثيان أو الصداع عند الوداع"],
        en: ["Acute distress anticipating separation", "Persistent worry about harm to loved ones", "Difficulty sleeping away from home", "Headaches or nausea during departures"],
        ku: ["تەنگاڤیا دژوار ل دەمێ جودابوونێ", "دوودلیا بەردەوام ژ زیانگەهشتنا ب خۆشتڤیان", "زەحمەتی د نڤستنێ دویر ژ مالێ", "سەرئێشی ل دەمێ خاترخاستنێ"],
      },
      factors: {
        ar: ["تجارب فقدان أو مرض مفاجئ في الأسرة", "مزاج متوتر أو أنماط تعلق قلقة", "انتقالات حياتية كبرى مثل تغيير المدينة أو الجامعة"],
        en: ["Sudden loss or illness in the family", "Inhibited temperament and anxious attachment", "Major life transitions"],
        ku: ["ژدەستدانا ناگهانی یان نەخۆشی د خێزانێ دا", "شێوازێ پەیوەندیا دودل", "گوهۆڕینێن مەزن یێن ژیانێ"],
      },
      scientificExplanation: {
        ar: "تُفعَّل دوائر التعلق والإنذار بشكل مفرط عند غياب إشارات الأمان الاجتماعية القريبة.",
        en: "Attachment threat-detection systems remain hyper-activated in the absence of proximity cues.",
        ku: "سیستەمێ هۆشیاریا جودابوونێ د مێشکی دا زێدە چالاک دبیت.",
      },
      diagnosticNote: {
        ar: "قد يصيب الأطفال والمراهقين والبالغين أيضاً ويُقيَّم حسب المدة والأثر الوظيفي.",
        en: "Occurs in children, teens, and adults; evaluated by duration and impairment.",
        ku: "دشێت زارۆک و مەزنان ژی بگریت و ل سەر بنەمایێ دەم و کارتێکرنێ دهێتە هەلسەنگاندن.",
      },
      treatments: {
        ar: ["العلاج المعرفي السلوكي وبناء الثقة التدريجي", "إرشاد أسري لتعزيز الاستقلالية الآمنة", "تدريب مهارات التهدئة الذاتية"],
        en: ["CBT with gradual separation steps", "Family guidance supporting safe autonomy", "Self-soothing and grounding skills"],
        ku: ["چارەسەریا CBT و ڕاهێنانا هێدی هێدی", "ڕێنمایێن خێزانی بۆ سەربەخۆیا ئەمین", "تەکنیکێن ئارامکرنا خۆی"],
      },
      whenToSeekHelp: {
        ar: "إذا أعاق القلق حضور المدرسة أو الجامعة أو الحياة اليومية المستقلة.",
        en: "When distress prevents attending class, work, or independent routines.",
        ku: "ئەگەر دوودلی رێگریێ ل خواندن، کار یان ژیانا سەربەخۆ بکەت.",
      },
      references: ["APA (2022). DSM-5-TR.", "Silove, D. et al. (2015). Adult separation anxiety."],
    },
  ],
  mood: [
    {
      id: "dysthymia",
      name: { ar: "الاضطراب الاكتئابي المستمر (عسر المزاج)", en: "Persistent Depressive Disorder (Dysthymia)", ku: "خەمۆکیا بەردەوام (دایسیمیا)" },
      definition: {
        ar: "مزاج مكتئب أخف حدة من الاكتئاب الشديد أحياناً، لكنه مزمن ويستمر لمدة عامين على الأقل لدى البالغين (أو عام لدى اليافعين).",
        en: "A chronic, lower-grade depressed mood persisting most days for at least 2 years in adults (1 year in youth).",
        ku: "مەزاجەکێ خەمۆک یێ بەردەوام بۆ دەمێ دوو سالان یان پتر ل دەف مەزنان.",
      },
      symptoms: {
        ar: ["شعور مزمن بالحزن أو الفراغ أو عدم الرضا", "انخفاض الطاقة وتقدير الذات", "صعوبة التركيز واتخاذ القرارات", "شعور مستمر باليأس رغم أداء المهام الأساسية"],
        en: ["Chronic low mood or emptiness", "Low energy and diminished self-esteem", "Difficulty concentrating or deciding", "Persistent quiet hopelessness"],
        ku: ["هەستکرنا بەردەوام ب خەم یان ڤالاییێ", "کێمبوونا هێز و باوەریبخۆبوونێ", "زەحمەتی د تەرکیز و بریاردانێ دا", "بێ هیڤیا بەردەوام"],
      },
      factors: {
        ar: ["ضغوط مزمنة غير معالجة", "الاستعداد الوراثي لاضطرابات المزاج", "عزلة اجتماعية طويلة الأمد"],
        en: ["Unresolved chronic stress", "Genetic mood vulnerability", "Prolonged social isolation"],
        ku: ["فشارێن درێژخایەن", "فاکتەرێن بۆماوەیی", "دوورکەفتنا جڤاکی یا درێژ"],
      },
      scientificExplanation: {
        ar: "يتداخل معه ضعف طويل الأمد في مرونة نظام المكافأة والتنظيم المزاجي وتوازن النوم والالتهاب.",
        en: "Linked to sustained dampening of reward circuitry, HPA stress balance, and sleep architecture.",
        ku: "گرێدایە ب لاوازیا بەردەوام یا تۆرێن خەلات و ڕێکخستنا مەزاجی د مێشکی دا.",
      },
      diagnosticNote: {
        ar: "غالباً يُظن أنه «طبع شخصية»، لذلك يساهم التقييم المختص في الكشف المبكر وعلاجه بفعالية.",
        en: "Often mistaken for personality baseline; clinical recognition unlocks effective care.",
        ku: "گەلەک جاران خەلک هزر دکەن سروشتێ وانە؛ هەلسەنگاندنا پسپۆری چارەسەریێ ئاسان دکەت.",
      },
      treatments: {
        ar: ["العلاج النفسي المركز على التحليل السلوكي (CBASP) أو CBT", "التفعيل السلوكي وتنظيم الروتين اليومي", "مضادات الاكتئاب بإشراف طبيب نفسي عند اللزوم"],
        en: ["CBASP or structured CBT", "Behavioral activation and circadian routine", "Antidepressant support under psychiatric care"],
        ku: ["چارەسەریا CBASP یان CBT", "چالاککرنا ڕەفتاری و ڕۆتینا ڕۆژانە", "دەرمان ل بن سەرپەرشتیا نۆژداری"],
      },
      whenToSeekHelp: {
        ar: "إذا شعرت بأن مزاجك منخفض منذ شهور طويلة أو سنوات رغم غياب سبب واضح.",
        en: "When low mood feels like your normal backdrop for months or years.",
        ku: "ئەگەر بۆ چەند هەیڤ یان سالان مەزاجێ تە نزم بمینیت.",
      },
      references: ["APA (2022). DSM-5-TR.", "Klein, D. N. & Black, S. R. (2017). Persistent Depressive Disorder."],
    },
    {
      id: "cyclothymia",
      name: { ar: "اضطراب دوروية المزاج", en: "Cyclothymic Disorder", ku: "تێکچوونا گوهۆڕینا بەردەوام یا مەزاجی" },
      definition: {
        ar: "تقلبات مزاجية مزمنة بين ارتفاعات خفيفة (أعراض هوس خفيف جزئية) وهبوطات اكتئابية خفيفة تستمر لمدة عامين على الأقل.",
        en: "Chronic fluctuating mood disturbance with subthreshold hypomanic and depressive periods lasting ≥2 years.",
        ku: "گوهۆڕینێن بەردەوام د ناڤبەرا مەزاجێ بلند یێ سڤک و خەمۆکیا سڤک بۆ دوو سالان یان پتر.",
      },
      symptoms: {
        ar: ["فترات نشاط وحماس وتفاؤل زائد تعقبها فترات فتور", "تقلب مفاجئ يؤثر على استقرار العلاقات أو الدراسة", "عدم بلوغ شدة نوبة الهوس أو الاكتئاب الكامل", "حساسية عالية لتغير النوم والضغط"],
        en: ["Swings between upbeat energy and sluggish low mood", "Unpredictable shifts affecting study or relationships", "Milder than full mania or major depression", "Strong sensitivity to sleep disruption"],
        ku: ["گوهۆڕین د ناڤبەرا چالاکیا زێدە و ماندیبوونێ دا", "کارتێکرن ل سەر سەقامگیریا پەیوەندیان", "سڤکتر ژ نۆبەتێن تەمام", "هەستیاریا بلند بۆ تێکچوونا خەوێ"],
      },
      factors: {
        ar: ["استعداد وراثي ضمن طيف المزاج", "تذبذب الساعة البيولوجية والنوم", "ضغوط بيئية ومزاجية متكررة"],
        en: ["Genetic vulnerability within bipolar spectrum", "Circadian rhythm instability", "Repeated environmental stressors"],
        ku: ["فاکتەرێن بۆماوەیی", "نەسەقامگیریا خەوێ", "فشارێن دووبارە یێن ژیانێ"],
      },
      scientificExplanation: {
        ar: "يعكس عدم استقرار إيقاعي في الدوائر المنظمة للدافعية والنوم والانفعال.",
        en: "Reflects oscillatory instability in motivational, circadian, and emotional regulation networks.",
        ku: "نەسەقامگیریا دەمژمێرا بایۆلۆژی و تۆرێن هەستان نیشان ددەت.",
      },
      diagnosticNote: {
        ar: "يتطلب تتبعاً زمنياً منظماً للمزاج لدى طبيب نفسي لأن الأعراض تتداخل أحياناً مع ضغوط الحياة.",
        en: "Longitudinal mood charting helps clinicians distinguish cyclothymia from everyday stress.",
        ku: "تۆمارکرنا ڕۆژانە یا مەزاجی هاریکاریا نۆژداری دکەت بۆ دەستنیشانکرنێ.",
      },
      treatments: {
        ar: ["تنظيم الإيقاع الاجتماعي والنوم (IPSRT)", "التثقيف النفسي وتطبيق تتبع المزاج اليومي", "متابعة طبية لتقييم الحاجة لعلاج وقائي"],
        en: ["Interpersonal and Social Rhythm Therapy (IPSRT)", "Psychoeducation and daily mood tracking", "Psychiatric follow-up for preventive care"],
        ku: ["ڕێکخستنا ریتما ژیان و خەوێ (IPSRT)", "تۆمارکرنا ڕۆژانە یا مەزاجی", "چاڤدێریا نۆژدارێ دەروونی"],
      },
      whenToSeekHelp: {
        ar: "عندما تتكرر التقلبات المزاجية وتُربك قراراتك أو علاقاتك.",
        en: "When recurring mood swings disrupt relationships or daily consistency.",
        ku: "دەمێ گوهۆڕینێن مەزاجی بریار و پەیوەندیێن تە تێک ددەن.",
      },
      references: ["APA (2022). DSM-5-TR.", "NICE Guidelines: Bipolar Spectrum."],
    },
  ],
  trauma: [
    {
      id: "adjustment_disorder",
      name: { ar: "اضطراب التكيف", en: "Adjustment Disorder", ku: "تێکچوونا گونجاندنێ" },
      definition: {
        ar: "صعوبة انفعالية أو سلوكية تفوق المتوقع تحدث خلال 3 أشهر من ضاغط حياتي واضح مثل الطلاق أو فقدان عمل أو الانتقال أو رسوب.",
        en: "Disproportionate emotional or behavioral distress emerging within 3 months of an identifiable life stressor.",
        ku: "تەنگاڤیا دەروونی یان ڕەفتاری پشتی فشارەکا ژیانێ (وەکی ژدەستدانا کار، جودابوون یان گوهۆڕینا جهی).",
      },
      symptoms: {
        ar: ["حزن أو قلق واضح بعد تغير حياتي كبير", "صعوبة التخطيط أو التركيز في المهام اليومية", "شعور بالعجز أو الإرهاق العاطفي", "تراجع الأداء الدراسي أو المهني مؤقتاً"],
        en: ["Marked sadness or anxiety after a life change", "Trouble planning or concentrating", "Feeling overwhelmed or depleted", "Temporary dip in work or academic function"],
        ku: ["خەم یان دوودلیا دیار پشتی گوهۆڕینێن ژیانێ", "زەحمەتی د تەرکیزکرنێ دا", "هەستکرن ب بێ هێزیێ", "کێمبوونا دەمکی یا شیانان"],
      },
      factors: {
        ar: ["حدة التغير الحياتي وتوقيته", "نقص شبكة الدعم الأسري أو الاجتماعي", "تجارب سابقة من الضغط المزمن"],
        en: ["Intensity of the stressor", "Limited social/family support", "Prior cumulative stress"],
        ku: ["دژواریا روودانێ", "کێمبوونا پشتەڤانیا جڤاکی", "فشارێن بەرێ"],
      },
      scientificExplanation: {
        ar: "يتجاوز عبء الحدث مؤقتاً قدرة آليات التكيف الحالية، مما يُفعّل استجابة ضغط ممتدة قابلة للعكس.",
        en: "Situational demands temporarily exceed coping capacity, creating a reversible stress reaction.",
        ku: "بارێ روودانێ ب شێوەکێ دەمکی ژ شیانێن گونجاندنا نوکە پتر دبیت.",
      },
      diagnosticNote: {
        ar: "غالباً تتحسن الأعراض خلال 6 أشهر بعد زوال الضاغط أو اكتساب مهارات تكيف جديدة.",
        en: "Symptoms typically resolve within 6 months after the stressor ends or adaptation improves.",
        ku: "پتریا جاران د ماوێ ٦ هەیڤان دا پشتی فێربوونا گونجاندنێ باش دبیت.",
      },
      treatments: {
        ar: ["العلاج الداعم وحل المشكلات (Problem-Solving Therapy)", "إعادة بناء الروتين وشبكة الدعم الاجتماعي", "تقنيات تنظيم الضغط والوعي الذاتي"],
        en: ["Supportive and problem-solving therapy", "Rebuilding daily structure and support", "Stress-regulation skills"],
        ku: ["چارەسەریا پشتەڤانی و چارەسەرکرنا ئاریشەیان", "دروستکرنا ڕۆتینێ و پشتەڤانیا جڤاکی", "تەکنیکێن ڕێکخستنا فشارێ"],
      },
      whenToSeekHelp: {
        ar: "إذا شعرت أنك عالق في الحزن أو التوتر بعد حدث حياتي صعب.",
        en: "When stress after a life change stays heavy beyond a few weeks.",
        ku: "ئەگەر پشتی روودانەکا ب زەحمەت تۆ چەند حەفتیان بێ چارە بمینی.",
      },
      references: ["WHO (2019). ICD-11.", "APA (2022). DSM-5-TR."],
    },
    {
      id: "prolonged_grief",
      name: { ar: "اضطراب الحزن المطوّل", en: "Prolonged Grief Disorder", ku: "تێکچوونا خەما درێژخایەن" },
      definition: {
        ar: "حزن شديد ومستمر بعد فقدان شخص عزيز يتجاوز التوقعات الثقافية والزمنية (12 شهراً فأكثر للبالغين) ويعطل الحياة اليومية.",
        en: "Intense, persistent grief after bereavement lasting ≥12 months in adults and impairing daily functioning.",
        ku: "خەمەکا دژوار و بەردەوام پشتی ژدەستدانا کەسەکێ خۆشتڤی کو پتر ژ سالەکێ ڤەدکێشیت و ژیانێ تێک ددەت.",
      },
      symptoms: {
        ar: ["شوق مؤلم ومستمر للمتوفى يشغل معظم اليوم", "صعوبة تقبل حقيقة الفقدان", "شعور بأن جزءاً من الهوية قد فُقد", "انسحاب من الحياة الاجتماعية وصعوبة التخطيط للمستقبل"],
        en: ["Persistent intense yearning for the deceased", "Disbelief or inability to accept the loss", "Feeling a part of oneself has died", "Withdrawal and difficulty imagining the future"],
        ku: ["بێریکرنا ب ئێش و بەردەوام", "نەقەبوولکرنا ڕاستیا ژدەستدانێ", "هەستکرن ب ڤالاییێ د ناسناما خۆ دا", "دوورکەفتن ژ ژیان و پاشەرۆژێ"],
      },
      factors: {
        ar: ["الفقدان المفاجئ أو العنيف", "درجة القرب والاعتماد العاطفي", "ضعف الدعم المجتمعي بعد العزاء"],
        en: ["Sudden or traumatic bereavement", "Close emotional reliance", "Limited post-loss social support"],
        ku: ["ژدەستدانا ناگهانی", "نێزیکبوونا دژوار یا هەستی", "کێمبوونا پشتەڤانیا جڤاکی"],
      },
      scientificExplanation: {
        ar: "يعلق نظام التعلق والذاكرة العاطفية في حلقة بحث عن الشخص المفقود، ما يمنع الانتقال الطبيعي للتكامل.",
        en: "Attachment and reward circuits remain locked in yearning rather than integrating the loss over time.",
        ku: "تۆرێن بیر و هەستان د ناڤ خەمێ دا دمینن و نەشێن ب سروشتی بگونجن.",
      },
      diagnosticNote: {
        ar: "الحزن الطبيعي يختلف من شخص لآخر؛ لا يُعد اضطراباً إلا عند تعطيل الحياة لفترات طويلة.",
        en: "Normal grief varies culturally; disorder criteria focus on chronic severe impairment.",
        ku: "خەما سروشتی جودایە؛ ب تنێ دەمێ ژیانێ بۆ دەمەکێ درێژ رادگریت دبیتە تێکچوون.",
      },
      treatments: {
        ar: ["العلاج المخصص للحزن المطول (PGDT)", "العلاج المعرفي السلوكي المركز على الفقدان", "مجموعات الدعم الآمنة والتضامن الأسري"],
        en: ["Prolonged Grief Disorder Therapy (PGDT)", "Grief-focused CBT", "Structured bereavement support groups"],
        ku: ["چارەسەریا تایبەت بۆ خەما درێژخایەن (PGDT)", "چارەسەریا CBT", "کۆمێن پشتەڤانیا خێزانی و جڤاکی"],
      },
      whenToSeekHelp: {
        ar: "عندما يصبح الألم مستمراً لا يخف بعد مرور شهور طويلة ويمنعك من العودة لحياتك.",
        en: "When grief stays acute and disabling many months after the loss.",
        ku: "دەمێ ئێشا ژدەستدانێ پشتی چەند هەیڤان کێم نەبیت.",
      },
      references: ["APA (2022). DSM-5-TR.", "Shear, M. K. et al. (2016). Complicated Grief Treatment."],
    },
  ],
  eating: [
    {
      id: "arfid",
      name: { ar: "اضطراب تجنب أو تقييد تناول الطعام (ARFID)", en: "Avoidant/Restrictive Food Intake Disorder (ARFID)", ku: "تێکچوونا دوورکەفتن ژ خارنێ (ARFID)" },
      definition: {
        ar: "تجنب أو تقييد الطعام بسبب الحساسية لقوامه أو رائحته أو الخوف من الاختناق، دون وجود هاجس حول الوزن أو شكل الجسم.",
        en: "Persistent food avoidance due to sensory sensitivity, low interest, or fear of choking, without body-image distortion.",
        ku: "دوورکەفتن ژ خارنێ ژ بەر تام یان بێهنێ یان ترسا خەندقینێ، بێی ترس ژ قەلەوبوونێ.",
      },
      symptoms: {
        ar: ["الاعتماد على عدد محدود جداً من الأطعمة", "خوف من التقيؤ أو الاختناق أثناء الأكل", "نقص في العناصر الغذائية أو الوزن", "صعوبة الأكل في التجمعات والمناسبات"],
        en: ["Extremely limited accepted food list", "Fear of choking or vomiting", "Nutritional deficiencies or weight loss", "Avoidance of social meals"],
        ku: ["بکارئینانا هژمارەکا گەلەک کێم یا خارنان", "ترس ژ خەندقین یان رەشانێ", "کێمبوونا ڤیتامین و کێشێ", "شەرم ژ خارنێ دگەل خەلکی"],
      },
      factors: {
        ar: ["فرط الحساسية الحسية للطعم والقوام", "تجربة اختناق سابقة", "اضطراب القلق أو التوحد المرافق أحياناً"],
        en: ["Sensory hypersensitivity", "Prior choking or aversive event", "Co-occurring anxiety or neurodivergence"],
        ku: ["هەستیاریا زێدە بۆ تام و ڕەنگێ خارنێ", "ئەزموونا خەندقینێ یا بەرێ", "دوودلی یان تایبەتمەندیێن گەشەیی"],
      },
      scientificExplanation: {
        ar: "تعمل القشرة الحسية واستجابة الاشمئزاز أو الخوف بشدة أكبر تجاه إشارات الطعام الجديدة.",
        en: "Heightened sensory-insular and threat reactivity drive strong avoidance of unfamiliar foods.",
        ku: "ناڤەندێن هەست و ترسێ د مێشکی دا ب دژواری بەرسڤا خارنێن نوو ددەن.",
      },
      diagnosticNote: {
        ar: "يختلف عن «الانتقائية العادية» لدى الأطفال بآثاره الصحية أو النفسية الواضحة.",
        en: "Differs from ordinary picky eating by real nutritional or psychosocial impact.",
        ku: "جودایە ژ نازداریا خارنێ یا ئاسایی ب کارتێکرنا وێ یا ساخلەمی.",
      },
      treatments: {
        ar: ["العلاج المعرفي السلوكي الخاص بـ ARFID (CBT-AR)", "التعريض الحسي التدريجي للطعام الآمن", "متابعة طبيب وأخصائي تغذية"],
        en: ["CBT for ARFID (CBT-AR)", "Gradual sensory food exposure", "Dietitian and medical oversight"],
        ku: ["چارەسەریا CBT-AR", "تێگەهاندنا هێدی هێدی بۆ خارنێن نوو", "چاڤدێریا نۆژدار و پسپۆرێ خۆراکێ"],
      },
      whenToSeekHelp: {
        ar: "عند ظهور نقص واضح في الوزن أو الفيتامينات أو الخوف الشديد من الأكل.",
        en: "When food avoidance leads to weight loss, deficiencies, or mealtime distress.",
        ku: "دەمێ کێمخوارن ببیتە ئەگەرێ لاوازی یان کێمبوونا ڤیتامینان.",
      },
      references: ["APA (2022). DSM-5-TR.", "Thomas, J. J. & Eddy, K. T. (2019). CBT-AR."],
    },
  ],
  personality: [
    {
      id: "ocpd",
      name: { ar: "اضطراب الشخصية الوسواسية القسرية (OCPD)", en: "Obsessive-Compulsive Personality Disorder (OCPD)", ku: "تێکچوونا کەسایەتیا وەسواسیا ڕێکوپێک (OCPD)" },
      definition: {
        ar: "نمط شخصي ثابت من الانشغال المفرط بالنظام والكمالية والتحكم على حساب المرونة والراحة والعلاقات، وهو يختلف عن OCD.",
        en: "Pervasive preoccupation with orderliness, perfectionism, and control at the expense of flexibility—distinct from OCD.",
        ku: "شێوازەکێ درێژخایەن یێ داخوازا کەمال و کۆنترۆلێ ل سەر حیسابا نەرمی و پەیوەندیان؛ جودایە ژ OCD.",
      },
      symptoms: {
        ar: ["كمالية مفرطة تعيق إنهاء المشاريع", "انشغال بالقواعد والقوائم والتفاصيل الدقيقة", "صعوبة تفويض المهام أو تقبل أخطاء الآخرين", "تقديم العمل المفرط على الراحة والعلاقات"],
        en: ["Perfectionism blocking task completion", "Preoccupation with rules, lists, and minutiae", "Reluctance to delegate tasks", "Chronic overwork sacrificing leisure and relationships"],
        ku: ["داخوازا کەمالێ کو رێگریێ ل تەمامکرنا کاران دکەت", "گرنگیدانا زێدە ب یاسا و لیستان", "نەشیان بۆ دابەشکرنا کاران", "کارکرنا زێدە ل سەر حیسابا ئارامیێ"],
      },
      factors: {
        ar: ["تنشئة تشدد على الصرامة والإنجاز المثالي", "استعداد وراثي لسمات الحذر والانضباط", "خوف ضمني من الفشل أو الفوضى"],
        en: ["Upbringing emphasizing strict standards", "Heritable conscientiousness extremes", "Underlying fear of error or disorder"],
        ku: ["پەروەردەیا توند و داخوازا نمرێن بلند", "فاکتەرێن بۆماوەیی", "ترس ژ خەلەتی و شێواویێ"],
      },
      scientificExplanation: {
        ar: "بخلاف OCD الذي يشعر صاحبه بضيق من الأفكار الدخيلة، يرى المصاب بـ OCPD قواعده غالباً على أنها «الطريقة الصحيحة».",
        en: "Unlike ego-dystonic OCD obsessions, OCPD traits are typically experienced as rational personal standards.",
        ku: "جودایە ژ OCD چونکی خودانێ OCPD پتریا جاران ڕێکێن خۆ ب دروست دبینیت.",
      },
      diagnosticNote: {
        ar: "التنظيم والانضباط إيجابيان؛ الاضطراب يظهر عند الجمود المنهك وإعاقة العلاقات.",
        en: "Conscientiousness is healthy; disorder applies only when rigidity impairs life.",
        ku: "ڕێکوپێکی باشە؛ تێکچوون دەمێ زێدە رەقی ژیانێ تێک ددەت.",
      },
      treatments: {
        ar: ["العلاج المعرفي السلوكي لزيادة المرونة وتقبل الخطأ", "العلاج المخطط (Schema Therapy)", "تمارين التعاطف الذاتي والراحة الواعية"],
        en: ["CBT targeting flexibility and tolerance of imperfection", "Schema Therapy", "Self-compassion and balanced rest practices"],
        ku: ["چارەسەریا CBT بۆ نەرمی و قەبوولکرنا خەلەتیان", "چارەسەریا شێما", "ڕاهێنانێن هەڤسۆزی و بێهنڤەدانێ"],
      },
      whenToSeekHelp: {
        ar: "إذا أدت الكمالية إلى احتراق نفسي أو تأخر دائم أو توتر بالعلاقات.",
        en: "When perfectionism causes burnout, paralysis, or chronic conflict.",
        ku: "دەمێ داخوازا کەمالێ دبیتە ئەگەرێ ماندیبوون و ئاریشەیێن پەیوەندیان.",
      },
      references: ["APA (2022). DSM-5-TR.", "Diedrich, A. & Voderholzer, U. (2015). OCPD Review."],
    },
    {
      id: "avoidant_pd",
      name: { ar: "اضطراب الشخصية التجنبية (AvPD)", en: "Avoidant Personality Disorder (AvPD)", ku: "تێکچوونا کەسایەتیا دوورکەڤتی (AvPD)" },
      definition: {
        ar: "نمط طويل الأمد من الكف الاجتماعي والشعور بالدونية والحساسية الشديدة للنقد رغم الرغبة الحقيقية في تكوين علاقات.",
        en: "Persistent social inhibition, feelings of inadequacy, and hypersensitivity to criticism despite craving connection.",
        ku: "شێوازەکێ درێژخایەن یێ شەرم و دوورکەفتنا جڤاکی و هەستکرن ب کێماسیێ سەرەرای حەزا هەڤالینیێ.",
      },
      symptoms: {
        ar: ["تجنب الأنشطة المهنية أو الاجتماعية خوفاً من الرفض", "خوف مستمر من السخرية أو عدم الكفاءة", "التقليل من قيمة الذات مقارنة بالآخرين", "العزلة رغم الشوق لقرب اجتماعي آمن"],
        en: ["Avoiding work/social settings from fear of rejection", "Deep sensitivity to embarrassment or criticism", "Viewing oneself as socially inferior", "Lonely despite desiring genuine closeness"],
        ku: ["دوورکەفتن ژ کار و چالاکیێن جڤاکی ژ ترسا رەتکرنێ", "هەستیاریا بلند بۆ رەخنێ", "کێمدیتنا خۆ بەرامبەر خەلکی", "تەنهایی سەرەرای حەزا پەیوەندیێ"],
      },
      factors: {
        ar: ["تجارب تنمر أو رفض متكررة في النشأة", "طباع خجولة بيولوجياً", "أفكار جوهرية سلبية عن الذات"],
        en: ["Repeated peer rejection or criticism", "Inhibited early temperament", "Deeply held shame schemas"],
        ku: ["تەنگاڤکرن یان رەتکرنا دووبارە", "سروشتێ شەرمن", "باوەریا نەرێنی ل سەر خۆ"],
      },
      scientificExplanation: {
        ar: "يعزز التجنب الاجتماعي الشعور بالأمان المؤقت لكنه يرسخ الاعتقاد بأن الآخرين رافضون.",
        en: "Avoidance yields brief relief while perpetuating threat expectations about social evaluation.",
        ku: "دوورکەفتن ب شێوەکێ دەمکی ترسێ کێم دکەت لێ د ڕاستیدا دوورکەفتنێ بهێزتر دکەت.",
      },
      diagnosticNote: {
        ar: "يتقاطع مع القلق الاجتماعي لكنه أوسع مدى وأعمق ارتباطاً بصورة الذات.",
        en: "Overlaps with Social Anxiety Disorder but involves broader self-image schemas.",
        ku: "پەیوەندی ب دوودلیا جڤاکی ڤە هەیە لێ کویرتر گرێدای وێنەیێ خۆیە.",
      },
      treatments: {
        ar: ["العلاج المخطط والعلاج المعرفي السلوكي", "التعرض الاجتماعي التدريجي داخل بيئة آمنة", "تطوير مهارات الثقة والتوكيد الذاتي"],
        en: ["Schema Therapy and CBT", "Gradual safe social exposure", "Assertiveness and self-worth building"],
        ku: ["چارەسەریا شێما و CBT", "تێکەلبوونا هێدی هێدی د جهێن ئەمین دا", "گەشەپێدانا باوەریبخۆبوونێ"],
      },
      whenToSeekHelp: {
        ar: "عندما تمنعك مخاوف الرفض من بناء حياة مهنية أو صداقات دافئة.",
        en: "When fear of rejection blocks meaningful relationships or career steps.",
        ku: "دەمێ ترسا رەتکرنێ رێگریێ ل هەڤالینی و پاشەرۆژا تە بکەت.",
      },
      references: ["APA (2022). DSM-5-TR.", "Lampe, L. & Malhi, G. S. (2018). Avoidant Personality Disorder."],
    },
  ],
  attention: [
    {
      id: "autism_spectrum",
      name: { ar: "طيف التوحد (ASD)", en: "Autism Spectrum Condition (ASD)", ku: "تەیفا ئۆتیزمێ (ASD)" },
      definition: {
        ar: "اختلاف نمائي عصبي يشمل أساليب مميزة في التواصل الاجتماعي، والحساسية الحسية، والاهتمامات العميقة والأنماط المتكررة.",
        en: "A neurodevelopmental profile characterized by distinct social communication styles, sensory sensitivities, and focused interests.",
        ku: "جوداهیەکا دەماری-گەشەیی کو شێوازێن تایبەت یێن پەیوەندیا جڤاکی، هەستیاریا هەستان، و حەزێن کویر بخۆڤە دگریت.",
      },
      symptoms: {
        ar: ["صعوبة قراءة الإشارات الاجتماعية غير اللفظية أو النبرة", "حساسية عالية أو منخفضة تجاه الأصوات والأضواء والملمس", "الحاجة للروتين المتوقع وراحة في التكرار", "اهتمامات عميقة ومركزة في مواضيع محددة"],
        en: ["Differences reading nonverbal cues or unspoken norms", "Sensory hyper- or hypo-sensitivity to sound/light/texture", "Strong preference for predictable routines", "Deep, intense focus on special interests"],
        ku: ["جوداهی د تێگەهشتنا ئیشارەتێن جڤاکی دا", "هەستیاریا بلند بۆ دەنگ، ڕۆناهی و دەستلێدانێ", "پێتڤیبوون ب ڕۆتینا دیارکری", "حەزا کویر بۆ بابەتێن تایبەت"],
      },
      factors: {
        ar: ["تأثير وراثي قوي وتباين في تواصل الشبكات العصبية", "ليس له أي علاقة بالتربية السيئة أو اللقاحات", "تفاعل نمائي طبيعي يظهر منذ الطفولة المبكرة"],
        en: ["Strong heritability and neural connectivity diversity", "Scientifically unrelated to parenting or vaccines", "Lifelong neurodevelopmental trait"],
        ku: ["فاکتەرێن بۆماوەیی یێن بهێز", "چ پەیوەندی ب پەروەردەیا خراب یان ڤاکسینان ڤە نینە", "تایبەتمەندیا گەشەیی یا ژ زارۆکینیێ"],
      },
      scientificExplanation: {
        ar: "يُعد التوحد اختلافاً في طريقة معالجة الدماغ للمعلومات الحسية والاجتماعية أكثر من كونه نقصاً.",
        en: "Contemporary neuroscience views autism through neurodiversity—differences in sensory and predictive processing.",
        ku: "زانستێ نوویێ دەماران ئۆتیزمێ وەکی جوداهیەک د وەرگرتنا زانیاریێن هەستی و جڤاکی دا دبینیت.",
      },
      diagnosticNote: {
        ar: "يتطلب تقييماً متخصصاً متعدد التخصصات يراعي نقاط القوة واحتياجات الدعم الفردية.",
        en: "Requires multidisciplinary evaluation focused on strengths and tailored support needs.",
        ku: "پێتڤی ب هەلسەنگاندنا گشتگیر یا تیمێ پسپۆران هەیە.",
      },
      treatments: {
        ar: ["التدخل الداعم المبكر وتعديل البيئة الحسية", "دعم مهارات التواصل والتكيف دون قمع الهوية", "تكييفات دراسية ومهنية واضحة"],
        en: ["Neurodiversity-affirming sensory accommodations", "Communication and daily-living skill support", "Structured educational and workplace adjustments"],
        ku: ["هاریکاریا دەستپێکی و گونجاندنا ژینگەهێ", "پشتەڤانیا پەیوەندی و ژیانا ڕۆژانە", "ڕێکخستنا گونجای بۆ خواندن و کاری"],
      },
      whenToSeekHelp: {
        ar: "عند ملاحظة صعوبات مستمرة في التواصل أو فرط إرهاق حسي يؤثر على الدراسة أو الحياة.",
        en: "When sensory overload or communication barriers hinder learning or daily life.",
        ku: "دەمێ زەحمەتیێن پەیوەندی یان هەستیاریێ کارتێکرنێ ل ژیانێ بکەن.",
      },
      references: ["APA (2022). DSM-5-TR.", "Lord, C. et al. (2020). Autism Spectrum Disorder. Nature Reviews."],
    },
  ],
};

export const NEW_DISORDER_CATEGORIES: DisorderCategoryData[] = [
  {
    id: "ocd_related",
    count: 3,
    accent: "text-teal-700 dark:text-teal-300",
    title: {
      ar: "الوسواس القهري والاضطرابات المرتبطة",
      en: "OCD & Related Disorders",
      ku: "وەسواسیا قەهری و یێن گرێدای",
    },
    summary: {
      ar: "اضطرابات تتميز بأفكار اقتحامية أو انشغال قهري وممارسات متكررة تستهدف تخفيف القلق.",
      en: "Conditions centered on intrusive preoccupations and repetitive compulsive behaviors.",
      ku: "تێکچوونێن کو هزرێن دووبارە یان کارێن قەهری بۆ کێمکرنا دوودلیێ بخۆڤە دگرن.",
    },
    disorders: [
      {
        id: "bdd",
        name: { ar: "اضطراب تشوه صورة الجسد (BDD)", en: "Body Dysmorphic Disorder (BDD)", ku: "تێکچوونا وێنەیێ لەشی (BDD)" },
        definition: {
          ar: "انشغال قهري مؤلم بعيب متخيَّل أو طفيف في المظهر الخارجي لا يكاد يلاحظه الآخرون، يصحبه فحص متكرر أو تجنب.",
          en: "Distressing preoccupation with one or more perceived flaws in appearance that are minor or unobservable to others.",
          ku: "مژوولبوونا قەهری و ب ئێش ب کێماسیەکا بچویک یان خەیالی د شێوەیێ لەشی دا.",
        },
        symptoms: {
          ar: ["التحديق المتكرر في المرآة أو تجنب المرايا تماماً", "المقارنة الدائمة مع الآخرين أو الصور المعدلة", "إخفاء مناطق معينة من الوجه أو الجسم", "ضيق شديد أو عزلة اجتماعية"],
          en: ["Frequent mirror checking or total avoidance", "Constant comparison with others/filtered media", "Camouflaging perceived flaws", "Significant distress or social isolation"],
          ku: ["نێرینا بەردەوام د ئاوینێ دا یان دوورکەفتن ژێ", "بەراوردکرنا بەردەوام دگەل خەلکی", "ڤەشارتنا هندەک بەشێن لەشی", "تەنگاڤی و دوورکەفتنا جڤاکی"],
        },
        factors: {
          ar: ["التركيز المفرط على التفاصيل البصرية الجزئية", "ثقافة المقارنة ووسائل التواصل", "استعداد وراثي مشترك مع الوسواس القهري"],
          en: ["Detail-focused visual processing bias", "Social-media appearance comparisons", "Shared neurobiology with OCD"],
          ku: ["تەرکیزا زێدە ل سەر هویرکاریێن شێوەی", "فشارێن تۆرێن جڤاکی", "فاکتەرێن بۆماوەیی"],
        },
        scientificExplanation: {
          ar: "يُعالج الدماغ صورة الوجه بطريقة مجزأة بدلاً من الصورة الشاملة، مما يضخم العيوب الدقيقة.",
          en: "Visual cortex studies indicate piecemeal rather than holistic facial processing, magnifying minor details.",
          ku: "مێشک وێنەیێ دێمی ب پارچە پارچە دبینیت نە ب گشتی، لەورا کێماسیێن بچویک مەزن دبن.",
        },
        diagnosticNote: {
          ar: "التدخلات التجميلية لا تعالج BDD غالباً؛ العلاج النفسي المتخصص هو الحل الموصى به.",
          en: "Cosmetic procedures rarely resolve BDD; specialized CBT is the primary treatment.",
          ku: "نەشتەرگەریێن جوانکاریێ پتریا جاران چارەسەر ناکەن؛ CBT ڕێکا دروستە.",
        },
        treatments: {
          ar: ["العلاج المعرفي السلوكي الموجه لـ BDD والتعرض ومنع الطقوس", "إدارة استخدام المرآة ومحتوى المقارنة", "علاج دوائي بإشراف الطبيب النفسي"],
          en: ["Specialized CBT with mirror retraining & ERP", "Reducing appearance-comparison triggers", "SSRI therapy when clinically indicated"],
          ku: ["چارەسەریا CBT و ERP", "کێمکرنا بکارئینانا ئاوینێ و تۆرێن جڤاکی", "دەرمان ب سەرپەرشتیا نۆژداری"],
        },
        whenToSeekHelp: {
          ar: "عندما يستهلك القلق من المظهر ساعات يومياً أو يعيق علاقاتك.",
          en: "When appearance worry consumes hours daily or causes isolation.",
          ku: "دەمێ خەما شێوەی دەمژمێران ژ ڕۆژا تە دبەت.",
        },
        references: ["APA (2022). DSM-5-TR.", "Phillips, K. A. (2017). Body Dysmorphic Disorder."],
      },
      {
        id: "trichotillomania",
        name: { ar: "هوس نتف الشعر", en: "Trichotillomania (Hair-Pulling Disorder)", ku: "تێکچوونا هەلکێشانا پرچێ" },
        definition: {
          ar: "رغبة متكررة لا تقاوم في نتف الشعر مما يؤدي لفقدانه الواضح، رغم المحاولات المتكررة للتوقف.",
          en: "Recurrent pulling out of one’s hair resulting in hair loss, accompanied by repeated attempts to reduce or stop.",
          ku: "حەزەکا دووبارە بۆ هەلکێشانا پرچێ کو دبیتە ئەگەرێ وەرینا پرچێ سەرەرای هەولێن ڕاوەستاندنێ.",
        },
        symptoms: {
          ar: ["نتف شعر الرأس أو الحواجب أو الرموش", "توتر متزايد قبل الفعل يعقبه ارتياح مؤقت", "شعور بالحرج وإخفاء الفراغات", "زيادة السلوك عند الملل أو القلق"],
          en: ["Pulling scalp, eyebrow, or eyelash hair", "Tension rising before pulling, relief afterward", "Concealing bald patches and shame", "Triggered by boredom or stress"],
          ku: ["هەلکێشانا پرچا سەری یان برێیان", "دوودلی بەری کار و ئارامیا دەمکی پشتی وێ", "شەرم و ڤەشارتنا جهێن ڤالا", "زێدەبوون ل دەمێ بێزاریێ یان فشارێ"],
        },
        factors: {
          ar: ["تنظيم حسي أو عاطفي تلقائي للتوتر", "استعداد وراثي ضمن السلوكيات المتكررة", "تحفيز جسدي أو عصبي"],
          en: ["Self-soothing or sensory tension release", "Genetic vulnerability to BFRBs", "Neurochemical regulation factors"],
          ku: ["ڕێکخستنا هەست و دوودلیێ", "فاکتەرێن بۆماوەیی", "گوهۆڕینێن دەماری"],
        },
        scientificExplanation: {
          ar: "يُصنّف ضمن السلوكيات المتكررة المركزة على الجسد (BFRBs) التي توفر تهدئة حسية قصيرة الأمد.",
          en: "Part of body-focused repetitive behaviors (BFRBs) reinforced by momentary soothing or sensory feedback.",
          ku: "د ناڤ ڕەفتارێن دووبارە یێن گرێدای لەشی (BFRB) دا دهێتە هژمارتن.",
        },
        diagnosticNote: {
          ar: "يمكن إدارته بفعالية عالية عبر التدريب السلوكي المتخصص.",
          en: "Highly responsive to targeted habit-reversal behavioral training.",
          ku: "ب ڕاهێنانا ڕەفتاری ب سەرکەفتی دهێتە رێڤەبرن.",
        },
        treatments: {
          ar: ["التدريب على عكس العادة (HRT) — خط العلاج الأول", "تقنية ركوب الموجة (Urge Surfing) وتبديل الحركة اليدوية", "العلاج بالقبول والالتزام (ACT)"],
          en: ["Habit Reversal Training (HRT)", "Urge surfing and competing motor responses", "ACT-enhanced behavior therapy"],
          ku: ["ڕاهێنانا گوهۆڕینا عادەتێ (HRT)", "تەکنیکا سواربوونا پێلا حەزێ", "چارەسەریا ACT"],
        },
        whenToSeekHelp: {
          ar: "عندما يصبح السلوك خارج السيطرة أو يسبب ألماً جلدياً أو ضيقاً نفسياً.",
          en: "When pulling feels uncontrollable or causes distress/skin irritation.",
          ku: "دەمێ کۆنترۆل نەهێتە کرن یان ببیتە ئەگەرێ ئێش و تەنگاڤیێ.",
        },
        references: ["APA (2022). DSM-5-TR.", "Woods, D. W. et al. (2006). AEBT for Trichotillomania."],
      },
      {
        id: "hoarding_disorder",
        name: { ar: "اضطراب الاكتناز القهري", en: "Hoarding Disorder", ku: "تێکچوونا کۆمکرنا قەهری" },
        definition: {
          ar: "صعوبة مستمرة في التخلص من المقتنيات بغض النظر عن قيمتها الفعلية مما يسبب تكدساً يضر بسلامة المساحة المعيشية.",
          en: "Persistent difficulty discarding possessions regardless of value, leading to cluttered spaces impairing safety and function.",
          ku: "زەحمەتیا بەردەوام د هاڤێتنا تشتان دا سەرەرای بێ مفایی، کو جهێ ژیانێ تژی و نەساخلەم دکەت.",
        },
        symptoms: {
          ar: ["ضيق شديد عند محاولة التخلص من أشياء غير مستخدمة", "امتلاء الغرف والممرات بما يعيق الاستخدام الطبيعي", "شعور بحاجة عاطفية أو خوف من ندم مستقبلي", "تراكم الفوضى ونزاعات أسرية"],
          en: ["Distress when trying to discard unused items", "Clutter blocking living areas", "Emotional attachment or fear of future need", "Family conflict and isolation"],
          ku: ["تەنگاڤی ل دەمێ هاڤێتنا تشتێن کەڤن", "تژیبوونا مالێ کو بکارئینانێ ب زەحمەت دکەت", "ترس ژ پەشیمانیێ د پاشەرۆژێ دا", "ئاریشە دگەل خێزانێ"],
        },
        factors: {
          ar: ["صعوبات في اتخاذ القرار والتصنيف المعرفي", "تجارب فقدان عاطفي أو مادي سابقة", "وراثة ومؤشرات قلق عالية"],
          en: ["Decision-making and categorization difficulties", "Past deprivation or loss", "Genetic predisposition and anxiety"],
          ku: ["زەحمەتی د بریاردانێ دا", "ئەزموونێن ژدەستدانێ یێن بەرێ", "فاکتەرێن بۆماوەیی"],
        },
        scientificExplanation: {
          ar: "تظهر الدراسات تنشيطاً غير نمطي في مناطق التعلق والقيمة واتخاذ القرار عند تقييم التخلص من المقتنيات.",
          en: "fMRI studies show heightened anterior insula/ACC activity when deciding to discard personal items.",
          ku: "مێشک ب دژواری هەست ب بەهایێ تشتان دکەت ل دەمێ بریارا هاڤێتنێ.",
        },
        diagnosticNote: {
          ar: "يختلف عن هواية جمع التحف المنظمة في أثره السلبي على الأمان وجودة الحياة.",
          en: "Distinct from organized collecting by clutter and functional impairment.",
          ku: "جودایە ژ کۆمکرنا ڕێکوپێک چونکی ژیان و سلامەتیێ تێک ددەت.",
        },
        treatments: {
          ar: ["العلاج المعرفي السلوكي الموجه للاكتناز والتدريب على اتخاذ القرار", "الفرز التدريجي الهادئ دون إجبار مفاجئ", "الدعم الأسري المتفهم"],
          en: ["CBT for Hoarding and decision-skills training", "Gradual non-coercive sorting", "Supportive family communication"],
          ku: ["چارەسەریا CBT", "جوداکرنا هێدی هێدی بێی فشار", "پشتەڤانیا خێزانێ"],
        },
        whenToSeekHelp: {
          ar: "عندما يشكل التكدس خطراً على السلامة المنزلية أو يسبب عزلة وضيقاً.",
          en: "When clutter threatens home safety or drives family distress.",
          ku: "دەمێ تژیبوونا تشتان سلامەتیا مالێ تێک بدەت.",
        },
        references: ["Frost, R. O. & Hartl, T. L. (1996). Cognitive-behavioral model of compulsive hoarding."],
      },
    ],
  },
  {
    id: "sleep_wake",
    count: 2,
    accent: "text-[#0E7490] dark:text-teal-300",
    title: {
      ar: "اضطرابات النوم واليقظة",
      en: "Sleep-Wake Disorders",
      ku: "تێکچوونێن خەو و هشیاریێ",
    },
    summary: {
      ar: "اضطرابات تؤثر مباشرة على توقيت النوم وجودته، وترتبط ارتباطاً وثيقاً بالمزاج والانتباه.",
      en: "Conditions affecting sleep quality, timing, and restorative function—tightly linked to mood.",
      ku: "تێکچوونێن کارتێکرنێ ل سەر کوالیتی و دەمێ خەوێ دکەن.",
    },
    disorders: [
      {
        id: "insomnia_disorder",
        name: { ar: "اضطراب الأرق المزمن", en: "Insomnia Disorder", ku: "تێکچوونا بێ خەویا درێژخایەن" },
        definition: {
          ar: "صعوبة مستمرة في الدخول إلى النوم أو الحفاظ عليه أو الاستيقاظ المبكر 3 ليالٍ أسبوعياً على الأقل لمدة 3 أشهر.",
          en: "Difficulty initiating or maintaining sleep ≥3 nights/week for ≥3 months with daytime impairment.",
          ku: "زەحمەتی د نڤستنێ دا ٣ شەڤان د حەفتیێ دا بۆ دەمێ ٣ هەیڤان یان پتر.",
        },
        symptoms: {
          ar: ["تقلب في السرير لأكثر من 30 دقيقة دون نوم", "استيقاظ متكرر أثناء الليل", "تعب نهاري وضعف التركيز وسرعة الغضب", "قلق متصاعد عند اقتراب موعد النوم"],
          en: ["Taking >30 minutes to fall asleep", "Frequent nocturnal awakenings", "Daytime fatigue, irritability, poor focus", "Anticipatory anxiety at bedtime"],
          ku: ["درێژبوونا دەمێ نڤستنێ پتر ژ ٣٠ خولەکان", "هشیاربوونا دووبارە د شەڤێ دا", "ماندیبوونا ڕۆژێ و لاوازیا تەرکیزێ", "دوودلی ل دەمێ نێزیکبوونا خەوێ"],
        },
        factors: {
          ar: ["فرط الاستثارة الذهنية وتفكير ما قبل النوم", "الشاشات والكافيين وجداول النوم المتقلبة", "القلق والاكتئاب المرافق"],
          en: ["Cognitive hyperarousal in bed", "Evening light/screens, caffeine, irregular schedules", "Co-occurring anxiety or depression"],
          ku: ["زێدە چالاکیا هزران ل شەڤێ", "شاشێن مۆبایلێ و قاوە", "دوودلی یان خەمۆکیا هەڤدەم"],
        },
        scientificExplanation: {
          ar: "يرتبط الأرق بفرط يقظة فسيولوجي في السرير وتكون رابط شرطي سلبي بين السرير واليقظة بدلاً من النوم.",
          en: "Conditioned arousal pairs the bed environment with wakefulness and worry rather than sleep onset.",
          ku: "مێشک تەختێ خەوێ ب هشیاری و هزرکرنێ ڤە گرێ ددەت نە ب نڤستنێ.",
        },
        diagnosticNote: {
          ar: "استخدم مقياس ISI-7 في قسم التقييم الذاتي لمراقبة شدة الأرق بمرور الوقت.",
          en: "Track educational sleep severity anytime using the validated ISI-7 scale in Self-Assessment.",
          ku: "پیڤەرێ ISI-7 د بەشێ هەلسەنگاندنێ دا بکاربینە بۆ چاڤدێریا خەوێ.",
        },
        treatments: {
          ar: ["العلاج المعرفي السلوكي للأرق (CBT-I) — الخط الأول عالمياً", "التحكم في المثيرات وتثبيت وقت الاستيقاظ", "الاسترخاء وضوء النهار الصباحي"],
          en: ["CBT for Insomnia (CBT-I) — first-line gold standard", "Stimulus control & fixed wake time", "Morning daylight and wind-down routines"],
          ku: ["چارەسەریا CBT-I — ڕێکا ئێکێ یا جیهانی", "جێگیرکرنا دەمێ هشیاربوونێ", "ڕۆناهیا سپێدێ و ئارامبوون"],
        },
        whenToSeekHelp: {
          ar: "عند استمرار صعوبة النوم لأسابيع وتأثيرها الواضح على دراستك أو سلامتك.",
          en: "When sleep difficulties persist for weeks and impair daytime safety or study.",
          ku: "دەمێ بێ خەوی چەند حەفتیان بەردەوام بیت و کارتێکرنێ ل ژیانێ بکەت.",
        },
        references: ["Bastien, C. H. et al. (2001). ISI.", "AASM Clinical Practice Guidelines for Chronic Insomnia."],
      },
      {
        id: "circadian_rhythm",
        name: { ar: "اضطراب الإيقاع اليومي (الساعة البيولوجية)", en: "Circadian Rhythm Sleep-Wake Disorder", ku: "تێکچوونا دەمژمێرا بایۆلۆژی یا خەوێ" },
        definition: {
          ar: "عدم توافق مزمن بين الساعة البيولوجية الداخلية ومواعيد الدراسة أو العمل المطلوبة، كما في تأخر طور النوم لدى الشباب.",
          en: "Persistent mismatch between internal circadian clock and required sleep-wake schedules (e.g., delayed sleep phase).",
          ku: "نەگونجانا د ناڤبەرا دەمژمێرا ناڤخۆیی یا لەشی و دەمێن خواندن یان کاری دا.",
        },
        symptoms: {
          ar: ["صعوبة شديدة في النوم قبل الفجر أو منتصف الليل", "استيقاظ منهك للغاية في الصباح", "نوم طبيعي ومريح في أيام العطل", "تقلب في المزاج والانتباه الصباحي"],
          en: ["Inability to fall asleep until late night/early morning", "Extreme grogginess waking early", "Restorative sleep when allowed own schedule", "Morning mood and focus fog"],
          ku: ["زەحمەتی د نڤستنێ دا بەری نیڤشەڤێ یان سپێدێ", "ماندیبوونا دژوار ل دەمێ هشیاربوونێ", "خەوا باش د ڕۆژێن بێهنڤەدانێ دا", "لاوازیا تەرکیزا سپێدێ"],
        },
        factors: {
          ar: ["التعرض القوي للضوء الأزرق ليلاً", "نقص التعرض لضوء الشمس صباحاً", "الدوام الليلي أو تغيرات السفر"],
          en: ["High late-night blue light exposure", "Low morning outdoor sunlight", "Shift work or jet lag"],
          ku: ["ڕۆناهیا شین یا مۆبایلان ل شەڤێ", "کێمیا هەتاڤا سپێدێ", "کارێ شەڤێ"],
        },
        scientificExplanation: {
          ar: "يُؤخّر الضوء الليلي إفراز هرمون الميلاتونين من الغدة الصنوبرية فيُزاح طور النوم ساعات للأمام.",
          en: "Evening light suppresses melatonin signaling from the SCN, phase-delaying sleep onset.",
          ku: "ڕۆناهیا شەڤێ هۆرمونێ مێلاتۆنین رادگریت و دەمێ خەوێ پاش دئێخیت.",
        },
        diagnosticNote: {
          ar: "يُساعد تسجيل جدول النوم لأسبوعين في التفريق بينه وبين الأرق العادي.",
          en: "A 2-week sleep diary helps distinguish circadian shifts from insomnia.",
          ku: "تۆمارکرنا دەمێ خەوێ بۆ دوو حەفتیان جوداهیێ دیار دکەت.",
        },
        treatments: {
          ar: ["التعرض لضوء الشمس المباشر فور الاستيقاظ", "خفض إضاءة الشاشات قبل النوم بساعتين", "تعديل تدريجي للموعد بواقع 15–30 دقيقة يومياً"],
          en: ["Bright morning outdoor light upon waking", "Dimming screens 2 hours pre-sleep", "Gradual 15–30 min phase shifts"],
          ku: ["دیتنا ڕۆناهیا هەتاڤێ ل سپێدێ", "کێمکرنا ڕۆناهیا شاشان بەری نڤستنێ", "گوهۆڕینا هێدی هێدی یا دەمێ خەوێ"],
        },
        whenToSeekHelp: {
          ar: "إذا تعذر الالتزام بمواعيد الجامعة أو العمل بسبب خلل الساعة البيولوجية.",
          en: "When schedule misalignment repeatedly undermines school or work.",
          ku: "ئەگەر تێکچوونا خەوێ رێگریێ ل دەوام و خواندنا تە بکەت.",
        },
        references: ["APA (2022). DSM-5-TR.", "NIH / NIGMS: Circadian Rhythms."],
      },
    ],
  },
  {
    id: "somatic_dissociative",
    count: 2,
    accent: "text-slate-700 dark:text-slate-300",
    title: {
      ar: "الاضطرابات الجسدية والتبدد",
      en: "Somatic & Dissociative Disorders",
      ku: "تێکچوونێن لەشی و دوورکەفتنا ژ ڕاستیێ",
    },
    summary: {
      ar: "حالات يظهر فيها الضيق النفسي في صورة أعراض جسدية حقيقية مؤلمة أو إحساس مؤقت بالانفصال عن الذات أو الواقع.",
      en: "Conditions linking psychological distress to real somatic symptoms or feelings of detachment.",
      ku: "حالەتێن کو تەنگاڤیا دەروونی وەکی نیشانێن لەشی یان دوورکەفتن ژ هەستێن خۆ دەردکەڤیت.",
    },
    disorders: [
      {
        id: "somatic_symptom",
        name: { ar: "اضطراب الأعراض الجسدية", en: "Somatic Symptom Disorder", ku: "تێکچوونا نیشانێن لەشی" },
        definition: {
          ar: "معاناة حقيقية من عرض جسدي أو أكثر (كالألم أو التعب) يصحبها قلق وتفكير مفرط ومستمر حول خطورة هذه الأعراض.",
          en: "Real distressing physical symptoms accompanied by excessive, persistent thoughts, worry, and health-checking behaviors.",
          ku: "هەبوونا نیشانێن لەشی یێن ڕاستی (وەکی ئێش و ماندیبوونێ) دگەل دوودلیا زێدە و بەردەوام ل سەر وان.",
        },
        symptoms: {
          ar: ["أعراض جسدية متكررة (آلام معدة، صداع، تعب)", "قلق مفرط من الإصابة بمرض خطير رغم الفحوصات المطمئنة", "زيارات طبية متكررة أو بحث مستمر في الإنترنت عن الأعراض", "تركيز دائم على الإشارات الجسدية الداخلية"],
          en: ["Recurring pain, GI discomfort, or fatigue", "Persistent health fear despite reassuring checks", "Frequent medical visits or symptom searching", "Hyper-monitoring of bodily sensations"],
          ku: ["ئێشێن دووبارە یێن لەشی یان سەرئێش", "ترسا زێدە ژ نەخۆشیەکا گران سەرەرای پشکنینێن باش", "لێگەڕیانا بەردەوام ل سەر نیشانان د ئینتەرنێتێ دا", "چاڤدێریا زێدە یا هەستێن لەشی"],
        },
        factors: {
          ar: ["حساسية عالية للإدراك الجسدي الداخلي (Interoception)", "تضخيم التفسيرات الكارثية للأحاسيس", "ضغوط نفسية مزمنة غير معبّر عنها"],
          en: ["Heightened interoceptive sensitivity", "Catastrophic interpretation of bodily cues", "Unprocessed chronic stress"],
          ku: ["هەستیاریا بلند بۆ نیشانێن لەشی", "شیکارکرنا مەترسیدار یا ئێشێن سادە", "فشارێن دەروونی یێن درێژخایەن"],
        },
        scientificExplanation: {
          ar: "يتفاعل المحور الدماغي-الجسدي فتتحول الإشارات الطبيعية إلى إنذارات ألم مضخمة حقيقية ومؤلمة.",
          en: "Brain-body predictive loops amplify benign sensations into genuine, distressing symptoms.",
          ku: "تۆرا د ناڤبەرا مێشک و لەشی دا نیشانێن ئاسایی مەزن و ب ئێش نیشان ددەت.",
        },
        diagnosticNote: {
          ar: "الألم حقيقي وليس وهماً؛ يتم التقييم بالتعاون بين الطبيب الباطني والأخصائي النفسي.",
          en: "Symptoms are real, not imagined; collaborative medical and psychological care works best.",
          ku: "ئێش یا ڕاستەقینەیە؛ هەڤکاریا نۆژدارێ لەشی و پسپۆرێ دەروونی باشترین ڕێکە.",
        },
        treatments: {
          ar: ["العلاج المعرفي السلوكي للقلق الصحي والألم", "تنظيم التنفس وتقنيات تهدئة الجهاز العصبي", "زيارات طبية مجدولة ومحددة بدل الفحص اللحظي القلق"],
          en: ["CBT for somatic distress & health anxiety", "Nervous-system pacing and grounding", "Scheduled reassuring primary-care visits"],
          ku: ["چارەسەریا CBT بۆ دوودلیا ساخلەمیێ", "ئارامکرنا سیستەمێ دەماری", "سەرەدانێن ڕێکخستی یێن نۆژداری"],
        },
        whenToSeekHelp: {
          ar: "بعد إجراء الفحوصات الطبية اللازمة واستمرار القلق الصحي في تعكير يومك.",
          en: "When worry about symptoms disrupts daily life even after medical checks.",
          ku: "دەمێ خەما ساخلەمیێ ژیانا ڕۆژانە تێک بدەت پشتی پشکنینێن پزیشکی.",
        },
        references: ["APA (2022). DSM-5-TR.", "Kroenke, K. (2007). Efficacy of treatment for somatoform disorders."],
      },
      {
        id: "dpdr",
        name: { ar: "اضطراب تبدد الشخصية / الانفصال عن الواقع", en: "Depersonalization / Derealization Disorder", ku: "تێکچوونا هەستکرن ب دووربوون ژ خۆ یان ڕاستیێ" },
        definition: {
          ar: "نوبات متكررة من الشعور بأنك تراقب نفسك من الخارج (تبدد الشخصية) أو أن العالم حولك يبدو كحلم أو ضباب (تبدد الواقع)، مع بقاء إدراك الواقع سليماً.",
          en: "Recurring feelings of observing oneself from outside or feeling the world is dreamlike, while reality testing remains intact.",
          ku: "هەستکرن کو مرۆڤ ژ دەرڤە تەماشەی خۆ دکەت یان جیهان وەک خەونەکێ یە، دگەل مانەڤا هۆشیاریا ڕاستیێ.",
        },
        symptoms: {
          ar: ["شعور بالتخدّر أو الغربة تجاه الجسد أو الصوت", "رؤية المحيط وكأنه خلف زجاج أو في فيلم", "بقاء الشخص مدركاً أن هذا الإحساس مجرد شعور وليس حقيقة", "خوف من فقدان العقل يزيد من استمرار النوبة"],
          en: ["Feeling detached from body, thoughts, or voice", "Surroundings feeling foggy or behind glass", "Intact insight that perceptions aren’t literally true", "Secondary panic maintaining the episode"],
          ku: ["هەستکرن ب بیانیبوونێ ژ لەشێ خۆ", "دیتنا دەوروبەران وەک پشت شوشێ یان خەونێ", "زانینا کو ئەڤە تەنێ هەستە", "ترس ژ نەخۆشیێ کو هەستێ درێژتر دکەت"],
        },
        factors: {
          ar: ["رد فعل دماغي وقائي أثناء التوتر أو الهلع الشديد", "قلة النوم الحادة أو بعض المنبهات/المخدرات", "تجارب ضغط أو صدمة سابقة"],
          en: ["Protective neural shutdown during intense anxiety", "Severe sleep deprivation or certain substances", "Prior acute stress or trauma"],
          ku: ["بەرسڤدانەکا پاراستنێ یا مێشکی د دەمێ دوودلیا دژوار دا", "بێ خەویا توند یان هندەک مادە", "فشار یان ترومایێن بەرێ"],
        },
        scientificExplanation: {
          ar: "يُعد آلية دفاعية طبيعية يخفض فيها الدماغ الاستجابة العاطفية مؤقتاً عند فيضان التوتر؛ ويُهدئه تقبل الإحساس دون هلع.",
          en: "Acts as a temporary emotional circuit-breaker under overload; calm acceptance reduces persistence.",
          ku: "ئامرازەکێ پاراستنا دەمکی یا مێشکی یە ل دەمێ فشارا زێدە.",
        },
        diagnosticNote: {
          ar: "لا يعني أبداً الجنون أو الذهان؛ فبقاء اختبار الواقع سليماً علامة فارقة رئيسية.",
          en: "Not psychosis — intact reality testing is a core distinguishing feature.",
          ku: "نە نەخۆشیا عەقلی یان هەلوسەیە؛ تێگەهشتنا ڕاستیێ یا پاراستی یە.",
        },
        treatments: {
          ar: ["التثقيف النفسي وخفض الخوف من الأعراض", "تقنيات التأريض الحسي 5-4-3-2-1 وتوجيه الانتباه للخارج", "العلاج المعرفي السلوكي وعلاج القلق المرافق"],
          en: ["Psychoeducation reducing catastrophic fear", "Sensory 5-4-3-2-1 grounding and external focus", "CBT targeting underlying anxiety or trauma"],
          ku: ["فێرکرنا دەروونی و کێمکرنا ترسێ", "تەکنیکا ئارامکرنێ ٥-٤-٣-٢-١", "چارەسەریا CBT"],
        },
        whenToSeekHelp: {
          ar: "عندما تتكرر النوبات وتمنعك من التركيز أو الدراسة بارتياح.",
          en: "When persistent episodes impair focus, comfort, or daily routines.",
          ku: "دەمێ ئەڤ هەستە دووبارە ببن و تەرکیزا تە تێک بدەن.",
        },
        references: ["APA (2022). DSM-5-TR.", "Hunter, E. C. M. et al. (2017). CBT for Depersonalization Disorder."],
      },
    ],
  },
  {
    id: "addictive_impulse",
    count: 2,
    accent: "text-amber-700 dark:text-amber-300",
    title: {
      ar: "الاضطرابات السلوكية والإدمانية",
      en: "Addictive & Behavioral Disorders",
      ku: "تێکچوونێن ئالودەبوونێ و ڕەفتارێ",
    },
    summary: {
      ar: "أنماط قهرية من الاستخدام أو الممارسة تتفوق على التحكم الواعي رغم الأضرار الجسدية أو الاجتماعية.",
      en: "Compulsive reward-seeking patterns persisting despite clear personal, academic, or health harm.",
      ku: "شێوازێن بێ کۆنترۆل یێن بکارئینانێ کو سەرەرای زیانان بەردەوام دبن.",
    },
    disorders: [
      {
        id: "gaming_disorder",
        name: { ar: "اضطراب الألعاب الرقمية", en: "Gaming Disorder (ICD-11)", ku: "تێکچوونا یاریێن ئەلیکترۆنی (ICD-11)" },
        definition: {
          ar: "فقدان السيطرة على وقت اللعب وتقديم الألعاب على النوم والدراسة والعلاقات لمدة 12 شهراً على الأقل.",
          en: "Impaired control over gaming, prioritizing it over sleep, study, and relationships for ≥12 months.",
          ku: "ژدەستدانا کۆنترۆلێ ل سەر دەمێ یاریێ و دانانا وێ ل پێش خەو و خواندن و خێزانێ.",
        },
        symptoms: {
          ar: ["صعوبة إيقاف اللعب رغم العزم المسبق", "تدهور النوم والدرجات الدراسية أو العمل", "القلق أو التوتر الشديد عند المنع أو الانقطاع", "استخدام اللعب للهروب من القلق أو الحزن"],
          en: ["Inability to cut down despite intent", "Worsening sleep, grades, or relationships", "Irritability when unable to play", "Escaping distress or anxiety through gaming"],
          ku: ["نەشیان بۆ ڕاوەستاندنا یاریێ", "خراببوونا خەو و نمرێن خواندنێ", "تۆڕەبوون ل دەمێ ڕاگرتنا یاریێ", "رەڤین ژ خەم و دوودلیێ ب ڕێکا یاریێ"],
        },
        factors: {
          ar: ["تصميم مكافآت متغيرة يحفز الدوبامين", "الشعور بالوحدة أو القلق الاجتماعي", "غياب روتين ترفيهي بديل"],
          en: ["Variable-ratio dopamine reward loops", "Loneliness or social anxiety", "Lack of structured offline rewards"],
          ku: ["خەلاتێن دەمکی یێن دۆپامینی", "تەنهایی یان دوودلیا جڤاکی", "نەبوونا چالاکیێن جێگر"],
        },
        scientificExplanation: {
          ar: "تُفعّل المكافآت الفورية مسار الدوبامين وتضعف حساسية الدماغ للأنشطة اليومية ذات العائد البطيء كالدراسة.",
          en: "Rapid digital rewards sensitize mesolimbic pathways, dampening motivation for slower offline goals.",
          ku: "خەلاتێن بلەز یێن یاریێ حەزا مێشکی بۆ کارێن ڕۆژانە وەکی خواندنێ لاواز دکەن.",
        },
        diagnosticNote: {
          ar: "الهواية المنظمة طبيعية؛ المعيار هو فقدان التحكم والضرر الفعلي الواضح.",
          en: "Healthy recreational gaming is normal; diagnosis centers on loss of control and real harm.",
          ku: "یاریێن ڕێکخستی دئاسایینە؛ پیڤەر ژدەستدانا کۆنترۆلێ و زیانا ڕاستی یە.",
        },
        treatments: {
          ar: ["العلاج المعرفي السلوكي وإعادة بناء البدائل الواقعية", "تحديد أوقات ومناطق خالية من الشاشات", "دعم أسري وتوجيه نفسي متوازن"],
          en: ["CBT building offline reward alternatives", "Clear time/device boundaries", "Supportive family routine agreements"],
          ku: ["چارەسەریا CBT و چالاکیێن جێگر", "دانانا سنۆرێن دەمێ شاشێ", "پشتەڤانیا خێزانێ"],
        },
        whenToSeekHelp: {
          ar: "إذا بدأ اللعب يُسقط نومك وعلاقاتك ودراستك بوضوح.",
          en: "When gaming visibly impairs sleep, academics, or family life.",
          ku: "دەمێ یاری بەرەڤ زیانا خەو و خواندن و خێزانێ دچیت.",
        },
        references: ["WHO (2019). ICD-11 Gaming Disorder.", "King, D. L. & Delfabbro, P. H. (2019). Internet Gaming Disorder."],
      },
      {
        id: "substance_use",
        name: { ar: "اضطرابات تعاطي المواد (نظرة عامة)", en: "Substance Use Disorders (Overview)", ku: "تێکچوونێن ئالودەبوون ب مادان" },
        definition: {
          ar: "حالة صحية عصبية قابلة للعلاج تتميز بالاستخدام القهري لمادة ما رغم أضرارها الجسدية والنفسية والاجتماعية.",
          en: "A treatable chronic brain condition involving compulsive substance use despite harmful consequences.",
          ku: "حالەتەکێ ساخلەمی یێ چارەسەرکری یە کو بکارئینانا قەهری یا مادان سەرەرای زیانان بخۆڤە دگریت.",
        },
        symptoms: {
          ar: ["رغبة شديدة وملحّة (Craving) وتصاعد التحمّل", "أعراض انسحاب جسدية أو نفسية عند التوقف", "فشل محاولات الإقلاع المتكررة", "إهمال الدراسة أو العمل أو الأسرة"],
          en: ["Strong cravings and escalating tolerance", "Withdrawal symptoms when stopping", "Repeated unsuccessful cut-down attempts", "Neglect of study, work, or family"],
          ku: ["حەزا دژوار بۆ مادێ", "نیشانێن پاشکێشێ ل دەمێ ڕاگرتنێ", "نەسەرکەفتن د هەولێن وازهێنانێ", "پشتگوهخستنا خواندن، کار و مالێ"],
        },
        factors: {
          ar: ["تاريخ عائلي واستعداد بيولوجي", "ضغط نفسي أو صدمات غير معالجة", "البيئة الاجتماعية وسهولة الوصول"],
          en: ["Genetic and neurobiological vulnerability", "Unresolved trauma or stress", "Peer environment and availability"],
          ku: ["فاکتەرێن بۆماوەیی", "تروما یان فشارێن نەچارەسەرکری", "ژینگەها جڤاکی"],
        },
        scientificExplanation: {
          ar: "تُغيّر المواد الإدمانية نظام المكافأة والسيطرة التنفيذية في الدماغ، لذلك يحتاج التعافي إلى علاج طبي ودعم نفسي طويل الأمد.",
          en: "Substances hijack dopamine reward and prefrontal control circuits, requiring structured medical & psychosocial care.",
          ku: "ئەڤ مادە سیستەمێ خەلات و کۆنترۆلێ د مێشکی دا تێک ددەن، لەورا پێتڤی ب چارەسەریا پزیشکی هەیە.",
        },
        diagnosticNote: {
          ar: "الإدمان حالة طبية لا وصمة أخلاقية؛ ويمكن مراجعة عيادة علاج الإدمان بجامعة دهوك (ضمن PSYCHMAP).",
          en: "A medical condition, not a moral failing; Duhok’s specialized addiction clinic is listed in PSYCHMAP.",
          ku: "ئالودەبوون حالەتەکێ پزیشکی یە نە شەرم؛ کلینیکا تایبەت ل زانکۆیا دهۆکێ د PSYCHMAP دا هەیە.",
        },
        treatments: {
          ar: ["إزالة السموم والرعاية الطبية الآمنة بإشراف طبيب", "المقابلات الدافعية (MI) والعلاج المعرفي السلوكي", "برامج منع الانتكاس ومجموعات الدعم"],
          en: ["Medically supervised detoxification", "Motivational Interviewing (MI) & CBT", "Relapse prevention and peer support"],
          ku: ["پاقژکرنا پزیشکی ل بن چاڤدێریا نۆژداری", "چارەسەریا MI و CBT", "بەرنامێن ڕێگرتن ل زڤڕینێ"],
        },
        whenToSeekHelp: {
          ar: "تواصل مع المختصين بسرية تامة — راجع «كلينيكا چارسەریا دەروونی یا ئالودەبوونێ» في دليل PSYCHMAP (07512002536).",
          en: "Confidential care is available — see the Addiction Treatment Clinic in PSYCHMAP (07512002536).",
          ku: "ب نهێنی پەیوەندیێ ب «کلینیکا چارسەریا دەروونی یا ئالودەبوونێ» بکە د PSYCHMAP دا (07512002536).",
        },
        references: ["NIDA (2023). Drugs, Brains, and Behavior.", "WHO (2019). ICD-11."],
      },
    ],
  },
];

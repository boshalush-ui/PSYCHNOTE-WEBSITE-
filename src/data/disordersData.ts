import { LocalizedText } from "../contexts/LanguageContext";

export interface DisorderDetail {
  id: string;
  name: LocalizedText;
  definition: LocalizedText;
  symptoms: { ar: string[]; en: string[]; ku: string[] };
  factors: { ar: string[]; en: string[]; ku: string[] };
  scientificExplanation: LocalizedText;
  diagnosticNote: LocalizedText;
  treatments: { ar: string[]; en: string[]; ku: string[] };
  whenToSeekHelp: LocalizedText;
  references: string[];
}

export interface DisorderCategoryData {
  id: string;
  title: LocalizedText;
  summary: LocalizedText;
  count: number;
  accent: string;
  disorders: DisorderDetail[];
}

// Preserves the exact existing PSYCHNOTE classification:
// Anxiety (4), Mood (3), Trauma & Stress (2), Eating (3), Personality (2), Attention & Behavioral (2).
export const DISORDER_CATEGORIES: DisorderCategoryData[] = [
  {
    id: "anxiety",
    count: 4,
    accent: "text-amber-700 dark:text-amber-300",
    title: {
      ar: "اضطرابات القلق",
      en: "Anxiety Disorders",
      ku: "تێکچوونێن دوودلیێ",
    },
    summary: {
      ar: "حالات تتميز بخوف أو قلق مفرط ومستمر يؤثر على الأداء اليومي.",
      en: "Conditions characterized by persistent, excessive fear or worry that interferes with daily functioning.",
      ku: "حالەتێن ب ترس یان دوودلیا زێدە و بەردەوام دهێنە نیاسین کو کارتێکرنێ ل سەر ژیانا ڕۆژانە دکەن.",
    },
    disorders: [
      {
        id: "generalized_anxiety",
        name: {
          ar: "اضطراب القلق العام (GAD)",
          en: "Generalized Anxiety Disorder (GAD)",
          ku: "تێکچوونا دوودلیا گشتی (GAD)",
        },
        definition: {
          ar: "قلق مفرط ومستمر يصعب التحكم فيه حول أحداث وأنشطة يومية متعددة لمدة 6 أشهر على الأقل.",
          en: "Persistent and excessive worry about multiple everyday events or activities lasting at least six months.",
          ku: "دوودلیەکا زێدە و بەردەوام کو کۆنترۆلکرنا وێ یا ب زەحمەتە ل سەر بابەتێن ڕۆژانە بۆ دەمێ ٦ هەیڤان یان پتر.",
        },
        symptoms: {
          ar: [
            "قلق مستمر حول الصحة أو العمل أو الدراسة أو الأسرة",
            "توتر عضلي وإرهاق وصعوبة في التركيز",
            "اضطرابات النوم والأرق الليلي",
            "سرعة الاستثارة والشعور بالتململ",
          ],
          en: [
            "Persistent worry about health, work, study, or family",
            "Muscle tension, fatigue, and difficulty concentrating",
            "Sleep disturbances and insomnia",
            "Irritability and feeling constantly on edge",
          ],
          ku: [
            "دوودلیا بەردەوام ل سەر ساخلەمی، کار، خواندن یان مالێ",
            "گرژبوونا ماسولکان، ماندیبوون و ب زەحمەت تەرکیزکرن",
            "تێکچوونا خەوێ و بێ خەوی",
            "تۆڕەبوونا بلەز و هەستکرن ب بێ ئارامیێ",
          ],
        },
        factors: {
          ar: ["استعداد وراثي وتفاعلات كيميائية في الدماغ", "ضغوط بيئية وحياتية مزمنة", "أنماط تفكير تركز على التهديد والمخاطر"],
          en: ["Genetic predisposition and neurochemical factors", "Chronic life stressors", "Threat-focused cognitive appraisal patterns"],
          ku: ["ئامادەبوونا بۆماوەیی و فاکتەرێن مێشکی", "فشارێن درێژخایەن یێن ژیانێ", "شێوازێ هزرکرنێ یێ کو تەرکیزێ ل سەر مەترسیێ دکەت"],
        },
        scientificExplanation: {
          ar: "يرتبط اضطراب القلق العام بفرط نشاط اللوزة الدماغية وضعف التنظيم من القشرة الجبهية الأمامية، مع تغيرات في نواقل السيروتونين وGABA.",
          en: "GAD involves heightened amygdala reactivity coupled with reduced prefrontal regulatory control and dysregulation in serotonin and GABA pathways.",
          ku: "گرێدایە ب چالاکیا زێدە یا بادەمۆکا مێشکی (Amygdala) و لاوازیا کۆنترۆلا پێشیا مێشکی، دگەل گوهۆڕینان د سیرۆتۆنین و GABA دا.",
        },
        diagnosticNote: {
          ar: "يُشخَّص فقط من قبل مختص وفق معايير DSM-5 عندما تستمر الأعراض 6 أشهر مع تأثر واضح بالوظيفة اليومية.",
          en: "Diagnosed only by a qualified clinician using DSM-5 criteria when symptoms persist ≥6 months with functional impairment.",
          ku: "ب تنێ ژ لایێ پسپۆرێ دەروونی ڤە ل سەر بنەمایێ DSM-5 دهێتە دەستنیشانکرن.",
        },
        treatments: {
          ar: ["العلاج المعرفي السلوكي (CBT)", "تقنيات الاسترخاء واليقظة الذهنية", "العلاج الدوائي بإشراف طبيب نفسي عند اللزوم"],
          en: ["Cognitive Behavioral Therapy (CBT)", "Relaxation and mindfulness-based interventions", "Pharmacotherapy prescribed by a psychiatrist when indicated"],
          ku: ["چارەسەریا هزری-ڕەفتاری (CBT)", "تەکنیکێن بێهنڤەدان و ئارامیێ", "دەرمانێن پزیشکی ل بن سەرپەرشتیا نۆژدارێ دەروونی"],
        },
        whenToSeekHelp: {
          ar: "اطلب الدعم المهني عندما يعيق القلق نومك أو دراستك أو علاقاتك لعدة أسابيع متتالية.",
          en: "Seek professional support when worry disrupts sleep, study, work, or relationships for several consecutive weeks.",
          ku: "داخوازا هاریکاریا پسپۆری بکە دەمێ دوودلی کارتێکرنێ ل خەو، خواندن یان پەیوەندیێن تە دکەت بۆ چەند حەفتیان.",
        },
        references: ["APA (2022). DSM-5-TR.", "Stein, M. B., & Sareen, J. (2015). Generalized Anxiety Disorder. NEJM."],
      },
      {
        id: "panic_disorder",
        name: {
          ar: "اضطراب الهلع",
          en: "Panic Disorder",
          ku: "تێکچوونا ترسا ناگهانی (پانیک)",
        },
        definition: {
          ar: "نوبات هلع متكررة ومفاجئة مصحوبة بخوف شديد من حدوث نوبات أخرى وتغير في السلوك.",
          en: "Recurrent, unexpected panic attacks accompanied by persistent concern about future attacks.",
          ku: "نۆبەتێن پانیکێ یێن دووبارە و ناگهانی دگەل ترسەکا دژوار ژ دووبارەبوونا وان.",
        },
        symptoms: {
          ar: ["تسارع نبضات القلب وألم أو ضيق في الصدر", "ضيق تنفس أو شعور بالاختناق", "دوخة أو تعرق أو رعشة", "خوف مفاجئ من فقدان السيطرة أو الموت"],
          en: ["Rapid heartbeat and chest tightness", "Shortness of breath or choking sensation", "Dizziness, sweating, or trembling", "Sudden fear of losing control or dying"],
          ku: ["لێدانا بلەز یا دلی و تەنگبوونا سینگی", "تەنگنەفەسی یان هەستکرن ب خەندقینێ", "سەرگێژبوون، خوهدان یان لەرزین", "ترسا ناگهانی ژ ژدەستدانا کۆنترۆلێ"],
        },
        factors: {
          ar: ["حساسية عالية للإشارات الجسدية", "ضغوط نفسية حادة أو صدمات", "عوامل وراثية وحيوية"],
          en: ["High anxiety sensitivity to bodily cues", "Acute stress or trauma", "Genetic and neurobiological vulnerability"],
          ku: ["هەستیاریا بلند بۆ نیشانێن لەشی", "فشارێن دژوار یێن دەروونی", "فاکتەرێن بۆماوەیی"],
        },
        scientificExplanation: {
          ar: "تُفعَّل استجابة الكر والفر في الجهاز العصبي الودي بشكل مفاجئ رغم غياب خطر حقيقي، مما يرفع الأدرينالين بسرعة.",
          en: "A false alarm triggers the sympathetic fight-or-flight surge, releasing adrenaline rapidly despite absence of immediate danger.",
          ku: "سیستەمێ دەماری ب شێوەکێ خەلەت هێمایێ مەترسیێ ددەت و ئەدرینالین بلەز بەرز دبیت بێی هەبوونا مەترسیەکا ڕاستی.",
        },
        diagnosticNote: {
          ar: "يُلزم استبعاد الأسباب الطبية مثل مشاكل القلب أو الغدة الدرقية قبل التشخيص النفسي.",
          en: "Medical conditions such as cardiac or thyroid disorders must be ruled out by a physician first.",
          ku: "دڤێت بەری دەستنیشانکرنا دەروونی، ئەگەرێن پزیشکی یێن دل و غودەیان بهێنە دوورخستن.",
        },
        treatments: {
          ar: ["العلاج المعرفي السلوكي بالتعرض التدريجي للأحاسيس الجسدية", "تمارين تنظيم التنفس وتقنيات التأريض", "خيارات دوائية تحت إشراف الطبيب النفسي"],
          en: ["CBT with interoceptive exposure", "Breathing pacing and grounding techniques", "Psychiatrist-supervised medication options"],
          ku: ["چارەسەریا هزری-ڕەفتاری (CBT)", "ڕاهێنانێن هەناسێ و ئارامبوونێ", "دەرمانێن پزیشکی ب سەرپەرشتیا نۆژداری"],
        },
        whenToSeekHelp: {
          ar: "إذا تكررت النوبات أو بدأت بتجنب الأماكن اليومية خوفاً من حدوثها، راجع مختصاً.",
          en: "Consult a professional if attacks recur or lead you to avoid everyday places.",
          ku: "ئەگەر نۆبەت دووبارە بوون یان تۆ ژ جهان رەڤی ژ ترسا پانیکێ، سەرەدانا پسپۆری بکە.",
        },
        references: ["APA (2022). DSM-5-TR.", "Craske, M. G., & Barlow, D. H. (2014). Panic Disorder."],
      },
      {
        id: "social_anxiety",
        name: {
          ar: "اضطراب القلق الاجتماعي",
          en: "Social Anxiety Disorder",
          ku: "تێکچوونا دوودلیا جڤاکی",
        },
        definition: {
          ar: "خوف واضح ومستمر من المواقف الاجتماعية التي قد يتعرض فيها الشخص لتقييم أو حكم الآخرين.",
          en: "Marked, persistent fear of social situations involving possible scrutiny or negative judgment by others.",
          ku: "ترسەکا دیار و بەردەوام ژ وان رەوشێن جڤاکی یێن کو خەلکێ دی هەلسەنگاندنێ ل مرۆڤی دکەن.",
        },
        symptoms: {
          ar: ["خوف شديد من التحدث أمام الآخرين أو الأكل في مكان عام", "احمرار الوجه أو التعرق أو ارتجاف الصوت", "تجنب الفعاليات والمناسبات الاجتماعية", "تحليل مفرط للتصرفات بعد المواقف الاجتماعية"],
          en: ["Intense fear of public speaking or being observed", "Blushing, sweating, or shaky voice", "Avoidance of social gatherings", "Excessive post-event rumination"],
          ku: ["ترسا دژوار ژ ئاخفتنێ ل بەرامبەر خەلکی", "سوربوونا ڕویی، خوهدان یان لەرزینا دەنگی", "دوورکەفتن ژ کۆمبوون و بۆنەیێن جڤاکی", "هزرکرنا زێدە پشتی رەوشێن جڤاکی"],
        },
        factors: {
          ar: ["تجارب سابقة من الإحراج أو التنمر", "طباع خجولة أو حساسية مفرطة للنقد", "تأثيرات أسرية وبيئية"],
          en: ["Past humiliation or bullying", "Behavioral inhibition and sensitivity to criticism", "Family and social learning influences"],
          ku: ["ئەزموونێن بەرێ یێن شەرمێ یان تەنگاڤکرنێ", "هەستیاریا زێدە بەرامبەر رەخنێ", "فاکتەرێن خێزانی و ژینگەهی"],
        },
        scientificExplanation: {
          ar: "يرتبط بالانتباه الموجَّه نحو الذات وتضخيم احتمالية الرفض الاجتماعي مع تنشيط دوائر التهديد في الدماغ.",
          en: "Driven by self-focused attention, overestimation of negative evaluation, and heightened threat-circuit activation.",
          ku: "گرێدایە ب تەرکیزا زێدە ل سەر خۆ و ترسا مەزن ژ رەتکرنا جڤاکی د مێشکی دا.",
        },
        diagnosticNote: {
          ar: "يختلف عن الخجل الطبيعي بشدته واستمراره (6 أشهر فأكثر) وتأثيره الفعلي على الحياة الدراسية أو المهنية.",
          en: "Distinct from normal shyness by its severity, duration (≥6 months), and real functional impact.",
          ku: "جودایە ژ شەرما سروشتی ب دژواری، بەردەوامی (٦ هەیڤ یان پتر) و کارتێکرن ل سەر ژیانێ.",
        },
        treatments: {
          ar: ["العلاج المعرفي السلوكي الفردي أو الجماعي", "التدريب على المهارات الاجتماعية والتعرض المتدرج", "الأدوية المساعدة عند الحاجة تحت إشراف طبي"],
          en: ["Individual or group CBT", "Gradual exposure and social skills practice", "Medication under medical guidance when needed"],
          ku: ["چارەسەریا CBT یا تاکەکەسی یان کۆم", "ڕاهێنانێن شیانێن جڤاکی و بەرەنگاربوونا هێدی هێدی", "دەرمانێن هاریکار ل بن چاڤدێریا نۆژداری"],
        },
        whenToSeekHelp: {
          ar: "عندما يمنعك القلق من حضور المحاضرات أو العمل أو تكوين صداقات.",
          en: "When fear keeps you from classes, work opportunities, or forming friendships.",
          ku: "دەمێ ترس رێگریێ ل تە دکەت ژ چوونا زانکۆێ، کاری یان چێکرنا هەڤالان.",
        },
        references: ["Clark, D. M., & Wells, A. (1995). Cognitive Model of Social Phobia.", "NICE Guidelines: Social Anxiety Disorder."],
      },
      {
        id: "specific_phobia",
        name: {
          ar: "الرهاب المحدد",
          en: "Specific Phobia",
          ku: "فۆبیایا دیارکری",
        },
        definition: {
          ar: "خوف شديد وغير متناسب من شيء أو موقف محدد مثل المرتفعات أو الطيران أو الإبر أو بعض الحيوانات.",
          en: "Intense, disproportionate fear of a specific object or situation such as heights, flying, needles, or certain animals.",
          ku: "ترسەکا دژوار و نەگونجای ژ تشتەکێ یان رەوشەکا دیارکری وەکی جهێن بلند، فروکێ یان گیانەوەران.",
        },
        symptoms: {
          ar: ["رد فعل قلق فوري عند مواجهة المثير", "تجنب نشط أو تحمل مع ضيق شديد", "اعتراف الشخص بأن الخوف مبالغ فيه غالباً", "استمرارية الأعراض لمدة 6 أشهر فأكثر"],
          en: ["Immediate anxiety response upon exposure", "Active avoidance or intense distress", "Often recognizing the fear is excessive", "Persistence for 6 months or longer"],
          ku: ["بەرسڤدانا دوودلیێ یا دەستبجێ ل دەمێ دیتنێ", "دوورکەفتن ژێ یان ب تەنگاڤیا دژوار رازیبوون", "زانینا کو ترس زێدەیە", "بەردەوامی بۆ ٦ هەیڤان یان پتر"],
        },
        factors: {
          ar: ["تجربة سابقة مؤلمة مرتبطة بالمثير", "التعلم بالملاحظة من المحيط", "استعداد تطوري لتجنب الأخطار المحتملة"],
          en: ["Conditioned traumatic experience", "Observational learning from others", "Preparedness for threat avoidance"],
          ku: ["ئەزموونا تەنگاڤکەر یا بەرێ", "فێربوون ب دیتنێ ژ خەلکێ دی", "ئامادەبوونا سروشتی بۆ دوورکەفتن ژ مەترسیێ"],
        },
        scientificExplanation: {
          ar: "يُفسَّر بالتعلّم الشرطي الكلاسيكي الذي يربط بين مثير محايد واستجابة خوف قوية تُحفظ بالتجنب.",
          en: "Classic fear conditioning links a cue to a fear response, which is maintained through avoidance reinforcement.",
          ku: "ب فێربوونا مەرجی یا کلاسیکی دهێتە شیکارکرن کو تشتەکێ ئاسایی ب ترسێ ڤە گرێ ددەت.",
        },
        diagnosticNote: {
          ar: "يحتاج لتقييم مهني إذا تسبب التجنب بتعطيل الحياة اليومية.",
          en: "Clinical assessment is recommended when avoidance interferes with daily routines.",
          ku: "پێتڤی ب هەلسەنگاندنا پسپۆری یە ئەگەر دوورکەفتن ژیانا ڕۆژانە تێک بدەت.",
        },
        treatments: {
          ar: ["العلاج بالتعرض المتدرج والمنظم", "إزالة التحسس المنهجي وتمارين الاسترخاء", "التعرض بالواقع الافتراضي في بعض العيادات"],
          en: ["Structured graded exposure therapy", "Systematic desensitization with relaxation", "Virtual reality exposure in specialized settings"],
          ku: ["چارەسەریا بەرەنگاربوونا هێدی هێدی", "کێمکرنا هەستیاریێ ب ڕێکا ئارامبوونێ", "بەرەنگاربوون ب ڕاستییا مەجازی"],
        },
        whenToSeekHelp: {
          ar: "إذا أعاق الرهاب سفرك أو علاجك الطبي أو عملك اليومي.",
          en: "If the phobia disrupts travel, medical care, or daily work.",
          ku: "ئەگەر فۆبیا رێگریێ ل گەشت، چارەسەریا پزیشکی یان کارێ تە بکەت.",
        },
        references: ["APA (2022). DSM-5-TR.", "Wolpe, J. (1958). Psychotherapy by Reciprocal Inhibition."],
      },
    ],
  },
  {
    id: "mood",
    count: 3,
    accent: "text-indigo-700 dark:text-indigo-300",
    title: {
      ar: "اضطرابات المزاج",
      en: "Mood Disorders",
      ku: "تێکچوونێن مەزاجی",
    },
    summary: {
      ar: "حالات تؤثر بشكل رئيسي على الحالة الانفعالية والطاقة والدافعية.",
      en: "Conditions primarily affecting emotional state, energy levels, and motivation.",
      ku: "حالەتێن ب شێوەکێ سەرەکی کارتێکرنێ ل سەر هەست، هێز، و هاندانێ دکەن.",
    },
    disorders: [
      {
        id: "major_depression",
        name: {
          ar: "اضطراب الاكتئاب الشديد",
          en: "Major Depressive Disorder",
          ku: "تێکچوونا خەمۆکیا دژوار",
        },
        definition: {
          ar: "مزاج منخفض مستمر أو فقدان للمتعة والاهتمام بالأنشطة لمدة أسبوعين على الأقل مع أعراض جسدية ومعرفية.",
          en: "Persistent depressed mood or loss of interest/pleasure for at least two weeks alongside cognitive and physical changes.",
          ku: "خەمۆکیا بەردەوام یان ژدەستدانا حەز و خۆشیێ بۆ دەمێ دوو حەفتیان یان پتر دگەل نیشانێن لەشی و هزری.",
        },
        symptoms: {
          ar: ["حزن عميق أو شعور بالفراغ", "فقدان الاستمتاع بالأنشطة المعتادة", "تغيرات في النوم أو الشهية", "تعب مستمر وصعوبة في التركيز أو مشاعر ذنب زائدة"],
          en: ["Persistent sadness or emptiness", "Anhedonia (loss of pleasure)", "Sleep or appetite shifts", "Fatigue, concentration trouble, or excessive guilt"],
          ku: ["خەمەکا کویر یان هەستکرن ب ڤالاییێ", "ژدەستدانا حەزێ بۆ چالاکیان", "گوهۆڕین د خەوێ و خارنێ دا", "ماندیبوونا بەردەوام و ب زەحمەت تەرکیزکرن"],
        },
        factors: {
          ar: ["تفاعل العوامل الوراثية والبيولوجية", "فقدان أو ضغوط حياتية مؤلمة", "أنماط تفكير سلبية مزمنة حول الذات والمستقبل"],
          en: ["Gene–environment neurobiological interactions", "Loss, trauma, or chronic stress", "Persistent negative cognitive schemas"],
          ku: ["تێکەلیا فاکتەرێن بۆماوەیی و بایۆلۆژی", "ژدەستدان یان فشارێن گران", "شێوازێن هزرکرنا نەرێنی"],
        },
        scientificExplanation: {
          ar: "يشمل تغيرات في الشبكات العصبية المنظمة للمزاج والمكافأة، وتوازن النواقل العصبية مثل السيروتونين والنورإبينفرين، وتنظيم محور التوتر.",
          en: "Involves mood and reward network changes, monoamine neurotransmission shifts, and HPA-axis stress regulation differences.",
          ku: "تێدا گوهۆڕین د تۆرێن دەماری یێن مەزاج و خەلاتێ و هەڤسەنگیا سیرۆتۆنین و هۆرمونێن فشارێ دا هەنە.",
        },
        diagnosticNote: {
          ar: "يختلف الاكتئاب السريري عن الحزن العابر ويستلزم تقييماً متخصصاً من طبيب أو أخصائي نفسي.",
          en: "Clinical depression differs from ordinary sadness and requires formal clinician evaluation.",
          ku: "خەمۆکیا کلینیکی جودایە ژ خەما ئاسایی و پێتڤی ب هەلسەنگاندنا پسپۆری یە.",
        },
        treatments: {
          ar: ["العلاج المعرفي السلوكي والتفعيل السلوكي", "العلاج النفسي البينشخصي (IPT)", "الأدوية المضادة للاكتئاب بإشراف طبيب نفسي"],
          en: ["CBT and Behavioral Activation", "Interpersonal Psychotherapy (IPT)", "Antidepressant medication guided by a psychiatrist"],
          ku: ["چارەسەریا CBT و چالاککرنا ڕەفتاری", "چارەسەریا پەیوەندیان (IPT)", "دەرمانێن دژی خەمۆکیێ ل بن چاڤدێریا نۆژداری"],
        },
        whenToSeekHelp: {
          ar: "اطلب المساعدة فوراً إذا استمرت الأعراض لأكثر من أسبوعين أو رافقتها أفكار إيذاء النفس (خط الطوارئ: 80025050).",
          en: "Seek care promptly if symptoms persist over two weeks, and call emergency support immediately if self-harm thoughts arise (80025050).",
          ku: "بلەز داخوازا هاریکاریێ بکە ئەگەر پتر ژ دوو حەفتیان بەردەوام بوو یان هزرێن زیان گەهاندنا ب خۆ هەبوون (80025050).",
        },
        references: ["WHO (2023). Depressive Disorder Fact Sheet.", "Beck, A. T. (1967). Depression: Clinical, Experimental, and Theoretical Aspects."],
      },
      {
        id: "bipolar",
        name: {
          ar: "اضطراب ثنائي القطب",
          en: "Bipolar Disorder",
          ku: "تێکچوونا دوو جەمسەری",
        },
        definition: {
          ar: "حالة تتميز بتقلبات واضحة بين نوبات من الارتفاع غير المعتاد في المزاج والطاقة (هوس أو هوس خفيف) ونوبات اكتئاب.",
          en: "Characterized by distinct shifts between periods of elevated mood/energy (mania or hypomania) and depressive episodes.",
          ku: "گوهۆڕینێن بەرچاڤ د ناڤبەرا دەمێن مەزاج و هێزا زێدە (هەوەس) و دەمێن خەمۆکیێ دا.",
        },
        symptoms: {
          ar: ["في نوبة الهوس: قلة الحاجة للنوم، تسارع الأفكار، نشاط زائد", "في نوبة الهوس: قرارات مندفعة أو ثقة مبالغ فيها", "في نوبة الاكتئاب: حزن عميق، تعب وفقدان الاهتمام", "فترة توازن نسبي بين النوبات أحياناً"],
          en: ["Mania: decreased need for sleep, racing thoughts, high energy", "Mania: impulsive decisions or inflated confidence", "Depression: low mood, fatigue, loss of interest", "Often interspersed with stable mood periods"],
          ku: ["د نۆبەتا هەوەسێ دا: کێم پێتڤیبوون ب خەوێ، هزرێن بلەز، هێزا زێدە", "د نۆبەتا هەوەسێ دا: بریارێن ب پەلە", "د نۆبەتا خەمۆکیێ دا: خەم و ماندیبوون", "جارنا دەمێن ئارام د ناڤبەرا نۆبەتان دا"],
        },
        factors: {
          ar: ["استعداد وراثي قوي نسبياً", "اختلافات في تنظيم الإيقاع اليومي والنوم", "محفزات بيئية وضغوط حادة"],
          en: ["Substantial genetic heritability", "Circadian rhythm and sleep vulnerability", "Stressful life triggers"],
          ku: ["فاکتەرێن بۆماوەیی یێن بهێز", "تێکچوونا ریتما خەوێ و لەشی", "فشارێن دژوار یێن ژیانێ"],
        },
        scientificExplanation: {
          ar: "تُظهر الدراسات العصبية تغيرات في اتصال المناطق المنظمة للانفعال والساعة البيولوجية في الدماغ.",
          en: "Neuroimaging highlights differences in emotion-regulation circuits and circadian clock mechanisms.",
          ku: "ڤەکۆلینێن دەمارناسیێ گوهۆڕینان د تۆرێن ڕێکخستنا هەست و دەمژمێرا بایۆلۆژی یا مێشکی دا دیار دکەن.",
        },
        diagnosticNote: {
          ar: "يتطلب تشخيصاً دقيقاً من طبيب نفسي مختص لتمييزه عن الاكتئاب الأحادي وتحديد النوع بدقة.",
          en: "Requires specialist psychiatric evaluation to distinguish bipolar subtypes from unipolar depression.",
          ku: "پێتڤی ب دەستنیشانکرنا هویر یا نۆژدارێ دەروونی یە بۆ جوداکرنێ ژ خەمۆکیا ئاسایی.",
        },
        treatments: {
          ar: ["مثبتات المزاج والأدوية بإشراف طبيب نفسي", "العلاج النفسي التعليمي وتنظيم الإيقاع اليومي (IPSRT)", "تنظيم النوم وتجنب المنبهات"],
          en: ["Mood stabilizers under psychiatrist care", "Psychoeducation and IPSRT rhythm therapy", "Consistent sleep routine"],
          ku: ["دەرمانێن هەڤسەنگکرنا مەزاجی ل بن سەرپەرشتیا نۆژداری", "فێرکردنا دەروونی و ڕێکخستنا ریتما ژیانێ", "ڕێکخستنا خەوێ"],
        },
        whenToSeekHelp: {
          ar: "عند حدوث تغيرات شديدة في النوم والطاقة والقرارات تؤثر على السلامة أو العلاقات.",
          en: "Seek psychiatric care when sharp shifts in sleep, energy, or behavior affect safety or relationships.",
          ku: "دەمێ گوهۆڕینێن توند د خەو، هێز، و بریاران دا کارتێکرنێ ل سەر سلامەتی یان پەیوەندیان دکەن.",
        },
        references: ["APA (2022). DSM-5-TR.", "Grande, I. et al. (2016). Bipolar disorder. The Lancet."],
      },
      {
        id: "seasonal_depression",
        name: {
          ar: "الاكتئاب الموسمي (SAD)",
          en: "Seasonal Affective Disorder (SAD)",
          ku: "خەمۆکیا وەرزی (SAD)",
        },
        definition: {
          ar: "نمط من الاكتئاب يتكرر في فصول محددة من السنة، غالباً في الخريف والشتاء عند قلة ضوء الشمس.",
          en: "A seasonal pattern of depression recurring at specific times of year, most commonly autumn and winter.",
          ku: "شێوازەکێ خەمۆکیێ یە کو د وەرزێن دیارکری یێن سالێ دا دووبارە دبیت، ب تایبەتی د پاییز و زڤستانێ دا.",
        },
        symptoms: {
          ar: ["انخفاض المزاج والطاقة خلال فصل الشتاء", "زيادة الرغبة في النوم والنشويات", "صعوبة التركيز والانسحاب الاجتماعي", "تحسن واضح مع عودة الربيع والصيف"],
          en: ["Winter low mood and sluggishness", "Increased sleep and carbohydrate craving", "Concentration trouble and social withdrawal", "Improvement during spring and summer"],
          ku: ["نزمبوونا مەزاج و هێزێ د زڤستانێ دا", "خەوا زێدە و حەزا پتر بۆ خارنێ", "دوورکەفتنا جڤاکی و لاوازیا تەرکیزێ", "باشبوون د بهار و هاڤینێ دا"],
        },
        factors: {
          ar: ["قلة التعرض لضوء النهار الطبيعي", "تغير إفراز الميلاتونين والسيروتونين", "اضطراب الساعة البيولوجية"],
          en: ["Reduced natural daylight exposure", "Altered melatonin and serotonin rhythms", "Circadian phase shift"],
          ku: ["کێمبوونا ڕۆناهیا ڕۆژێ یا سروشتی", "گوهۆڕین د مێلاتۆنین و سیرۆتۆنین دا", "تێکچوونا دەمژمێرا بایۆلۆژی"],
        },
        scientificExplanation: {
          ar: "يرتبط تغير طول النهار بإشارات الشبكية إلى النواة فوق التصالبية المسؤولة عن ضبط الساعة البيولوجية.",
          en: "Daylight shifts alter retinal signaling to the suprachiasmatic nucleus, affecting circadian mood regulation.",
          ku: "کێمبوونا دەمێ ڕۆژێ کارتێکرنێ ل سەر سەنتەرێ ڕێکخستنا دەمژمێرا بایۆلۆژی د مێشکی دا دکەت.",
        },
        diagnosticNote: {
          ar: "يُشخَّص عندما يتكرر النمط الموسمي لعامين متتاليين على الأقل.",
          en: "Identified clinically when the seasonal pattern recurs for at least two consecutive years.",
          ku: "دهێتە دەستنیشانکرن دەمێ ئەڤ شێوازێ وەرزی دوو سالان ل دویف ئێک دووبارە دبیت.",
        },
        treatments: {
          ar: ["العلاج بالضوء الساطع صباحاً", "التعرض اليومي للشمس والمشي في الخارج", "العلاج المعرفي السلوكي أو الدوائي عند اللزوم"],
          en: ["Morning bright light therapy", "Daily outdoor daylight and movement", "CBT or medication when needed"],
          ku: ["چارەسەریا ب ڕۆناهیێ ل سپێدێ", "چوونا بەر هەتاڤێ و پیاسەکرن", "چارەسەریا CBT یان دەرمان"],
        },
        whenToSeekHelp: {
          ar: "إذا لاحظت تكرر انخفاض المزاج كل شتاء مع صعوبة في الدراسة أو العمل.",
          en: "When recurring winter mood drops repeatedly impair study or work.",
          ku: "ئەگەر هەمی زڤستانان مەزاجێ تە نزم ببیت و کارتێکرنێ ل خواندن یان کاری بکەت.",
        },
        references: ["Rosenthal, N. E. et al. (1984). Seasonal Affective Disorder.", "NIMH: Seasonal Affective Disorder."],
      },
    ],
  },
  {
    id: "trauma",
    count: 2,
    accent: "text-teal-700 dark:text-teal-300",
    title: {
      ar: "اضطرابات الصدمة والضغط",
      en: "Trauma & Stress-Related Disorders",
      ku: "تێکچوونێن تروما و فشارێ",
    },
    summary: {
      ar: "استجابات نفسية معقدة قد تظهر بعد التعرض لأحداث صادمة أو مهددة للسلامة.",
      en: "Complex psychological responses following exposure to traumatic or life-threatening events.",
      ku: "بەرسڤدانێن دەروونی یێن کو پشتی ڕوودانێن گران یان ترسناک دەردکەڤن.",
    },
    disorders: [
      {
        id: "ptsd",
        name: {
          ar: "اضطراب ما بعد الصدمة (PTSD)",
          en: "Post-Traumatic Stress Disorder (PTSD)",
          ku: "تێکچوونا فشارا پشتی ترومایێ (PTSD)",
        },
        definition: {
          ar: "حالة قد تتطور بعد التعرض لحدث صادم وتتميز بذكريات اقتحامية وتجنب وفرط يقظة تستمر أكثر من شهر.",
          en: "A condition following trauma marked by intrusive memories, avoidance, negative mood shifts, and hyperarousal lasting over one month.",
          ku: "حالەتەکە پشتی ترومایەکێ رووددەت و ب بیرئینانێن زۆر، دوورکەفتن و زێدە هۆشیاریێ پتر ژ هەیڤەکێ دهێتە نیاسین.",
        },
        symptoms: {
          ar: ["ذكريات مؤلمة أو كوابيس أو استرجاع الحدث", "تجنب الأماكن أو الأشخاص المذكرين بالصدمة", "فرط اليقظة وسهولة الإجفال وصعوبة النوم", "شعور بالانفصال أو الخدر العاطفي"],
          en: ["Intrusive memories, nightmares, or flashbacks", "Avoidance of trauma reminders", "Hypervigilance, startle response, sleep trouble", "Emotional numbing or detachment"],
          ku: ["بیرئینانێن دژوار یان خەوێن ترسناک", "دوورکەفتن ژ جهێن کو ترومایێ دئیننە بیرا مرۆڤی", "هۆشیاریا زێدە و ب زەحمەت نڤستن", "ساریا هەستان"],
        },
        factors: {
          ar: ["شدة الحدث الصادم وتكراره", "مستوى الدعم الاجتماعي بعد الحدث", "تاريخ سابق من الضغوط أو الصدمات"],
          en: ["Severity and duration of traumatic exposure", "Availability of post-trauma social support", "Prior adversity or stress history"],
          ku: ["دژواری و دووبارەبوونا ترومایێ", "ئاستێ پشتەڤانیا جڤاکی پشتی روودانێ", "فشار یان ترومایێن بەرێ"],
        },
        scientificExplanation: {
          ar: "تؤثر الصدمة في معالجة الذاكرة داخل الحُصين (Hippocampus) مع استمرار حالة الإنذار في اللوزة الدماغية.",
          en: "Trauma disrupts contextual memory integration in the hippocampus while keeping amygdala threat alarms active.",
          ku: "تروما کارتێکرنێ ل سەر تۆمارکرنا بیرێ د هیپۆکامپوسی دا دکەت و هێمایێ مەترسیێ د مێشکی دا چالاک دهێلیت.",
        },
        diagnosticNote: {
          ar: "يُلزم تقييم أخصائي أو طبيب نفسي متمرس لتشخيصه بعد مرور أكثر من شهر على الحدث.",
          en: "Requires specialist assessment when symptoms last longer than one month post-event.",
          ku: "پێتڤی ب هەلسەنگاندنا پسپۆرێ دەروونی یە دەمێ نیشان پتر ژ هەیڤەکێ بەردەوام بن.",
        },
        treatments: {
          ar: ["العلاج المعرفي لمعالجة الصدمة (CPT)", "علاج إزالة التحسس وإعادة المعالجة بحركات العين (EMDR)", "برامج الدعم النفسي المتخصصة مثل مراكز علاج الصدمات"],
          en: ["Cognitive Processing Therapy (CPT)", "Eye Movement Desensitization and Reprocessing (EMDR)", "Specialized trauma-focused counseling"],
          ku: ["چارەسەریا هزری بۆ ترومایێ (CPT)", "چارەسەریا ب لڤینا چاڤان (EMDR)", "سەنتەرێن تایبەتمەند یێن چارەسەریا ترومایێ"],
        },
        whenToSeekHelp: {
          ar: "يمكنك الاستفادة من مراكز الدعم المتخصصة في دهوك المدرجة في قسم PSYCHMAP.",
          en: "Explore specialized trauma and support centers in Duhok listed inside PSYCHMAP.",
          ku: "تۆ دکاری سەرەدانا سەنتەرێن تایبەتمەند ل دهۆکێ بکەی یێن د بەشێ PSYCHMAP دا هاتین.",
        },
        references: ["APA (2022). DSM-5-TR.", "Bisson, J. I. et al. (2013). Psychological therapies for chronic PTSD."],
      },
      {
        id: "acute_stress",
        name: {
          ar: "اضطراب الضغط الحاد",
          en: "Acute Stress Disorder",
          ku: "تێکچوونا فشارا دژوار",
        },
        definition: {
          ar: "استجابة نفسية شديدة تحدث خلال الفترة من 3 أيام إلى شهر واحد بعد التعرض لحدث صادم.",
          en: "Severe stress reaction occurring between 3 days and 1 month after a traumatic event.",
          ku: "بەرسڤدانەکا دەروونی یا دژوار کو ژ ٣ ڕۆژان هەتا هەیڤەکێ پشتی روودانەکا ترومایێ دەردکەڤیت.",
        },
        symptoms: {
          ar: ["صدمة ذهنية أو شعور بأن الواقع غير حقيقي", "استرجاعات أو كوابيس متكررة للحدث", "قلق حاد وصعوبة في النوم والتركيز", "تجنب الحديث عن الحدث أو ما يذكر به"],
          en: ["Shock or derealization", "Recurring flashbacks or nightmares", "Intense anxiety, poor sleep, poor focus", "Avoidance of reminders"],
          ku: ["شۆک یان هەستکرن کو ڕاستی نە ڕاستیە", "خەوێن ترسناک و بیرئینانێن زۆر", "دوودلیا توند و بێ خەوی", "دوورکەفتن ژ بەحسکرنا روودانێ"],
        },
        factors: {
          ar: ["طبيعة الحدث المفاجئ والمهدد", "غياب بيئة آمنة ومطَمئِنة مباشرة", "ضغوط جسدية أو نفسية مرافقة"],
          en: ["Sudden, threatening nature of the event", "Lack of immediate safety and support", "Concurrent physical or emotional strain"],
          ku: ["شێوازێ ناگهانی یێ روودانێ", "نەبوونا ژینگەهەکا ئارام دەستبجێ", "فشارێن لەشی و دەروونی"],
        },
        scientificExplanation: {
          ar: "استجابة عصبية وغدية مكثفة في المرحلة الحادة لحماية الفرد، لكنها تحتاج احتواءً حتى لا تتحول إلى PTSD.",
          en: "An intense acute neuroendocrine alarm response that benefits from early stabilization to reduce PTSD risk.",
          ku: "بەرسڤدانەکا دەماری یا دژوارە د دەستپێکێ دا و پێتڤی ب ئارامکرنا بلەز هەیە.",
        },
        diagnosticNote: {
          ar: "إذا استمرت الأعراض أكثر من شهر واحد فقد يعيد المختص التقييم لاحتمالية PTSD.",
          en: "If symptoms persist beyond one month, clinicians reassess for PTSD.",
          ku: "ئەگەر نیشان پتر ژ هەیڤەکێ بەردەوام بوون، پسپۆر دووبارە هەلسەنگاندنێ بۆ PTSD دکەت.",
        },
        treatments: {
          ar: ["الإسعاف النفسي الأولي وطمأنة الشخص في بيئة آمنة", "العلاج المعرفي السلوكي المختصر المركز على الصدمة", "الدعم الأسري والاجتماعي وتنظيم النوم"],
          en: ["Psychological First Aid and stabilization", "Brief trauma-focused CBT", "Social support and sleep protection"],
          ku: ["فریاگوزاریا دەروونی یا دەستپێکی", "چارەسەریا کورت یا CBT", "پشتەڤانیا خێزانێ و ڕێکخستنا خەوێ"],
        },
        whenToSeekHelp: {
          ar: "في حال استمرار الكوابيس أو الهلع أو الانعزال بعد الحدث لعدة أيام متتالية.",
          en: "When nightmares, panic, or withdrawal remain intense for consecutive days post-event.",
          ku: "ئەگەر خەوێن ترسناک یان ترس چەند ڕۆژان ل دویف ئێک بەردەوام بوون.",
        },
        references: ["WHO (2011). Psychological First Aid Guide.", "Bryant, R. A. (2018). Acute Stress Disorder."],
      },
    ],
  },
  {
    id: "eating",
    count: 3,
    accent: "text-purple-700 dark:text-purple-300",
    title: {
      ar: "اضطرابات الأكل",
      en: "Eating Disorders",
      ku: "تێکچوونێن خارنێ",
    },
    summary: {
      ar: "اضطرابات خطيرة في علاقة الإنسان بالطعام وصورة الجسد تتطلب رعاية متكاملة.",
      en: "Serious disruptions in eating behaviors and body image requiring multidisciplinary care.",
      ku: "تێکچوونێن گران د پەیوەندیا مرۆڤی دگەل خارنێ و شێوەیێ لەشی دا کو پێتڤی ب چاڤدێریا پزیشکی نە.",
    },
    disorders: [
      {
        id: "anorexia",
        name: {
          ar: "فقدان الشهية العصبي",
          en: "Anorexia Nervosa",
          ku: "نەخۆشیا کێم خارنێ (ئەنۆرێکسیا)",
        },
        definition: {
          ar: "تقييد شديد للطعام يؤدي لانخفاض وزن الجسم بشكل خطير مع خوف مفرط من زيادة الوزن واضطراب صورة الجسد.",
          en: "Severe restriction of food intake leading to dangerously low weight, intense fear of weight gain, and distorted body image.",
          ku: "کێمکرنا دژوار یا خارنێ کو دبیتە ئەگەرێ کێمبوونا کێشێ یا مەترسیدار دگەل ترسا زێدە ژ قەلەوبوونێ.",
        },
        symptoms: {
          ar: ["تجنب الأكل وحساب السعرات بشكل قهري", "انخفاض حاد في الوزن والضعف العام", "خوف مستمر من السمنة رغم النحافة", "دوخة وبرد أطراف واضطرابات هرمونية"],
          en: ["Strict food restriction and calorie preoccupation", "Low body weight and fatigue", "Persistent fear of gaining weight", "Dizziness, cold intolerance, hormonal disruption"],
          ku: ["دوورکەفتن ژ خارنێ و ژمارتنا کالۆریان ب زێدەهی", "کێمبوونا زۆر یا کێشێ و لاوازی", "ترسا بەردەوام ژ قەلەوبوونێ", "سەرگێژبوون و ساربوونا دەست و پێیان"],
        },
        factors: {
          ar: ["ضغوط معايير الجمال المجتمعية والإعلامية", "الكمالية والقلق المرتفع", "عوامل وراثية ونفسية"],
          en: ["Sociocultural appearance pressures", "Perfectionism and anxiety traits", "Genetic and psychological factors"],
          ku: ["فشارێن پێڤەرێن جوانیێ د جڤاکی دا", "داخوازا کەمالێ و دوودلیا بلند", "فاکتەرێن بۆماوەیی و دەروونی"],
        },
        scientificExplanation: {
          ar: "يؤثر نقص التغذية في كيمياء الدماغ والهرمونات مما يزيد صعوبة التقييم الواقعي لصورة الجسد.",
          en: "Starvation alters brain neurochemistry and endocrine pathways, reinforcing distorted self-perception.",
          ku: "کێمخوارن کارتێکرنێ ل کێمیا مێشکی و هۆرمونان دکەت و دیتنا شێوەیێ لەشی تێک ددەت.",
        },
        diagnosticNote: {
          ar: "حالة طبية ونفسية تحتاج متابعة مشتركة من طبيب وتغذوي وأخصائي نفسي.",
          en: "Requires coordinated medical, nutritional, and psychiatric assessment.",
          ku: "پێتڤی ب چاڤدێریا پزیشکی، خۆراکی، و دەروونی یا هەڤپشک هەیە.",
        },
        treatments: {
          ar: ["التأهيل الغذائي الآمن بإشراف طبي", "العلاج الأسري والعلاج المعرفي السلوكي المخصص", "الدعم الطبي لمعالجة المضاعفات"],
          en: ["Medically supervised nutritional restoration", "Family-Based Therapy and specialized CBT-E", "Medical monitoring of complications"],
          ku: ["چاککرنا خۆراکێ ب سەرپەرشتیا پزیشکی", "چارەسەریا خێزانی و CBT-E", "چاڤدێریا پزیشکی بۆ سلامەتیا لەشی"],
        },
        whenToSeekHelp: {
          ar: "اطلب رعاية طبية ونفسية مبكرة فور ملاحظة فقدان وزن سريع أو رفض شديد للطعام.",
          en: "Seek prompt medical and psychological evaluation at signs of rapid weight loss or severe food restriction.",
          ku: "بلەز سەرەدانا نۆژداری بکە ئەگەر کێش ب لەز کێم بوو یان خارن هاتە رەتکرن.",
        },
        references: ["APA (2022). DSM-5-TR.", "Fairburn, C. G. (2008). Cognitive Behavior Therapy and Eating Disorders."],
      },
      {
        id: "bulimia",
        name: {
          ar: "الشره المرضي العصبي",
          en: "Bulimia Nervosa",
          ku: "زێدەخارنا نەخۆشانە (بولیمیا)",
        },
        definition: {
          ar: "نوبات متكررة من الأكل بنهم مع فقدان السيطرة يتبعها سلوكيات تعويضية غير صحية لمنع زيادة الوزن.",
          en: "Recurrent episodes of binge eating with loss of control followed by unhealthy compensatory behaviors.",
          ku: "نۆبەتێن دووبارە یێن خارنا زێدە دگەل ژدەستدانا کۆنترۆلێ و پشتی وێ ڕەفتارێن نەساخلەم بۆ نەهێلانا قەلەوبوونێ.",
        },
        symptoms: {
          ar: ["تناول كميات كبيرة من الطعام في وقت قصير", "شعور حاد بالذنب والخجل بعد النوبة", "سلوكيات تعويضية مثل التقيؤ المتعمد أو الرياضة المفرطة", "انشغال دائم بالوزن وشكل الجسم"],
          en: ["Rapid consumption of large amounts of food", "Intense guilt and shame afterward", "Compensatory behaviors (purging, extreme exercise)", "Preoccupation with body shape and weight"],
          ku: ["خارنا قەبارەکا مەزن د دەمەکێ کورت دا", "هەستکرن ب شەرم و گونەهێ پشتی خارنێ", "ڕەفتارێن قەرەبووکرنێ یێن نەساخلەم", "مژوولبوونا بەردەوام ب کێشێ ڤە"],
        },
        factors: {
          ar: ["الحرمان الغذائي الصارم الذي يحفز النوبات", "تنظيم عاطفي غير متوازن", "ضغوط صورة الجسد"],
          en: ["Strict dieting cycles triggering binges", "Emotion regulation difficulties", "Body dissatisfaction pressures"],
          ku: ["رێجیمێن توند یێن کو نۆبەتان دروست دکەن", "زەحمەتی د ڕێکخستنا هەستان دا", "فشارێن شێوەیێ لەشی"],
        },
        scientificExplanation: {
          ar: "تؤدي دورة التقييد والحرمان إلى خلل في إشارات الشبع والمكافأة في الدماغ فتتكرر نوبات النهم.",
          en: "Restriction–binge cycles destabilize satiety and dopamine reward cues, perpetuating the pattern.",
          ku: "زڤروکا برسیکرن و زێدەخارنێ تۆرێن تێربوون و خەلاتێ د مێشکی دا تێک ددەت.",
        },
        diagnosticNote: {
          ar: "قد يبدو الوزن طبيعياً، لذا يعتمد الكشف على التقييم الطبي والنفسي المتخصص.",
          en: "Body weight is often normal, making careful clinical assessment essential.",
          ku: "کێشا لەشی گەلەک جاران ئاسایی یە، لەورا پێتڤی ب هەلسەنگاندنا پسپۆری یە.",
        },
        treatments: {
          ar: ["العلاج المعرفي السلوكي المحسّن لاضطرابات الأكل (CBT-E)", "تنظيم وجبات متوازنة بمساعدة مختص تغذية", "المتابعة الطبية للوقاية من مضاعفات الكهارل والأسنان"],
          en: ["Enhanced CBT for Eating Disorders (CBT-E)", "Regular meal planning with a dietitian", "Medical checks for electrolyte and dental health"],
          ku: ["چارەسەریا CBT-E", "ڕێکخستنا خارنەکا هەڤسەنگ", "چاڤدێریا پزیشکی بۆ سلامەتیا لەشی"],
        },
        whenToSeekHelp: {
          ar: "اطلب الدعم المهني فور تكرر نوبات النهم أو السلوكيات التعويضية، فهي قابلة للعلاج بفعالية.",
          en: "Reach out promptly when binge-purge cycles occur; evidence-based treatments are effective.",
          ku: "بلەز داخوازا هاریکاریێ بکە، چونکی ئەڤ حالەتە ب ڕێکێن زانستی دهێتە چارەسەرکرن.",
        },
        references: ["APA (2022). DSM-5-TR.", "NICE Guidelines: Eating Disorders."],
      },
      {
        id: "binge_eating",
        name: {
          ar: "اضطراب الأكل بنهم",
          en: "Binge Eating Disorder",
          ku: "تێکچوونا خارنا بێ کۆنترۆل",
        },
        definition: {
          ar: "نوبات متكررة من تناول كميات كبيرة من الطعام بسرعة مع شعور بفقدان السيطرة وضيق نفسي، دون سلوكيات تعويضية.",
          en: "Recurrent episodes of eating large quantities of food with loss of control and distress, without compensatory purging.",
          ku: "نۆبەتێن دووبارە یێن خارنا زێدە بێی کۆنترۆل دگەل تەنگاڤیا دەروونی، بێی ڕەفتارێن قەرەبووکرنێ.",
        },
        symptoms: {
          ar: ["الأكل حتى الامتلاء المؤلم أو دون شعور بالجوع", "الأكل بسرعة أو على انفراد بسبب الحرج", "شعور بالحزن أو الذنب أو الاشمئزاز بعد النوبة", "تقلب المزاج والضغط النفسي المرتبط بالطعام"],
          en: ["Eating until uncomfortably full or when not hungry", "Eating rapidly or alone due to embarrassment", "Distress, guilt, or low mood afterward", "Stress-linked eating cycles"],
          ku: ["خارن هەتا تێربوونا ب ئێش یان بێ برسیبوون", "خارنا بلەز یان ب تنێ ژ شەرمی", "هەستکرن ب گونەهـ و خەمێ پشتی خارنێ", "پەیوەندیا فشارا دەروونی ب خارنێ ڤە"],
        },
        factors: {
          ar: ["الأكل العاطفي كآلية للتهدئة", "ضغوط نفسية مزمنة وقلة النوم", "عوامل حيوية ومزاجية"],
          en: ["Emotional eating as coping", "Chronic stress and poor sleep", "Biological and mood factors"],
          ku: ["خارنا هەستی وەکی ڕێکا ئارامبوونێ", "فشارێن درێژخایەن و کێمخەوی", "فاکتەرێن بایۆلۆژی"],
        },
        scientificExplanation: {
          ar: "يُنشط الطعام عالي الطاقة دوائر المكافأة في الدماغ مؤقتاً لتخفيف التوتر، مما يعزز التكرار السلوكي.",
          en: "Energy-dense foods transiently activate reward circuitry to soothe distress, reinforcing repetition.",
          ku: "خارن ب شێوەکێ دەمکی ناڤەندێن خەلاتێ د مێشکی دا چالاک دکەت بۆ کێمکرنا فشارێ.",
        },
        diagnosticNote: {
          ar: "يعتمد التشخيص على تكرار النوبات أسبوعياً لمدة ثلاثة أشهر على الأقل.",
          en: "Assessed clinically when episodes recur at least weekly for three months.",
          ku: "ل سەر بنەمایێ دووبارەبوونا هەفتانە بۆ سێ هەیڤان دهێتە هەلسەنگاندن.",
        },
        treatments: {
          ar: ["العلاج المعرفي السلوكي (CBT) وتنظيم الانفعالات", "الأكل الواعي وتأسيس روتين وجبات منتظم", "استشارة مختص تغذية أو طبيب نفسي عند الحاجة"],
          en: ["CBT and emotion-regulation therapy", "Mindful eating and structured meal routines", "Dietitian or psychiatrist support when appropriate"],
          ku: ["چارەسەریا CBT و ڕێکخستنا هەستان", "خارنا ب هۆشیاری و ڕێکخستنا دانێن خارنێ", "راوێژا پسپۆرێ خۆراکێ یان نۆژدارێ دەروونی"],
        },
        whenToSeekHelp: {
          ar: "عندما تتحول علاقتك بالطعام إلى مصدر مستمر للضيق أو فقدان السيطرة.",
          en: "When eating episodes become a recurring source of distress or loss of control.",
          ku: "دەمێ خارن دبیتە ئەگەرێ تەنگاڤیا بەردەوام یان ژدەستدانا کۆنترۆلێ.",
        },
        references: ["APA (2022). DSM-5-TR.", "Brownley, K. A. et al. (2016). Binge-Eating Disorder in Adults."],
      },
    ],
  },
  {
    id: "personality",
    count: 2,
    accent: "text-rose-700 dark:text-rose-300",
    title: {
      ar: "اضطرابات الشخصية",
      en: "Personality Disorders",
      ku: "تێکچوونێن کەسایەتیێ",
    },
    summary: {
      ar: "أنماط طويلة الأمد في التفكير والانفعال والعلاقات تختلف بشكل واضح عن التوقعات المعتادة وتسبب ضيقاً.",
      en: "Enduring patterns of thinking, emotion, and relating that cause distress or interpersonal difficulty.",
      ku: "شێوازێن درێژخایەن یێن هزرکرن، هەست، و پەیوەندیان کو دبنه ئەگەرێ تەنگاڤیێ.",
    },
    disorders: [
      {
        id: "borderline",
        name: {
          ar: "اضطراب الشخصية الحدية (BPD)",
          en: "Borderline Personality Disorder (BPD)",
          ku: "تێکچوونا کەسایەتیا سنوری (BPD)",
        },
        definition: {
          ar: "نمط يتميز بعدم استقرار شديد في الانفعالات والعلاقات وصورة الذات مع اندفاعية وحساسية عالية تجاه الهجر.",
          en: "A pattern of intense emotional instability, shifting relationships and self-image, impulsivity, and fear of abandonment.",
          ku: "شێوازەکێ ب نەسەقامگیریا دژوار یا هەستان، پەیوەندیان، و وێنەیێ خۆ دگەل ترسا بلند ژ هێلانێ.",
        },
        symptoms: {
          ar: ["تقلبات مزاجية وانفعالية حادة وسريعة", "خوف قوي من الرفض أو الهجر", "علاقات متأرجحة بين القرب الشديد والبعد", "شعور مزمن بالفراغ أو قرارات مندفعة"],
          en: ["Rapid, intense emotional shifts", "Strong fear of abandonment or rejection", "Unstable intense relationships", "Chronic emptiness or impulsive behavior"],
          ku: ["گوهۆڕینێن بلەز و دژوار د هەستان دا", "ترسا بهێز ژ رەتکرن یان هێلانێ", "پەیوەندیێن نەسەقامگیر", "هەستکرنا بەردەوام ب ڤالاییێ"],
        },
        factors: {
          ar: ["حساسية انفعالية بيولوجية عالية", "بيئات طفولة غير داعمة أو تجارب صدمة", "صعوبات في تعلم مهارات التنظيم العاطفي"],
          en: ["High biological emotional sensitivity", "Invalidating environments or trauma", "Emotion-regulation learning gaps"],
          ku: ["هەستیاریا بایۆلۆژی یا بلند", "تروما یان ژینگەهێن نەپشتەڤان د زارۆکینیێ دا", "لاوازیا شارەزاییێن ڕێکخستنا هەستان"],
        },
        scientificExplanation: {
          ar: "تُظهر الأبحاث تفاعلاً سريعاً في أنظمة الانفعال مع وقت أطول للعودة إلى الهدوء، وهو ما تستهدفه علاجات المهارات.",
          en: "Research shows high emotional reactivity and slower baseline recovery—directly addressed by structured skills therapies.",
          ku: "ڤەکۆلین دیار دکەن کو هەست بلەز چالاک دبن و درەنگتر ئارام دبن، و ئەڤە ب ڕاهێنانێ دهێتە چاککرن.",
        },
        diagnosticNote: {
          ar: "يُشخَّص فقط بعد تقييم سريري معمق ومستمر لدى أخصائي أو طبيب نفسي متمرس.",
          en: "Diagnosed solely through thorough longitudinal assessment by a qualified specialist.",
          ku: "ب تنێ ب هەلسەنگاندنەکا کویر یا پسپۆرێ دەروونی دهێتە دەستنیشانکرن.",
        },
        treatments: {
          ar: ["العلاج السلوكي الجدلي (DBT) — العلاج الذهبي الموصى به", "العلاج المرتكز على التذهن (MBT)", "المتابعة الطبية عند وجود أعراض مصاحبة كالاكتئاب أو القلق"],
          en: ["Dialectical Behavior Therapy (DBT)", "Mentalization-Based Treatment (MBT)", "Targeted medication for co-occurring symptoms"],
          ku: ["چارەسەریا ڕەفتاری یا جەدەلی (DBT)", "چارەسەریا MBT", "دەرمان بۆ نیشانێن هەڤدەم ل بن چاڤدێریا نۆژداری"],
        },
        whenToSeekHelp: {
          ar: "في حال وجود صعوبة شديدة في ضبط الانفعال أو أفكار إيذاء النفس، تواصل مع مختص أو خط الطوارئ 80025050.",
          en: "Seek professional help for overwhelming emotional swings, and call 80025050 immediately if self-harm feels imminent.",
          ku: "دەمێ هەست دژوار و بێ کۆنترۆل دبن سەرەدانا پسپۆری بکە، و بۆ تەنگاڤیا خۆکوشتن پەیوەندیێ ب 80025050 بکە.",
        },
        references: ["Linehan, M. M. (1993). Cognitive-Behavioral Treatment of Borderline Personality Disorder.", "APA (2022). DSM-5-TR."],
      },
      {
        id: "narcissistic",
        name: {
          ar: "اضطراب الشخصية النرجسية (NPD)",
          en: "Narcissistic Personality Disorder (NPD)",
          ku: "تێکچوونا کەسایەتیا نەرجسی (NPD)",
        },
        definition: {
          ar: "نمط طويل الأمد يتضمن تضخماً في الإحساس بالأهمية وحاجة مفرطة للإعجاب مع صعوبة في التعاطف مع مشاعر الآخرين.",
          en: "An enduring pattern of grandiosity, excessive need for admiration, and reduced empathy across contexts.",
          ku: "شێوازەکێ درێژخایەن کو مەزنکرنا خۆ، پێتڤیبوونا زێدە ب ستایشێ و لاوازیا هەڤسۆزیێ دگەل خەلکی بخۆڤە دگریت.",
        },
        symptoms: {
          ar: ["المبالغة في تقدير الإنجازات والمواهب", "حاجة مستمرة للإعجاب والتقدير", "حساسية خفية أو غضب شديد تجاه النقد", "صعوبة في تفهم احتياجات الآخرين ومشاعرهم"],
          en: ["Inflated sense of self-importance", "Constant craving for admiration", "Strong sensitivity or defensiveness to criticism", "Difficulty recognizing others’ feelings"],
          ku: ["مەزنکرنا دەستکەفت و شیانێن خۆ", "پێتڤیبوونا بەردەوام ب پەسنا خەلکی", "تۆڕەبوون یان هەستیاریا دژوار بەرامبەر رەخنێ", "لاوازیا تێگەهشتنا هەستێن خەلکێ دی"],
        },
        factors: {
          ar: ["أنماط تنشئة تتراوح بين التضخيم المفرط والنقد القاسي", "هشاشة داخلية في تقدير الذات", "عوامل مزاجية واجتماعية"],
          en: ["Upbringing mixing excessive praise or harsh criticism", "Fragile underlying self-worth", "Temperamental and social factors"],
          ku: ["پەروەردەیا زێدە ستایش یان رەخنا دژوار", "لاوازیا باوەریا ناڤخۆیی ب خۆ", "فاکتەرێن جڤاکی"],
        },
        scientificExplanation: {
          ar: "يرى علم النفس الحديث أن السلوكيات التضخيمية غالباً ما تخفي هشاشة عميقة في تنظيم تقدير الذات.",
          en: "Contemporary clinical models link outward grandiosity with fragile self-esteem regulation underneath.",
          ku: "زانستێ نوویێ دەروونی دیار دکەت کو مەزنکرنا خۆ گەلەک جاران لاوازیا ناڤخۆیی یا باوەریبخۆبوونێ ڤەدشێریت.",
        },
        diagnosticNote: {
          ar: "لا يُطلق التشخيص على كل شخص واثق بنفسه؛ بل يتطلب تقييماً سريرياً دقيقاً.",
          en: "Normal confidence is not NPD; accurate identification requires professional clinical evaluation.",
          ku: "باوەریبخۆبوونا ئاسایی نە نەرجسیەتە؛ دەستنیشانکرن ب تنێ کارێ پسپۆری یە.",
        },
        treatments: {
          ar: ["العلاج النفسي التحليلي أو الديناميكي", "العلاج المخطط (Schema Therapy)", "تطوير الوعي الذاتي ومهارات التعاطف والعلاقات"],
          en: ["Psychodynamic psychotherapy", "Schema Therapy", "Building emotional awareness and relational empathy"],
          ku: ["چارەسەریا دەروونی یا داینامیکی", "چارەسەریا شێما (Schema Therapy)", "گەشەپێدانا هۆشیاریا خۆی و هەڤسۆزیێ"],
        },
        whenToSeekHelp: {
          ar: "عندما تتسبب الصراعات المتكررة في العلاقات أو العمل بضيق نفسي عميق أو عزلة.",
          en: "When recurring interpersonal conflicts result in isolation or deep distress.",
          ku: "دەمێ ئاریشێن بەردەوام د پەیوەندی یان کاری دا دبنە ئەگەرێ تەنگاڤیێ.",
        },
        references: ["APA (2022). DSM-5-TR.", "Caligor, E. et al. (2015). Narcissistic Personality Disorder."],
      },
    ],
  },
  {
    id: "attention",
    count: 2,
    accent: "text-sky-700 dark:text-sky-300",
    title: {
      ar: "اضطرابات الانتباه والسلوك",
      en: "Attention & Behavioral Disorders",
      ku: "تێکچوونێن سەرنج و ڕەفتارێ",
    },
    summary: {
      ar: "حالات تؤثر على التركيز والتنظيم التنفيذي أو التحكم في الأفكار والسلوكيات المتكررة.",
      en: "Conditions affecting focus, executive regulation, or control over intrusive thoughts and repetitive actions.",
      ku: "حالەتێن کارتێکرنێ ل سەر تەرکیز، ڕێکخستن، یان کۆنترۆلکرنا هزر و ڕەفتارێن دووبارە دکەن.",
    },
    disorders: [
      {
        id: "adhd",
        name: {
          ar: "اضطراب نقص الانتباه وفرط الحركة (ADHD)",
          en: "Attention-Deficit/Hyperactivity Disorder (ADHD)",
          ku: "تێکچوونا کێمبوونا سەرنجێ و زێدە لڤینێ (ADHD)",
        },
        definition: {
          ar: "اضطراب نمائي عصبي يتميز بصعوبة مستمرة في الانتباه والتنظيم أو فرط النشاط والاندفاعية.",
          en: "A neurodevelopmental condition involving persistent inattention, disorganization, hyperactivity, and/or impulsivity.",
          ku: "تێکچوونەکا دەماری-گەشەیی یە کو ب زەحمەتیا تەرکیز و ڕێکخستنێ یان زێدە لڤینێ دهێتە نیاسین.",
        },
        symptoms: {
          ar: ["صعوبة الحفاظ على التركيز في المهام الطويلة", "النسيان المتكرر وفقدان الأغراض أو المماطلة", "التململ الحركي أو صعوبة الجلوس بهدوء", "مقاطعة الآخرين أو اتخاذ قرارات مندفعة"],
          en: ["Difficulty sustaining attention on lengthy tasks", "Frequent forgetfulness and task postponement", "Restlessness or fidgeting", "Interrupting or impulsive decisions"],
          ku: ["ب زەحمەت مانا ل سەر تەرکیزێ بۆ کارێن درێژ", "ژبیرکرنا زۆر و دواخستنا کاران", "بێ ئارامیا لەشی", "بریارێن ب پەلە"],
        },
        factors: {
          ar: ["وراثة عالية وتباينات في نمو القشرة الجبهية", "تنظيم الدوبامين والنورإبينفرين في الدماغ", "عوامل بيئية مبكرة مساهمة"],
          en: ["Strong heritability and prefrontal maturation patterns", "Dopamine and norepinephrine signaling differences", "Early developmental environmental factors"],
          ku: ["فاکتەرێن بۆماوەیی یێن بلند", "تایبەتمەندیێن دۆپامین و نۆرئێپینەفرین د مێشکی دا", "فاکتەرێن ژینگەهی یێن دەستپێکی"],
        },
        scientificExplanation: {
          ar: "يتعلق باختلافات في الوظائف التنفيذية مثل التخطيط والذاكرة العاملة وتنظيم الانتباه والتحفيز.",
          en: "Reflects differences in executive control networks supporting working memory, planning, and reward delay.",
          ku: "گرێدایە ب جوداهی د کارێن ڕێکخستنێ دا وەکی پلانکرن، بیرا کارکەر، و ڕێکخستنا سەرنجێ.",
        },
        diagnosticNote: {
          ar: "يتطلب تقييماً شاملاً من طبيب أو أخصائي نفسي يشمل التاريخ التطوري والبيئات المختلفة.",
          en: "Diagnosis requires comprehensive clinical review across developmental history and multiple settings.",
          ku: "پێتڤی ب هەلسەنگاندنا گشتگیر یا نۆژدار یان پسپۆرێ دەروونی یە.",
        },
        treatments: {
          ar: ["الاستراتيجيات السلوكية وتنظيم البيئة وتقسيم المهام", "التدريب على إدارة الوقت وتقنية بومودورو", "العلاج الدوائي بإشراف طبيب مختص عند اللزوم"],
          en: ["Behavioral coaching and environmental structuring", "Time management and Pomodoro strategies", "Prescribed medication when clinically appropriate"],
          ku: ["ڕێکخستنا ڕەفتاری و پارچەکرنا کاران", "بکارئینانا رێڤەبرنا دەم و پۆمۆدۆرۆ", "دەرمان ل بن سەرپەرشتیا نۆژداری"],
        },
        whenToSeekHelp: {
          ar: "إذا كانت صعوبات التركيز والتنظيم تعيق دراستك أو عملك منذ فترة طويلة.",
          en: "When persistent focus and organization barriers impact academic or work performance.",
          ku: "دەمێ زەحمەتیا تەرکیز و ڕێکخستنێ کارتێکرنێ ل خواندن یان کارێ تە دکەت.",
        },
        references: ["APA (2022). DSM-5-TR.", "Faraone, S. V. et al. (2021). World Federation of ADHD International Consensus."],
      },
      {
        id: "ocd",
        name: {
          ar: "اضطراب الوسواس القهري (OCD)",
          en: "Obsessive-Compulsive Disorder (OCD)",
          ku: "تێکچوونا وەسواسیا قەهری (OCD)",
        },
        definition: {
          ar: "حالة تتسم بأفكار متطفلة ومتكررة مسببة للقلق (وساوس) تتبعها طقوس أو أفعال متكررة لتخفيف التوتر (أفعال قهرية).",
          en: "Presence of unwanted, intrusive thoughts (obsessions) paired with repetitive behaviors or mental rituals (compulsions).",
          ku: "هزرێن نەخاستی و دووبارە یێن کو دوودلیێ چێدکەن، دگەل کار یان ریتوالێن دووبارە بۆ ئارامبوونێ.",
        },
        symptoms: {
          ar: ["هواجس متكررة حول التلوث أو الشك أو الترتيب أو الأذى", "غسل اليدين أو التحقق المتكرر من الأبواب والأجهزة", "طقوس ذهنية كالعد أو إعادة الطمأنينة", "استهلاك وقت طويل يسبب ضيقاً يومياً"],
          en: ["Intrusive fears of contamination, doubt, symmetry, or harm", "Repeated washing, checking, or arranging", "Mental rituals like counting or reassurance seeking", "Time-consuming cycles causing daily distress"],
          ku: ["ترسێن دووبارە ژ پیسبوون، شک، یان ڕێکوپێکیێ", "شویشتنا دەستان یان پشکنینا دووبارە یا دەرگەهان", "ریتوالێن هزری وەکی ژمارتنێ", "مەزاختنا دەمەکێ زۆر کو دبیتە ئەگەرێ تەنگاڤیێ"],
        },
        factors: {
          ar: ["تباينات في الدوائر العصبية بين القشرة الجبهية والعقد القاعدية", "حساسية عالية للشك والمسؤولية المفرطة", "عوامل وراثية وبيئية"],
          en: ["Cortico-striato-thalamo-cortical circuit differences", "Heightened intolerance of uncertainty", "Genetic and environmental contributors"],
          ku: ["جوداهی د تۆرێن دەماری د مێشکی دا", "هەستیاریا زێدە بەرامبەر شک و نەدیاریێ", "فاکتەرێن بۆماوەیی و ژینگەهی"],
        },
        scientificExplanation: {
          ar: "تؤدي الأفعال القهرية إلى راحة مؤقتة لكنها تُرسّخ الدائرة الوسواسية وتمنع الدماغ من تعلم أن الخطر غير حقيقي.",
          en: "Compulsions bring short-term relief but reinforce the obsession loop, preventing disconfirmation of fear.",
          ku: "کارێن دووبارە ب شێوەکێ دەمکی ئارامیێ ددەن لێ د ڕاستیدا بازنێ وەسواسێ بهێزتر دکەن.",
        },
        diagnosticNote: {
          ar: "ليس كل حب للترتيب أو النظافة وسواساً قهرياً؛ المعيار هو المعاناة والوقت المستغرق.",
          en: "Liking neatness is not OCD; diagnosis hinges on intrusive distress and time impairment.",
          ku: "حەزا پاقژیێ نە وەسواسە؛ پیڤەر تەنگاڤیا دژوار و دەمێ زۆر یێ مەزاختی یە.",
        },
        treatments: {
          ar: ["التعرض ومنع الاستجابة (ERP) — خط العلاج النفسي الأول", "العلاج المعرفي السلوكي الموجه للوساوس", "الأدوية المناسبة بإشراف الطبيب النفسي"],
          en: ["Exposure and Response Prevention (ERP)", "Cognitive-behavioral therapy for OCD", "Psychiatrist-managed SSRI treatment when indicated"],
          ku: ["بەرەنگاربوون و رێگری ل بەرسڤدانێ (ERP)", "چارەسەریا CBT", "دەرمانێن گونجای ل بن چاڤدێریا نۆژداری"],
        },
        whenToSeekHelp: {
          ar: "عندما تستهلك الوساوس أو الأفعال المتكررة أكثر من ساعة يومياً أو ترهق حياتك.",
          en: "Seek care when obsessions or rituals consume over an hour daily or cause clear suffering.",
          ku: "دەمێ وەسواس پتر ژ دەمژمێرەکێ ژ ڕۆژا تە دبەت یان ژیانا تە تێک ددەت.",
        },
        references: ["APA (2022). DSM-5-TR.", "Foa, E. B. (2010). Cognitive behavioral therapy of obsessive-compulsive disorder."],
      },
    ],
  },
];

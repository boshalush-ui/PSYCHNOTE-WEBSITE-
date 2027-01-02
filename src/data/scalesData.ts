import { LocalizedText } from "../contexts/LanguageContext";

export type ScaleId =
  | "gad7"
  | "phq9"
  | "pss10"
  | "pcptsd5"
  | "isi7"
  | "who5"
  | "rses10"
  | "asrs6";

export type ScaleTone = "positive" | "low" | "mild" | "moderate" | "severe";

export interface ScaleOption {
  value: number;
  label: LocalizedText;
}

export interface ScaleItem {
  text: LocalizedText;
  reverse?: boolean;
  /** Minimum value that counts toward shaded-box threshold (used in ASRS-6) */
  threshold?: number;
}

export interface ScaleBand {
  min: number;
  max: number;
  tone: ScaleTone;
  label: LocalizedText;
  interpretation: LocalizedText;
  action: LocalizedText;
}

export interface ClinicalScale {
  id: ScaleId;
  code: string;
  category: LocalizedText;
  title: LocalizedText;
  timeframe: LocalizedText;
  description: LocalizedText;
  scoringMethod: LocalizedText;
  maxScore: number;
  unit?: "%" | "";
  options: ScaleOption[];
  items: ScaleItem[];
  bands: ScaleBand[];
  /** Optional safety flag item index (0-based) */
  safetyItemIndex?: number;
  safetyMessage?: LocalizedText;
  relatedDisorderId?: string;
  reference: string;
  compute: (answers: (number | null)[]) => {
    answeredCount: number;
    totalItems: number;
    rawScore: number;
    displayScore: number;
    isComplete: boolean;
    percentage: number;
    band: ScaleBand;
    safetyTriggered: boolean;
    breakdown: { index: number; raw: number; effective: number; reversed?: boolean; matchedThreshold?: boolean }[];
  };
}

const FREQ_0_3: ScaleOption[] = [
  { value: 0, label: { ar: "أبداً", en: "Not at all", ku: "قەت" } },
  { value: 1, label: { ar: "عدة أيام", en: "Several days", ku: "چەند ڕۆژ" } },
  { value: 2, label: { ar: "أكثر من نصف الأيام", en: "More than half the days", ku: "پتر ژ نیڤا ڕۆژان" } },
  { value: 3, label: { ar: "تقريباً كل يوم", en: "Nearly every day", ku: "هەمی ڕۆژان" } },
];

const FREQ_0_4: ScaleOption[] = [
  { value: 0, label: { ar: "أبداً", en: "Never", ku: "قەت" } },
  { value: 1, label: { ar: "نادراً", en: "Almost never", ku: "گەلەک کێم" } },
  { value: 2, label: { ar: "أحياناً", en: "Sometimes", ku: "جارنا" } },
  { value: 3, label: { ar: "غالباً", en: "Fairly often", ku: "پتریا جاران" } },
  { value: 4, label: { ar: "دائماً", en: "Very often", ku: "گەلەک جاران" } },
];

const WHO5_0_5: ScaleOption[] = [
  { value: 0, label: { ar: "أبداً", en: "At no time", ku: "چ دەمەکێ" } },
  { value: 1, label: { ar: "بعض الوقت", en: "Some of the time", ku: "کێمەکێ ژ دەمی" } },
  { value: 2, label: { ar: "أقل من نصف الوقت", en: "Less than half", ku: "کێمتر ژ نیڤا دەمی" } },
  { value: 3, label: { ar: "أكثر من نصف الوقت", en: "More than half", ku: "پتر ژ نیڤا دەمی" } },
  { value: 4, label: { ar: "معظم الوقت", en: "Most of the time", ku: "پتریا دەمی" } },
  { value: 5, label: { ar: "طوال الوقت", en: "All of the time", ku: "هەمی دەمی" } },
];

const AGREE_0_3: ScaleOption[] = [
  { value: 0, label: { ar: "أختلف بشدة", en: "Strongly disagree", ku: "ب توندی دژم" } },
  { value: 1, label: { ar: "أختلف", en: "Disagree", ku: "دژم" } },
  { value: 2, label: { ar: "أوافق", en: "Agree", ku: "ڕازیم" } },
  { value: 3, label: { ar: "أوافق بشدة", en: "Strongly agree", ku: "ب توندی ڕازیم" } },
];

const YES_NO_0_1: ScaleOption[] = [
  { value: 0, label: { ar: "لا", en: "No", ku: "نەخێر" } },
  { value: 1, label: { ar: "نعم", en: "Yes", ku: "بەلێ" } },
];

const ISI_0_4: ScaleOption[] = [
  { value: 0, label: { ar: "لا يوجد", en: "None", ku: "چ نینە" } },
  { value: 1, label: { ar: "خفيف", en: "Mild", ku: "کێم" } },
  { value: 2, label: { ar: "متوسط", en: "Moderate", ku: "ناڤنجی" } },
  { value: 3, label: { ar: "شديد", en: "Severe", ku: "دژوار" } },
  { value: 4, label: { ar: "شديد جداً", en: "Very severe", ku: "گەلەک دژوار" } },
];

function buildSumCompute(
  items: ScaleItem[],
  maxPerItem: number,
  bands: ScaleBand[],
  maxScore: number,
  multiplier = 1,
  safetyItemIndex?: number
) {
  return (answers: (number | null)[]) => {
    let rawScore = 0;
    let answeredCount = 0;
    const breakdown: {
      index: number;
      raw: number;
      effective: number;
      reversed?: boolean;
      matchedThreshold?: boolean;
    }[] = [];

    items.forEach((item, index) => {
      const val = answers[index];
      if (val === null || val === undefined) return;
      answeredCount++;
      const effective = item.reverse ? maxPerItem - val : val;
      rawScore += effective;
      breakdown.push({ index, raw: val, effective, reversed: item.reverse });
    });

    const displayScore = rawScore * multiplier;
    const band =
      bands.find((b) => displayScore >= b.min && displayScore <= b.max) ||
      bands[bands.length - 1];
    const safetyTriggered =
      safetyItemIndex !== undefined &&
      answers[safetyItemIndex] !== null &&
      (answers[safetyItemIndex] ?? 0) > 0;

    return {
      answeredCount,
      totalItems: items.length,
      rawScore,
      displayScore,
      isComplete: answeredCount === items.length,
      percentage: Math.min(100, Math.round((displayScore / maxScore) * 100)),
      band,
      safetyTriggered,
      breakdown,
    };
  };
}

function buildThresholdCompute(items: ScaleItem[], bands: ScaleBand[]) {
  return (answers: (number | null)[]) => {
    let rawScore = 0;
    let answeredCount = 0;
    const breakdown: {
      index: number;
      raw: number;
      effective: number;
      matchedThreshold?: boolean;
    }[] = [];

    items.forEach((item, index) => {
      const val = answers[index];
      if (val === null || val === undefined) return;
      answeredCount++;
      const matched = val >= (item.threshold ?? 2);
      const effective = matched ? 1 : 0;
      rawScore += effective;
      breakdown.push({ index, raw: val, effective, matchedThreshold: matched });
    });

    const maxScore = items.length;
    const band =
      bands.find((b) => rawScore >= b.min && rawScore <= b.max) ||
      bands[bands.length - 1];

    return {
      answeredCount,
      totalItems: items.length,
      rawScore,
      displayScore: rawScore,
      isComplete: answeredCount === items.length,
      percentage: Math.min(100, Math.round((rawScore / maxScore) * 100)),
      band,
      safetyTriggered: false,
      breakdown,
    };
  };
}

const GAD7_ITEMS: ScaleItem[] = [
  { text: { ar: "الشعور بالتوتر أو القلق أو أنك على حافة الانهيار", en: "Feeling nervous, anxious, or on edge", ku: "هەستکرن ب دوودلی، گرژی، یان بێ ئارامیێ" } },
  { text: { ar: "عدم القدرة على إيقاف القلق أو السيطرة عليه", en: "Not being able to stop or control worrying", ku: "نەشیان بۆ ڕاوەستاندن یان کۆنترۆلکرنا دوودلیێ" } },
  { text: { ar: "القلق المفرط بشأن أمور مختلفة", en: "Worrying too much about different things", ku: "دوودلیا زێدە ل سەر بابەتێن جودا" } },
  { text: { ar: "صعوبة في الاسترخاء", en: "Trouble relaxing", ku: "زەحمەتی د بێهنڤەدان و ئارامبوونێ دا" } },
  { text: { ar: "شدة التململ بحيث يصعب الجلوس بهدوء", en: "Being so restless that it is hard to sit still", ku: "بێ ئارامیا زۆر و ب زەحمەت روینشتن ب ئارامی" } },
  { text: { ar: "سهولة الانفعال أو الغضب بسرعة", en: "Becoming easily annoyed or irritable", ku: "تۆڕەبوون یان هێرسبوونا بلەز" } },
  { text: { ar: "الشعور بالخوف كما لو أن شيئاً فظيعاً قد يحدث", en: "Feeling afraid as if something awful might happen", ku: "هەستکرن ب ترسێ وەک کو تشتەکێ خراب دێ روودەت" } },
];

const GAD7_BANDS: ScaleBand[] = [
  {
    min: 0,
    max: 4,
    tone: "low",
    label: { ar: "قلق طفيف جداً / طبيعي (0–4)", en: "Minimal anxiety (0–4)", ku: "دوودلیەکا کێم / ئاسایی (٠–٤)" },
    interpretation: { ar: "مستوى القلق ضمن النطاق الطبيعي المعتاد.", en: "Scores in this range generally reflect minimal anxiety.", ku: "ئەنجام د ناڤ سنۆرێ ئاسایی دایە." },
    action: { ar: "حافظ على روتين النوم والتنفس والوقاية اليومية من المنزل.", en: "Maintain regular sleep, movement, and preventive habits.", ku: "بەردەوام بە ل سەر خەو و پاراستنا ڕۆژانە." },
  },
  {
    min: 5,
    max: 9,
    tone: "mild",
    label: { ar: "قلق خفيف (5–9)", en: "Mild anxiety (5–9)", ku: "دوودلیا سڤک (٥–٩)" },
    interpretation: { ar: "توجد مؤشرات قلق خفيفة تستحق المراقبة والتهدئة.", en: "Mild symptoms worth monitoring with active coping habits.", ku: "نیشانێن سڤک هەنە و باشترە چاڤدێری بکرێن." },
    action: { ar: "جرّب الزفير الفسيولوجي أو التنفس المربع وراقب التغيرات بعد أسبوعين.", en: "Practice physiological sighs or box breathing and re-check in 2 weeks.", ku: "ڕاهێنانێن هەناسێ بکە و پشتی دوو حەفتیان دووبارە بپێڤە." },
  },
  {
    min: 10,
    max: 14,
    tone: "moderate",
    label: { ar: "قلق متوسط (10–14) — نقطة القطع السريرية", en: "Moderate anxiety (10–14) — Clinical cutoff", ku: "دوودلیا ناڤنجی (١٠–١٤) — ئاستێ چاڤدێریێ" },
    interpretation: { ar: "الدرجة ≥10 هي نقطة القطع المعتمدة علمياً لطلب تقييم مختص.", en: "A score ≥10 is the validated cutoff suggesting professional evaluation.", ku: "نمرە ≥١٠ پێتڤی ب ڕاوێژا پسپۆرێ دەروونی دکەت." },
    action: { ar: "يُنصح باستشارة أخصائي نفسي واستخدام سجل الأفكار المعرفي (CBT).", en: "Consider consulting a clinician alongside structured CBT skills.", ku: "سەرەدانا پسپۆری بکە و تەکنیکێن CBT بکاربینە." },
  },
  {
    min: 15,
    max: 21,
    tone: "severe",
    label: { ar: "قلق شديد (15–21)", en: "Severe anxiety (15–21)", ku: "دوودلیا دژوار (١٥–٢١)" },
    interpretation: { ar: "مؤشر مرتفع جداً يتطلب اهتماماً متخصصاً قريباً.", en: "High indicator strongly warranting specialist assessment.", ku: "ئاستەکێ بلندە و پێتڤی ب پشتەڤانیا پسپۆری هەیە." },
    action: { ar: "تواصل مع أحد المختصين أو المراكز المدرجة في دليل PSYCHMAP.", en: "Connect promptly with a specialist via PSYCHMAP.", ku: "پەیوەندیێ ب پسپۆرێن PSYCHMAP بکە." },
  },
];

const PHQ9_ITEMS: ScaleItem[] = [
  { text: { ar: "قلة الاهتمام أو المتعة في القيام بالأشياء", en: "Little interest or pleasure in doing things", ku: "کێمبوونا حەز یان خۆشیێ د ئەنجامدانا کاران دا" } },
  { text: { ar: "الشعور بالحزن أو الاكتئاب أو اليأس", en: "Feeling down, depressed, or hopeless", ku: "هەستکرن ب خەم، خەمۆکی، یان بێ هیڤیێ" } },
  { text: { ar: "صعوبة النوم أو الاستمرار فيه أو النوم أكثر من اللازم", en: "Trouble falling/staying asleep, or sleeping too much", ku: "زەحمەتی د نڤستنێ دا یان خەوا زێدە" } },
  { text: { ar: "الشعور بالتعب أو قلة الطاقة", en: "Feeling tired or having little energy", ku: "هەستکرن ب ماندیبوونێ یان کێمبوونا هێزێ" } },
  { text: { ar: "ضعف الشهية أو الإفراط في الأكل", en: "Poor appetite or overeating", ku: "کێمیا ئارەزووا خارنێ یان زێدەخارن" } },
  { text: { ar: "شعور سيء تجاه نفسك أو أنك فاشل أو خذلت عائلتك", en: "Feeling bad about yourself or that you let yourself/family down", ku: "هەستکرنەکا خراب ب خۆ یان بێزاری ژ خۆ" } },
  { text: { ar: "صعوبة التركيز في أشياء مثل القراءة أو متابعة الدروس", en: "Trouble concentrating on reading or watching things", ku: "زەحمەتی د تەرکیزکرنێ ل سەر خواندنێ" } },
  { text: { ar: "بطء في الحركة أو الكلام يلاحظه الآخرون، أو عكس ذلك: تململ زائد", en: "Moving/speaking noticeably slowly, or being fidgety and restless", ku: "هێدیبوونا لڤین و ئاخفتنێ یان بێ ئارامیا زێدە" } },
  { text: { ar: "أفكار بأنك ستكون أفضل حالاً لو مت أو بإيذاء نفسك بطريقة ما", en: "Thoughts that you would be better off dead or hurting yourself", ku: "هزرێن زیان گەهاندنا ب خۆ یان نەمانێ" } },
];

const PHQ9_BANDS: ScaleBand[] = [
  { min: 0, max: 4, tone: "low", label: { ar: "أعراض طفيفة جداً (0–4)", en: "Minimal depression (0–4)", ku: "نیشانێن کێم (٠–٤)" }, interpretation: { ar: "لا توجد مؤشرات دالة على مزاج اكتئابي ملحوظ.", en: "Little to no depressive symptom load indicated.", ku: "نیشانێن خەمۆکیێ کێمن یان نینن." }, action: { ar: "استمر في الوقاية النفسية والنشاط الاجتماعي والبدني.", en: "Continue preventive sleep, movement, and social habits.", ku: "بەردەوام بە ل سەر ژیانا ساخلەم." } },
  { min: 5, max: 9, tone: "mild", label: { ar: "خفيف (5–9)", en: "Mild (5–9)", ku: "سڤک (٥–٩)" }, interpretation: { ar: "تعب أو انخفاض مزاج خفيف قد يستفيد من التفعيل السلوكي.", en: "Mild symptoms that may benefit from behavioral activation.", ku: "نیشانێن سڤک کو چالاکیێن ڕۆژانە هاریکار دبن." }, action: { ar: "ضع خطوة يومية صغيرة وممتعة وأعد التقييم بعد أسبوعين.", en: "Add small rewarding daily activities and monitor over 2 weeks.", ku: "چالاکیەکا بچویک بۆ هەر ڕۆژەکێ دانە." } },
  { min: 10, max: 14, tone: "moderate", label: { ar: "متوسط (10–14) — نقطة القطع", en: "Moderate (10–14) — Cutoff", ku: "ناڤنجی (١٠–١٤) — ئاستێ چاڤدێریێ" }, interpretation: { ar: "الدرجة ≥10 تستوجب عادةً تقييماً منظماً لدى مختص.", en: "Scores ≥10 generally merit structured professional evaluation.", ku: "نمرە ≥١٠ پێتڤی ب هەلسەنگاندنا پسپۆری یە." }, action: { ar: "فكر في حجز استشارة عبر دليل PSYCHMAP ومشاركة النتيجة مع المختص.", en: "Consider booking an assessment with a specialist in PSYCHMAP.", ku: "دگەل پسپۆرەکێ د PSYCHMAP دا باخڤە." } },
  { min: 15, max: 19, tone: "severe", label: { ar: "متوسط إلى شديد (15–19)", en: "Moderately severe (15–19)", ku: "ناڤنجی بۆ دژوار (١٥–١٩)" }, interpretation: { ar: "عبء أعراض مرتفع يؤثر غالباً على الدراسة أو العمل.", en: "Significant symptom burden warranting timely professional care.", ku: "نیشانێن بهێز هەنە و پێتڤی ب چارەسەریا پسپۆری هەیە." }, action: { ar: "يُنصح بالتواصل المباشر مع طبيب أو أخصائي نفسي.", en: "Reach out directly to a mental health professional.", ku: "پەیوەندیێ ب نۆژدار یان پسپۆرێ دەروونی بکە." } },
  { min: 20, max: 27, tone: "severe", label: { ar: "شديد (20–27)", en: "Severe (20–27)", ku: "دژوار (٢٠–٢٧)" }, interpretation: { ar: "مؤشر مرتفع جداً يتطلب رعاية مهنية فورية ودعماً قريباً.", en: "Severe indicator calling for prompt clinical evaluation and support.", ku: "ئاستەکێ گەلەک بلندە و پێتڤی ب پشتەڤانیا دەستبجێ یە." }, action: { ar: "لا تبقَ وحدك؛ تواصل مع مختص أو خط الطوارئ 80025050 عند أي خطر.", en: "Seek prompt care; call 80025050 if distress feels urgent.", ku: "ب تنێ نەمینە؛ ل دەمێ تەنگاڤیێ 80025050 لێبدە." } },
];

const PSS10_ITEMS: ScaleItem[] = [
  { text: { ar: "كم مرة انزعجت بسبب أمر حدث بشكل غير متوقع؟", en: "Upset because of something that happened unexpectedly?", ku: "چەند جاران تۆ ژ تشتەکێ نەچاڤەرێکری عاجز بووی؟" } },
  { text: { ar: "كم مرة شعرت بأنك غير قادر على التحكم في الأمور المهمة في حياتك؟", en: "Felt unable to control the important things in your life?", ku: "چەند جاران هەست کریە نەشێی تشتێن گرنگ کۆنترۆل بکەی؟" } },
  { text: { ar: "كم مرة شعرت بالتوتر والضغط النفسي؟", en: "Felt nervous and stressed?", ku: "چەند جاران هەست ب دوودلی و فشارێ کریە؟" } },
  { reverse: true, text: { ar: "كم مرة شعرت بالثقة في قدرتك على التعامل مع مشاكلك الشخصية؟ (عكسي)", en: "Felt confident about your ability to handle personal problems? (Reversed)", ku: "چەند جاران هەست ب باوەریێ کریە بۆ چارەسەرکرنا ئاریشەیان؟ (بەروڤاژی)" } },
  { reverse: true, text: { ar: "كم مرة شعرت أن الأمور تسير بالطريقة التي تريدها؟ (عكسي)", en: "Felt that things were going your way? (Reversed)", ku: "چەند جاران هەست کریە کار وەکی تە دڤێن دچن؟ (بەروڤاژی)" } },
  { text: { ar: "كم مرة وجدت أنك لا تستطيع التغلب على كل ما يتوجب عليك فعله؟", en: "Found you could not cope with all the things you had to do?", ku: "چەند جاران نەشیای هەمی کارێن خۆ ئەنجام بدەی؟" } },
  { reverse: true, text: { ar: "كم مرة تمكنت من السيطرة على أسباب الإزعاج في حياتك؟ (عكسي)", en: "Been able to control irritations in your life? (Reversed)", ku: "چەند جاران شیای کۆنترۆلا عاجزیێن ژیانا خۆ بکەی؟ (بەروڤاژی)" } },
  { reverse: true, text: { ar: "كم مرة شعرت بأنك تسيطر على الموقف وتدبر أمورك جيداً؟ (عكسي)", en: "Felt that you were on top of things? (Reversed)", ku: "چەند جاران هەست کریە کار ل بن کۆنترۆلا تە دایە؟ (بەروڤاژی)" } },
  { text: { ar: "كم مرة غضبت بسبب أمور كانت خارجة عن سيطرتك؟", en: "Angered because of things outside your control?", ku: "چەند جاران تۆڕە بووی ژ تشتێن ژ دەرڤەی کۆنترۆلا تە؟" } },
  { text: { ar: "كم مرة شعرت بأن الصعوبات تتراكم بحيث تعجز عن تخطيها؟", en: "Felt difficulties were piling up so high you could not overcome them?", ku: "چەند جاران هەست کریە ئاستەنگ زۆر بوونە و نەشێی دەرباز بکەی؟" } },
];

const PSS10_BANDS: ScaleBand[] = [
  { min: 0, max: 13, tone: "low", label: { ar: "ضغط مُدرَك منخفض (0–13)", en: "Low perceived stress (0–13)", ku: "فشارا نزم (٠–١٣)" }, interpretation: { ar: "مؤشر جيد على قدرتك الحالية على موازنة الضغوط.", en: "Suggests steady coping balance over the past month.", ku: "نیشانەکا باشە بۆ هەڤسەنگیا تە دگەل فشاران." }, action: { ar: "حافظ على فترات الراحة والنوم الكافي.", en: "Keep your protective daily routines active.", ku: "بەردەوام بە ل سەر ڕۆتینا ساخلەم." } },
  { min: 14, max: 26, tone: "moderate", label: { ar: "ضغط مُدرَك متوسط (14–26)", en: "Moderate stress (14–26)", ku: "فشارا ناڤنجی (١٤–٢٦)" }, interpretation: { ar: "عبء ضغط ملموس يحتاج لتقنيات تفريغ وتنظيم أولويات.", en: "Noticeable strain benefiting from structured stress recovery.", ku: "فشارەکێ دیار هەیە و پێتڤی ب ڕێکخستنا کاری هەیە." }, action: { ar: "طبّق مصفوفة أيزنهاور وتقنية الاسترخاء العضلي التدريجي.", en: "Use the Eisenhower matrix and progressive muscle relaxation.", ku: "خشتێ ئایزنهۆر و ئارامکرنا ماسولکان بکاربینە." } },
  { min: 27, max: 40, tone: "severe", label: { ar: "ضغط مُدرَك مرتفع (27–40)", en: "High perceived stress (27–40)", ku: "فشارا بلند (٢٧–٤٠)" }, interpretation: { ar: "مستوى مرتفع قد يرفع خطر الإنهاك النفسي واضطراب النوم.", en: "High perceived stress increasing risk of burnout and poor sleep.", ku: "ئاستەکێ بلندە و دبیتە ئەگەرێ ماندیبوون و بێ خەویێ." }, action: { ar: "خفف الالتزامات غير الضرورية واستشر مختصاً نفسياً.", en: "Reduce non-essential load and consider talking with a clinician.", ku: "بارێ خۆ سڤک بکە و ڕاوێژا پسپۆری بکە." } },
];

const PCPTSD5_ITEMS: ScaleItem[] = [
  { text: { ar: "هل رأيت كوابيس عن حدث صادم أو خطرت لك أفكار عنه رغم عدم رغبتك؟", en: "Had nightmares about a traumatic event or thought about it when you did not want to?", ku: "تۆ خەوێن ترسناک ل سەر ترومایەکێ دیتینە یان هزر بێ خاستنا تە هاتینە؟" } },
  { text: { ar: "هل حاولت جاهداً ألا تفكر في الحدث أو ابتعدت عن المواقف التي تذكرك به؟", en: "Tried hard not to think about it or avoided situations that reminded you of it?", ku: "تۆ هەول دای کو هزر تێدا نەکەی یان ژ جهێن بیرا تە دئینن دوور بکەڤی؟" } },
  { text: { ar: "هل كنت في حالة حذر دائم، أو يقظة مفرطة، أو تجفل بسهولة؟", en: "Been constantly on guard, watchful, or easily startled?", ku: "تۆ هەرتم د رەوشا هۆشیاریا زێدە و ترسا بلەز دا بووی؟" } },
  { text: { ar: "هل شعرت بالتخدّر العاطفي أو الانفصال عن الناس أو الأنشطة أو محيطك؟", en: "Felt numb or detached from people, activities, or your surroundings?", ku: "تۆ هەست ب ساریا هەستان یان دوورکەفتن ژ خەلکی کریە؟" } },
  { text: { ar: "هل شعرت بالذنب أو لم تستطع التوقف عن لوم نفسك أو الآخرين بسبب الحدث؟", en: "Felt guilty or unable to stop blaming yourself or others for the event?", ku: "تۆ هەست ب گونەهێ یان لۆمەکرنا خۆ ژ بەر روودانێ کریە؟" } },
];

const PCPTSD5_BANDS: ScaleBand[] = [
  { min: 0, max: 2, tone: "low", label: { ar: "أقل من نقطة القطع (0–2)", en: "Below screen threshold (0–2)", ku: "بن سنۆرێ مەترسیێ (٠–٢)" }, interpretation: { ar: "لا يشير الفحص الأولي لنمط قوي من أعراض PTSD، لكن تبقى المتابعة مفيدة إن استمر الضيق.", en: "Below the ≥3 screening threshold; still seek support if distress persists.", ku: "کێمترە ژ سنۆرێ ≥٣؛ لێ ئەگەر تەنگاڤی هەبیت داخوازا هاریکاریێ بکە." }, action: { ar: "اهتم بالأمان النفسي والنوم والتواصل مع أشخاص تثق بهم.", en: "Prioritize safety, sleep, and supportive connections.", ku: "گرنگیێ ب ئارامی، خەو، و پشتەڤانیا خێزانێ بدە." } },
  { min: 3, max: 5, tone: "severe", label: { ar: "فحص إيجابي يستدعي تقييم مختص (3–5)", en: "Positive screen — follow up (3–5)", ku: "پشکنینا ئەرێنی — سەرەدانا پسپۆری (٣–٥)" }, interpretation: { ar: "الدرجة ≥3 هي نقطة القطع المعتمدة لاضطراب ما بعد الصدمة (دون تشخيص نهائي).", en: "Score ≥3 is the validated PC-PTSD-5 cutoff indicating follow-up evaluation.", ku: "نمرە ≥٣ ئاماژەیە کو باشترە پسپۆرێ ترومایێ هەلسەنگاندنێ بکەت." }, action: { ar: "راجع مراكز الصدمات والدعم في دهوك ضمن قسم PSYCHMAP.", en: "Explore specialized trauma support centers inside PSYCHMAP.", ku: "سەنتەرێن ترومایێ ل دهۆکێ د PSYCHMAP دا ببینە." } },
];

const ISI7_ITEMS: ScaleItem[] = [
  { text: { ar: "صعوبة البدء في النوم (الأرق الابتدائي)", en: "Difficulty falling asleep", ku: "زەحمەتی د دەستپێکرنا خەوێ دا" } },
  { text: { ar: "صعوبة الاستمرار في النوم (تقطع النوم)", en: "Difficulty staying asleep", ku: "زەحمەتی د بەردەوامبوونا خەوێ دا" } },
  { text: { ar: "الاستيقاظ المبكر جداً قبل الموعد", en: "Problems waking up too early", ku: "زوی هشیاربوون بەری دەمی" } },
  { text: { ar: "مدى عدم رضاك عن نمط نومك الحالي؟", en: "How dissatisfied are you with your current sleep pattern?", ku: "چەند ژ شێوازێ خەوا خۆ نەرازی ی؟" } },
  { text: { ar: "مدى وضوح مشكلة النوم للآخرين في حياتك؟", en: "How noticeable to others is your sleep problem?", ku: "ئاریشەیا خەوا تە چەند بۆ خەلکی دیارە؟" } },
  { text: { ar: "مدى قلقك أو انزعاجك من مشكلة النوم الحالية؟", en: "How worried/distressed are you about your current sleep problem?", ku: "چەند ژ ئاریشەیا خەوا خۆ دودل ی؟" } },
  { text: { ar: "مدى تأثير مشكلة النوم على أدائك اليومي (التعب، المزاج، التركيز)؟", en: "To what extent does your sleep problem interfere with daily functioning?", ku: "ئاریشەیا خەوێ چەند کارتێکرنێ ل کار و تەرکیزا تە دکەت؟" } },
];

const ISI7_BANDS: ScaleBand[] = [
  { min: 0, max: 7, tone: "low", label: { ar: "لا يوجد أرق سريري (0–7)", en: "No clinically significant insomnia (0–7)", ku: "چ بێ خەویا دیار نینە (٠–٧)" }, interpretation: { ar: "جودة نومك ضمن الحدود الطبيعية.", en: "Sleep quality appears within normal range.", ku: "کوالیتیا خەوا تە د سنۆرێ ئاسایی دایە." }, action: { ar: "حافظ على مواعيد نوم واستيقاظ ثابتة.", en: "Keep consistent bed and wake times.", ku: "دەمێ خەو و هشیاربوونێ جێگیر بهێلە." } },
  { min: 8, max: 14, tone: "mild", label: { ar: "أرق دون السريري / خفيف (8–14)", en: "Subthreshold insomnia (8–14)", ku: "بێ خەویا سڤک (٨–١٤)" }, interpretation: { ar: "بدايات صعوبات في النوم يمكن تحسينها بسهولة عبر عادات صحية.", en: "Mild sleep disruption responsive to sleep-hygiene habits.", ku: "زەحمەتیێن سڤک کو ب عادەتێن ساخلەم چارەسەر دبن." }, action: { ar: "راجع قسم الوقاية من المنزل لتطبيق قواعد نظافة النوم (CBT-I).", en: "Apply the sleep-hygiene checklist in Home Prevention.", ku: "ڕێنمایێن خەوێ د بەشێ خۆپاراستن ل مالێ دا بکاربینە." } },
  { min: 15, max: 21, tone: "moderate", label: { ar: "أرق سريري متوسط (15–21)", en: "Moderate clinical insomnia (15–21)", ku: "بێ خەویا ناڤنجی (١٥–٢١)" }, interpretation: { ar: "اضطراب نوم واضح يؤثر غالباً على المزاج والتركيز.", en: "Meaningful insomnia likely impacting mood and daytime focus.", ku: "تێکچوونەکا دیار کو کارتێکرنێ ل مەزاج و تەرکیزێ دکەت." }, action: { ar: "يُنصح بالعلاج المعرفي السلوكي للأرق (CBT-I) مع مختص.", en: "Consider CBT-I guided by a qualified clinician.", ku: "بەرنامێ CBT-I دگەل پسپۆری بکە." } },
  { min: 22, max: 28, tone: "severe", label: { ar: "أرق سريري شديد (22–28)", en: "Severe clinical insomnia (22–28)", ku: "بێ خەویا دژوار (٢٢–٢٨)" }, interpretation: { ar: "مشكلة نوم شديدة تستلزم تقييماً طبياً ونفسياً قريباً.", en: "Severe sleep disturbance warranting prompt clinical review.", ku: "ئاریشەیەکا دژوار و پێتڤی ب پشکنینا نۆژداری هەیە." }, action: { ar: "استشر طبيباً أو أخصائياً لتقييم الأسباب الجسدية والنفسية.", en: "Consult a physician or sleep/mental-health specialist.", ku: "سەرەدانا نۆژدار یان پسپۆرێ دەروونی بکە." } },
];

const WHO5_ITEMS: ScaleItem[] = [
  { text: { ar: "شعرت بالبهجة والمزاج الجيد", en: "I have felt cheerful and in good spirits", ku: "من هەست ب کەیفخۆشی و مەزاجەکێ باش کریە" } },
  { text: { ar: "شعرت بالهدوء والاسترخاء", en: "I have felt calm and relaxed", ku: "من هەست ب ئارامی و بێهنڤەدانێ کریە" } },
  { text: { ar: "شعرت بالنشاط والحيوية", en: "I have felt active and vigorous", ku: "من هەست ب چالاکی و هێزێ کریە" } },
  { text: { ar: "استيقظت وأنا أشعر بالانتعاش والراحة", en: "I woke up feeling fresh and rested", ku: "ئەز ب ئارامی و تازەیی ژ خەو رابوومە" } },
  { text: { ar: "امتلأت حياتي اليومية بأشياء تثير اهتمامي", en: "My daily life has been filled with things that interest me", ku: "ژیانا منا ڕۆژانە پڕ بوو ژ تشتێن سەرنجڕاکێش" } },
];

const WHO5_BANDS: ScaleBand[] = [
  { min: 0, max: 28, tone: "severe", label: { ar: "رفاهية نفسية منخفضة جداً (0–28%)", en: "Very low well-being (0–28%)", ku: "باشیا دەروونی یا گەلەک نزم (٠–٢٨٪)" }, interpretation: { ar: "انخفاض واضح يستدعي فحصاً أوسع للمزاج (مثل PHQ-9) أو استشارة مختص.", en: "Very low score; further screening (e.g., PHQ-9) and clinician input recommended.", ku: "ئاستەکێ گەلەک نزمە؛ باشترە PHQ-9 یان پسپۆری ببینی." }, action: { ar: "اطلب دعماً مهنياً وتابع حالة نومك ومزاجك عن قرب.", en: "Reach out for support and review mood/sleep patterns.", ku: "پشتەڤانیا پسپۆری وەربگرە." } },
  { min: 29, max: 50, tone: "moderate", label: { ar: "دون الحد الموصى به (29–50%)", en: "Below optimal threshold (29–50%)", ku: "کێمتر ژ سنۆرێ باش (٢٩–٥٠٪)" }, interpretation: { ar: "الدرجة ≤50% تُعد علامة لإعادة النظر في ضغوطك وإجراء فحص مزاج إضافي.", en: "WHO uses ≤50% as a threshold recommending further depression screening.", ku: "نمرە ≤٥٠٪ نیشانەیە کو پشکنینەکا زێدەتر باشە." }, action: { ar: "ابدأ بعادات الوقاية من المنزل وأكمل مقياس PHQ-9 للتدقيق التعليمي.", en: "Start home prevention habits and optionally try PHQ-9.", ku: "دەست ب خۆپاراستنا مالێ بکە و PHQ-9 بجەربینە." } },
  { min: 51, max: 100, tone: "positive", label: { ar: "رفاهية نفسية جيدة (51–100%)", en: "Good well-being (51–100%)", ku: "باشیا دەروونی یا باش (٥١–١٠٠٪)" }, interpretation: { ar: "مؤشر إيجابي على مستوى الراحة والطاقة النفسية خلال الأسبوعين الماضيين.", en: "Indicates healthy subjective well-being over the past two weeks.", ku: "نیشانەکا ئەرێنی یە بۆ ئارامی و هێزا دەروونی." }, action: { ar: "استمر في العادات اليومية التي تغذي طاقتك وتوازنك.", en: "Keep nurturing the habits that support your vitality.", ku: "بەردەوام بە ل سەر وان عادەتێن تە ئارام دکەن." } },
];

const RSES10_ITEMS: ScaleItem[] = [
  { text: { ar: "بشكل عام، أشعر بالرضا عن نفسي.", en: "On the whole, I am satisfied with myself.", ku: "ب گشتی، ئەز ژ خۆ رازیمە." } },
  { reverse: true, text: { ar: "أحياناً أعتقد أنني غير جيد إطلاقاً. (عكسي)", en: "At times I think I am no good at all. (Reversed)", ku: "جارنا هزر دکەم ئەز چ باش نینم. (بەروڤاژی)" } },
  { text: { ar: "أشعر أن لدي العديد من الصفات الجيدة.", en: "I feel that I have a number of good qualities.", ku: "هەست دکەم من گەلەک سالۆخەتێن باش هەنە." } },
  { text: { ar: "أنا قادر على إنجاز الأمور كما يفعل معظم الناس.", en: "I am able to do things as well as most other people.", ku: "ئەز دشێم کاران وەکی پتریا خەلکی ئەنجام بدەم." } },
  { reverse: true, text: { ar: "أشعر بأنه ليس لدي الكثير لأفتخر به. (عكسي)", en: "I feel I do not have much to be proud of. (Reversed)", ku: "هەست دکەم چ تشت نینە ئەز شانازیێ پێ ببەم. (بەروڤاژی)" } },
  { reverse: true, text: { ar: "أشعر أحياناً بأنني عديم الفائدة بالتأكيد. (عكسي)", en: "I certainly feel useless at times. (Reversed)", ku: "جارنا هەست دکەم بێ مفامە. (بەروڤاژی)" } },
  { text: { ar: "أشعر أنني شخص ذو قيمة، على الأقل بقدر مساوٍ للآخرين.", en: "I feel that I am a person of worth, at least equal to others.", ku: "هەست دکەم ئەز کەسەکێ ب بها مە، وەکی خەلکێ دی." } },
  { reverse: true, text: { ar: "أتمنى لو كان لدي احترام أكبر لنفسي. (عكسي)", en: "I wish I could have more respect for myself. (Reversed)", ku: "خۆزی من پتر رێز ل خۆ گرتبا. (بەروڤاژی)" } },
  { reverse: true, text: { ar: "إجمالاً، أميل إلى الشعور بأنني فاشل. (عكسي)", en: "All in all, I am inclined to feel that I am a failure. (Reversed)", ku: "ب گشتی، ئەز هەست دکەم سەرنەکەفتیمە. (بەروڤاژی)" } },
  { text: { ar: "أتخذ موقفاً إيجابياً تجاه نفسي.", en: "I take a positive attitude toward myself.", ku: "من دیتنەکا ئەرێنی بۆ خۆ هەیە." } },
];

const RSES10_BANDS: ScaleBand[] = [
  { min: 0, max: 14, tone: "moderate", label: { ar: "تقدير ذات منخفض (0–14)", en: "Low self-esteem (0–14)", ku: "باوەریبخۆبوونا نزم (٠–١٤)" }, interpretation: { ar: "قد تكون قاسياً على نفسك حالياً؛ هذا النمط قابل للتطوير بالتدريب.", en: "Reflects high self-criticism; self-worth patterns are highly trainable.", ku: "ئاماژەیە بۆ ڕەخنەیا دژوار ل خۆ؛ ب ڕاهێنانێ دهێتە گوهۆڕین." }, action: { ar: "استخدم تمارين التعاطف الذاتي وإعادة الصياغة المعرفية (CBT).", en: "Practice self-compassion and CBT reframing worksheets.", ku: "ڕاهێنانێن هەڤسۆزی دگەل خۆ بکە." } },
  { min: 15, max: 25, tone: "positive", label: { ar: "تقدير ذات طبيعي ومتوازن (15–25)", en: "Normal self-esteem (15–25)", ku: "باوەریبخۆبوونا ئاسایی (١٥–٢٥)" }, interpretation: { ar: "نطاق صحي ومتوازن من تقبل الذات وتقديرها.", en: "Healthy, balanced range of self-regard.", ku: "ئاستەکێ ساخلەم و هەڤسەنگ یێ قەبوولکرنا خۆ." }, action: { ar: "استمر في بناء الإنجازات الصغيرة وتجنب المقارنة القاسية.", en: "Keep reinforcing small wins and healthy boundaries.", ku: "بەردەوام بە ل سەر سەرکەفتنێن بچویک." } },
  { min: 26, max: 30, tone: "positive", label: { ar: "تقدير ذات مرتفع (26–30)", en: "High self-esteem (26–30)", ku: "باوەریبخۆبوونا بلند (٢٦–٣٠)" }, interpretation: { ar: "ثقة عالية بالنفس وإحساس قوي بالقيمة الشخصية.", en: "Strong self-worth and positive self-view.", ku: "باوەریەکا بهێز ب خۆ و بهێزا خۆ." }, action: { ar: "حافظ على التوازن بين الثقة وتقبل الملاحظات البنّاءة.", en: "Balance confidence with openness to constructive feedback.", ku: "هەڤسەنگیێ د ناڤبەرا باوەری و گوهلێبوونێ دا بپارێزە." } },
];

const ASRS6_ITEMS: ScaleItem[] = [
  { threshold: 2, text: { ar: "كم مرة واجهت صعوبة في إنهاء التفاصيل الأخيرة لمشروع بعد أن انتهيت من الأجزاء الصعبة؟", en: "Trouble wrapping up final details of a project once the challenging parts are done?", ku: "چەند جاران زەحمەتی د تەمامکرنا هویرکاریێن دوماهیێ یێن پرۆژەیەکێ دا هەبوو؟" } },
  { threshold: 2, text: { ar: "كم مرة واجهت صعوبة في ترتيب الأمور عند القيام بمهمة تتطلب تنظيماً؟", en: "Difficulty getting things in order when a task requires organization?", ku: "چەند جاران زەحمەتی د ڕێکخستنا کارەکێ پێتڤی ب پلانێ دا هەبوو؟" } },
  { threshold: 2, text: { ar: "كم مرة واجهت مشاكل في تذكر المواعيد أو الالتزامات؟", en: "Problems remembering appointments or obligations?", ku: "چەند جاران ژڤان یان ئەرکێن خۆ ژبیر کرنە؟" } },
  { threshold: 3, text: { ar: "عندما تكون لديك مهمة تتطلب تفكيراً عميقاً، كم مرة تتجنبها أو تؤجل البدء بها؟", en: "When a task requires a lot of thought, how often do you avoid or delay getting started?", ku: "دەمێ کارەک پێتڤی ب هزرکرنا کویر بیت، چەند جاران پاش دئێخی؟" } },
  { threshold: 3, text: { ar: "كم مرة تتململ أو تحرك يديك أو قدميك عندما تضطر للجلوس طويلاً؟", en: "How often do you fidget or squirm with your hands/feet when sitting for a long time?", ku: "چەند جاران دەست و پێیێن خۆ دلفینی دەمێ بۆ دەمەکێ درێژ دروینی؟" } },
  { threshold: 3, text: { ar: "كم مرة تشعر بالنشاط المفرط وتُدفع لفعل الأشياء كما لو كنت تعمل بمحرك؟", en: "How often do you feel overly active and compelled to do things, as if driven by a motor?", ku: "چەند جاران هەست ب چالاکیا زێدە دکەی وەک کو ماتۆڕەک تە پال بدەت؟" } },
];

const ASRS6_BANDS: ScaleBand[] = [
  { min: 0, max: 3, tone: "low", label: { ar: "أقل من عتبة الفحص (0–3 من 6)", en: "Below screen cutoff (0–3 of 6)", ku: "بن سنۆرێ پشکنینێ (٠–٣ ژ ٦)" }, interpretation: { ar: "عدد البنود المطابقة للعتبة أقل من 4؛ احتمالية أقل لنمط ADHD.", en: "Fewer than 4 shaded items met — lower likelihood of adult ADHD pattern.", ku: "کێمتر ژ ٤ پرسیار گەهشتنە سنوری." }, action: { ar: "استفد من مؤقت بومودورو ومصفوفة الأولويات لتعزيز التركيز.", en: "Use Pomodoro blocks and prioritization tools to support focus.", ku: "دەمژمێرا پۆمۆدۆرۆ بۆ تەرکیزێ بکاربینە." } },
  { min: 4, max: 6, tone: "moderate", label: { ar: "فحص إيجابي يستدعي تقييماً شاملاً (4–6 من 6)", en: "Positive screen — specialist review (4–6 of 6)", ku: "پشکنینا ئەرێنی — هەلسەنگاندنا پسپۆری (٤–٦ ژ ٦)" }, interpretation: { ar: "توافق ≥4 بنود مع العتبة الرسمية لمنظمة الصحة العالمية يعني وجود مؤشر يستحق تقييم مختص.", en: "Meeting ≥4 of 6 WHO threshold items warrants a full clinical evaluation.", ku: "٤ یان پتر ژ ٦ پێتڤی ب هەلسەنگاندنا گشتگیر یا پسپۆری نە." }, action: { ar: "هذا ليس تشخيصاً؛ تواصل مع مختص لمراجعة التاريخ التطوري والتركيز.", en: "Not a diagnosis — consult a qualified clinician for a full review.", ku: "ئەڤە نە دەستنیشانکرنە؛ سەرەدانا پسپۆرێ دەروونی بکە." } },
];

export const CLINICAL_SCALES: ClinicalScale[] = [
  {
    id: "gad7",
    code: "GAD-7",
    category: { ar: "القلق", en: "Anxiety", ku: "دوودلی" },
    title: { ar: "مقياس اضطراب القلق العام (GAD-7)", en: "Generalized Anxiety Disorder (GAD-7)", ku: "پیڤەرێ دوودلیا گشتی (GAD-7)" },
    timeframe: { ar: "خلال الأسبوعين الماضيين", en: "Over the last 2 weeks", ku: "د دوو حەفتیێن بوری دا" },
    description: { ar: "مجموع 7 بنود (0 إلى 3) = من 0 إلى 21. نقطة القطع المعتمدة سريرياً ≥10.", en: "Sum of 7 items (0–3) = 0 to 21. Validated clinical cutoff ≥10.", ku: "کۆما ٧ پرسیاران (٠–٣) = ٠ هەتا ٢١. سنۆرێ چاڤدێریێ ≥١٠." },
    scoringMethod: { ar: "المجموع المباشر للبنود السبعة (0–21)", en: "Direct sum of 7 items (0–21)", ku: "کۆما ڕاستەوخو یا ٧ پرسیاران (٠–٢١)" },
    maxScore: 21,
    options: FREQ_0_3,
    items: GAD7_ITEMS,
    bands: GAD7_BANDS,
    relatedDisorderId: "generalized_anxiety",
    reference: "Spitzer, R. L., Kroenke, K., Williams, J. B. W., & Löwe, B. (2006). Archives of Internal Medicine, 166(10), 1092–1097.",
    compute: buildSumCompute(GAD7_ITEMS, 3, GAD7_BANDS, 21),
  },
  {
    id: "phq9",
    code: "PHQ-9",
    category: { ar: "المزاج والاكتئاب", en: "Mood & Depression", ku: "مەزاج و خەمۆکی" },
    title: { ar: "مقياس صحة المريض للاكتئاب (PHQ-9)", en: "Patient Health Questionnaire (PHQ-9)", ku: "پیڤەرێ خەمۆکیێ (PHQ-9)" },
    timeframe: { ar: "خلال الأسبوعين الماضيين", en: "Over the last 2 weeks", ku: "د دوو حەفتیێن بوری دا" },
    description: { ar: "مجموع 9 بنود (0 إلى 3) = من 0 إلى 27، مع تنبيه أمان فوري للبند التاسع.", en: "Sum of 9 items (0–3) = 0 to 27, with an instant safety check on item 9.", ku: "کۆما ٩ پرسیاران (٠–٣) = ٠ هەتا ٢٧ دگەل ئاگەهداریا سلامەتیێ." },
    scoringMethod: { ar: "المجموع المباشر للبنود التسعة (0–27) + تنبيه سلامة البند 9", en: "Direct sum of 9 items (0–27) + Item 9 safety flag", ku: "کۆما ڕاستەوخو یا ٩ پرسیاران (٠–٢٧) + پشکنینا خالا ٩" },
    maxScore: 27,
    options: FREQ_0_3,
    items: PHQ9_ITEMS,
    bands: PHQ9_BANDS,
    safetyItemIndex: 8,
    safetyMessage: {
      ar: "أجبت على البند التاسع بما يشير لوجود أفكار مؤلمة أو مرتبطة بإيذاء النفس. أنت لست وحدك — يُرجى التواصل فوراً مع شخص تثق به أو خط الطوارئ 80025050.",
      en: "Your response on item 9 suggests painful or self-harm thoughts. You are not alone — please reach out right away to a trusted person or call 80025050.",
      ku: "بەرسڤا تە ل سەر خالا ٩ نیشانا هزرێن ب ئێش یان زیان گەهاندنا ب خۆ یە. تۆ ب تنێ نینی — بلەز پەیوەندیێ ب 80025050 بکە.",
    },
    relatedDisorderId: "major_depression",
    reference: "Kroenke, K., Spitzer, R. L., & Williams, J. B. W. (2001). Journal of General Internal Medicine, 16(9), 606–613.",
    compute: buildSumCompute(PHQ9_ITEMS, 3, PHQ9_BANDS, 27, 1, 8),
  },
  {
    id: "pss10",
    code: "PSS-10",
    category: { ar: "الضغط النفسي", en: "Stress", ku: "فشارا دەروونی" },
    title: { ar: "مقياس الضغط النفسي المُدرَك (PSS-10)", en: "Perceived Stress Scale (PSS-10)", ku: "پیڤەرێ فشارا دەروونی (PSS-10)" },
    timeframe: { ar: "خلال الشهر الماضي", en: "During the last month", ku: "د هەیڤا بوری دا" },
    description: { ar: "يعتمد عكس الدرجة (4 − x) تلقائياً في البنود 4، 5، 7، 8 وفق الصيغة العلمية الأصلية.", en: "Applies official reverse scoring (4 − x) to items 4, 5, 7, and 8 in real time.", ku: "هژمارتنا بەروڤاژی (٤ − x) بۆ پرسیارێن ٤، ٥، ٧، ٨ ب شێوەکێ ئۆتۆماتیک دکەت." },
    scoringMethod: { ar: "المجموع بعد عكس البنود (4، 5، 7، 8) من 0 إلى 40", en: "Sum with reverse-scored items 4, 5, 7, 8 (0–40)", ku: "کۆم پشتی بەروڤاژیکرنا پرسیارێن ٤، ٥، ٧، ٨ (٠–٤٠)" },
    maxScore: 40,
    options: FREQ_0_4,
    items: PSS10_ITEMS,
    bands: PSS10_BANDS,
    reference: "Cohen, S., & Williamson, G. (1988). Perceived Stress in a Probability Sample of the United States.",
    compute: buildSumCompute(PSS10_ITEMS, 4, PSS10_BANDS, 40),
  },
  {
    id: "isi7",
    code: "ISI-7",
    category: { ar: "النوم والأرق", en: "Sleep & Insomnia", ku: "خەو و بێ خەوی" },
    title: { ar: "مؤشر شدة الأرق (ISI-7)", en: "Insomnia Severity Index (ISI-7)", ku: "پیڤەرێ دژواریا بێ خەویێ (ISI-7)" },
    timeframe: { ar: "خلال الأسبوعين الماضيين", en: "Over the last 2 weeks", ku: "د دوو حەفتیێن بوری دا" },
    description: { ar: "7 بنود (0–4) لتقدير شدة صعوبات النوم وأثرها النهاري (0–28).", en: "7 items (0–4) measuring insomnia severity and daytime impact (0–28).", ku: "٧ پرسیار (٠–٤) بۆ پیڤانا دژواریا بێ خەویێ (٠–٢٨)." },
    scoringMethod: { ar: "المجموع المباشر للبنود السبعة (0–28)", en: "Direct sum of 7 items (0–28)", ku: "کۆما ڕاستەوخو یا ٧ پرسیاران (٠–٢٨)" },
    maxScore: 28,
    options: ISI_0_4,
    items: ISI7_ITEMS,
    bands: ISI7_BANDS,
    relatedDisorderId: "insomnia_disorder",
    reference: "Bastien, C. H., Vallières, A., & Morin, C. M. (2001). Sleep Medicine, 2(4), 297–307.",
    compute: buildSumCompute(ISI7_ITEMS, 4, ISI7_BANDS, 28),
  },
  {
    id: "who5",
    code: "WHO-5",
    category: { ar: "الرفاهية النفسية", en: "Well-Being", ku: "باشیا دەروونی" },
    title: { ar: "مؤشر منظمة الصحة العالمية للرفاهية (WHO-5)", en: "WHO-5 Well-Being Index", ku: "پیڤەرێ ڕێکخراوا WHO بۆ باشیا دەروونی" },
    timeframe: { ar: "خلال الأسبوعين الماضيين", en: "Over the last 2 weeks", ku: "د دوو حەفتیێن بوری دا" },
    description: { ar: "المجموع الخام (0–25) يُضرب في 4 ليُنتج نسبة مئوية من 0% إلى 100%.", en: "Raw sum (0–25) multiplied by 4 to yield a 0–100% well-being score.", ku: "کۆما سادە (٠–٢٥) دهێتە جاراندن ب ٤ بۆ ڕێژا ٠٪–١٠٠٪." },
    scoringMethod: { ar: "المجموع الخام × 4 = النسبة المئوية (0–100%)", en: "Raw sum × 4 = Percentage (0–100%)", ku: "کۆم × ٤ = ڕێژا سەدی (٠–١٠٠٪)" },
    maxScore: 100,
    unit: "%",
    options: WHO5_0_5,
    items: WHO5_ITEMS,
    bands: WHO5_BANDS,
    reference: "World Health Organization (1998). Wellbeing Measures in Primary Health Care / The DepCare Project.",
    compute: buildSumCompute(WHO5_ITEMS, 5, WHO5_BANDS, 100, 4),
  },
  {
    id: "pcptsd5",
    code: "PC-PTSD-5",
    category: { ar: "الصدمة النفسية", en: "Trauma", ku: "تروما" },
    title: { ar: "فحص اضطراب ما بعد الصدمة (PC-PTSD-5)", en: "Primary Care PTSD Screen (PC-PTSD-5)", ku: "پشکنینا فشارا پشتی ترومایێ (PC-PTSD-5)" },
    timeframe: { ar: "خلال الشهر الماضي (إذا تعرضت لحدث صادم)", en: "Over the past month (following trauma)", ku: "د هەیڤا بوری دا (پشتی ترومایێ)" },
    description: { ar: "5 أسئلة بنعم (1) أو لا (0). نقطة القطع العلمية ≥3.", en: "5 Yes (1) / No (0) questions. Validated screening cutoff ≥3.", ku: "٥ پرسیارێن بەلێ (١) / نەخێر (٠). سنۆرێ چاڤدێریێ ≥٣." },
    scoringMethod: { ar: "عدد إجابات «نعم» (0–5) · نقطة القطع ≥3", en: "Count of ‘Yes’ answers (0–5) · Cutoff ≥3", ku: "هژمارا بەرسڤێن «بەلێ» (٠–٥) · سنور ≥٣" },
    maxScore: 5,
    options: YES_NO_0_1,
    items: PCPTSD5_ITEMS,
    bands: PCPTSD5_BANDS,
    relatedDisorderId: "ptsd",
    reference: "Prins, A. et al. (2016). Journal of General Internal Medicine, 31(10), 1206–1211.",
    compute: buildSumCompute(PCPTSD5_ITEMS, 1, PCPTSD5_BANDS, 5),
  },
  {
    id: "asrs6",
    code: "ASRS-6",
    category: { ar: "الانتباه (ADHD)", en: "Attention (ADHD)", ku: "سەرنج (ADHD)" },
    title: { ar: "مقياس منظمة الصحة العالمية للانتباه (ASRS-6)", en: "WHO Adult ADHD Screen (ASRS-v1.1 Part A)", ku: "پیڤەرێ WHO بۆ سەرنج و ADHD (ASRS-6)" },
    timeframe: { ar: "خلال الستة أشهر الماضية", en: "Over the past 6 months", ku: "د شەش هەیڤێن بوری دا" },
    description: { ar: "يحسب تلقائياً عدد البنود التي تجاوزت العتبة المظللة (≥2 للبنود 1–3، و≥3 للبنود 4–6).", en: "Uses WHO shaded-box scoring (≥2 on items 1–3, ≥3 on items 4–6). Cutoff ≥4.", ku: "ل سەر بنەمایێ خشتێ WHO دهێتە هژمارتن (≥٢ بۆ ١–٣، و ≥٣ بۆ ٤–٦)." },
    scoringMethod: { ar: "عدد البنود المطابقة للعتبة الرسمية (0–6) · القطع ≥4", en: "WHO shaded-threshold count (0–6) · Cutoff ≥4", ku: "هژمارا پرسیارێن گەهشتینە سنۆرێ WHO (٠–٦)" },
    maxScore: 6,
    options: FREQ_0_4,
    items: ASRS6_ITEMS,
    bands: ASRS6_BANDS,
    relatedDisorderId: "adhd",
    reference: "Kessler, R. C. et al. (2005). Psychological Medicine, 35(2), 245–256.",
    compute: buildThresholdCompute(ASRS6_ITEMS, ASRS6_BANDS),
  },
  {
    id: "rses10",
    code: "RSES-10",
    category: { ar: "تقدير الذات", en: "Self-Esteem", ku: "باوەریبخۆبوون" },
    title: { ar: "مقياس روزنبرغ لتقدير الذات (RSES-10)", en: "Rosenberg Self-Esteem Scale (RSES-10)", ku: "پیڤەرێ رۆزەنبێرگ بۆ باوەریبخۆبوونێ" },
    timeframe: { ar: "شعورك العام تجاه نفسك", en: "Your general feelings about yourself", ku: "هەستێ تە یێ گشتی بەرامبەر خۆ" },
    description: { ar: "يعكس الدرجة تلقائياً (3 − x) في البنود 2، 5، 6، 8، 9 لإخراج النتيجة الدقيقة (0–30).", en: "Automatically reverse-scores items 2, 5, 6, 8, and 9 (3 − x) for exact 0–30 scoring.", ku: "ب شێوەکێ ئۆتۆماتیک پرسیارێن ٢، ٥، ٦، ٨، ٩ بەروڤاژی (٣ − x) دهژمێریت." },
    scoringMethod: { ar: "المجموع بعد عكس البنود (2، 5، 6، 8، 9) من 0 إلى 30", en: "Sum with reverse-scored items 2, 5, 6, 8, 9 (0–30)", ku: "کۆم پشتی بەروڤاژیکرنا ٢، ٥، ٦، ٨، ٩ (٠–٣٠)" },
    maxScore: 30,
    options: AGREE_0_3,
    items: RSES10_ITEMS,
    bands: RSES10_BANDS,
    reference: "Rosenberg, M. (1965). Society and the Adolescent Self-Image. Princeton University Press.",
    compute: buildSumCompute(RSES10_ITEMS, 3, RSES10_BANDS, 30),
  },
];

import { useEffect, useState } from "react";

// Simple localStorage-backed reactive store replacing Convex for standalone & Vercel deployment.

export type MoodType = "very_happy" | "happy" | "neutral" | "sad" | "very_sad";
export type AssessmentType = "anxiety" | "depression" | "stress" | "self_esteem";
export type EmergencyType = "stress" | "negative_thoughts" | "anxiety_attack" | "sudden_distress";
export type StudentCategory = "exam_anxiety" | "procrastination" | "study_stress" | "time_management";
export type ContentType = "fact" | "myth" | "exercise";

export interface MoodRecord {
  _id: string;
  _creationTime: number;
  userId: string;
  mood: MoodType;
  reason?: string;
  date: string;
}

export interface AssessmentRecord {
  _id: string;
  _creationTime: number;
  userId: string;
  type: AssessmentType;
  answers: number[];
  score: number;
  recommendations: string[];
}

export interface EmergencySessionRecord {
  _id: string;
  _creationTime: number;
  userId: string;
  technique: string;
  completed: boolean;
}

export interface StudentProgressRecord {
  _id: string;
  _creationTime: number;
  userId: string;
  category: StudentCategory;
  exerciseCompleted: string;
  progress: number;
}

export interface DailyContentItem {
  type: ContentType;
  title: string;
  content: string;
  category: string;
}

const STORAGE_KEYS = {
  moods: "psychnote_db_moods",
  assessments: "psychnote_db_assessments",
  emergency: "psychnote_db_emergency",
  student: "psychnote_db_student",
} as const;

const listeners = new Set<() => void>();

function notifyListeners() {
  listeners.forEach((fn) => fn());
}

function readList<T>(key: string): T[] {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T[]) : [];
  } catch {
    return [];
  }
}

function writeList<T>(key: string, items: T[]) {
  try {
    localStorage.setItem(key, JSON.stringify(items));
  } catch {
    // Ignore storage quota errors in restricted browsing contexts.
  }
  notifyListeners();
}

function generateId(prefix: string): string {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

// ============================================================
// Seeded Content (preserved verbatim from Convex backend)
// ============================================================

const DAILY_CONTENT: DailyContentItem[] = [
  {
    type: "fact",
    title: "حقيقة نفسية",
    content: "الضحك يحفز إفراز الإندورفين، وهو مسكن طبيعي للألم ومحسن للمزاج.",
    category: "علم النفس الإيجابي",
  },
  {
    type: "myth",
    title: "خطأ شائع",
    content: "خطأ: 'الأشخاص الأقوياء لا يحتاجون مساعدة نفسية'. الحقيقة: طلب المساعدة علامة على القوة والوعي الذاتي.",
    category: "الصحة النفسية",
  },
  {
    type: "exercise",
    title: "تمرين الامتنان",
    content: "اكتب 3 أشياء تشعر بالامتنان لها اليوم، مهما كانت صغيرة. هذا يعيد برمجة دماغك للتركيز على الإيجابيات.",
    category: "تمارين يومية",
  },
  {
    type: "fact",
    title: "حقيقة علمية",
    content: "النوم الجيد (7-9 ساعات) يحسن الذاكرة والتركيز ويقلل من القلق والاكتئاب بنسبة تصل إلى 30%.",
    category: "النوم والصحة",
  },
  {
    type: "exercise",
    title: "تمرين التأمل السريع",
    content: "اجلس مريحاً، أغمض عينيك، وركز على تنفسك لمدة دقيقتين فقط. لا تحكم على أفكارك، فقط لاحظها واتركها تمر.",
    category: "التأمل",
  },
  {
    type: "fact",
    title: "حقيقة مذهلة",
    content: "دماغك يستهلك 20% من طاقة جسمك رغم أنه يشكل 2% فقط من وزنك. لذلك التغذية الجيدة مهمة للصحة النفسية.",
    category: "علم الأعصاب",
  },
  {
    type: "myth",
    title: "خرافة شائعة",
    content: "خطأ: 'الاكتئاب مجرد حزن عادي'. الحقيقة: الاكتئاب اضطراب طبي معقد يؤثر على كيمياء الدماغ ويحتاج علاجاً مهنياً.",
    category: "الاكتئاب",
  },
  {
    type: "exercise",
    title: "تقنية 5-4-3-2-1",
    content: "عند الشعور بالقلق، حدد: 5 أشياء تراها، 4 تلمسها، 3 تسمعها، 2 تشمها، 1 تتذوقه. هذا يعيدك للحظة الحالية.",
    category: "إدارة القلق",
  },
  {
    type: "fact",
    title: "قوة العلاقات",
    content: "الأشخاص الذين لديهم علاقات اجتماعية قوية يعيشون أطول بنسبة 50% ويتمتعون بصحة نفسية أفضل.",
    category: "العلاقات الاجتماعية",
  },
  {
    type: "exercise",
    title: "تمرين التنفس العميق",
    content: "تنفس من الأنف لـ4 ثوانِ، احبس النفس لـ4 ثوانِ، أخرج من الفم لـ6 ثوانِ. كرر 5 مرات لتهدئة الجهاز العصبي.",
    category: "تقنيات الاسترخاء",
  },
  {
    type: "myth",
    title: "فهم خاطئ",
    content: "خطأ: 'القلق دائماً ضار'. الحقيقة: القلق الطبيعي مفيد ويحمينا من الخطر، لكن القلق المفرط هو الذي يحتاج علاجاً.",
    category: "اضطرابات القلق",
  },
  {
    type: "fact",
    title: "تأثير الرياضة",
    content: "30 دقيقة من المشي يومياً تحسن المزاج بنفس فعالية بعض الأدوية المضادة للاكتئاب، وتقلل التوتر بنسبة 40%.",
    category: "النشاط البدني",
  },
  {
    type: "exercise",
    title: "تمرين إعادة التأطير",
    content: "عندما تواجهك فكرة سلبية، اسأل نفسك: 'هل هذا صحيح 100%؟ ما البديل الأكثر توازناً؟' ثم أعد صياغة الفكرة بإيجابية.",
    category: "العلاج المعرفي",
  },
  {
    type: "fact",
    title: "قوة الموسيقى",
    content: "الاستماع للموسيقى يحفز إفراز الدوبامين والسيروتونين، مما يحسن المزاج ويقلل الألم والتوتر.",
    category: "العلاج بالفن",
  },
  {
    type: "exercise",
    title: "تمرين اللطف الذاتي",
    content: "تحدث مع نفسك كما تتحدث مع صديق عزيز. بدلاً من انتقاد نفسك، قل: 'هذا صعب، لكنني أبذل قصارى جهدي'.",
    category: "تقدير الذات",
  },
];

const EMERGENCY_TECHNIQUES: Record<
  EmergencyType,
  { title: string; steps: string[]; message: string }
> = {
  stress: {
    title: "تقنية التنفس 4-7-8",
    steps: [
      "اجلس في وضعية مريحة",
      "تنفس من الأنف لمدة 4 ثوانِ",
      "احبس النفس لمدة 7 ثوانِ",
      "أخرج النفس من الفم لمدة 8 ثوانِ",
      "كرر هذا 4 مرات",
    ],
    message: "التوتر شعور طبيعي. هذا التمرين سيساعد جهازك العصبي على الاسترخاء.",
  },
  negative_thoughts: {
    title: "تقنية إعادة الصياغة المعرفية",
    steps: [
      "اكتب الفكرة السلبية",
      "اسأل نفسك: هل هذا صحيح 100%؟",
      "ما الدليل المؤيد والمعارض؟",
      "كيف سأنصح صديقاً في نفس الموقف؟",
      "أعد صياغة الفكرة بشكل أكثر توازناً",
    ],
    message: "أفكارنا ليست حقائق. يمكننا تغيير طريقة تفكيرنا لنشعر بتحسن.",
  },
  anxiety_attack: {
    title: "تقنية 5-4-3-2-1 للتأريض",
    steps: [
      "انظر حولك وحدد 5 أشياء تراها",
      "لمس 4 أشياء مختلفة الملمس",
      "استمع إلى 3 أصوات مختلفة",
      "شم رائحتين مختلفتين",
      "تذوق شيئاً واحداً أو ركز على طعم فمك",
    ],
    message: "نوبات القلق مؤقتة وغير ضارة. هذا التمرين سيعيدك للحظة الحالية.",
  },
  sudden_distress: {
    title: "تقنية الاسترخاء التدريجي",
    steps: [
      "ابدأ بأصابع قدميك - شدها ثم أرخها",
      "انتقل لعضلات الساقين - شدها ثم أرخها",
      "شد عضلات البطن ثم أرخها",
      "شد عضلات الكتفين والرقبة ثم أرخها",
      "أخيراً شد عضلات الوجه ثم أرخها",
    ],
    message: "الضيق المفاجئ سيمر. جسمك يحتاج للاسترخاء والهدوء.",
  },
};

const STUDENT_CONTENT: Record<
  StudentCategory,
  { title: string; tips: string[]; exercises: string[] }
> = {
  exam_anxiety: {
    title: "قلق الامتحانات",
    tips: [
      "خطط للمراجعة مسبقاً لتجنب الضغط اللحظي",
      "مارس تقنيات التنفس قبل الامتحان",
      "تذكر: القلق الخفيف يحسن الأداء، والمفرط يضره",
      "نم جيداً قبل الامتحان - السهر يضر أكثر مما ينفع",
    ],
    exercises: [
      "تمرين التصور الإيجابي: تخيل نفسك تؤدي الامتحان بهدوء وثقة",
      "تقنية 'ماذا لو': اكتب أسوأ سيناريو ثم اكتب كيف ستتعامل معه",
      "تمرين الاسترخاء: شد عضلاتك لـ5 ثوانِ ثم أرخها",
    ],
  },
  procrastination: {
    title: "المماطلة",
    tips: [
      "قسم المهام الكبيرة إلى خطوات صغيرة",
      "استخدم تقنية البومودورو (25 دقيقة عمل + 5 دقائق راحة)",
      "ابدأ بأسهل مهمة لكسر حاجز البداية",
      "كافئ نفسك بعد إنجاز كل مهمة",
    ],
    exercises: [
      "قاعدة الدقيقتين: إذا كانت المهمة تحتاج أقل من دقيقتين، افعلها فوراً",
      "تقنية 'فقط ابدأ': التزم بالعمل لـ10 دقائق فقط",
      "اكتب قائمة بـ3 مهام صغيرة وأنجزها اليوم",
    ],
  },
  study_stress: {
    title: "ضغط الدراسة",
    tips: [
      "خذ استراحة كل ساعة لمدة 10-15 دقيقة",
      "غير مكان الدراسة أحياناً لتجديد التركيز",
      "تحدث مع زملائك عن الضغوط - أنت لست وحدك",
      "تذكر أن درجاتك لا تحدد قيمتك كإنسان",
    ],
    exercises: [
      "تمرين إعادة التأطير: بدلاً من 'يجب أن أكون مثالياً' قل 'سأبذل قصارى جهدي'",
      "تقنية التنفس المربع: تنفس لـ4، احبس لـ4، أخرج لـ4، انتظر لـ4",
      "اكتب 3 أشياء تعلمتها اليوم بدلاً من التركيز على ما لم تنجزه",
    ],
  },
  time_management: {
    title: "إدارة الوقت النفسية",
    tips: [
      "حدد أولوياتك بناءً على الأهمية وليس الإلحاح فقط",
      "تعلم قول 'لا' للأنشطة غير المهمة",
      "خصص وقتاً للراحة والترفيه - هذا ليس ترفاً بل ضرورة",
      "استخدم تقويماً لتنظيم مواعيدك ومهامك",
    ],
    exercises: [
      "مصفوفة أيزنهاور: قسم مهامك إلى (مهم وعاجل، مهم غير عاجل، إلخ)",
      "تقنية تسجيل الوقت: راقب كيف تقضي وقتك لمدة يوم واحد",
      "تمرين التخطيط الأسبوعي: خطط لأسبوعك كل أحد",
    ],
  },
};

const ASSESSMENT_QUESTIONS: Record<AssessmentType, string[]> = {
  anxiety: [
    "أشعر بالقلق أو التوتر معظم الوقت",
    "أجد صعوبة في التحكم في مخاوفي",
    "أتجنب المواقف التي تجعلني أشعر بالقلق",
    "أعاني من أعراض جسدية مثل تسارع القلب أو التعرق",
    "القلق يؤثر على حياتي اليومية وعملي",
  ],
  depression: [
    "أشعر بالحزن أو اليأس معظم الوقت",
    "فقدت الاهتمام بالأنشطة التي كنت أستمتع بها",
    "أشعر بالتعب وانخفاض الطاقة باستمرار",
    "أواجه صعوبة في التركيز أو اتخاذ القرارات",
    "لدي أفكار سلبية عن نفسي أو المستقبل",
  ],
  stress: [
    "أشعر بالإرهاق من ضغوط الحياة اليومية",
    "أجد صعوبة في الاسترخاء أو الهدوء",
    "أشعر بالانفعال أو الغضب بسهولة",
    "أعاني من مشاكل في النوم بسبب التفكير المفرط",
    "الضغط يؤثر على علاقاتي وأدائي",
  ],
  self_esteem: [
    "أشعر بالرضا عن نفسي ومن أكون",
    "أثق في قدراتي ومهاراتي",
    "أتقبل أخطائي وأتعلم منها",
    "أشعر أنني أستحق الحب والاحترام",
    "أواجه التحديات بثقة وإيجابية",
  ],
};

function generateComprehensiveSolutions(
  type: AssessmentType,
  score: number
): { recommendations: string[]; solutions: string[]; level: string } {
  let level: string;
  if (score <= 8) level = "low";
  else if (score <= 15) level = "medium";
  else level = "high";

  const solutionsByType: Record<
    string,
    Record<string, { recommendations: string[]; solutions: string[] }>
  > = {
    anxiety: {
      low: {
        recommendations: [
          "مارس تمارين التنفس العميق يومياً لمدة 5-10 دقائق",
          "حافظ على روتين نوم منتظم (7-8 ساعات)",
          "قلل من تناول الكافيين والسكر",
        ],
        solutions: [
          "🧘‍♀️ تقنية التنفس 4-7-8: تنفس لـ4 ثوانِ، احبس لـ7، أخرج لـ8",
          "📱 استخدم تطبيقات التأمل مثل Headspace أو Calm",
          "🌿 اشرب شاي البابونج أو اللافندر قبل النوم",
          "📝 اكتب مخاوفك في دفتر واسأل نفسك: هل هذا واقعي؟",
          "🏃‍♂️ امش لمدة 20 دقيقة يومياً في الهواء الطلق",
        ],
      },
      medium: {
        recommendations: [
          "تعلم تقنيات الاسترخاء والتأمل",
          "مارس الرياضة بانتظام 3-4 مرات أسبوعياً",
          "تحدث مع أصدقائك أو عائلتك عن مشاعرك",
          "فكر في استشارة مختص إذا استمرت الأعراض",
        ],
        solutions: [
          "🎯 تقنية التأريض 5-4-3-2-1: حدد 5 أشياء تراها، 4 تلمسها، 3 تسمعها، 2 تشمها، 1 تتذوقه",
          "📊 احتفظ بمذكرة قلق: سجل متى تشعر بالقلق وما السبب",
          "🎵 استمع لموسيقى هادئة أو أصوات الطبيعة",
          "💪 مارس اليوغا أو تمارين الإطالة",
          "🗣️ تدرب على تقنيات التحدث الإيجابي مع النفس",
          "⏰ ضع حدود زمنية للقلق: اسمح لنفسك بالقلق لـ15 دقيقة فقط يومياً",
        ],
      },
      high: {
        recommendations: [
          "اطلب المساعدة من مختص في الصحة النفسية فوراً",
          "تجنب المواقف المثيرة للقلق مؤقتاً",
          "مارس تقنيات التأريض عند الشعور بالقلق",
          "لا تتردد في طلب الدعم من الأشخاص المقربين",
        ],
        solutions: [
          "🆘 اطلب المساعدة من مختص في الصحة النفسية فوراً",
          "🏥 احجز موعد مع طبيب نفسي أو أخصائي نفسي",
          "👥 انضم لمجموعة دعم للقلق",
          "💊 استشر طبيب حول إمكانية العلاج الدوائي",
          "📱 حمل تطبيق طوارئ للقلق مثل MindShift",
          "🏠 أنشئ مساحة آمنة في المنزل للاسترخاء",
          "📞 احتفظ بقائمة أرقام الأشخاص الذين يمكنك الاتصال بهم",
        ],
      },
    },
    depression: {
      low: {
        recommendations: [
          "حافظ على نشاطات تستمتع بها",
          "اقض وقتاً في الطبيعة أو تحت أشعة الشمس",
          "حافظ على التواصل الاجتماعي",
        ],
        solutions: [
          "☀️ اقض 15-30 دقيقة يومياً في ضوء الشمس",
          "📚 اقرأ كتاباً تحبه أو استمع لبودكاست ملهم",
          "🎨 مارس هواية إبداعية مثل الرسم أو الكتابة",
          "🤝 تواصل مع صديق واحد يومياً",
          "🎵 أنشئ قائمة تشغيل من الأغاني التي ترفع معنوياتك",
        ],
      },
      medium: {
        recommendations: [
          "ضع أهدافاً صغيرة قابلة للتحقيق",
          "مارس الرياضة أو المشي يومياً",
          "احتفظ بمذكرة للأفكار الإيجابية",
          "فكر في التحدث مع مستشار نفسي",
        ],
        solutions: [
          "📝 اكتب 3 أشياء تشعر بالامتنان لها كل يوم",
          "🏃‍♀️ ابدأ بالمشي 10 دقائق يومياً وزد تدريجياً",
          "🎯 ضع هدف صغير يومي (مثل ترتيب السرير)",
          "🍎 اهتم بتغذيتك: تناول الأوميغا 3 والفيتامينات",
          "😴 حافظ على روتين نوم ثابت",
          "📞 اطلب الدعم النفسي المتخصص عند الحاجة",
        ],
      },
      high: {
        recommendations: [
          "اطلب المساعدة المهنية فوراً",
          "تواصل مع مختص في الصحة النفسية",
          "لا تبق وحيداً - اطلب الدعم من الأصدقاء والعائلة",
          "تجنب اتخاذ قرارات مهمة في هذه الفترة",
        ],
        solutions: [
          "🆘 اطلب المساعدة المهنية فوراً من مختص نفسي",
          "🏥 اذهب لأقرب مستشفى أو عيادة نفسية",
          "👨‍⚕️ احجز موعد عاجل مع طبيب نفسي",
          "👥 أخبر شخص تثق به عن شعورك",
          "💊 لا تتردد في السؤال عن العلاج الدوائي",
          "🏠 اطلب من أحد البقاء معك إذا كنت تشعر بالخطر",
          "📱 حمل تطبيق طوارئ الصحة النفسية",
        ],
      },
    },
    stress: {
      low: {
        recommendations: [
          "نظم وقتك وأولوياتك",
          "خذ فترات راحة منتظمة",
          "مارس هوايات تساعدك على الاسترخاء",
        ],
        solutions: [
          "📅 استخدم تقنية البومودورو: 25 دقيقة عمل + 5 دقائق راحة",
          "🛁 خذ حمام دافئ مع الأملاح المعطرة",
          "🎵 استمع للموسيقى الهادئة أثناء العمل",
          "🌱 ازرع نبتة صغيرة واعتن بها",
          "📖 اقرأ لمدة 15 دقيقة قبل النوم",
        ],
      },
      medium: {
        recommendations: [
          "تعلم تقنيات إدارة الوقت",
          "مارس اليوغا أو التأمل",
          "قلل من الالتزامات غير الضرورية",
          "تحدث مع مختص حول استراتيجيات التعامل مع الضغط",
        ],
        solutions: [
          "📊 استخدم مصفوفة أيزنهاور لترتيب المهام",
          "🧘‍♀️ مارس التأمل لمدة 10 دقائق يومياً",
          "❌ تعلم قول 'لا' للطلبات الإضافية",
          "💆‍♀️ احجز جلسة مساج أو استرخاء",
          "🏃‍♂️ مارس رياضة تفريغ الطاقة مثل الملاكمة",
          "📝 اكتب قائمة بالأشياء التي تسبب لك التوتر وابحث عن حلول",
        ],
      },
      high: {
        recommendations: [
          "اطلب إجازة أو راحة من العمل إذا أمكن",
          "استشر طبيباً أو مختصاً في الصحة النفسية",
          "تجنب المنشطات والكحول",
          "ركز على الأساسيات: النوم والطعام والراحة",
        ],
        solutions: [
          "🏥 استشر طبيب حول تأثير التوتر على صحتك الجسدية",
          "💼 تحدث مع مديرك حول تقليل عبء العمل",
          "🧘‍♀️ احجز دورة في إدارة التوتر",
          "🏖️ خطط لإجازة قصيرة أو عطلة نهاية أسبوع",
          "👥 انضم لمجموعة دعم لإدارة التوتر",
          "💊 استشر طبيب حول مكملات المغنيسيوم أو فيتامين B",
        ],
      },
    },
    self_esteem: {
      low: {
        recommendations: [
          "تحدى الأفكار السلبية عن نفسك",
          "اكتب قائمة بنقاط قوتك وإنجازاتك",
          "تجنب مقارنة نفسك بالآخرين",
        ],
        solutions: [
          "📝 اكتب 5 نقاط قوة لديك واقرأها يومياً",
          "🏆 احتفل بالإنجازات الصغيرة",
          "🪞 قل لنفسك 3 أشياء إيجابية أمام المرآة",
          "📱 قلل من استخدام وسائل التواصل الاجتماعي",
          "🎯 ضع أهداف صغيرة وحققها",
        ],
      },
      medium: {
        recommendations: [
          "ضع أهدافاً واقعية وقابلة للتحقيق",
          "احتفل بالإنجازات الصغيرة",
          "احط نفسك بأشخاص إيجابيين وداعمين",
          "فكر في العلاج النفسي لتحسين الثقة بالنفس",
        ],
        solutions: [
          "📚 اقرأ كتب تطوير الذات",
          "🎨 تعلم مهارة جديدة تشعرك بالإنجاز",
          "💪 مارس الرياضة لتحسين صورة الجسم",
          "🗣️ تدرب على التحدث أمام المرآة",
          "👥 انضم لنشاطات اجتماعية أو تطوعية",
          "📝 احتفظ بمذكرة إنجازات يومية",
        ],
      },
      high: {
        recommendations: [
          "اطلب المساعدة من مختص في الصحة النفسية",
          "انضم لمجموعات الدعم",
          "تجنب الأشخاص أو المواقف السلبية",
          "ركز على الرعاية الذاتية والتعاطف مع النفس",
        ],
        solutions: [
          "👨‍⚕️ احجز جلسات علاج نفسي متخصص في تقدير الذات",
          "👥 انضم لمجموعة دعم لتقدير الذات",
          "📱 استخدم تطبيقات التأكيدات الإيجابية",
          "🎭 جرب العلاج بالفن أو الموسيقى",
          "📖 اقرأ عن قصص نجاح أشخاص تغلبوا على مشاكل مشابهة",
          "🧘‍♀️ مارس تقنيات التعاطف مع الذات",
        ],
      },
    },
  };

  const typeData = solutionsByType[type]?.[level];
  return {
    recommendations: typeData?.recommendations || [],
    solutions: typeData?.solutions || [],
    level,
  };
}

function generateMoodBasedSolutions(
  averageScore: number,
  sadDays: number,
  _happyDays: number,
  totalDays: number
) {
  const sadPercentage = (sadDays / totalDays) * 100;

  if (averageScore >= 4) {
    return {
      recommendations: [
        "🌟 حالتك النفسية ممتازة! حافظ على هذا المستوى",
        "شارك إيجابيتك مع الآخرين",
        "استمر في الأنشطة التي تجعلك سعيداً",
      ],
      solutions: [
        "📝 اكتب عن الأشياء التي تجعلك سعيداً لتتذكرها في الأوقات الصعبة",
        "🤝 ساعد شخص آخر - العطاء يزيد السعادة",
        "📸 التقط صور للحظات الجميلة",
        "🎯 ضع أهداف جديدة لتحافظ على الدافعية",
        "🏃‍♀️ مارس نشاط جديد تحبه",
      ],
    };
  } else if (averageScore >= 3) {
    return {
      recommendations: [
        "حالتك متوازنة، يمكنك تحسينها أكثر",
        "ركز على الأنشطة التي ترفع معنوياتك",
        "حاول إضافة المزيد من الأنشطة الممتعة ليومك",
      ],
      solutions: [
        "🎵 استمع لموسيقى تحبها لمدة 30 دقيقة يومياً",
        "🌱 ابدأ هواية جديدة أو نشاط إبداعي",
        "☀️ اقض وقت أكثر في الهواء الطلق",
        "📞 تواصل مع الأصدقاء والعائلة",
        "🍎 اهتم بتغذيتك وشرب الماء",
        "😴 حسن من جودة نومك",
      ],
    };
  } else if (sadPercentage > 50) {
    return {
      recommendations: [
        "لاحظنا أنك تشعر بالحزن كثيراً مؤخراً",
        "من المهم أن تعتني بنفسك وتطلب المساعدة",
        "تذكر أن هذه المشاعر مؤقتة وستتحسن",
      ],
      solutions: [
        "🆘 تحدث مع مختص نفسي إذا استمر الحزن",
        "🤗 اطلب الدعم من الأصدقاء والعائلة",
        "🧘‍♀️ مارس تمارين التنفس والاسترخاء",
        "📝 اكتب عن مشاعرك في مذكرة",
        "🏃‍♂️ مارس الرياضة الخفيفة مثل المشي",
        "🎨 جرب الأنشطة الإبداعية للتعبير عن المشاعر",
        "💙 اطلب المساعدة من مختص في الصحة النفسية",
      ],
    };
  } else {
    return {
      recommendations: [
        "مزاجك متقلب مؤخراً، هذا طبيعي أحياناً",
        "حاول تحديد الأسباب وراء تقلبات المزاج",
        "ركز على الاستقرار والروتين الصحي",
      ],
      solutions: [
        "📊 احتفظ بمذكرة لتتبع ما يؤثر على مزاجك",
        "⏰ حافظ على روتين يومي ثابت",
        "🍎 اهتم بالتغذية المتوازنة",
        "😴 نظم أوقات النوم والاستيقاظ",
        "🧘‍♀️ مارس التأمل أو اليوغا",
        "🌿 جرب العلاج بالطبيعة - اقض وقت في الحدائق",
      ],
    };
  }
}

// ============================================================
// API Definitions (Drop-in mirror of Convex api.*)
// ============================================================

export const api = {
  moods: {
    getTodayMood: (args: { userId: string }): MoodRecord | null => {
      const today = new Date().toISOString().split("T")[0];
      const moods = readList<MoodRecord>(STORAGE_KEYS.moods);
      return moods.find((m) => m.userId === args.userId && m.date === today) || null;
    },
    getUserMoods: (args: { userId: string; days?: number }): MoodRecord[] => {
      const daysToFetch = args.days || 30;
      const startDate = new Date();
      startDate.setDate(startDate.getDate() - daysToFetch);
      const startDateStr = startDate.toISOString().split("T")[0];
      const moods = readList<MoodRecord>(STORAGE_KEYS.moods);
      return moods
        .filter((m) => m.userId === args.userId && m.date >= startDateStr)
        .sort((a, b) => a.date.localeCompare(b.date));
    },
    getMoodStats: (args: { userId: string }) => {
      const moods = readList<MoodRecord>(STORAGE_KEYS.moods).filter(
        (m) => m.userId === args.userId
      );
      if (moods.length === 0) {
        return {
          totalDays: 0,
          averageScore: 0,
          distribution: {
            very_happy: 0,
            happy: 0,
            neutral: 0,
            sad: 0,
            very_sad: 0,
          },
        };
      }
      const moodScores: Record<MoodType, number> = {
        very_sad: 1,
        sad: 2,
        neutral: 3,
        happy: 4,
        very_happy: 5,
      };
      const totalScore = moods.reduce((sum, mood) => sum + moodScores[mood.mood], 0);
      const distribution = {
        very_happy: 0,
        happy: 0,
        neutral: 0,
        sad: 0,
        very_sad: 0,
      };
      moods.forEach((mood) => {
        distribution[mood.mood]++;
      });
      return {
        totalDays: moods.length,
        averageScore: totalScore / moods.length,
        distribution,
      };
    },
    getMoodRecommendations: (args: { userId: string }) => {
      const recentMoods = readList<MoodRecord>(STORAGE_KEYS.moods)
        .filter((m) => m.userId === args.userId)
        .sort((a, b) => b.date.localeCompare(a.date))
        .slice(0, 7);

      if (recentMoods.length === 0) {
        return {
          recommendations: [
            "ابدأ بتسجيل مزاجك يومياً لنتمكن من مساعدتك بشكل أفضل",
            "حاول ملاحظة الأنماط في مشاعرك وما يؤثر عليها",
          ],
          solutions: [] as string[],
        };
      }

      const moodScores: Record<MoodType, number> = {
        very_sad: 1,
        sad: 2,
        neutral: 3,
        happy: 4,
        very_happy: 5,
      };
      const averageRecentScore =
        recentMoods.reduce((sum, mood) => sum + moodScores[mood.mood], 0) /
        recentMoods.length;
      const sadDays = recentMoods.filter(
        (m) => m.mood === "sad" || m.mood === "very_sad"
      ).length;
      const happyDays = recentMoods.filter(
        (m) => m.mood === "happy" || m.mood === "very_happy"
      ).length;

      return generateMoodBasedSolutions(
        averageRecentScore,
        sadDays,
        happyDays,
        recentMoods.length
      );
    },
    addMoodEntry: async (args: {
      userId: string;
      mood: MoodType;
      reason?: string;
    }): Promise<string> => {
      const today = new Date().toISOString().split("T")[0];
      const moods = readList<MoodRecord>(STORAGE_KEYS.moods);
      const existingIndex = moods.findIndex(
        (m) => m.userId === args.userId && m.date === today
      );
      if (existingIndex >= 0) {
        moods[existingIndex] = {
          ...moods[existingIndex],
          mood: args.mood,
          reason: args.reason,
        };
        writeList(STORAGE_KEYS.moods, moods);
        return moods[existingIndex]._id;
      }
      const newRecord: MoodRecord = {
        _id: generateId("mood"),
        _creationTime: Date.now(),
        userId: args.userId,
        mood: args.mood,
        reason: args.reason,
        date: today,
      };
      writeList(STORAGE_KEYS.moods, [...moods, newRecord]);
      return newRecord._id;
    },
  },
  assessments: {
    getAssessmentQuestions: (args: { type: AssessmentType }): string[] => {
      return ASSESSMENT_QUESTIONS[args.type] || [];
    },
    getUserAssessments: (args: { userId: string }): AssessmentRecord[] => {
      return readList<AssessmentRecord>(STORAGE_KEYS.assessments)
        .filter((a) => a.userId === args.userId)
        .sort((a, b) => b._creationTime - a._creationTime);
    },
    submitAssessment: async (args: {
      userId: string;
      type: AssessmentType;
      answers: number[];
    }): Promise<string> => {
      const score = args.answers.reduce((sum, answer) => sum + answer, 0);
      const { recommendations, solutions } = generateComprehensiveSolutions(
        args.type,
        score
      );
      const assessments = readList<AssessmentRecord>(STORAGE_KEYS.assessments);
      const newRecord: AssessmentRecord = {
        _id: generateId("assessment"),
        _creationTime: Date.now(),
        userId: args.userId,
        type: args.type,
        answers: args.answers,
        score,
        recommendations: [...recommendations, ...solutions],
      };
      writeList(STORAGE_KEYS.assessments, [...assessments, newRecord]);
      return newRecord._id;
    },
  },
  emergency: {
    getEmergencyTechnique: (args: { type: EmergencyType }) => {
      return EMERGENCY_TECHNIQUES[args.type];
    },
    getUserEmergencySessions: (args: { userId: string }): EmergencySessionRecord[] => {
      return readList<EmergencySessionRecord>(STORAGE_KEYS.emergency)
        .filter((s) => s.userId === args.userId)
        .sort((a, b) => b._creationTime - a._creationTime)
        .slice(0, 10);
    },
    startEmergencySession: async (args: {
      userId: string;
      type: EmergencyType;
    }): Promise<string> => {
      const technique = EMERGENCY_TECHNIQUES[args.type];
      const sessions = readList<EmergencySessionRecord>(STORAGE_KEYS.emergency);
      const newRecord: EmergencySessionRecord = {
        _id: generateId("emergency"),
        _creationTime: Date.now(),
        userId: args.userId,
        technique: technique.title,
        completed: false,
      };
      writeList(STORAGE_KEYS.emergency, [...sessions, newRecord]);
      return newRecord._id;
    },
    completeEmergencySession: async (args: {
      userId: string;
      sessionId: string;
    }) => {
      const sessions = readList<EmergencySessionRecord>(STORAGE_KEYS.emergency);
      const idx = sessions.findIndex(
        (s) => s._id === args.sessionId && s.userId === args.userId
      );
      if (idx === -1) {
        throw new Error("Session not found");
      }
      sessions[idx] = { ...sessions[idx], completed: true };
      writeList(STORAGE_KEYS.emergency, sessions);
      return sessions[idx];
    },
  },
  student: {
    getAllStudentCategories: () => {
      return (Object.keys(STUDENT_CONTENT) as StudentCategory[]).map((key) => ({
        id: key,
        title: STUDENT_CONTENT[key].title,
      }));
    },
    getStudentContent: (args: { category: StudentCategory }) => {
      return STUDENT_CONTENT[args.category];
    },
    getStudentProgress: (args: { userId: string }): StudentProgressRecord[] => {
      return readList<StudentProgressRecord>(STORAGE_KEYS.student).filter(
        (p) => p.userId === args.userId
      );
    },
    recordStudentProgress: async (args: {
      userId: string;
      category: StudentCategory;
      exerciseCompleted: string;
    }): Promise<string> => {
      const progressList = readList<StudentProgressRecord>(STORAGE_KEYS.student);
      const existingIdx = progressList.findIndex(
        (p) => p.userId === args.userId && p.category === args.category
      );
      if (existingIdx >= 0) {
        progressList[existingIdx] = {
          ...progressList[existingIdx],
          exerciseCompleted: args.exerciseCompleted,
          progress: progressList[existingIdx].progress + 1,
        };
        writeList(STORAGE_KEYS.student, progressList);
        return progressList[existingIdx]._id;
      }
      const newRecord: StudentProgressRecord = {
        _id: generateId("student"),
        _creationTime: Date.now(),
        userId: args.userId,
        category: args.category,
        exerciseCompleted: args.exerciseCompleted,
        progress: 1,
      };
      writeList(STORAGE_KEYS.student, [...progressList, newRecord]);
      return newRecord._id;
    },
  },
  content: {
    getTodayContent: () => {
      const today = new Date();
      const dayOfYear = Math.floor(
        (today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) /
          (1000 * 60 * 60 * 24)
      );
      const contentIndex = dayOfYear % DAILY_CONTENT.length;
      return {
        ...DAILY_CONTENT[contentIndex],
        date: today.toISOString().split("T")[0],
      };
    },
    getAllContent: () => DAILY_CONTENT,
    getContentByType: (args: { type: ContentType }) => {
      return DAILY_CONTENT.filter((c) => c.type === args.type);
    },
  },
};

// ============================================================
// Reactive Hooks (Drop-in replacements for convex/react)
// ============================================================

export function useQuery<TArgs, TResult>(
  fn: (args: TArgs) => TResult,
  args: TArgs | "skip"
): TResult | undefined;
export function useQuery<TResult>(fn: () => TResult): TResult | undefined;
export function useQuery<TArgs, TResult>(
  fn: (args?: TArgs) => TResult,
  args?: TArgs | "skip"
): TResult | undefined {
  const [, setVersion] = useState(0);

  useEffect(() => {
    const onChange = () => setVersion((v) => v + 1);
    listeners.add(onChange);
    const onStorage = () => onChange();
    window.addEventListener("storage", onStorage);
    return () => {
      listeners.delete(onChange);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  if (args === "skip") {
    return undefined;
  }

  return fn(args);
}

export function useMutation<TArgs, TResult>(
  fn: (args: TArgs) => Promise<TResult>
): (args: TArgs) => Promise<TResult> {
  return fn;
}

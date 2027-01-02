import { LocalizedText } from "../contexts/LanguageContext";

export interface TheoryEntry {
  id: string;
  title: LocalizedText;
  author: LocalizedText;
  era: string;
  school: LocalizedText;
  description: LocalizedText;
  concepts: { ar: string[]; en: string[]; ku: string[] };
  applications: { ar: string[]; en: string[]; ku: string[] };
  historicalContext: LocalizedText;
  references: string[];
}

export const THEORIES_DATA: TheoryEntry[] = [
  {
    id: "psychoanalysis",
    title: {
      ar: "التحليل النفسي",
      en: "Psychoanalytic Theory",
      ku: "شیکارکرنا دەروونی",
    },
    author: { ar: "سيجموند فرويد", en: "Sigmund Freud", ku: "سیگموند فرۆید" },
    era: "1896",
    school: { ar: "المدرسة التحليلية", en: "Psychoanalysis", ku: "قوتابخانا شیکاری" },
    description: {
      ar: "نظرية تركز على دور اللاوعي والصراعات الداخلية وتجارب الطفولة المبكرة في تشكيل الشخصية والسلوك.",
      en: "Focuses on unconscious drives, internal conflicts, and early childhood experiences in shaping personality.",
      ku: "تیۆریەکا کو تەرکیزێ ل سەر نەهۆشی، ململانێن ناڤخۆیی، و ئەزموونێن زارۆکینیێ دکەت.",
    },
    concepts: {
      ar: ["الهو (Id) والأنا (Ego) والأنا العليا (Superego)", "آليات الدفاع النفسية مثل الكبت والإسقاط", "اللاوعي وتأثيره على السلوك", "أهمية الطفولة المبكرة والعلاقة الوالدية"],
      en: ["Id, Ego, and Superego structural model", "Defense mechanisms (repression, projection)", "Influence of the unconscious mind", "Impact of early childhood attachment"],
      ku: ["هۆ (Id)، ئەز (Ego)، و ئەزا بلند (Superego)", "میکانیزمێن بەرگریێ یێن دەروونی", "کارتێکرنا نەهۆشی ل سەر ڕەفتارێ", "گرنگیا قۆناغا زارۆکینیێ"],
    },
    applications: {
      ar: ["العلاج النفسي الديناميكي الحديث", "فهم الأنماط العاطفية المتكررة", "قراءة الرموز والدوافع الخفية"],
      en: ["Modern psychodynamic therapy", "Exploring recurring relational patterns", "Understanding emotional conflict"],
      ku: ["چارەسەریا داینامیکی یا نوو", "تێگەهشتنا شێوازێن هەستی یێن دووبارە", "فهمکرنا پاڵنەرێن ڤەشارتی"],
    },
    historicalContext: {
      ar: "أسس فرويد التحليل النفسي في فيينا أواخر القرن التاسع عشر، مما فتح الباب للعلاج بالكلام رغم النقاشات العلمية اللاحقة حول قابلية اختبار بعض فرضياته.",
      en: "Developed in Vienna in the late 19th century, pioneering talk therapy while sparking ongoing scientific debates about falsifiability.",
      ku: "ل دوماهیا سەدێ نۆزدێ ل ڤیێنا هاتە دامەزراندن و دەرگەهـ بۆ چارەسەریا ب ئاخفتنێ ڤەکر.",
    },
    references: ["Freud, S. (1923). The Ego and the Id.", "Shedler, J. (2010). The Efficacy of Psychodynamic Psychotherapy."],
  },
  {
    id: "classical_conditioning",
    title: {
      ar: "الإشراط الكلاسيكي",
      en: "Classical Conditioning",
      ku: "مەرجدارکرنا کلاسیکی",
    },
    author: { ar: "إيفان بافلوف", en: "Ivan Pavlov", ku: "ئیڤان پاڤلۆڤ" },
    era: "1902",
    school: { ar: "المدرسة السلوكية", en: "Behavioral Psychology", ku: "قوتابخانا ڕەفتاری" },
    description: {
      ar: "يوضح كيف يكتسب مثير محايد القدرة على إحداث استجابة عند اقترانه المتكرر بمثير طبيعي.",
      en: "Demonstrates how a neutral stimulus acquires the power to elicit a response through repeated pairing.",
      ku: "نیشان ددەت چاوا تشتەکێ ئاسایی دشێت بەرسڤدانەکێ چێبکەت پشتی گرێدانەکا دووبارە ب تشتەکێ سروشتی ڤە.",
    },
    concepts: {
      ar: ["المثير غير الشرطي والاستجابة غير الشرطية", "المثير الشرطي والاستجابة الشرطية", "الانطفاء والتعميم والتمييز"],
      en: ["Unconditioned stimulus and response", "Conditioned stimulus and response", "Extinction, generalization, and discrimination"],
      ku: ["بزوێنەر و بەرسڤدانا نەمەرجدار", "بزوێنەر و بەرسڤدانا مەرجدار", "کوژاندنەوە و گشتاندن"],
    },
    applications: {
      ar: ["فهم تشكل الرهاب والمخاوف", "إزالة التحسس المنهجي في علاج القلق", "العلاج بالتعرض"],
      en: ["Explaining conditioned phobias", "Systematic desensitization", "Exposure-based therapies"],
      ku: ["فهمکرنا دروستبوونا فۆبیا و ترسێ", "کێمکرنا هەستیاریێ د چارەسەریا دوودلیێ دا", "چارەسەریا بەرەنگاربوونێ"],
    },
    historicalContext: {
      ar: "لاحظ بافلوف أثناء دراسته لفسيولوجيا الهضم استجابة الكلاب للصوت المرتبط بالطعام، فوضع أحد أعمدة علم النفس التجريبي.",
      en: "Discovered during physiological research on digestion, providing a foundational pillar of experimental learning science.",
      ku: "د دەمێ ڤەکۆلینا هەرسکرنێ دا هاتە ڤەدیتن و بوو بنگەهەک بۆ زانستێ فێربوونێ.",
    },
    references: ["Pavlov, I. P. (1927). Conditioned Reflexes.", "Rescorla, R. A. (1988). Pavlovian Conditioning."],
  },
  {
    id: "operant_conditioning",
    title: {
      ar: "الإشراط الإجرائي",
      en: "Operant Conditioning",
      ku: "مەرجدارکرنا کرداری",
    },
    author: { ar: "ب. ف. سكينر", en: "B. F. Skinner", ku: "ب. ف. سکینەر" },
    era: "1938",
    school: { ar: "المدرسة السلوكية", en: "Behavioral Psychology", ku: "قوتابخانا ڕەفتاری" },
    description: {
      ar: "يفسر كيف تزيد العواقب الإيجابية (التعزيز) احتمال تكرار السلوك، بينما تقلل العقوبات منه.",
      en: "Explains how behavior is shaped and maintained by its consequences through reinforcement and punishment.",
      ku: "دیار دکەت کا ئەنجامێن باش (پشتیڤانیکرن) چاوا ڕەفتارێ زێدە دکەن و سزا وێ کێم دکەت.",
    },
    concepts: {
      ar: ["التعزيز الإيجابي والسلبي", "العقاب الإيجابي والسلبي", "جداول التعزيز وتشكيل السلوك"],
      en: ["Positive and negative reinforcement", "Positive and negative punishment", "Reinforcement schedules and shaping"],
      ku: ["پشتیڤانیا ئەرێنی و نەرێنی", "سزایێ ئەرێنی و نەرێنی", "پێکئینان و ڕێکخستنا ڕەفتارێ"],
    },
    applications: {
      ar: ["تعديل السلوك في التعليم والتربية", "بناء العادات اليومية المستدامة", "التفعيل السلوكي في العلاج النفسي"],
      en: ["Educational behavior modification", "Habit formation design", "Behavioral activation interventions"],
      ku: ["گوهۆڕینا ڕەفتارێ د فێرکرنێ دا", "ئاڤاکرنا رەوشتێن ڕۆژانە", "چالاککرنا ڕەفتاری"],
    },
    historicalContext: {
      ar: "طور سكينر تجاربه داخل 'صندوق سكينر' وأثر بشكل هائل على علم النفس التربوي والعلاج السلوكي.",
      en: "Using operant conditioning chambers, Skinner deeply influenced modern education, habit science, and applied behavior analysis.",
      ku: "کارتێکرنەکا مەزن ل سەر پەروەردە و چارەسەریا ڕەفتاری کر.",
    },
    references: ["Skinner, B. F. (1953). Science and Human Behavior."],
  },
  {
    id: "cognitive_development",
    title: {
      ar: "النمو المعرفي",
      en: "Cognitive Development Theory",
      ku: "تیۆریا گەشەیا هزری",
    },
    author: { ar: "جان بياجيه", en: "Jean Piaget", ku: "ژان پیاژێ" },
    era: "1936",
    school: { ar: "علم النفس النمائي والمعرفي", en: "Developmental Psychology", ku: "دەروونناسیا گەشەیێ" },
    description: {
      ar: "يوضح كيف ينتقل تفكير الأطفال عبر أربع مراحل نوعية لفهم العالم حولهم.",
      en: "Details how children’s thinking develops through four qualitative stages as they actively construct knowledge.",
      ku: "نیشان ددەت چاوا هزرکرنا زارۆکان د چار قۆناغێن جودا دا گەشە دکەت.",
    },
    concepts: {
      ar: ["المرحلة الحسية الحركية (0–2)", "مرحلة ما قبل العمليات (2–7)", "العمليات العيانية (7–11)", "العمليات المجردة (12+) وعمليتا التمثل والمواءمة"],
      en: ["Sensorimotor stage (0–2)", "Preoperational stage (2–7)", "Concrete operational (7–11)", "Formal operational (12+) with assimilation & accommodation"],
      ku: ["قۆناغا هەستی-لڤین (٠–٢)", "قۆناغا بەری کریاران (٢–٧)", "قۆناغا کریارێن دیار (٧–١١)", "قۆناغا هزرا مەجازی (١٢+)"],
    },
    applications: {
      ar: ["تصميم المناهج المناسبة لكل عمر", "فهم أخطاء التفكير الطبيعية لدى الأطفال", "تنمية التعلم النشط"],
      en: ["Age-appropriate curriculum design", "Understanding childhood reasoning", "Active discovery learning"],
      ku: ["چێکرنا پرۆگرامێن خواندنێ یێن گونجای بۆ هەر تەمەنەکی", "تێگەهشتنا هزرکرنا زارۆکان", "فێربوونا چالاک"],
    },
    historicalContext: {
      ar: "غيّر بياجيه النظرة السائدة للأطفال من 'بالغين صغار' إلى مفكرين نشطين يبنون فهمهم بالتفاعل مع البيئة.",
      en: "Transformed psychology by viewing children as active scientists constructing understanding rather than passive recipients.",
      ku: "نێرینەکا نوو دا زارۆکان وەکی ڤەکولەرێن چالاک.",
    },
    references: ["Piaget, J. (1952). The Origins of Intelligence in Children."],
  },
  {
    id: "humanistic",
    title: {
      ar: "العلاج المتمركز حول الشخص (نظرية الذات)",
      en: "Person-Centered / Humanistic Theory",
      ku: "تیۆریا مرۆڤایەتی (خودناسی)",
    },
    author: { ar: "كارل روجرز", en: "Carl Rogers", ku: "کارل رۆجەرز" },
    era: "1951",
    school: { ar: "علم النفس الإنساني", en: "Humanistic Psychology", ku: "دەروونناسیا مرۆڤایەتی" },
    description: {
      ar: "تؤكد على قدرة الإنسان الفطرية على النمو وتحقيق الذات عندما تتوفر بيئة تتسم بالتقبل والتعاطف والصدق.",
      en: "Emphasizes innate human potential for growth when supported by empathy, genuineness, and unconditional positive regard.",
      ku: "تەئکید ل سەر شیانا مرۆڤی دکەت بۆ گەشەکرنێ دەمێ ژینگەهەکا پر ژ هەڤسۆزی و قەبوولکرنێ هەبیت.",
    },
    concepts: {
      ar: ["التقبل الإيجابي غير المشروط", "التعاطف الصادق والتطابق", "التطابق بين الذات الواقعية والذات المثالية"],
      en: ["Unconditional positive regard", "Empathic understanding and congruence", "Alignment of real self and ideal self"],
      ku: ["قەبوولکرنا ئەرێنی یا بێ مەرج", "هەڤسۆزیا ڕاست", "هەڤسەنگی د ناڤبەرا خودێ ڕاستی و یێ نموونەیی"],
    },
    applications: {
      ar: ["الإرشاد والعلاج النفسي الداعم", "تحسين التواصل الأسري والتربوي", "بناء الثقة بالذات"],
      en: ["Supportive counseling and psychotherapy", "Parenting and education communication", "Self-esteem growth"],
      ku: ["راوێژکاری و چارەسەریا دەروونی", "باشترکرنا پەیوەندیا خێزانی", "ئاڤاکرنا باوەریبخۆبوونێ"],
    },
    historicalContext: {
      ar: "برزت المدرسة الإنسانية 'قوة ثالثة' في منتصف القرن العشرين استجابةً لاختزال السلوكية والتحليل النفسي.",
      en: "Emerged as the 'third force' in psychology during the 1950s emphasizing dignity, choice, and growth.",
      ku: "د ناڤەراستا سەدێ بیستێ دا وەکی هێزا سێیێ د دەروونناسیێ دا دەرکەفت.",
    },
    references: ["Rogers, C. R. (1961). On Becoming a Person."],
  },
  {
    id: "social_cognitive",
    title: {
      ar: "النظرية الاجتماعية المعرفية",
      en: "Social Cognitive Theory",
      ku: "تیۆریا جڤاکی-هزری",
    },
    author: { ar: "ألبرت باندورا", en: "Albert Bandura", ku: "ئەلبێرت باندۆرا" },
    era: "1977",
    school: { ar: "علم النفس المعرفي الاجتماعي", en: "Cognitive Psychology", ku: "دەروونناسیا هزری" },
    description: {
      ar: "تُبرز التعلم بالملاحظة والنمذجة ودور الكفاءة الذاتية (الإيمان بقدرتنا على الإنجاز) في توجيه السلوك.",
      en: "Highlights observational learning, modeling, and self-efficacy in guiding human motivation and behavior.",
      ku: "فێربوونا ب دیتنێ و گرنگیا باوەریا ب شیانێن خۆ (خۆ-کاریگەری) د رێڤەبرنا ڕەفتارێ دا نیشان ددەت.",
    },
    concepts: {
      ar: ["التعلم بالملاحظة وتجربة دمية بوبو", "الكفاءة الذاتية (Self-Efficacy)", "الحتمية التبادلية بين السلوك والبيئة والفرد"],
      en: ["Observational learning (Bobo doll study)", "Self-efficacy beliefs", "Reciprocal determinism"],
      ku: ["فێربوون ب دیتنێ", "باوەریا ب شیانێن خۆ (Self-Efficacy)", "کارتێکرنا دۆرئەلی د ناڤبەرا کەس، ڕەفتار و ژینگەهێ دا"],
    },
    applications: {
      ar: ["تنمية دافعية الطلاب وإرشادهم", "البرامج التوعوية وتغيير السلوك الصحي", "تعلم المهارات بالتقليد الموجَّه"],
      en: ["Student motivation and mentoring", "Public health campaigns", "Guided skill modeling"],
      ku: ["پێشخستنا هاندانا قوتابیان", "پرۆگرامێن هۆشیاریا ساخلەمیێ", "فێربوونا شارەزاییان"],
    },
    historicalContext: {
      ar: "سدّ باندورا الفجوة بين السلوكية وعلم النفس المعرفي مظهراً أن البشر يتعلمون بالملاحظة والتفكير لا بالتعزيز المباشر فقط.",
      en: "Bridged behaviorism and cognitivism by demonstrating that cognition and observation actively drive learning.",
      ku: "پرا د ناڤبەرا قوتابخانا ڕەفتاری و هزری دا ئاڤا کر.",
    },
    references: ["Bandura, A. (1986). Social Foundations of Thought and Action."],
  },
  {
    id: "cognitive_behavioral",
    title: {
      ar: "العلاج المعرفي السلوكي (CBT) وعلم النفس المعرفي",
      en: "Cognitive Psychology & CBT",
      ku: "دەروونناسیا هزری و CBT",
    },
    author: { ar: "آرون بيك / ألبرت إليس", en: "Aaron Beck & Albert Ellis", ku: "ئارۆن بێک و ئەلبێرت ئێلیس" },
    era: "1960s",
    school: { ar: "علم النفس المعرفي", en: "Cognitive Psychology", ku: "قوتابخانا هزری" },
    description: {
      ar: "يفحص كيفية تأثير تفسيراتنا وأفكارنا التلقائية على مشاعرنا وسلوكنا، ويعلم مهارات إعادة التأطير المبنية على الدليل.",
      en: "Examines how automatic thoughts and interpretations influence emotion and behavior, teaching evidence-based reframing.",
      ku: "نیشان ددەت چاوا هزر و شیکارکرنێن مە کارتێکرنێ ل هەست و ڕەفتارێن مە دکەن.",
    },
    concepts: {
      ar: ["مثلث الأفكار – المشاعر – السلوك", "التشوهات المعرفية مثل التعميم والتفكير الكارثي", "إعادة الهيكلة المعرفية والاختبار السلوكي"],
      en: ["Thoughts–Feelings–Behavior triad", "Cognitive distortions", "Cognitive restructuring and behavioral experiments"],
      ku: ["سێگۆشا هزر – هەست – ڕەفتار", "هزرکرنێن خەلەت", "سەرلەنوو ڕێکخستنا هزران"],
    },
    applications: {
      ar: ["علاج القلق والاكتئاب والأرق والوسواس القهري", "إدارة الضغوط اليومية", "بناء مهارات حل المشكلات"],
      en: ["First-line therapy for anxiety, depression, OCD, and insomnia", "Stress management", "Structured problem solving"],
      ku: ["چارەسەریا دوودلی، خەمۆکی و وەسواسێ", "رێڤەبرنا فشارێن ڕۆژانە", "چێکرنا شیانا چارەسەرکرنا ئاریشان"],
    },
    historicalContext: {
      ar: "يُعد العلاج المعرفي السلوكي من أكثر الأساليب النفسية دراسةً وتوثيقاً بالأبحاث السريرية المعاصرة.",
      en: "CBT stands among the most extensively researched and empirically supported psychotherapies worldwide.",
      ku: "ئێک ژ بهێزترین و زانستیترین ڕێکێن چارەسەریا دەروونی یە.",
    },
    references: ["Beck, J. S. (2020). Cognitive Behavior Therapy: Basics and Beyond."],
  },
  {
    id: "gestalt",
    title: {
      ar: "مدرسة الجشطلت",
      en: "Gestalt Psychology & Therapy",
      ku: "قوتابخانا گێشتالت",
    },
    author: { ar: "ماكس فيرتهايمر / فريدريك بيرلز", en: "Max Wertheimer & Fritz Perls", ku: "ماکس ڤێرتهایمەر و فریتز پێرلز" },
    era: "1912",
    school: { ar: "الجشطلت والإدراك", en: "Gestalt Psychology", ku: "گێشتالت" },
    description: {
      ar: "تؤكد أن 'الكل أكبر من مجموع أجزائه' وأن الإدراك البشري ينظم الخبرات في أنماط متكاملة في اللحظة الراهنة.",
      en: "Emphasizes that 'the whole differs from the sum of its parts' and focuses on present-moment awareness.",
      ku: "دبێژیت کو 'گشتی ژ کۆما پارچێن خۆ مەزنترە' و تەرکیزێ ل سەر هۆشیاریا ڤێ گاڤێ دکەت.",
    },
    concepts: {
      ar: ["مبادئ التنظيم الإدراكي (القرب والتشابه والإغلاق)", "التركيز على 'هنا والآن'", "المسؤولية الذاتية وإغلاق المواقف غير المكتملة"],
      en: ["Perceptual grouping laws", "Here-and-now awareness", "Personal responsibility and unfinished business"],
      ku: ["یاسایێن ڕێکخستنا تێگەهشتنێ", "تەرکیز ل سەر 'ئێرە و نوکە'", "بەرپرسیارەتیا کەسی"],
    },
    applications: {
      ar: ["دراسات الإدراك البصري والتصميم", "رفع الوعي الانفعالي والجسدي", "العلاج الإنساني التكاملي"],
      en: ["Visual perception and UX design", "Emotional and bodily awareness", "Integrative humanistic counseling"],
      ku: ["ڤەکۆلینێن دیتن و دیزاینێ", "بلندکرنا هۆشیاریا هەستی", "راوێژکاریا دەروونی"],
    },
    historicalContext: {
      ar: "نشأت مدرسة الجشطلت في ألمانيا كتحدٍ للنظرة التجزيئية، ولا تزال قوانينها الإدراكية مرجعاً أساسياً.",
      en: "Founded in Germany against reductionist structuralism, its laws remain foundational in cognitive science.",
      ku: "ل ئەلمانیا هاتە دامەزراندن و یاسایێن وێ هێشتا بنگەهن د زانستی دا.",
    },
    references: ["Wertheimer, M. (1923). Laws of Organization in Perceptual Forms."],
  },
];

export interface BrainRegion {
  id: string;
  name: LocalizedText;
  role: LocalizedText;
  functions: { ar: string[]; en: string[]; ku: string[] };
  color: string;
  svgPath: string;
  labelX: number;
  labelY: number;
}

export const BRAIN_REGIONS: BrainRegion[] = [
  {
    id: "frontal",
    name: { ar: "الفص الجبهي", en: "Frontal Lobe", ku: "لۆبا پێشێ" },
    role: { ar: "التخطيط والقرارات والشخصية", en: "Planning, Decisions & Personality", ku: "پلان، بریار و کەسایەتی" },
    functions: {
      ar: ["الوظائف التنفيذية والتخطيط وحل المشكلات", "ضبط الاندفاعات وتنظيم الانفعالات", "إنتاج الكلام (منطقة بروكا)", "الذاكرة العاملة والانتباه الإرادي"],
      en: ["Executive function, planning, problem solving", "Impulse control and emotion regulation", "Speech production (Broca’s area)", "Working memory and voluntary attention"],
      ku: ["پلانکرن و چارەسەرکرنا ئاریشان", "کۆنترۆلکرنا هەستان", "بەرهەمئینانا ئاخفتنێ", "بیرا کارکەر و سەرنج"],
    },
    color: "#4F46E5",
    svgPath: "M150,70 C105,70 72,102 68,145 C65,172 78,195 102,202 L188,192 C194,160 198,118 190,82 C178,74 164,70 150,70 Z",
    labelX: 128,
    labelY: 138,
  },
  {
    id: "parietal",
    name: { ar: "الفص الجداري", en: "Parietal Lobe", ku: "لۆبا سەرێ (دیواری)" },
    role: { ar: "الإحساس والإدراك المكاني", en: "Sensation & Spatial Processing", ku: "هەستکرن و زانینا جهی" },
    functions: {
      ar: ["معالجة اللمس والحرارة والألم والضغط", "الإدراك المكاني وتوجيه الانتباه", "دمج المعلومات الحسية المتعددة", "المهارات الحسابية والمكانية"],
      en: ["Processing touch, temperature, pain, pressure", "Spatial orientation and attention", "Multisensory integration", "Numerical and spatial reasoning"],
      ku: ["شیکارکرنا دەستلێدان، گەرمی و ئێشێ", "زانینا جهـ و ئاراستێن دەردور", "تێکەلکرنا هەستان", "شیانێن ژمێریاری"],
    },
    color: "#0D9488",
    svgPath: "M190,82 C198,118 194,160 188,192 L280,175 C288,140 276,92 240,76 C224,70 205,74 190,82 Z",
    labelX: 235,
    labelY: 128,
  },
  {
    id: "occipital",
    name: { ar: "الفص القذالي", en: "Occipital Lobe", ku: "لۆبا پشتێ" },
    role: { ar: "معالجة الرؤية والألوان والحركة", en: "Vision, Color & Motion Processing", ku: "دیتن، ڕەنگ و لڤین" },
    functions: {
      ar: ["تحليل الصور البصرية والألوان والأشكال", "إدراك العمق والمسافة والحركة", "التعرف البصري الأساسي على الأجسام"],
      en: ["Decoding visual images, color, and shapes", "Depth, distance, and motion perception", "Primary object recognition"],
      ku: ["شیکارکرنا وێنە، ڕەنگ و شێوەیان", "تێگەهشتنا کویری و لڤینێ", "نیاسینا تشتان ب دیتنێ"],
    },
    color: "#7C3AED",
    svgPath: "M280,175 L335,172 C345,146 336,112 310,96 C290,85 264,78 240,76 C276,92 288,140 280,175 Z",
    labelX: 306,
    labelY: 138,
  },
  {
    id: "temporal",
    name: { ar: "الفص الصدغي", en: "Temporal Lobe", ku: "لۆبا تەنیشتێ" },
    role: { ar: "السمع واللغة والذاكرة", en: "Hearing, Language & Memory", ku: "بهیستن، زمان و بیر" },
    functions: {
      ar: ["المعالجة السمعية وفهم اللغة (منطقة فيرنيكه)", "التعرف على الوجوه والأصوات", "تكوين الذكريات عبر الحُصين"],
      en: ["Auditory processing and language comprehension", "Face and voice recognition", "Long-term memory consolidation (hippocampus)"],
      ku: ["بهیستن و تێگەهشتنا زمانی", "نیاسینا دەنگ و روویان", "تۆمارکرنا بیرئینانان"],
    },
    color: "#0284C7",
    svgPath: "M102,202 C108,236 146,256 196,252 C242,248 274,228 282,202 L280,175 L188,192 Z",
    labelX: 196,
    labelY: 222,
  },
  {
    id: "cerebellum",
    name: { ar: "المخيخ", en: "Cerebellum", ku: "مێشکۆک (سێرێبێلوم)" },
    role: { ar: "التوازن وتناسق الحركة والتعلم الحركي", en: "Balance, Coordination & Motor Learning", ku: "هەڤسەنگی و ڕێکخستنا لڤینێ" },
    functions: {
      ar: ["تنسيق الحركات الدقيقة وسلاستها", "الحفاظ على التوازن ووضعية الجسم", "دور داعم في الإيقاع المعرفي والتعلم"],
      en: ["Fine motor coordination and smoothness", "Balance and posture maintenance", "Timing and procedural learning"],
      ku: ["ڕێکخستنا لڤینێن هویر", "پاراستنا هەڤسەنگیا لەشی", "فێربوونا کریار و لڤینان"],
    },
    color: "#6366F1",
    svgPath: "M274,228 C295,222 332,216 334,244 C336,272 304,288 274,280 C252,272 254,238 274,228 Z",
    labelX: 296,
    labelY: 256,
  },
  {
    id: "brainstem",
    name: { ar: "جذع الدماغ", en: "Brainstem", ku: "ساقێ مێشکی" },
    role: { ar: "الوظائف الحيوية الأساسية", en: "Core Vital Functions", ku: "کارێن بنگەهین یێن ژیانێ" },
    functions: {
      ar: ["تنظيم التنفس ونبض القلب وضغط الدم", "دورة النوم واليقظة", "نقل الإشارات بين الدماغ والحبل الشوكي"],
      en: ["Regulating breathing, heart rate, and blood pressure", "Sleep–wake arousal cycle", "Conduit between brain and spinal cord"],
      ku: ["ڕێکخستنا هەناسە و لێدانا دلی", "خەو و هۆشیاری", "ڤەگوهاستنا ئاماژەیان د ناڤبەرا مێشک و لەشی دا"],
    },
    color: "#334155",
    svgPath: "M222,250 L254,250 L252,324 C242,330 228,330 220,322 Z",
    labelX: 237,
    labelY: 292,
  },
];

export interface ScienceMythItem {
  id: string;
  claim: LocalizedText;
  verdict: "false" | "partial" | "true";
  verdictLabel: LocalizedText;
  explanation: LocalizedText;
  evidence: string;
}

export const SCIENCE_MYTHS: ScienceMythItem[] = [
  {
    id: "myth-1",
    claim: {
      ar: "الإنسان لا يستخدم سوى 10% فقط من دماغه.",
      en: "Humans only use 10% of their brain.",
      ku: "مرۆڤ ب تنێ ١٠٪ ژ مێشکێ خۆ ب کار دئینیت.",
    },
    verdict: "false",
    verdictLabel: { ar: "خرافة شائعة", en: "Myth", ku: "ئەفسانەیە" },
    explanation: {
      ar: "تُظهر صور الرنين المغناطيسي الوظيفي (fMRI) أن معظم مناطق الدماغ نشطة يومياً حتى أثناء الراحة والنوم، ولكل منطقة وظيفة متخصصة.",
      en: "fMRI and PET scans demonstrate that virtually every region of the brain is active over the course of a day, even during sleep.",
      ku: "وێنێن fMRI دیار دکەن کو پتریا بەشێن مێشکی ڕۆژانە د چالاکن هەتا د دەمێ خەوێ ژی دا.",
    },
    evidence: "Beyerstein, B. L. (1999); Scientific American Mind.",
  },
  {
    id: "myth-2",
    claim: {
      ar: "الناس ينقسمون بدقة إلى 'أصحاب الدماغ الأيمن المبدع' و'الأيسر المنطقي'.",
      en: "People are strictly 'left-brained' (logical) or 'right-brained' (creative).",
      ku: "خەلک ب دروستی دابەش دبن بۆ 'مێشکێ ڕاستێ یێ داهێنەر' و 'یێ چەپێ یێ لۆژیکی'.",
    },
    verdict: "false",
    verdictLabel: { ar: "خرافة شائعة", en: "Myth", ku: "ئەفسانەیە" },
    explanation: {
      ar: "رغم تخصص بعض الوظائف (كاللغة) في نصف معين، إلا أن الإبداع والمنطق كليهما يعتمدان على شبكات مترابطة بين نصفي الدماغ معاً.",
      en: "While certain functions show lateralization, both creativity and analytical thinking rely on coordinated networks across both hemispheres.",
      ku: "هەر چەندە هندەک کار ب ئالیەکی ڤە گرێداینە، داهێنان و لۆژیک هەردوو ب هەڤکاریێ د ناڤبەرا هەردوو نیڤان دا کار دکەن.",
    },
    evidence: "Nielsen, J. A. et al. (2013). PLoS ONE.",
  },
  {
    id: "myth-3",
    claim: {
      ar: "طلب المساعدة النفسية علامة ضعف.",
      en: "Seeking mental health support is a sign of weakness.",
      ku: "داخوازا هاریکاریا دەروونی نیشانا لاوازیێ یە.",
    },
    verdict: "false",
    verdictLabel: { ar: "فهم خاطئ", en: "Misconception", ku: "تێگەهشتنا خەلەت" },
    explanation: {
      ar: "العلاج النفسي مهارة وقائية وعلاجية مدعومة بالأبحاث، والاعتراف بالحاجة إلى الدعم يعكس وعياً ذاتياً وشجاعة حقيقية.",
      en: "Research shows psychotherapy builds measurable resilience and coping; seeking support reflects self-awareness and health literacy.",
      ku: "چارەسەریا دەروونی ڕێکەکا زانستی یە و داخوازا پشتەڤانیێ نیشانا هۆشیاری و هێزا مرۆڤی یە.",
    },
    evidence: "WHO Mental Health Literacy Guidelines (2022).",
  },
  {
    id: "myth-4",
    claim: {
      ar: "ممارسة الرياضة بانتظام تحسن المزاج وتخفف أعراض القلق الخفيف.",
      en: "Regular physical exercise measurably improves mood and mild anxiety.",
      ku: "وەرزشکرنا بەردەوام مەزاجی باش دکەت و دوودلیا سڤک کێم دکەت.",
    },
    verdict: "true",
    verdictLabel: { ar: "مدعوم علمياً", en: "Evidence-Supported", ku: "ب زانستی هاتیە پشتراستکرن" },
    explanation: {
      ar: "تدعم التحليلات التلوية دور النشاط البدني المنتظم في خفض التوتر وتحسين النوم ودعم النواقل العصبية المنظمة للمزاج.",
      en: "Meta-analyses confirm consistent aerobic and resistance exercise reduces depressive and anxiety symptoms and improves sleep.",
      ku: "ڤەکۆلینێن مەزن پشتراست دکەن کو چالاکیا لەشی یا بەردەوام فشارێ کێم دکەت و خەو و مەزاجی باش دکەت.",
    },
    evidence: "Singh, B. et al. (2023). British Journal of Sports Medicine.",
  },
  {
    id: "myth-5",
    claim: {
      ar: "التوتر دائماً مضر بالصحة والأداء.",
      en: "All stress is harmful to health and performance.",
      ku: "هەمی جۆرێن فشارێ هەرتم زیانێ دگەهیننە ساخلەمی و کاران.",
    },
    verdict: "partial",
    verdictLabel: { ar: "صحيح جزئياً", en: "Nuanced", ku: "ب پارچەیی ڕاستە" },
    explanation: {
      ar: "التوتر الحاد المعتدل (Eustress) قد يعزز التركيز والدافعية قصيرة المدى، بينما التوتر المزمن وغير المتحكم فيه هو الذي يضر بالصحة.",
      en: "Moderate, short-term stress (eustress) can sharpen focus and readiness; chronic, unrecovered stress is what causes harm.",
      ku: "فشارا کورت و ناڤنجی دشێت سەرنج و هاندانێ بلند بکەت، لێ فشارا درێژخایەن یا کو زیانێ دگەهینیت.",
    },
    evidence: "Yerkes-Dodson Law; McEwen, B. S. (2017).",
  },
  {
    id: "myth-6",
    claim: {
      ar: "لكل شخص 'نمط تعلم واحد ثابت' (بصري أو سمعي) يحدد قدرته على الفهم.",
      en: "Each student has a single fixed 'learning style' (visual vs. auditory) that maximizes learning.",
      ku: "هەر قوتابیەکی 'شێوازەکێ فێربوونێ یێ جێگیر' هەیە (ب تنێ دیتن یان بهیستن).",
    },
    verdict: "false",
    verdictLabel: { ar: "غير مدعوم علمياً", en: "Myth", ku: "ب زانستی نەهاتیە سەلماندن" },
    explanation: {
      ar: "لم تجد المراجعات العلمية دليلاً على أن مطابقة الدرس لنمط تعلم مفضل ترفع التحصيل؛ بل يفيد التنوع بين الصور والشرح والتطبيق معاً.",
      en: "Systematic reviews find no reliable evidence for the meshing hypothesis; multimodal active learning works best for nearly everyone.",
      ku: "ڤەکۆلینان چ بەلگە نەدیتینە کو تنێ ئێک شێواز باشترە؛ تێکەلکرنا وێنە، شیکارکرن و پراکتیکێ بۆ هەمیان باشترە.",
    },
    evidence: "Pashler, H. et al. (2008). Psychological Science in the Public Interest.",
  },
];

export interface HistoryEvent {
  year: string;
  title: LocalizedText;
  figure: LocalizedText;
  description: LocalizedText;
}

export const HISTORY_TIMELINE: HistoryEvent[] = [
  {
    year: "1879",
    title: { ar: "تأسيس أول مختبر لعلم النفس التجريبي", en: "First Experimental Psychology Lab", ku: "ئێکەم تاقیگەها دەروونناسیا ئەزموونی" },
    figure: { ar: "فيلهلم فونت — لايبزيغ", en: "Wilhelm Wundt — Leipzig", ku: "ڤیلهام ڤونت — لایپزیگ" },
    description: {
      ar: "انفصل علم النفس رسمياً عن الفلسفة وبدأ باستخدام المنهج التجريبي المنظم لدراسة الوعي والإحساس.",
      en: "Established psychology as an independent experimental science studying conscious experience.",
      ku: "دەروونناسی ب فەرمی ژ فەلسەفێ جودا بوو و دەست ب تاقیکرنێن زانستی کر.",
    },
  },
  {
    year: "1896",
    title: { ar: "ولادة التحليل النفسي", en: "Birth of Psychoanalysis", ku: "ژدایکبوونا شیکارکرنا دەروونی" },
    figure: { ar: "سيجموند فرويد", en: "Sigmund Freud", ku: "سیگموند فرۆید" },
    description: {
      ar: "وضع أسس العلاج بالكلام ومفاهيم اللاوعي وآليات الدفاع النفسي.",
      en: "Introduced talk therapy, unconscious dynamics, and defense mechanisms.",
      ku: "بنگەهێ چارەسەریا ب ئاخفتنێ و تێگەهێ نەهۆشی دانا.",
    },
  },
  {
    year: "1913",
    title: { ar: "صعود المدرسة السلوكية", en: "Rise of Behaviorism", ku: "بلندبوونا قوتابخانا ڕەفتاری" },
    figure: { ar: "جون واطسون / إيفان بافلوف / ب. ف. سكينر", en: "John Watson, Pavlov & Skinner", ku: "جۆن واتسۆن، پاڤلۆڤ و سکینەر" },
    description: {
      ar: "تحوّل التركيز نحو السلوك القابل للملاحظة والقياس ودراسة التعلم الشرطي والإجرائي.",
      en: "Shifted psychology toward observable, measurable behavior and conditioning principles.",
      ku: "تەرکیز چوو سەر ڕەفتارا بەرچاڤ و پیڤەکری و یاسایێن فێربوونێ.",
    },
  },
  {
    year: "1936",
    title: { ar: "مراحل النمو المعرفي", en: "Stages of Cognitive Development", ku: "قۆناغێن گەشەیا هزری" },
    figure: { ar: "جان بياجيه", en: "Jean Piaget", ku: "ژان پیاژێ" },
    description: {
      ar: "قدّم إطاراً ثورياً لفهم تطور التفكير والمنطق لدى الأطفال عبر مراحل نمائية محددة.",
      en: "Charted how children construct logical reasoning across progressive developmental stages.",
      ku: "ڕێبەرەکێ گرنگ پێشکێش کر بۆ تێگەهشتنا گەشەیا هزرا زارۆکان.",
    },
  },
  {
    year: "1954",
    title: { ar: "حركة علم النفس الإنساني", en: "Humanistic Psychology Movement", ku: "بزاڤا دەروونناسیا مرۆڤایەتی" },
    figure: { ar: "أبراهام ماسلو وكارل روجرز", en: "Abraham Maslow & Carl Rogers", ku: "ئەبراهام ماسلۆ و کارل رۆجەرز" },
    description: {
      ar: "ركّزت على الإمكانات البشرية وتحقيق الذات والعلاقة العلاجية الداعمة.",
      en: "Focused on human potential, self-actualization, and client-centered care.",
      ku: "تەرکیز کر ل سەر شیانێن مرۆڤی و پەیوەندیا چارەسەری یا پشتەڤان.",
    },
  },
  {
    year: "1960s",
    title: { ar: "الثورة المعرفية وتأسيس CBT", en: "Cognitive Revolution & CBT", ku: "شۆڕەشا هزری و CBT" },
    figure: { ar: "آرون بيك وألبرت باندورا", en: "Aaron Beck & Albert Bandura", ku: "ئارۆن بێک و ئەلبێرت باندۆرا" },
    description: {
      ar: "عاد الاهتمام بدراسة الانتباه والذاكرة واللغة والمعتقدات، وبرز العلاج المعرفي السلوكي كمعيار عالمي.",
      en: "Renewed scientific study of attention, memory, and beliefs, launching evidence-based CBT.",
      ku: "گرنگیا ب بیر، سەرنج، و هزران ڤەگەراند و CBT وەکی پێڤەرەکێ جیهانی دەرکەفت.",
    },
  },
  {
    year: "1990s–2020s",
    title: { ar: "علم الأعصاب المعرفي وعلم النفس الرقمي", en: "Cognitive Neuroscience & Digital Mental Health", ku: "زانستێ دەمارێن هزری و ساخلەمیا دجیتال" },
    figure: { ar: "التصوير الدماغي والأبحاث متعددة التخصصات", en: "Neuroimaging & Interdisciplinary Science", ku: "وێنەگرتنا مێشکی و زانستێ هەڤپشک" },
    description: {
      ar: "أتاحت تقنيات التصوير العصبي فهم الشبكات الدماغية بدقة أكبر، وتوسّعت منصات الوعي والدعم الرقمي متعددة اللغات.",
      en: "fMRI mapping illuminated brain networks while accessible multilingual mental health tools expanded globally.",
      ku: "تەکنیکێن وێنەگرتنا مێشکی تێگەهشتنا مە کویرتر کر و پلاتفۆرمێن هۆشیاریێ بەلاڤ بوون.",
    },
  },
];

export interface DictionaryTerm {
  id: string;
  ar: string;
  en: string;
  ku: string;
  category: LocalizedText;
  definition: LocalizedText;
  related: string[];
  reference: string;
}

export const DICTIONARY_TERMS: DictionaryTerm[] = [
  {
    id: "d-cognition",
    ar: "الإدراك / المعرفة",
    en: "Cognition",
    ku: "هزر / زانین",
    category: { ar: "علم النفس المعرفي", en: "Cognitive", ku: "هزری" },
    definition: {
      ar: "مجموع العمليات الذهنية التي تشمل الانتباه والذاكرة والتفكير والفهم وحل المشكلات.",
      en: "Mental processes involved in acquiring knowledge, including attention, memory, reasoning, and problem solving.",
      ku: "کۆما پرۆسێسێن مێشکی وەکی سەرنج، بیر، هزرکرن، و چارەسەرکرنا ئاریشان.",
    },
    related: ["Attention", "Memory", "Executive Function"],
    reference: "APA Dictionary of Psychology",
  },
  {
    id: "d-neuroplasticity",
    ar: "المرونة العصبية",
    en: "Neuroplasticity",
    ku: "نەرمبوونا دەماری",
    category: { ar: "الدماغ والأعصاب", en: "Neuroscience", ku: "مێشک و دەمار" },
    definition: {
      ar: "قدرة الدماغ على إعادة تنظيم روابطه العصبية وتكوين مسارات جديدة استجابةً للتعلم والخبرة.",
      en: "The brain’s capacity to reorganize neural connections in response to learning, experience, or recovery.",
      ku: "شیانا مێشکی بۆ سەرلەنوو ڕێکخستنا پەیوەندیێن دەماری ل دویف فێربوون و ئەزموونان.",
    },
    related: ["Neuron", "Synapse", "Learning"],
    reference: "Kandel et al., Principles of Neural Science",
  },
  {
    id: "d-empathy",
    ar: "التعاطف الوجداني",
    en: "Empathy",
    ku: "هەڤسۆزی",
    category: { ar: "علم النفس الاجتماعي", en: "Social", ku: "جڤاکی" },
    definition: {
      ar: "القدرة على فهم مشاعر الآخرين وتجاربهم من منظورهم الشخصي مع الحفاظ على التمييز بين الذات والآخر.",
      en: "The capacity to understand and share another person’s perspective and feelings while maintaining self–other boundaries.",
      ku: "شیانا تێگەهشتن و هەستکرن ب هەستێن خەلکێ دی ژ گۆشەنیگا وان.",
    },
    related: ["Compassion", "Emotional Intelligence"],
    reference: "APA Dictionary of Psychology",
  },
  {
    id: "d-amygdala",
    ar: "اللوزة الدماغية",
    en: "Amygdala",
    ku: "بادەمۆکا مێشکی",
    category: { ar: "الدماغ والأعصاب", en: "Neuroscience", ku: "مێشک و دەمار" },
    definition: {
      ar: "بنية صغيرة في الجهاز الحوفي تؤدي دوراً محورياً في معالجة الخوف والتهديد والذكريات الانفعالية.",
      en: "An almond-shaped limbic structure central to threat detection, fear processing, and emotional memory.",
      ku: "بەشەکێ بچیک د ناڤ سیستەمێ لیمبیک دا کو رۆلەکێ سەرەکی د ترس و بیرئینانێن هەستی دا هەیە.",
    },
    related: ["Limbic System", "Fight-or-Flight"],
    reference: "LeDoux, J. (2000). Annual Review of Neuroscience",
  },
  {
    id: "d-cbt",
    ar: "العلاج المعرفي السلوكي",
    en: "Cognitive Behavioral Therapy (CBT)",
    ku: "چارەسەریا هزری-ڕەفتاری (CBT)",
    category: { ar: "العلاج النفسي", en: "Clinical", ku: "کلینیکی" },
    definition: {
      ar: "منهج علاجي منظم ومثبت علمياً يهدف لتعديل الأفكار غير المفيدة والسلوكيات التي تديم الضيق النفسي.",
      en: "A structured, evidence-based psychotherapy targeting unhelpful thought patterns and maintaining behaviors.",
      ku: "ڕێکەکا زانستی بۆ گوهۆڕینا هزرێن نەگونجای و ڕەفتارێن کو تەنگاڤیا دەروونی زێدە دکەن.",
    },
    related: ["Cognitive Distortion", "Exposure Therapy"],
    reference: "Beck, J. S. (2020)",
  },
  {
    id: "d-grounding",
    ar: "التأريض الحسي",
    en: "Grounding",
    ku: "ڤەگەراندنا بۆ نها (ئەرێزکرن)",
    category: { ar: "أدوات نفسية", en: "Tools", ku: "ئامیرێن دەروونی" },
    definition: {
      ar: "تقنية عملية تستخدم الحواس الخمس لإعادة الانتباه إلى اللحظة الحالية وتخفيف نوبات القلق والتشتت.",
      en: "A practical technique using sensory cues to anchor attention in the present moment during acute anxiety.",
      ku: "تەکنیکەکا پراکتیکی ب بکارئینانا پێنج هەستان بۆ ڤەگەراندنا سەرنجێ بۆ نها ل دەمێ دوودلیێ.",
    },
    related: ["5-4-3-2-1", "Mindfulness"],
    reference: "WHO Self-Help Plus Guide",
  },
  {
    id: "d-resilience",
    ar: "المرونة النفسية",
    en: "Psychological Resilience",
    ku: "خۆراگریا دەروونی",
    category: { ar: "علم النفس الإيجابي", en: "Well-being", ku: "تەندروستی" },
    definition: {
      ar: "القدرة على التكيف الإيجابي واستعادة التوازن بعد الضغوط أو الشدائد والصدمات الحياتية.",
      en: "The process of adapting well in the face of adversity, trauma, tragedy, or significant stress.",
      ku: "شیانا گونجاندن و ڤەگەراندنا هەڤسەنگیێ پشتی فشار و تەنگاڤیێن ژیانێ.",
    },
    related: ["Coping", "Social Support"],
    reference: "APA Resilience Guide",
  },
  {
    id: "d-anhedonia",
    ar: "انعدام التلذذ",
    en: "Anhedonia",
    ku: "نەمانا خۆشیێ",
    category: { ar: "اضطرابات المزاج", en: "Clinical", ku: "کلینیکی" },
    definition: {
      ar: "انخفاض واضح أو فقدان للقدرة على الشعور بالمتعة أو الاهتمام بالأنشطة التي كانت ممتعة سابقاً.",
      en: "Markedly diminished ability to experience pleasure or interest in previously enjoyable activities.",
      ku: "کێمبوون یان ژدەستدانا شیانا هەستکرن ب خۆشی و حەزێ بۆ چالاکیێن بەرێ.",
    },
    related: ["Depression", "Reward System"],
    reference: "DSM-5-TR (2022)",
  },
  {
    id: "d-self-efficacy",
    ar: "الكفاءة الذاتية",
    en: "Self-Efficacy",
    ku: "باوەریا ب شیانێن خۆ",
    category: { ar: "علم النفس الاجتماعي", en: "Social", ku: "جڤاکی" },
    definition: {
      ar: "اعتقاد الفرد بقدرته على تنفيذ الخطوات اللازمة لتحقيق هدف أو التعامل مع تحدٍ محدد.",
      en: "An individual’s belief in their capability to execute behaviors needed to produce specific outcomes.",
      ku: "باوەریا مرۆڤی ب شیانێن خۆ بۆ بجهئینانا کار و رووبەرووبوونا ئاستەنگان.",
    },
    related: ["Motivation", "Bandura"],
    reference: "Bandura, A. (1977)",
  },
  {
    id: "d-working-memory",
    ar: "الذاكرة العاملة",
    en: "Working Memory",
    ku: "بیرا کارکەر",
    category: { ar: "علم النفس المعرفي", en: "Cognitive", ku: "هزری" },
    definition: {
      ar: "نظام ذهني مؤقت يحتفظ بالمعلومات ويعالجها أثناء القيام بمهام مثل الحساب أو الفهم القرائي.",
      en: "A limited-capacity cognitive system that temporarily holds and manipulates information needed for complex tasks.",
      ku: "سیستەمەکێ دەمکی د مێشکی دا کو زانیاریان دپارێزیت و دەمێ کریارێن ئالۆز ب کار دئینیت.",
    },
    related: ["Prefrontal Cortex", "Attention"],
    reference: "Baddeley, A. (2003). Nature Reviews Neuroscience",
  },
  {
    id: "d-burnout",
    ar: "الاحتراق النفسي",
    en: "Burnout",
    ku: "شەوتینا دەروونی (ماندبوونا دژوار)",
    category: { ar: "الصحة المهنية والدراسية", en: "Well-being", ku: "تەندروستی" },
    definition: {
      ar: "حالة إرهاق جسدي وعاطفي وذهني ناجمة عن ضغوط مزمنة غير معالجة في العمل أو الدراسة.",
      en: "A state of exhaustion, cynicism, and reduced efficacy resulting from unmanaged chronic work or study stress.",
      ku: "حالەتەکێ ماندیبوونا دژوار یا لەشی و هەستی ژ ئەگەرێ فشارێن بەردەوام یێن کار یان خواندنێ.",
    },
    related: ["Chronic Stress", "Boundaries"],
    reference: "WHO ICD-11 (2019)",
  },
  {
    id: "d-stigma",
    ar: "الوصمة النفسية",
    en: "Mental Health Stigma",
    ku: "شەرم و نێرینا نەرێنی ل سەر دەروونناسیێ",
    category: { ar: "علم النفس الاجتماعي", en: "Social", ku: "جڤاکی" },
    definition: {
      ar: "الأحكام السلبية والتمييز المرتبطان بالصعوبات النفسية، مما قد يمنع الأشخاص من طلب المساعدة المبكرة.",
      en: "Negative stereotypes and discrimination directed toward mental health conditions, deterring early care.",
      ku: "بیرۆکێن نەرێنی ل سەر نەخۆشیێن دەروونی کو دبنه رێگر ل بەرامبەر داخوازا هاریکاریێ.",
    },
    related: ["Mental Health Literacy", "Advocacy"],
    reference: "Corrigan, P. W. (2004). American Psychologist",
  },
  {
    id: "d-dbt",
    ar: "العلاج السلوكي الجدلي (DBT)",
    en: "Dialectical Behavior Therapy (DBT)",
    ku: "چارەسەریا ڕەفتاری یا جەدەلی (DBT)",
    category: { ar: "العلاج النفسي", en: "Clinical", ku: "کلینیکی" },
    definition: {
      ar: "علاج قائم على الدليل يجمع بين التقبل والتغيير عبر 4 مهارات: اليقظة، تحمل الضيق، تنظيم الانفعال، والفاعلية البينشخصية.",
      en: "An evidence-based therapy uniting acceptance and change across mindfulness, distress tolerance, emotion regulation, and interpersonal skills.",
      ku: "چارەسەریەکا زانستی کو پێکدهێت ژ هۆشیاری، تەحەمولکرنا فشارێ، ڕێکخستنا هەستان و پەیوەندیان.",
    },
    related: ["TIPP", "Distress Tolerance", "Mindfulness"],
    reference: "Linehan, M. M. (2015). DBT Skills Training Manual.",
  },
  {
    id: "d-act",
    ar: "العلاج بالقبول والالتزام (ACT)",
    en: "Acceptance and Commitment Therapy (ACT)",
    ku: "چارەسەریا قەبوولکرن و پابەندبوونێ (ACT)",
    category: { ar: "العلاج النفسي", en: "Clinical", ku: "کلینیکی" },
    definition: {
      ar: "منهج علمي حديث يهدف لتعزيز المرونة النفسية عبر تقبل الأفكار الصعبة وفك الاندماج بها والالتزام بأفعال توافق قيمك.",
      en: "A modern third-wave psychotherapy building psychological flexibility via acceptance, cognitive defusion, and values-guided action.",
      ku: "ڕێکەکا نوو بۆ بهێزکرنا نەرمیا دەروونی ب قەبوولکرنا هزران و کارکرن ل دویف بەهایان.",
    },
    related: ["Cognitive Defusion", "Psychological Flexibility"],
    reference: "Hayes, S. C. et al. (2012). Acceptance and Commitment Therapy.",
  },
  {
    id: "d-emdr",
    ar: "إزالة التحسس وإعادة المعالجة بحركات العين",
    en: "EMDR Therapy",
    ku: "چارەسەریا ب لڤینا چاڤان (EMDR)",
    category: { ar: "علاج الصدمات", en: "Trauma Care", ku: "چارەسەریا ترومایێ" },
    definition: {
      ar: "علاج نفسي معتمد من منظمة الصحة العالمية لمعالجة الذكريات الصادمة وتخفيف شحنتها الانفعالية عبر التنبيه الثنائي.",
      en: "A WHO-recommended trauma therapy using bilateral stimulation to help reprocess distressing memories safely.",
      ku: "ڕێکەکا پەسەندکری ژ لایێ WHO بۆ چارەسەرکرنا بیرئینانێن ترومایێ.",
    },
    related: ["PTSD", "Trauma Processing"],
    reference: "WHO Guidelines for Conditions Specifically Related to Stress (2013).",
  },
  {
    id: "d-interoception",
    ar: "الإدراك الحسي الداخلي",
    en: "Interoception",
    ku: "هەستپێکرنا ناڤخۆیی یا لەشی",
    category: { ar: "الدماغ والأعصاب", en: "Neuroscience", ku: "مێشک و دەمار" },
    definition: {
      ar: "قدرة الجهاز العصبي على استشعار وتفسير الإشارات الداخلية للجسم مثل نبض القلب والتنفس والجوع والتوتر.",
      en: "The brain’s perception and interpretation of internal bodily signals such as heartbeat, breathing, tension, and hunger.",
      ku: "شیانا مێشکی بۆ هەستپێکرن و شیکارکرنا ئاماژێن ناڤخۆیی وەکی لێدانا دلی و هەناسێ.",
    },
    related: ["Insula", "Vagus Nerve", "Panic"],
    reference: "Craig, A. D. (2009). Nature Reviews Neuroscience.",
  },
  {
    id: "d-circadian",
    ar: "الإيقاع اليومي (الساعة البيولوجية)",
    en: "Circadian Rhythm",
    ku: "ریتما ڕۆژانە (دەمژمێرا بایۆلۆژی)",
    category: { ar: "النوم والصحة", en: "Sleep Science", ku: "خەو و ساخلەمی" },
    definition: {
      ar: "دورة بيولوجية تقارب 24 ساعة تنظم النوم واليقظة ودرجة حرارة الجسم والهرمونات بالاعتماد على ضوء النهار.",
      en: "An internal roughly 24-hour biological clock coordinating sleep, hormones, temperature, and alertness via light cues.",
      ku: "دەمژمێرا ٢٤ دەمژمێری یا لەشی کو خەو، هۆرمون، و هۆشیاریێ ل دویف ڕۆناهیا ڕۆژێ ڕێکدئێخیت.",
    },
    related: ["Melatonin", "Sleep Hygiene"],
    reference: "NIH / NIGMS Circadian Rhythms Fact Sheet.",
  },
  {
    id: "d-vagus",
    ar: "العصب الحائر (المبهم)",
    en: "Vagus Nerve",
    ku: "دەمارێ ڤاگۆس (گەڕۆک)",
    category: { ar: "الدماغ والأعصاب", en: "Neuroscience", ku: "مێشک و دەمار" },
    definition: {
      ar: "أطول عصب في الجهاز العصبي اللاإرادي ويربط الدماغ بالقلب والرئتين والأمعاء، ويسهم في تفعيل التهدئة عبر الزفير البطيء.",
      en: "The primary cranial nerve of the parasympathetic system linking brain, heart, lungs, and gut—engaged by slow exhalation.",
      ku: "درێژترین دەمار د سیستەمێ ئۆتۆنۆم دا کو مێشک ب دل و سیهـ و ڕۆڤیکان ڤە گرێ ددەت.",
    },
    related: ["Physiological Sigh", "Gut-Brain Axis"],
    reference: "Breit, S. et al. (2018). Frontiers in Psychiatry.",
  },
  {
    id: "d-rumination",
    ar: "الاجترار الفكري",
    en: "Rumination",
    ku: "دووبارەکرنا بێ ئەنجام یا هزران",
    category: { ar: "علم النفس المعرفي", en: "Cognitive", ku: "هزری" },
    definition: {
      ar: "تكرار التفكير السلبي في الأخطاء أو المخاوف دون الوصول إلى حلول عملية، وهو يرفع خطر القلق والاكتئاب.",
      en: "Repetitive, passive brooding over past distress or worries without moving toward actionable solutions.",
      ku: "هزرکرنا دووبارە د خەم و خەلەتیان دا بێی دیتنا چارەسەریێ.",
    },
    related: ["CBT", "Worry Time", "Depression"],
    reference: "Nolen-Hoeksema, S. et al. (2008). Perspectives on Psychological Science.",
  },
  {
    id: "d-hpa",
    ar: "محور الوطاء–النخامية–الكظرية (HPA)",
    en: "HPA Axis",
    ku: "تەوەرێ فشارێ (HPA Axis)",
    category: { ar: "الدماغ والأعصاب", en: "Neuroscience", ku: "مێشک و دەمار" },
    definition: {
      ar: "النظام الهرموني الرئيسي لإدارة الضغط النفسي وإفراز هرمون الكورتيزول؛ وتؤدي استثارته المزمنة لإرهاق النوم والمناعة.",
      en: "The body’s core neuroendocrine stress system regulating cortisol release; chronic activation impairs sleep and mood.",
      ku: "سیستەمێ هۆرمونی یێ سەرەکی بۆ رێڤەبرنا فشارێ و دەردانا کۆرتیزۆلێ.",
    },
    related: ["Cortisol", "Chronic Stress"],
    reference: "McEwen, B. S. (2017). Neurobiology of Stress.",
  },
  {
    id: "d-gut-brain",
    ar: "محور الأمعاء والدماغ",
    en: "Gut-Brain Axis",
    ku: "تەوەرێ ڕۆڤیک و مێشکی",
    category: { ar: "الوقاية النفسية", en: "Prevention", ku: "خۆپاراستن" },
    definition: {
      ar: "شبكة تواصل ثنائية الاتجاه بين الجهاز الهضمي والميكروبيوم والدماغ تؤثر في المزاج والاستجابة للضغط.",
      en: "Bidirectional signaling linking gut microbes, the enteric nervous system, immune cues, and emotional regulation.",
      ku: "پەیوەندیا دوو ئالی د ناڤبەرا هەرسکرن، مایکرۆبایۆم، و مێشکی دا کو کارتێکرنێ ل مەزاجی دکەت.",
    },
    related: ["Vagus Nerve", "Nutrition"],
    reference: "Cryan, J. F. et al. (2019). Physiological Reviews.",
  },
  {
    id: "d-window-tolerance",
    ar: "نافذة التحمّل الانفعالي",
    en: "Window of Tolerance",
    ku: "پەنجەرا تەحەمولکرنا هەستان",
    category: { ar: "تنظيم الانفعال", en: "Clinical", ku: "کلینیکی" },
    definition: {
      ar: "النطاق الأمثل للاستثارة العصبية الذي يشعر فيه الإنسان بالقدرة على التفكير بوضوح والتعامل المرن مع التحديات.",
      en: "The optimal nervous-system arousal zone where thinking, feeling, and coping stay flexible and grounded.",
      ku: "ئاستێ باش یێ هۆشیاریا دەماری کو مرۆڤ تێدا ب ئارامی هزر دکەت و ب ڕەنگەکێ باش ڕەفتار دکەت.",
    },
    related: ["Hyperarousal", "Grounding"],
    reference: "Siegel, D. J. (1999). The Developing Mind.",
  },
];

export interface EverydayDomain {
  id: string;
  title: LocalizedText;
  summary: LocalizedText;
  insights: { ar: string[]; en: string[]; ku: string[] };
}

export const EVERYDAY_LIFE_DOMAINS: EverydayDomain[] = [
  {
    id: "family",
    title: { ar: "العلاقات الأسرية", en: "Family Relationships", ku: "پەیوەندیێن خێزانی" },
    summary: { ar: "كيف تبني الحدود الصحية والتواصل الدافئ داخل الأسرة.", en: "Building healthy boundaries, attachment safety, and warm dialogue.", ku: "چاوا سنۆرێن ساخلەم و ئاخفتنا گەرم د ناڤ خێزانێ دا ئاڤا بکەی." },
    insights: {
      ar: ["الإنصات الفعّال يخفض التوتر الأسري أكثر من تقديم النصائح السريعة.", "التعبير باستخدام عبارات 'أنا أشعر' يقلل الدفاعية أثناء الخلاف.", "الروتين اليومي البسيط يعزز شعور الأطفال بالأمان النفسي."],
      en: ["Active listening lowers family conflict faster than rushing to give advice.", "Using 'I feel' statements reduces defensiveness during disagreements.", "Predictable daily routines strengthen children’s emotional security."],
      ku: ["گوهـداریکرنا ڕاست کێشەیان زویتر چارەسەر دکەت ژ شێرەتێن بلەز.", "گۆتنا 'ئەز هەست دکەم' تۆڕەبوونێ کێم دکەت.", "ڕۆتینێ ڕۆژانە هەستێ ئەمنیەتێ د زارۆکان دا بهێز دکەت."],
    },
  },
  {
    id: "education",
    title: { ar: "التعليم والدراسة", en: "Education & Learning", ku: "خواندن و فێربوون" },
    summary: { ar: "استراتيجيات مدعومة علمياً لتحسين الحفظ والتركيز والاستعداد للامتحان.", en: "Evidence-based principles for retention, active recall, and focus.", ku: "ڕێکێن زانستی بۆ باشترکرنا بیرئینان، تەرکیز، و ئامادەبوون بۆ تاقیکرنان." },
    insights: {
      ar: ["المراجعة المتباعدة (Spaced Repetition) تتفوق بوضوح على السهر المكثف قبل الامتحان.", "الاسترجاع النشط (اختبار نفسك) يقوّي المسارات الذاكرية.", "النوم بعد المذاكرة ضروري لتثبيت المعلومات في الذاكرة طويلة المدى."],
      en: ["Spaced repetition reliably outperforms last-minute cramming.", "Active recall testing strengthens long-term neural retrieval.", "Sleep after studying is essential for memory consolidation."],
      ku: ["دووبارەکرنا ب مەودا گەلەک باشترە ژ سەهرێن شەڤێ بەری تاقیکرنێ.", "تاقیکرنا خۆ بیرئینانێ بهێز دکەت.", "خەوتن پشتی خواندنێ پێتڤی یە بۆ تۆمارکرنا زانیاریان."],
    },
  },
  {
    id: "friendship",
    title: { ar: "الصداقة والدعم", en: "Friendship & Social Support", ku: "هەڤالینی و پشتەڤانی" },
    summary: { ar: "دور العلاقات الداعمة في الوقاية من الوحدة والضغوط.", en: "How meaningful friendships buffer against stress and isolation.", ku: "رۆلێ هەڤالێن باش د پاراستن ژ تەنیایی و فشاران دا." },
    insights: {
      ar: ["جودة العلاقات أهم بكثير من عدد المعارف في تعزيز الرفاه النفسي.", "التواجد الهادئ بجانب صديق متألم يخفف عنه دون الحاجة لحل كل مشكلته.", "الحدود الواضحة تحمي الصداقة من الاستنزاف العاطفي."],
      en: ["Relationship quality predicts well-being far better than follower counts.", "Quiet presence supports a struggling friend without rushing to fix everything.", "Clear boundaries sustain healthy friendships long term."],
      ku: ["کوالیتیا پەیوەندیان گەلەک گرنگترە ژ هژمارا هەڤالان.", "بوونا تە ل تەنشت هەڤالەکێ تەنگاڤ هاریکاریا هەرە باشە.", "سنۆرێن ڕوون هەڤالینیێ دپارێزن."],
    },
  },
  {
    id: "work",
    title: { ar: "بيئة العمل", en: "Work Environments", ku: "ژینگەها کاری" },
    summary: { ar: "إدارة العبء الذهني والوقاية من الاحتراق الوظيفي.", en: "Managing cognitive load, motivation, and burnout prevention.", ku: "رێڤەبرنا بارێ مێشکی و خۆپاراستن ژ شەوتینا کاری." },
    insights: {
      ar: ["تعدد المهام يخفض جودة الانتباه ويزيد معدل الأخطاء.", "الاستراحات القصيرة كل 50–90 دقيقة تحافظ على صفاء الذهن.", "الأمان النفسي في الفريق يشجع على المبادرة وطلب المساعدة مبكراً."],
      en: ["Task-switching fragments focus and raises error rates.", "Short breaks every 50–90 minutes sustain executive clarity.", "Psychological safety encourages honest communication and learning."],
      ku: ["کرنا چەند کاران پێکڤە سەرنجێ کێم دکەت و خەلەتیان زێدە دکەت.", "بێهنڤەدانا کورت هەر ٥٠-٩٠ خولەکان هزرێ پاقژ دهێلیت.", "ئەمنیەتا دەروونی د کاری دا فێربوون و داهێنانێ بلند دکەت."],
    },
  },
  {
    id: "decision",
    title: { ar: "اتخاذ القرار", en: "Decision-Making", ku: "بریاردان" },
    summary: { ar: "التعرف على الانحيازات الذهنية التي تؤثر في اختياراتنا اليومية.", en: "Spotting cognitive biases that quietly steer everyday choices.", ku: "نیاسینا وان خەلەتیێن هزری یێن کارتێکرنێ ل بریارێن مە دکەن." },
    insights: {
      ar: ["انحياز التأكيد يجعلنا نبحث فقط عن المعلومات التي تؤيد رأينا المسبق.", "قاعدة 'الانتظار 24 ساعة' تقلل القرارات الاندفاعية في لحظات الغضب.", "تدوين الإيجابيات والمخاطر يقلل العبء العاطفي عند الحسم."],
      en: ["Confirmation bias steers us toward evidence favoring existing beliefs.", "A 24-hour pause reduces impulsive decisions during heightened emotion.", "Writing pros and risks lowers emotional overload during trade-offs."],
      ku: ["لایەنگیریا پشتراستکرنێ وەدکەت ب تنێ ل وێ زانیاریێ بگەرین یا دگەل بۆچوونا مە.", "ڕاوەستانا ٢٤ دەمژمێران بریارێن ب پەلە کێم دکەت.", "نڤیسینا خالێن باش و خراب بریاردانێ ساناهیتر دکەت."],
    },
  },
  {
    id: "communication",
    title: { ar: "التواصل الفعّال", en: "Communication", ku: "پەیوەندیکرنا کاریگەر" },
    summary: { ar: "لغة الجسد والنبرة والوضوح في بناء التفاهم المتبادل.", en: "Listening cues, emotional tone, and clarity in daily conversations.", ku: "زمانێ لەشی، دەنگ و ڕوونی د تێگەهشتنا د ناڤبەرا مرۆڤان دا." },
    insights: {
      ar: ["إعادة صياغة ما سمعته تتأكد بها أنك فهمت مقصد الطرف الآخر بدقة.", "انتبه لنبرة الصوت وتعبيرات الوجه كما تنتبه للكلمات.", "تجنب التعميم بعبارات مثل 'أنت دائماً' يفتح مجالاً للحل."],
      en: ["Paraphrasing confirms you understood the speaker’s actual intent.", "Vocal tone and posture carry key emotional context.", "Avoiding absolutes like 'you always' keeps dialogue constructive."],
      ku: ["دووبارە گۆتنا تشتێ تە بهیستی پشتراست دکەت کو تۆ دروست تێگەهشتی.", "گرنگیێ ب تۆنا دەنگی و زمانێ لەشی بدە.", "خۆ دووربێخە ژ گۆتنا 'تۆ هەرتم' دەمێ گۆتوبێژێ."],
    },
  },
];

export interface ArticleEntry {
  id: string;
  category: LocalizedText;
  readTimeMinutes: number;
  date: string;
  title: LocalizedText;
  excerpt: LocalizedText;
  body: { ar: string[]; en: string[]; ku: string[] };
  reference: string;
}

export const ARTICLES_DATA: ArticleEntry[] = [
  {
    id: "art-sleep-memory",
    category: { ar: "النوم والأعصاب", en: "Sleep & Neuroscience", ku: "خەو و دەمار" },
    readTimeMinutes: 5,
    date: "2025-11",
    title: {
      ar: "كيف يعيد النوم تنظيم الذاكرة وتصفية الانفعالات؟",
      en: "How Sleep Consolidates Memory and Recalibrates Emotion",
      ku: "چاوا خەو بیرێ ڕێکدئێخیت و هەستان ئارام دکەت؟",
    },
    excerpt: {
      ar: "خلال مراحل النوم العميق ونوم الأحلام، ينتقل التعلم من التخزين المؤقت إلى شبكات الذاكرة المستقرة.",
      en: "During deep and REM sleep, fragile daytime learning shifts into durable neural networks while easing emotional reactivity.",
      ku: "د دەمێ خەوا کویر و خەوا خەونان دا، زانیاری دچنە ناڤ بیرا درێژخایەن.",
    },
    body: {
      ar: [
        "النوم ليس توقفاً للدماغ؛ بل هو مرحلة صيانة نشطة تُعاد فيها تقوية الروابط العصبية المهمة وتصفية الإشارات الزائدة.",
        "في مرحلة النوم العميق (NREM) تُنقل المعلومات الدراسية من الحُصين إلى القشرة المخية، بينما تسهم مرحلة حركة العين السريعة (REM) في خفض الشحنة الانفعالية للذكريات اليومية.",
        "للحفاظ على تركيزك وصحتك النفسية، يُنصح البالغون والطلاب بـ 7 إلى 9 ساعات من النوم المنتظم مع تقليل الإضاءة الساطعة قبل النوم بساعة.",
      ],
      en: [
        "Sleep is not passive shutdown; it is an active maintenance cycle that strengthens meaningful neural pathways and clears metabolic waste.",
        "Deep NREM sleep transfers new learning from the hippocampus to neocortical storage, while REM sleep softens emotional charge tied to daily events.",
        "Aiming for 7–9 consistent hours and dimming screens an hour before bed measurably supports mood stability and academic performance.",
      ],
      ku: [
        "خەو نە ڕاوەستانا مێشکی یە؛ بەلکو قۆناغەکا چالاک یا ڕێکخستن و بهێزکرنا پەیوەندیێن دەماری یە.",
        "د خەوا کویر دا زانیاریێن خواندنێ ژ هیپۆکامپوسی دهێنە ڤەگوهاستن بۆ بیرا درێژخایەن، و د قۆناغا REM دا فشارا هەستان کێم دبیت.",
        "بۆ پاراستنا تەرکیز و ساخلەمیا دەروونی، ٧ هەتا ٩ دەمژمێرێن خەوا ڕێکخستی بۆ قوتابی و گەنجان دهێتە شێرەتکرن.",
      ],
    },
    reference: "Walker, M. (2017). Why We Sleep; Diekelmann & Born (2010), Nature Reviews Neuroscience.",
  },
  {
    id: "art-anxiety-brain",
    category: { ar: "القلق والتعامل معه", en: "Anxiety Science", ku: "زانستێ دوودلیێ" },
    readTimeMinutes: 4,
    date: "2025-12",
    title: {
      ar: "لماذا يتفاعل جسمك مع القلق كأنه خطر حقيقي؟",
      en: "Why Anxiety Triggers Physical Symptoms Like Heart Racing",
      ku: "بۆچی دوودلی نیشانێن لەشی وەکی لێدانا دلی دروست دکەت؟",
    },
    excerpt: {
      ar: "فهم استجابة الجهاز العصبي الودي يزيل الكثير من الخوف المصاحب لنوبات التوتر والأعراض الجسدية.",
      en: "Understanding the sympathetic alarm response removes much of the secondary fear surrounding physical anxiety cues.",
      ku: "تێگەهشتن ل سیستەمێ دەماری ترسا زێدە یا نیشانێن لەشی کێم دکەت.",
    },
    body: {
      ar: [
        "عندما يدرك الدماغ موقفاً كخطر أو ضغط عالٍ، يُطلق الجهاز العصبي الودي الأدرينالين لتجهيز العضلات والقلب للاستجابة السريعة.",
        "هذه الآلية مصممة لحمايتك، لكنها قد تنشط أحياناً في مواقف غير مهددة للحياة مثل الامتحان أو التحدث أمام الآخرين.",
        "إطالة الزفير مقارنةً بالشهيق (مثل تقنية 4-6 أو 4-7-8) تنشط العصب الحائر وتُعيد إشارة الأمان للجسم خلال دقائق.",
      ],
      en: [
        "When the brain perceives threat or heavy pressure, the sympathetic nervous system releases adrenaline to prepare the body to respond quickly.",
        "This protective survival reflex can misfire during non-lethal stressors such as exams or public speaking.",
        "Lengthening your exhale relative to your inhale stimulates vagal calming pathways, signaling safety back to the nervous system.",
      ],
      ku: [
        "دەمێ مێشک فشارەکێ وەکی مەترسی دبینیت، ئەدرینالین دهێتە بەردان دا لەش بلەز خۆ ئامادە بکەت.",
        "ئەڤ میکانیزمە بۆ پاراستنا مرۆڤی یە، لێ جارنا د تاقیکرن یان ئاخفتنا ل پێش خەلکی دا چالاک دبیت.",
        "درێژکرنا دەرئێخستنا هەناسێ (وەکی ٤-٦ یان ٤-٧-٨) سیستەمێ ئارامکرنێ چالاک دکەت.",
      ],
    },
    reference: "Porges, S. W. (2011). The Polyvagal Theory; Harvard Health Publishing.",
  },
  {
    id: "art-procrastination",
    category: { ar: "علم نفس الطالب", en: "Student Psychology", ku: "دەروونناسیا قوتابی" },
    readTimeMinutes: 4,
    date: "2026-01",
    title: {
      ar: "المماطلة ليست كسلاً: كيف نكسر حلقة التجنب العاطفي؟",
      en: "Procrastination Is Not Laziness: Breaking the Emotion-Avoidance Loop",
      ku: "دواخستن نە تەمبەلی یە: چاوا بازنێ رەڤینا ژ هەستان بشکێنین؟",
    },
    excerpt: {
      ar: "توضح الأبحاث الحديثة أن التأجيل يرتبط بتنظيم المشاعر المزعجة كالملل أو الخوف من الفشل أكثر من إدارة الوقت.",
      en: "Research reveals procrastination is primarily an emotion-regulation strategy rather than a simple time-management flaw.",
      ku: "ڤەکۆلین دیار دکەن کو دواخستن گرێدایە ب هەستێن تەنگاڤکەر و ترسا ژ شکستێ پتر ژ رێڤەبرنا دەمی.",
    },
    body: {
      ar: [
        "عندما تواجه مهمة صعبة أو غامضة يشعر الدماغ بانزعاج فوري، فيلجأ لتأجيلها للحصول على راحة قصيرة عبر الهاتف أو التشتت.",
        "المفتاح هو تقليص حجم الخطوة الأولى: التزم بـ 5 أو 10 دقائق فقط بدلاً من التفكير بالمشروع كله.",
        "استخدام تقنية بومودورو (25 دقيقة تركيز + 5 دقائق راحة) يمنح الدماغ حدوداً آمنة وواضحة للإنجاز.",
      ],
      en: [
        "Difficult or ambiguous tasks provoke immediate discomfort; postponing them delivers brief mood relief at the cost of rising stress later.",
        "Shrinking the starting barrier—committing to just 5–10 minutes—reduces emotional friction.",
        "Combining small starts with Pomodoro intervals (25 min focus + 5 min rest) gives the brain manageable, rewarding sprints.",
      ],
      ku: [
        "کارێن گران هەستێ تەنگاڤیێ چێدکەن و دواخستن ئارامیەکا کورت ددەت، لێ دواتر فشارێ زێدە دکەت.",
        "کلیلا چارەسەریێ بچیککرنا پێنگاڤا دەستپێکێ یە: ب تنێ بۆ ٥ یان ١٠ خولەکان دەست پێ بکە.",
        "تەکنیکا پۆمۆدۆرۆ (٢٥ خولەک تەرکیز + ٥ خولەک بێهنڤەدان) ئەنجامدانێ ساناهی دکەت.",
      ],
    },
    reference: "Sirois, F., & Pychyl, T. (2013). Social and Personality Psychology Compass.",
  },
];

export const DAILY_FACTS_TRILINGUAL = [
  {
    type: "fact" as const,
    title: { ar: "حقيقة نفسية", en: "Psychological Fact", ku: "ڕاستیا دەروونی" },
    content: {
      ar: "الضحك يحفز إفراز الإندورفين، وهو مسكن طبيعي للألم ومحسن للمزاج.",
      en: "Genuine laughter triggers endorphin release, easing tension and lifting mood.",
      ku: "پێکەنین دەردانا ئێندۆرفینێ چالاک دکەت کو ئێشکەمکەرێ سروشتی و باشکەرێ مەزاجی یە.",
    },
    category: { ar: "علم النفس الإيجابي", en: "Positive Psychology", ku: "دەروونناسیا ئەرێنی" },
  },
  {
    type: "myth" as const,
    title: { ar: "خطأ شائع", en: "Common Myth", ku: "خەلەتیا بەلاڤ" },
    content: {
      ar: "خطأ: 'الأشخاص الأقوياء لا يحتاجون مساعدة نفسية'. الحقيقة: طلب المساعدة علامة على القوة والوعي الذاتي.",
      en: "Myth: 'Strong people never need psychological help.' Fact: Seeking support reflects strength and self-awareness.",
      ku: "خەلەتی: 'مرۆڤێن بهێز پێتڤی ب هاریکاریا دەروونی نینن.' ڕاستی: داخوازا هاریکاریێ نیشانا هێز و هۆشیاریێ یە.",
    },
    category: { ar: "الصحة النفسية", en: "Mental Health", ku: "ساخلەمیا دەروونی" },
  },
  {
    type: "exercise" as const,
    title: { ar: "تمرين الامتنان", en: "Gratitude Exercise", ku: "ڕاهێنانا سوپاسگوزاریێ" },
    content: {
      ar: "اكتب 3 أشياء تشعر بالامتنان لها اليوم، مهما كانت صغيرة. هذا يعزز الانتباه للجوانب الإيجابية.",
      en: "Write down 3 specific things you appreciate today, however small, to balance negative bias.",
      ku: "٣ تشتان بنڤیسە یێن کو ئەڤرۆ تۆ سوپاسدارێ وان ی، خۆ ئەگەر د بچیک بن ژی.",
    },
    category: { ar: "تمارين يومية", en: "Daily Practice", ku: "ڕاهێنانێن ڕۆژانە" },
  },
  {
    type: "fact" as const,
    title: { ar: "حقيقة علمية", en: "Scientific Fact", ku: "ڕاستیا زانستی" },
    content: {
      ar: "النوم الجيد (7–9 ساعات) يحسن الذاكرة والتركيز ويخفض التوتر ومخاطر القلق والمزاج المنخفض.",
      en: "Consistent sleep (7–9 hours) strengthens memory consolidation, focus, and emotional regulation.",
      ku: "خەوا باش (٧–٩ دەمژمێر) بیر و تەرکیزێ باش دکەت و دوودلیێ کێم دکەت.",
    },
    category: { ar: "النوم والصحة", en: "Sleep Science", ku: "خەو و ساخلەمی" },
  },
  {
    type: "fact" as const,
    title: { ar: "علم الأعصاب", en: "Neuroscience Insight", ku: "زانستێ دەماران" },
    content: {
      ar: "يستهلك الدماغ نحو 20% من طاقة الجسم رغم أنه يشكل قرابة 2% فقط من وزنه.",
      en: "Your brain consumes roughly 20% of the body’s energy while making up only about 2% of body weight.",
      ku: "مێشک نێزیکی ٢٠٪ ژ هێزا لەشی مەزاختی دکەت هەر چەندە ب تنێ ٢٪ ژ کێشا لەشی یە.",
    },
    category: { ar: "الدماغ والأعصاب", en: "Neuroscience", ku: "مێشک و دەمار" },
  },
  {
    type: "exercise" as const,
    title: { ar: "تقنية 5-4-3-2-1", en: "5-4-3-2-1 Grounding", ku: "تەکنیکا ٥-٤-٣-٢-١" },
    content: {
      ar: "عند التوتر حدد: 5 أشياء تراها، 4 تلمسها، 3 تسمعها، 2 تشمها، 1 تتذوقه للعودة إلى اللحظة الحالية.",
      en: "Name 5 things you see, 4 you touch, 3 you hear, 2 you smell, and 1 you taste to re-anchor attention.",
      ku: "ل دەمێ دوودلیێ دیار بکە: ٥ تشت دبینی، ٤ دەست دکەیێ، ٣ دبهیسی، ٢ بۆن دکەی، ١ تام دکەی.",
    },
    category: { ar: "إدارة القلق", en: "Anxiety Tools", ku: "ئامیرێن دوودلیێ" },
  },
  {
    type: "fact" as const,
    title: { ar: "تأثير النشاط البدني", en: "Movement & Mood", ku: "کارتێکرنا لڤینێ" },
    content: {
      ar: "المشي المنتظم 30 دقيقة يومياً يدعم المزاج والنوم ويقلل هرمونات التوتر.",
      en: "Regular 30-minute daily walks support mood, sleep quality, and lower stress reactivity.",
      ku: "پیاسەکرنا ٣٠ خولەکان ڕۆژانە مەزاج و خەوێ باش دکەت و فشارێ کێم دکەت.",
    },
    category: { ar: "النشاط البدني", en: "Physical Activity", ku: "چالاکیا لەشی" },
  },
  {
    type: "exercise" as const,
    title: { ar: "اللطف الذاتي", en: "Self-Compassion", ku: "دلنەرمی دگەل خۆ" },
    content: {
      ar: "تحدث مع نفسك كما تتحدث مع صديق عزيز: بدلاً من النقد القاسي قل 'هذا صعب، وسأخطو خطوة واحدة الآن'.",
      en: "Speak to yourself as you would to a trusted friend: 'This is tough, and I’ll take one steady step.'",
      ku: "دگەل خۆ باخڤە وەکی دگەل هەڤالەکێ خۆشتڤی دئاخڤی: 'ئەڤە یا ب زەحمەتە، لێ ئەز دێ پێنگاڤەکێ هاڤێژم'.",
    },
    category: { ar: "تقدير الذات", en: "Self-Worth", ku: "باوەریبخۆبوون" },
  },
  {
    type: "fact" as const,
    title: { ar: "انتشار الاضطرابات عالمياً (WHO)", en: "Global Prevalence (WHO)", ku: "رێژا جیهانی (WHO)" },
    content: {
      ar: "تقدّر منظمة الصحة العالمية أن نحو شخص واحد من كل 8 أشخاص حول العالم (970 مليون إنسان) يعيش مع اضطراب نفسي قابل للعلاج.",
      en: "The World Health Organization estimates roughly 1 in 8 people globally live with a treatable mental health condition.",
      ku: "ڕێکخراوا WHO مەزندە دکەت کو نێزیکی ١ ژ ٨ مرۆڤان ل جیهانێ ب حالەتەکێ دەروونی یێ چارەسەرکری دژین.",
    },
    category: { ar: "إحصاءات موثوقة", en: "Verified WHO Data", ku: "ئامارێن WHO" },
  },
  {
    type: "fact" as const,
    title: { ar: "التنهد الفسيولوجي (ستانفورد 2023)", en: "Physiological Sigh (Stanford 2023)", ku: "هەناسەدانا دوو جاران (ستانفورد ٢٠٢٣)" },
    content: {
      ar: "أظهرت تجربة سريرية في جامعة ستانفورد (Cell Reports Medicine, 2023) أن 5 دقائق يومياً من الزفير الدوري المزدوج تخفض التوتر والمزاج السلبي بفعالية تفوق التأمل الصامت وحده.",
      en: "A 2023 Stanford RCT (Balban et al., Cell Reports Medicine) found 5 min/day of cyclic sighing reduced anxiety and lifted mood more than mindfulness meditation alone.",
      ku: "ڤەکۆلینا زانکۆیا ستانفورد (٢٠٢٣) دیار کر کو ٥ خولەک ڕۆژانە ژ هەناسەدانا درێژ دوودلیێ بەرچاڤ کێم دکەت.",
    },
    category: { ar: "علم الأعصاب الحديث", en: "Modern Neuroscience", ku: "دەمارناسیا نوو" },
  },
  {
    type: "fact" as const,
    title: { ar: "ضوء الصباح والساعة البيولوجية", en: "Morning Daylight & Mood", ku: "ڕۆناهیا سپێدێ و مەزاج" },
    content: {
      ar: "التعرض لضوء النهار الطبيعي 10–20 دقيقة بعد الاستيقاظ يضبط الساعة البيولوجية ويعزز إفراز السيروتونين ويساعد على النوم الأسرع ليلاً.",
      en: "10–20 minutes of outdoor morning daylight anchors circadian rhythm, supports serotonin, and advances natural nighttime melatonin onset.",
      ku: "دیتنا ڕۆناهیا هەتاڤا سپێدێ ١٠–٢٠ خولەکان دەمژمێرا بایۆلۆژی و خەوا شەڤێ ڕێکدئێخیت.",
    },
    category: { ar: "الوقاية اليومية", en: "Home Prevention", ku: "خۆپاراستنا مالێ" },
  },
  {
    type: "fact" as const,
    title: { ar: "التواصل الاجتماعي وصحة الدماغ", en: "Social Connection Evidence", ku: "پەیوەندیا جڤاکی و مێشک" },
    content: {
      ar: "تشير مراجعة تحليلية (Holt-Lunstad et al.) إلى أن الروابط الاجتماعية الداعمة تقترن بانخفاض خطر الوفاة المبكرة وتحسين المرونة النفسية بمستوى يضاهي أهم العوامل الوقائية الجسدية.",
      en: "Meta-analytic evidence (Holt-Lunstad et al.) links supportive social ties with markedly stronger mental resilience and lower long-term health risk.",
      ku: "ڤەکۆلینێن زانستی دیار دکەن کو پەیوەندیێن باش دگەل خێزان و هەڤالان خۆراگریا دەروونی بەرچاڤ بهێز دکەن.",
    },
    category: { ar: "علم النفس الاجتماعي", en: "Social Science", ku: "زانستێ جڤاکی" },
  },
  {
    type: "fact" as const,
    title: { ar: "الغذاء المتوسطي والمزاج (SMILES Trial)", en: "Nutrition & Depression (SMILES Trial)", ku: "خۆراک و خەمۆکی (SMILES)" },
    content: {
      ar: "بيّنت تجربة SMILES السريرية (Jacka et al., 2017) أن تحسين جودة الغذاء (الخضار، البقوليات، الأسماك، زيت الزيتون) يخفف أعراض الاكتئاب كعامل مساعد مهم.",
      en: "The SMILES clinical trial (Jacka et al., 2017) demonstrated meaningful mood improvements alongside whole-food Mediterranean-style nutrition.",
      ku: "ڤەکۆلینا SMILES (٢٠١٧) دیار کر کو خارنا ساخلەم (سەوزە، فێقی، ماسی، زەیتا زەیتوونێ) پشتەڤانیا مەزاجی دکەت.",
    },
    category: { ar: "الطب النفسي الغذائي", en: "Nutritional Psychiatry", ku: "خۆراک و دەروون" },
  },
  {
    type: "fact" as const,
    title: { ar: "الوقاية المبكرة توفر سنوات من الصحة", en: "Early Prevention Matters (NIMH)", ku: "خۆپاراستنا دەستپێکی (NIMH)" },
    content: {
      ar: "بحسب المعهد الوطني الأمريكي للصحة النفسية (NIMH)، تبدأ نحو 50% من الحالات النفسية المزمنة قبل سن 14 عاماً و75% قبل سن 24 عاماً — لذا فالوعي الجامعي والأسري حاسم.",
      en: "NIMH data indicates roughly 50% of lifetime mental health conditions begin by age 14 and 75% by age 24—making youth literacy essential.",
      ku: "داتایێن NIMH دیار دکەن کو ٧٥٪ ژ حالەتێن درێژخایەن بەری تەمەنێ ٢٤ سالیێ دەستپێدکەن — لەورا هۆشیاریا گەنجان گرنگە.",
    },
    category: { ar: "حقائق موثوقة", en: "Verified NIMH Data", ku: "داتایێن NIMH" },
  },
  {
    type: "myth" as const,
    title: { ar: "خرافة: «الاكتئاب سببه ضعف الإرادة»", en: "Myth: ‘Depression Is Laziness’", ku: "خەلەتی: «خەمۆکی تەمبەلی یە»" },
    content: {
      ar: "الحقيقة العلمية: الاكتئاب اضطراب طبي متعدد العوامل يشمل الدماغ والنوم والهرمونات والبيئة، ويتحسن بفعالية عالية مع العلاج النفسي أو الدوائي المناسب.",
      en: "Fact: Depression is a multifactorial medical condition involving neurobiology, sleep, and stress circuits—not lack of willpower.",
      ku: "ڕاستی: خەمۆکی حالەتەکێ پزیشکی یێ فرە-فاکتەرە و ب چارەسەریا دروست ب باشی چێدبیت.",
    },
    category: { ar: "تدقيق علمي", en: "Fact Check", ku: "پشکنینا زانستی" },
  },
];

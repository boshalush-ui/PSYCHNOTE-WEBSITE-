import { useState } from "react";
import { Compass } from "lucide-react";
import { useApp } from "../contexts/LanguageContext";

const DIMENSIONS = [
  {
    id: "thinking",
    title: { ar: "نمط التفكير وحل المشكلات", en: "Thinking & Problem-Solving Style", ku: "شێوازێ هزرکرنێ و چارەسەریێ" },
    prompt: {
      ar: "عند مواجهة قرار جديد، تميل غالباً إلى:",
      en: "When facing a new decision, you tend to:",
      ku: "ل دەمێ بریارەکا نوو، تۆ پتر حەز دکەی:",
    },
    options: [
      {
        label: { ar: "جمع التفاصيل والأدلة خطوة بخطوة", en: "Gather facts and analyze step by step", ku: "کۆمکرنا بەلگەیان پێنگاڤ ب پێنگاڤ" },
        insight: { ar: "تميل إلى التفكير التحليلي المنظم. احرص فقط على تجنب التردد الزائد.", en: "You lean analytical and structured. Watch out only for over-analyzing small choices.", ku: "تۆ پتر لۆژیکی و ڕێکوپێکی؛ هەول بدە دودل نەبی." },
      },
      {
        label: { ar: "رؤية الصورة الكبيرة والبدائل الإبداعية", en: "Explore the big picture and creative alternatives", ku: "دیتنا وێنێ مەزن و ڕێکێن نوو" },
        insight: { ar: "تميل إلى التفكير الكلي الإبداعي. اربطه دائماً بخطوة تنفيذية واضحة.", en: "You lean holistic and exploratory. Pair big ideas with concrete next actions.", ku: "تۆ پتر داهێنەر و گشتی هزر دکەی؛ پلانەکا پراکتیکی دگەل دانە." },
      },
    ],
  },
  {
    id: "emotion",
    title: { ar: "الوعي الانفعالي", en: "Emotional Awareness", ku: "هۆشیاریا هەستان" },
    prompt: {
      ar: "عندما تشعر بضيق أو غضب، ما أول خطوة تساعدك؟",
      en: "When upset or tense, which first step helps most?",
      ku: "دەمێ دودل یان تۆڕە دبی، چ پێنگاڤ پتر هاریکاریا تە دکەت؟",
    },
    options: [
      {
        label: { ar: "تسمية الشعور بدقة والكتابة عنه", en: "Naming the exact emotion and journaling", ku: "ناڤکرنا هەستی و نڤیسینا ل سەر وێ" },
        insight: { ar: "تسمية الانفعالات (Affect Labeling) تهدئ استجابة اللوزة الدماغية فعلياً.", en: "Affect labeling measurably softens emotional reactivity in the amygdala.", ku: "ناڤکرنا هەستی ب شێوەکێ زانستی تۆڕەبوون و دوودلیێ کێم دکەت." },
      },
      {
        label: { ar: "المشي أو التنفس العميق قبل الحديث", en: "Stepping away to walk or breathe before talking", ku: "پیاسەکرن یان هەناسەدان بەری ئاخفتنێ" },
        insight: { ar: "التهدئة الجسدية أولاً تمنحك صفاءً أكبر قبل اتخاذ القرارات أو النقاش.", en: "Physiological calming restores prefrontal clarity before important conversations.", ku: "ئارامکرنا لەشی بەری گۆتوبێژێ بریاردانێ باشتر دکەت." },
      },
    ],
  },
  {
    id: "learning",
    title: { ar: "تفضيلات التعلم النشط", en: "Active Learning Habits", ku: "رەوشتێن فێربوونا چالاک" },
    prompt: {
      ar: "أفضل طريقة تشعر فيها بأنك فهمت موضوعاً جديداً:",
      en: "You retain new material best when you:",
      ku: "تۆ باشتر زانیاریێن نوو فێر دبی دەمێ:",
    },
    options: [
      {
        label: { ar: "شرحه بصوت عالٍ أو لزميل", en: "Explain it aloud or teach a peer", ku: "بۆ خۆ یان هەڤالەکی شیکار بکەی" },
        insight: { ar: "يُعرف ذلك بـ 'تأثير التعلّم بالتدريس' وهو من أقوى طرق ترسيخ المعرفة.", en: "The protégé effect dramatically strengthens comprehension and recall.", ku: "شیکارکرنا بۆ خەلکی ئێک ژ بهێزترین ڕێکێن فێربوونێ یە." },
      },
      {
        label: { ar: "رسم مخطط أو ربطه بأمثلة تطبيقية", en: "Sketch diagrams and apply real examples", ku: "نەخشەیان چێبکەی یان نموونان بکەی" },
        insight: { ar: "الدمج بين التمثيل البصري والتطبيق (Dual Coding) يعزز الذاكرة طويلة المدى.", en: "Combining visual mapping with practice leverages dual-coding memory pathways.", ku: "تێکەلکرنا وێنە و پراکتیکێ بیرێ بهێز دکەت." },
      },
    ],
  },
];

export function DiscoverPatterns() {
  const { pick, t } = useApp();
  const [choices, setChoices] = useState<Record<string, number>>({});

  return (
    <div className="max-w-5xl mx-auto px-3.5 sm:px-6 py-6 sm:py-10 space-y-6 sm:space-y-8 animate-fade-in">
      <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white flex items-center gap-2.5">
          <Compass className="w-6 h-6 sm:w-7 sm:h-7 text-teal-600 dark:text-teal-400 shrink-0" />
          <span>{t.sections.patterns}</span>
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
          {pick({
            ar: "أنشطة استكشافية تعليمية للتأمل في أنماط التفكير والمشاعر والتعلم (غير تشخيصية).",
            en: "Non-diagnostic reflective prompts for exploring thinking, emotion, and learning habits.",
            ku: "چالاکیێن خۆناسینێ بۆ تێگەهشتنا شێوازێ هزر، هەست و فێربوونێ (نە-دەستنیشانکەر).",
          })}
        </p>
      </div>

      <div className="space-y-5">
        {DIMENSIONS.map((dim) => {
          const pickedIdx = choices[dim.id];
          return (
            <section
              key={dim.id}
              className="p-4 sm:p-6 rounded-2xl bg-white dark:bg-[#0C1530] border border-slate-200 dark:border-slate-800 space-y-4"
            >
              <div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  {pick(dim.title)}
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                  {pick(dim.prompt)}
                </p>
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                {dim.options.map((opt, idx) => (
                  <button
                    key={idx}
                    onClick={() => setChoices((prev) => ({ ...prev, [dim.id]: idx }))}
                    className={`text-start p-4 rounded-xl border text-sm transition-colors cursor-pointer ${
                      pickedIdx === idx
                        ? "bg-teal-50 dark:bg-teal-900/30 border-teal-500 text-teal-900 dark:text-teal-100 font-semibold"
                        : "bg-slate-50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300"
                    }`}
                  >
                    {pick(opt.label)}
                  </button>
                ))}
              </div>
              {pickedIdx !== undefined && (
                <p className="text-sm text-teal-800 dark:text-teal-300 bg-teal-50/70 dark:bg-teal-950/25 p-3.5 rounded-xl">
                  {pick(dim.options[pickedIdx].insight)}
                </p>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}

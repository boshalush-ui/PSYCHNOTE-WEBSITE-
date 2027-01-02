import { useEffect, useState } from "react";
import { Pause, Play, RotateCcw, Timer } from "lucide-react";
import { toast } from "sonner";
import { useApp } from "../contexts/LanguageContext";
import { api, StudentCategory, useMutation, useQuery } from "../lib/localDb";
import { getUserSessionId } from "../utils/userSession";

const STUDENT_TOPICS: {
  id: StudentCategory;
  title: { ar: string; en: string; ku: string };
  tips: { ar: string[]; en: string[]; ku: string[] };
}[] = [
  {
    id: "exam_anxiety",
    title: { ar: "قلق الامتحانات", en: "Exam Anxiety", ku: "دوودلیا تاقیکرنان" },
    tips: {
      ar: ["ابدأ المراجعة المتباعدة قبل الامتحان بأسابيع", "استخدم الاسترجاع النشط بدلاً من إعادة القراءة فقط", "نم 7–8 ساعات ليلة الامتحان لتثبيت الذاكرة"],
      en: ["Start spaced review well ahead of exam week", "Use active recall quizzing instead of passive rereading", "Protect 7–8 hours of sleep before test day"],
      ku: ["زوی دەست ب دووبارەکرنێ بکە", "خۆ تاقی بکە ل جهێ ب تنێ خواندنێ", "شەڤا بەری تاقیکرنێ ٧–٨ دەمژمێران بنڤە"],
    },
  },
  {
    id: "procrastination",
    title: { ar: "المماطلة والتأجيل", en: "Procrastination", ku: "دواخستنا کاران" },
    tips: {
      ar: ["قاعدة الدقائق العشر: التزم بالبدء لمدة 10 دقائق فقط", "قسّم البحث أو المحاضرة إلى خطوات صغيرة واضحة", "أبعد الهاتف عن مجال رؤيتك أثناء جلسة التركيز"],
      en: ["10-minute rule: commit only to starting for 10 minutes", "Break large essays into bite-sized next actions", "Keep your phone out of sight during focus blocks"],
      ku: ["یاسایا ١٠ خولەکان: ب تنێ بۆ ١٠ خولەکان دەست پێ بکە", "ئەرکێن مەزن بکە پارچێن بچیک", "تەلەفونێ ل دەمێ خواندنێ دوور بێخە"],
    },
  },
  {
    id: "study_stress",
    title: { ar: "ضغط الدراسة والتركيز", en: "Academic Stress & Focus", ku: "فشارا خواندنێ و تەرکیز" },
    tips: {
      ar: ["ركز على مهمة واحدة فقط وتجنب تعدد المهام", "خذ استراحة حركة قصيرة كل ساعة", "تحدث مع زميل أو مرشد جامعي عند الشعور بالإرهاق"],
      en: ["Single-tasking outperforms multitasking for deep retention", "Stand and stretch every hour", "Check in with peers or campus advisors when overwhelmed"],
      ku: ["تەرکیزێ ل سەر ئێک کاری بکە", "هەر دەمژمێرەکێ بێهنڤەدانەکا کورت وەربگرە", "دگەل هەڤال یان راوێژکارێ زانکۆێ باخڤە"],
    },
  },
  {
    id: "time_management",
    title: { ar: "إدارة الوقت والدافعية", en: "Time Management & Motivation", ku: "رێڤەبرنا دەمی و هاندان" },
    tips: {
      ar: ["خطط لأهم 3 مهام فقط كل يوم", "اربط الدراسة بأهدافك وقيمك طويلة المدى", "احتفل بالتقدم الصغير بدلاً من انتظار الكمال"],
      en: ["Prioritize your top 3 tasks each morning", "Tie study sessions to meaningful personal goals", "Reward steady progress rather than perfection"],
      ku: ["ڕۆژانە ب تنێ ٣ کارێن سەرەکی پلان بکە", "خواندنێ ب ئارمانجێن خۆ ڤە گرێبدە", "گرنگیێ ب پێنگاڤێن بچیک بدە"],
    },
  },
];

const WORK_SECONDS = 25 * 60;
const BREAK_SECONDS = 5 * 60;

export function StudentCorner() {
  const { pick, t, language } = useApp();
  const userId = getUserSessionId();
  const [selected, setSelected] = useState<StudentCategory>("exam_anxiety");
  const [mode, setMode] = useState<"work" | "break">("work");
  const [secondsLeft, setSecondsLeft] = useState(WORK_SECONDS);
  const [running, setRunning] = useState(false);

  const recordProgress = useMutation(api.student.recordStudentProgress);
  const progress = useQuery(api.student.getStudentProgress, { userId }) || [];

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev > 1) return prev - 1;
        setRunning(false);
        const nextMode = mode === "work" ? "break" : "work";
        setMode(nextMode);
        toast.success(
          nextMode === "break"
            ? language === "ar"
              ? "انتهت جلسة 25 دقيقة! حان وقت راحة 5 دقائق."
              : language === "ku"
              ? "٢٥ خولەک تەمام بوون! دەمێ ٥ خولەک بێهنڤەدانێ یە."
              : "25-minute focus complete! Take a 5-minute break."
            : language === "ar"
            ? "انتهت الاستراحة! مستعد لجلسة تركيز جديدة؟"
            : language === "ku"
            ? "بێهنڤەدان تەمام بوو! ئامادەی بۆ جارا دی؟"
            : "Break complete! Ready for another focus sprint?"
        );
        return nextMode === "work" ? WORK_SECONDS : BREAK_SECONDS;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, mode, language]);

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const secs = String(secondsLeft % 60).padStart(2, "0");
  const topic = STUDENT_TOPICS.find((x) => x.id === selected)!;

  const markPracticed = async () => {
    await recordProgress({
      userId,
      category: selected,
      exerciseCompleted: pick(topic.title),
    });
    toast.success(t.common.completed);
  };

  return (
    <div className="max-w-6xl mx-auto px-3.5 sm:px-6 py-6 sm:py-10 space-y-6 sm:space-y-8 animate-fade-in">
      <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
          {t.sections.student}
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
          {pick({
            ar: "مساحة مخصصة للطلاب لإدارة قلق الامتحانات والمماطلة والدافعية مع مؤقت بومودورو (25 + 5).",
            en: "Dedicated student toolkit for exam anxiety, procrastination, focus, and a live 25+5 Pomodoro timer.",
            ku: "ئامیرێن تایبەت بۆ قوتابیان بۆ سەرکەفتن ل سەر دوودلیا تاقیکرنان دگەل دەمژمێرا پۆمۆدۆرۆ (٢٥ + ٥).",
          })}
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-6">
        {/* Interactive Pomodoro 25 + 5 */}
        <section className="lg:col-span-5 p-5 sm:p-6 rounded-2xl bg-gradient-to-br from-[#0B2340] to-[#0E7490] text-white flex flex-col justify-between gap-5 sm:gap-6 shadow-sm">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <span className="text-sm font-bold inline-flex items-center gap-2">
              <Timer className="w-4 h-4 text-teal-300" />
              {pick({ ar: "مؤقت بومودورو (25 + 5)", en: "Pomodoro Timer (25 + 5)", ku: "دەمژمێرا پۆمۆدۆرۆ (٢٥ + ٥)" })}
            </span>
            <div className="flex bg-white/10 rounded-lg p-0.5 text-xs">
              <button
                onClick={() => {
                  setRunning(false);
                  setMode("work");
                  setSecondsLeft(WORK_SECONDS);
                }}
                className={`px-2.5 py-1 rounded-md cursor-pointer ${
                  mode === "work" ? "bg-teal-500 text-slate-950 font-bold" : "text-slate-200"
                }`}
              >
                25m
              </button>
              <button
                onClick={() => {
                  setRunning(false);
                  setMode("break");
                  setSecondsLeft(BREAK_SECONDS);
                }}
                className={`px-2.5 py-1 rounded-md cursor-pointer ${
                  mode === "break" ? "bg-teal-500 text-slate-950 font-bold" : "text-slate-200"
                }`}
              >
                5m
              </button>
            </div>
          </div>

          <div className="text-center py-4 sm:py-6">
            <div className="text-4xl sm:text-6xl font-mono font-bold tabular-nums tracking-tight">
              {mins}:{secs}
            </div>
            <p className="text-xs text-teal-200 mt-2">
              {mode === "work"
                ? pick({ ar: "جلسة تركيز", en: "Focus Session", ku: "دەمێ تەرکیزێ" })
                : pick({ ar: "استراحة قصيرة", en: "Short Break", ku: "بێهنڤەدانا کورت" })}
            </p>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => setRunning((v) => !v)}
              className="flex-1 py-2.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              {running ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              <span>{running ? t.common.pause : t.common.start}</span>
            </button>
            <button
              onClick={() => {
                setRunning(false);
                setSecondsLeft(mode === "work" ? WORK_SECONDS : BREAK_SECONDS);
              }}
              aria-label={t.common.reset}
              className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </section>

        {/* Study Topics */}
        <section className="lg:col-span-7 space-y-4">
          <div className="grid grid-cols-2 gap-2.5">
            {STUDENT_TOPICS.map((item) => (
              <button
                key={item.id}
                onClick={() => setSelected(item.id)}
                className={`text-start p-3.5 rounded-xl border text-sm font-semibold transition-colors cursor-pointer ${
                  selected === item.id
                    ? "bg-teal-50 dark:bg-teal-900/30 border-teal-500 text-teal-900 dark:text-teal-100"
                    : "bg-white dark:bg-[#0C1530] border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200"
                }`}
              >
                {pick(item.title)}
              </button>
            ))}
          </div>

          <div className="p-4 sm:p-6 rounded-2xl bg-white dark:bg-[#0C1530] border border-slate-200 dark:border-slate-800 space-y-4">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              {pick(topic.title)}
            </h2>
            <ul className="space-y-2.5 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {topic.tips[language].map((tip, i) => (
                <li key={i}>
                  <span className="font-mono text-teal-600 dark:text-teal-400 me-2">
                    {i + 1}.
                  </span>
                  {tip}
                </li>
              ))}
            </ul>
            <button
              onClick={markPracticed}
              className="px-5 py-2 rounded-xl bg-[#0F172A] dark:bg-teal-600 text-white text-sm font-semibold hover:opacity-90 cursor-pointer"
            >
              {pick({ ar: "سجّل تطبيق هذه الاستراتيجية", en: "Log practice session", ku: "تۆمارکرنا ڕاهێنانێ" })}
            </button>

            {progress.length > 0 && (
              <div className="pt-3 border-t border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400 flex flex-wrap gap-4">
                {progress.map((p) => (
                  <span key={p._id} className="font-mono tabular-nums">
                    {pick(
                      STUDENT_TOPICS.find((tItem) => tItem.id === p.category)?.title ||
                        STUDENT_TOPICS[0].title
                    )}
                    : {p.progress}
                  </span>
                ))}
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

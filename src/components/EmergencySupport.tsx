import { useEffect, useState } from "react";
import { CheckCircle2, Phone, ShieldAlert, Wind } from "lucide-react";
import { toast } from "sonner";
import { useApp } from "../contexts/LanguageContext";
import { api, EmergencyType, useMutation, useQuery } from "../lib/localDb";
import { getUserSessionId } from "../utils/userSession";

const SCENARIOS: {
  id: EmergencyType;
  label: { ar: string; en: string; ku: string };
  summary: { ar: string; en: string; ku: string };
  steps: { ar: string[]; en: string[]; ku: string[] };
}[] = [
  {
    id: "stress",
    label: { ar: "أنا متوتر", en: "I feel stressed", ku: "ئەز یێ دودل و تەنگاڤم" },
    summary: { ar: "تقنية التنفس 4-7-8 لتهدئة الجهاز العصبي.", en: "4-7-8 paced breathing to calm the nervous system.", ku: "تەکنیکا هەناسێ ٤-٧-٨ بۆ ئارامکرنا دەماری." },
    steps: {
      ar: ["اجلس بوضعية مريحة وأرخِ كتفيك", "استنشق من الأنف لمدة 4 ثوانٍ", "احبس النفس بلطف لمدة 7 ثوانٍ", "أخرج النفس ببطء من الفم لمدة 8 ثوانٍ", "كرر التمرين 4 دورات"],
      en: ["Sit comfortably and soften your shoulders", "Inhale gently through your nose for 4 seconds", "Hold lightly for 7 seconds", "Exhale slowly through your mouth for 8 seconds", "Repeat for 4 calm cycles"],
      ku: ["ب ئارامی برینە خار و ملێن خۆ خاڤ بکە", "بۆ ٤ چرکان هەناسێ ژ دفنێ بکێشە", "بۆ ٧ چرکان رابگرە", "بۆ ٨ چرکان هێدی ژ دەڤی دەربێخە", "٤ جاران دووبارە بکە"],
    },
  },
  {
    id: "negative_thoughts",
    label: { ar: "أفكار سلبية", en: "Negative thoughts", ku: "هزرێن نەرێنی" },
    summary: { ar: "خطوات إعادة التأطير المعرفي للتفكير المتوازن.", en: "Cognitive reframing steps toward balanced perspective.", ku: "پێنگاڤێن سەرلەنوو ڕێکخستنا هزران." },
    steps: {
      ar: ["دوّن الفكرة المزعجة بوضوح", "اسأل: ما الدليل المؤيد وما الدليل المعارض؟", "كيف كنت سأواسي صديقاً في نفس الموقف؟", "أعد صياغة الفكرة بطريقة واقعية ومتوازنة"],
      en: ["Write down the distressing thought clearly", "Ask: what evidence supports or challenges it?", "What would I say to a close friend here?", "Rewrite the thought in a grounded, balanced way"],
      ku: ["هزرا تەنگاڤکەر ب ڕوونی بنڤیسە", "بپرسە: چ بەلگە دگەل و دژی وێ هەنە؟", "ئەز دێ چ ب هەڤالەکی بێژم د ڤێ رەوشێ دا؟", "هزرێ ب شێوەکێ ڕاستی و هەڤسەنگ دووبارە بنڤیسە"],
    },
  },
  {
    id: "anxiety_attack",
    label: { ar: "نوبة قلق", en: "Anxiety attack", ku: "نۆبەتا دوودلیێ" },
    summary: { ar: "تقنية التأريض الحسي 5-4-3-2-1 للعودة إلى الحاضر.", en: "5-4-3-2-1 sensory grounding to anchor in the present.", ku: "تەکنیکا ٥-٤-٣-٢-١ بۆ ڤەگەراندنا سەرنجێ بۆ نها." },
    steps: {
      ar: ["5 أشياء تراها الآن حولك", "4 أشياء يمكنك لمسها", "3 أصوات تستطيع سماعها", "رائحتان يمكنك تمييزهما", "طعم واحد أو رشفة ماء باردة"],
      en: ["5 things you can see around you", "4 textures you can physically touch", "3 distinct sounds you can hear", "2 scents you can notice", "1 taste or a cool sip of water"],
      ku: ["٥ تشت یێن ل دەردورا خۆ دبینی", "٤ تشت یێن تۆ دشێی دەست بکەیێ", "٣ دەنگێن تۆ دبهیسی", "٢ بۆنێن تۆ هەست پێ دکەی", "١ تام یان قومەکێ ئاڤا سار"],
    },
  },
  {
    id: "sudden_distress",
    label: { ar: "ضيق مفاجئ", en: "Sudden distress", ku: "تەنگاڤیا ناگهانی" },
    summary: { ar: "الاسترخاء العضلي التدريجي لتخفيف التوتر الجسدي.", en: "Progressive muscle relaxation to release physical tension.", ku: "خاڤکرنا ماسولکان هێدی هێدی بۆ ئارامکرنا لەشی." },
    steps: {
      ar: ["شد أصابع القدمين 5 ثوانٍ ثم أرخها", "انتقل لعضلات الساقين والفخذين ثم أرخها", "شد الكتفين وارفعها قليلاً ثم أنزلها بارتياح", "أرخِ عضلات الفك والجبهة وتنفس ببطء"],
      en: ["Tense your toes for 5 seconds, then release", "Move to calves and thighs, tighten and relax", "Shrug shoulders gently up, then drop completely", "Unclench your jaw and forehead while exhaling slowly"],
      ku: ["تبلێن پێیان بۆ ٥ چرکان گرژ بکە پاشی خاڤ بکە", "ماسولکێن لنگان گرژ و خاڤ بکە", "ملان بلند بکە و ب ئارامی بهێلە خار", "چەنکە و نێڤچاڤان خاڤ بکە و هێدی هەناسێ بکێشە"],
    },
  },
];

export function EmergencySupport() {
  const { pick, t, language } = useApp();
  const userId = getUserSessionId();
  const [selected, setSelected] = useState<EmergencyType>("stress");
  const [checkedSteps, setCheckedSteps] = useState<number[]>([]);
  const [breathingActive, setBreathingActive] = useState(false);
  const [breathPhase, setBreathPhase] = useState<"inhale" | "hold" | "exhale">("inhale");
  const [breathSec, setBreathSec] = useState(4);

  const startSession = useMutation(api.emergency.startEmergencySession);
  const completeSession = useMutation(api.emergency.completeEmergencySession);
  const sessions = useQuery(api.emergency.getUserEmergencySessions, { userId }) || [];

  const scenario = SCENARIOS.find((s) => s.id === selected)!;

  useEffect(() => {
    if (!breathingActive) return;
    const timer = window.setInterval(() => {
      setBreathSec((prev) => {
        if (prev > 1) return prev - 1;
        if (breathPhase === "inhale") {
          setBreathPhase("hold");
          return 7;
        }
        if (breathPhase === "hold") {
          setBreathPhase("exhale");
          return 8;
        }
        setBreathPhase("inhale");
        return 4;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [breathingActive, breathPhase]);

  const toggleStep = (idx: number) => {
    setCheckedSteps((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  const handleComplete = async () => {
    const id = await startSession({ userId, type: selected });
    await completeSession({ userId, sessionId: id });
    toast.success(
      language === "ar"
        ? "أحسنت! تم تسجيل إتمام الجلسة."
        : language === "ku"
        ? "دەستخۆش! ئەڤ ڕاهێنانە هاتە تۆمارکرن."
        : "Well done! Session logged."
    );
  };

  const phaseLabel =
    breathPhase === "inhale"
      ? pick({ ar: "شهيق", en: "Inhale", ku: "هەناسێ بکێشە" })
      : breathPhase === "hold"
      ? pick({ ar: "احتباس لطيف", en: "Hold", ku: "رابگرە" })
      : pick({ ar: "زفير بطيء", en: "Exhale", ku: "هێدی دەربێخە" });

  return (
    <div className="max-w-6xl mx-auto px-3.5 sm:px-6 py-6 sm:py-10 space-y-6 sm:space-y-8 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            {t.sections.emergency}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
            {pick({
              ar: "توجيهات عملية فورية لتجاوز لحظات الضغط، دون أن تكون بديلاً عن الرعاية المتخصصة.",
              en: "Immediate grounding and breathing guidance for intense moments (not a substitute for clinical care).",
              ku: "ڕێبەرا دەستبجێ بۆ ئارامبوونێ ل دەمێ تەنگاڤیێ دا.",
            })}
          </p>
        </div>
        <a
          href="tel:80025050"
          className="px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap shrink-0 self-start sm:self-auto"
        >
          <Phone className="w-4 h-4" />
          <span className="font-mono tabular-nums">80025050</span>
        </a>
      </div>

      {/* 4 Scenario Selector Buttons */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {SCENARIOS.map((s) => (
          <button
            key={s.id}
            onClick={() => {
              setSelected(s.id);
              setCheckedSteps([]);
            }}
            className={`text-start p-4 rounded-xl border transition-colors cursor-pointer ${
              selected === s.id
                ? "bg-teal-50 dark:bg-teal-900/30 border-teal-500 text-teal-900 dark:text-teal-100"
                : "bg-white dark:bg-[#0C1530] border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:border-slate-300"
            }`}
          >
            <div className="font-bold">{pick(s.label)}</div>
            <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              {pick(s.summary)}
            </div>
          </button>
        ))}
      </div>

      <div className="grid lg:grid-cols-12 gap-6">
        {/* Steps Checklist */}
        <section className="lg:col-span-7 p-4 sm:p-6 rounded-2xl bg-white dark:bg-[#0C1530] border border-slate-200 dark:border-slate-800 space-y-5 min-w-0">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {pick(scenario.label)}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            {pick(scenario.summary)}
          </p>

          <div className="space-y-2.5">
            {scenario.steps[language].map((step, i) => {
              const done = checkedSteps.includes(i);
              return (
                <button
                  key={i}
                  onClick={() => toggleStep(i)}
                  className={`w-full text-start p-3.5 rounded-xl border flex items-center gap-3 transition-colors cursor-pointer ${
                    done
                      ? "bg-teal-50 dark:bg-teal-900/20 border-teal-300 dark:border-teal-700 text-teal-900 dark:text-teal-200"
                      : "bg-slate-50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200"
                  }`}
                >
                  <CheckCircle2
                    className={`w-5 h-5 shrink-0 ${
                      done ? "text-teal-600 dark:text-teal-400" : "text-slate-300 dark:text-slate-600"
                    }`}
                  />
                  <span className="text-sm">{step}</span>
                </button>
              );
            })}
          </div>

          <button
            onClick={handleComplete}
            className="px-5 py-2.5 rounded-xl bg-[#0F172A] dark:bg-teal-600 text-white text-sm font-semibold hover:opacity-90 transition-opacity cursor-pointer"
          >
            {t.common.complete}
          </button>
        </section>

        {/* Live 4-7-8 Breathing Pacer */}
        <section className="lg:col-span-5 p-6 rounded-2xl bg-gradient-to-br from-[#0B2340] to-[#0E7490] text-white flex flex-col items-center justify-between gap-6 shadow-sm">
          <div className="w-full flex items-center justify-between">
            <span className="text-sm font-bold inline-flex items-center gap-2">
              <Wind className="w-4 h-4 text-teal-300" />
              {pick({ ar: "مرشد التنفس 4-7-8", en: "4-7-8 Breathing Pacer", ku: "ڕێبەرا هەناسێ ٤-٧-٨" })}
            </span>
          </div>

          <div className="flex flex-col items-center gap-3 py-4">
            <div
              className={`w-36 h-36 rounded-full border-2 border-teal-300/60 bg-teal-400/15 flex flex-col items-center justify-center transition-transform duration-1000 ${
                breathingActive && breathPhase === "inhale"
                  ? "scale-110"
                  : breathingActive && breathPhase === "exhale"
                  ? "scale-90"
                  : "scale-100"
              }`}
            >
              <span className="text-3xl font-mono font-bold tabular-nums">
                {breathingActive ? breathSec : "4-7-8"}
              </span>
              <span className="text-xs text-teal-200 mt-1">
                {breathingActive ? phaseLabel : t.common.start}
              </span>
            </div>
          </div>

          <button
            onClick={() => {
              setBreathingActive((v) => !v);
              setBreathPhase("inhale");
              setBreathSec(4);
            }}
            className="w-full py-2.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-sm transition-colors cursor-pointer"
          >
            {breathingActive ? t.common.pause : t.common.start}
          </button>
        </section>
      </div>

      {/* When to Seek Help */}
      <section className="p-5 rounded-xl bg-rose-50/70 dark:bg-rose-950/25 border border-rose-200 dark:border-rose-900/60 flex items-start gap-3">
        <ShieldAlert className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
        <div className="text-sm text-rose-900 dark:text-rose-200 leading-relaxed">
          {pick({
            ar: "متى تطلب المساعدة فوراً؟ إذا راودتك أفكار إيذاء النفس أو شعرت بأنك غير آمن أو استمر الضيق الشديد لأكثر من أسبوعين، تواصل مع خط منع الانتحار (80025050) أو راجع مستشفى آزادي التعليمي (07504780752) أو أحد المختصين في دليل PSYCHMAP.",
            en: "When to seek immediate care: if you experience thoughts of self-harm, feel unsafe, or distress persists over two weeks, call the suicide prevention hotline (80025050) or Azadi Teaching Hospital (07504780752).",
            ku: "کەنگی داخوازا هاریکاریا بلەز بکەی؟ ئەگەر هزرێن زیان گەهاندنا ب خۆ هەبوون یان تەنگاڤیا دژوار بەردەوام بوو، پەیوەندیێ ب هێلا 80025050 یان نەخۆشخانا ئازادی (07504780752) بکە.",
          })}
        </div>
      </section>

      {sessions.length > 0 && (
        <section className="pt-2 space-y-2">
          <h3 className="text-sm font-semibold text-slate-500 dark:text-slate-400">
            {pick({ ar: "جلساتك السابقة", en: "Completed Sessions", ku: "ڕاهێنانێن تە یێن بەرێ" })}
          </h3>
          <div className="divide-y divide-slate-200 dark:divide-slate-800 rounded-xl bg-white dark:bg-[#0C1530] border border-slate-200 dark:border-slate-800 px-4">
            {sessions.slice(0, 5).map((s) => (
              <div key={s._id} className="py-3 flex items-center justify-between gap-3 text-sm">
                <span className="text-slate-800 dark:text-slate-200 font-medium min-w-0 truncate">{s.technique}</span>
                <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                  {new Date(s._creationTime).toLocaleDateString()}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

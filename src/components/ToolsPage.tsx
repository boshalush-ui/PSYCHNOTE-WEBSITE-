import { useEffect, useState } from "react";
import {
  Brain,
  ChevronDown,
  ChevronUp,
  Sparkles,
  Wind,
} from "lucide-react";
import { toast } from "sonner";
import { useApp } from "../contexts/LanguageContext";
import { MODERN_TECHNIQUES } from "../data/modernTechniquesData";

const JOURNAL_KEY = "psychnote_reflection_journal";
const CBT_KEY = "psychnote_cbt_records_v1";

interface JournalEntry {
  id: string;
  date: string;
  text: string;
}

interface CBTRecord {
  id: string;
  date: string;
  situation: string;
  thought: string;
  balanced: string;
}

export function ToolsPage() {
  const { pick, t, language } = useApp();

  // Box Breathing (4-4-4-4)
  const [boxActive, setBoxActive] = useState(false);
  const [boxPhase, setBoxPhase] = useState(0);
  const [boxSec, setBoxSec] = useState(4);

  // Physiological Sigh (Stanford 2023: 2s inhale + 1s top-up + 6s slow exhale)
  const [sighActive, setSighActive] = useState(false);
  const [sighStage, setSighStage] = useState<0 | 1 | 2>(0);
  const [sighSec, setSighSec] = useState(2);
  const [sighCycles, setSighCycles] = useState(0);

  // ACT Cognitive Defusion interactive transformer
  const [defusionInput, setDefusionInput] = useState("");

  // Expanded modern technique cards
  const [openTechId, setOpenTechId] = useState<string>(MODERN_TECHNIQUES[0].id);

  // CBT Thought Record Worksheet
  const [cbtSit, setCbtSit] = useState("");
  const [cbtThought, setCbtThought] = useState("");
  const [cbtBalanced, setCbtBalanced] = useState("");
  const [cbtRecords, setCbtRecords] = useState<CBTRecord[]>(() => {
    try {
      const raw = localStorage.getItem(CBT_KEY);
      return raw ? (JSON.parse(raw) as CBTRecord[]) : [];
    } catch {
      return [];
    }
  });

  // Private Reflection Journal
  const [journalText, setJournalText] = useState("");
  const [entries, setEntries] = useState<JournalEntry[]>(() => {
    try {
      const raw = localStorage.getItem(JOURNAL_KEY);
      return raw ? (JSON.parse(raw) as JournalEntry[]) : [];
    } catch {
      return [];
    }
  });

  const boxPhases = [
    pick({ ar: "شهيق", en: "Inhale", ku: "هەناسێ بکێشە" }),
    pick({ ar: "احتباس", en: "Hold", ku: "رابگرە" }),
    pick({ ar: "زفير", en: "Exhale", ku: "دەربێخە" }),
    pick({ ar: "سكون", en: "Hold", ku: "ئارام بە" }),
  ];

  const sighStages = [
    { dur: 2, label: pick({ ar: "شهيق أول عميق (أنف)", en: "Deep inhale (nose)", ku: "هەناسا ئێکێ یا کویر" }) },
    { dur: 1, label: pick({ ar: "شهيق ثانٍ قصير إضافي", en: "Short top-up inhale", ku: "هەناسا دووێ یا کورت" }) },
    { dur: 6, label: pick({ ar: "زفير طويل وهادئ (فم)", en: "Long slow exhale (mouth)", ku: "دەرئێخستنا درێژ و ئارام" }) },
  ];

  useEffect(() => {
    if (!boxActive) return;
    const timer = window.setInterval(() => {
      setBoxSec((prev) => {
        if (prev > 1) return prev - 1;
        setBoxPhase((p) => (p + 1) % 4);
        return 4;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [boxActive]);

  useEffect(() => {
    if (!sighActive) return;
    const timer = window.setInterval(() => {
      setSighSec((prev) => {
        if (prev > 1) return prev - 1;
        setSighStage((stage) => {
          const next = ((stage + 1) % 3) as 0 | 1 | 2;
          if (next === 0) setSighCycles((c) => c + 1);
          return next;
        });
        const nextStage = ((sighStage + 1) % 3) as 0 | 1 | 2;
        return sighStages[nextStage].dur;
      });
    }, 1000);
    return () => window.clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sighActive, sighStage]);

  const saveCbt = () => {
    if (!cbtThought.trim() || !cbtBalanced.trim()) return;
    const next: CBTRecord[] = [
      {
        id: String(Date.now()),
        date: new Date().toISOString().split("T")[0],
        situation: cbtSit.trim(),
        thought: cbtThought.trim(),
        balanced: cbtBalanced.trim(),
      },
      ...cbtRecords,
    ].slice(0, 12);
    setCbtRecords(next);
    setCbtSit("");
    setCbtThought("");
    setCbtBalanced("");
    try {
      localStorage.setItem(CBT_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
    toast.success(
      pick({
        ar: "تم حفظ سجل الأفكار المعرفي محلياً",
        en: "CBT thought record saved privately",
        ku: "تۆمارا CBT هاتە پاشکەفتن",
      })
    );
  };

  const saveEntry = () => {
    if (!journalText.trim()) return;
    const next: JournalEntry[] = [
      {
        id: String(Date.now()),
        date: new Date().toISOString().split("T")[0],
        text: journalText.trim(),
      },
      ...entries,
    ].slice(0, 15);
    setEntries(next);
    setJournalText("");
    try {
      localStorage.setItem(JOURNAL_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
    toast.success(
      language === "ar"
        ? "تم حفظ التدوينة محلياً"
        : language === "ku"
        ? "نڤیسین ل سەر ئامیرێ تە هاتە پاشکەفتن"
        : "Reflection saved privately"
    );
  };

  const matrix = [
    { title: { ar: "عاجل ومهم", en: "Urgent & Important", ku: "پێتڤی و گرنگ" }, action: { ar: "نفّذه الآن", en: "Do now", ku: "نوکە ئەنجام بدە" } },
    { title: { ar: "مهم وغير عاجل", en: "Important, Not Urgent", ku: "گرنگ لێ نە ب پەلە" }, action: { ar: "جدوله في خطتك", en: "Schedule it", ku: "پلان بکە" } },
    { title: { ar: "عاجل وغير مهم", en: "Urgent, Not Important", ku: "ب پەلە لێ نە گرنگ" }, action: { ar: "فوّضه أو قلصه", en: "Delegate or simplify", ku: "کێم بکە" } },
    { title: { ar: "غير عاجل وغير مهم", en: "Neither Urgent nor Important", ku: "نە گرنگ و نە ب پەلە" }, action: { ar: "تجنبه أو أجّله", en: "Eliminate distractions", ku: "دوور بێخە" } },
  ];

  return (
    <div className="max-w-7xl mx-auto px-3.5 sm:px-6 py-6 sm:py-10 space-y-8 sm:space-y-10 animate-fade-in">
      {/* Header */}
      <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B2340] dark:text-white">
          {pick({
            ar: "الأدوات النفسية والتقنيات العلاجية الحديثة",
            en: "Modern Evidence-Based Techniques & Coping Lab",
            ku: "ئامیرێن دەروونی و تەکنیکێن چارەسەریا نوو",
          })}
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 mt-1 max-w-3xl">
          {pick({
            ar: "بروتوكولات علمية قوية وحديثة (DBT، ACT، CBT، ERP، التنهد الفسيولوجي، PMR، ركوب الموجة) لتهدئة الجهاز العصبي وإدارة الأفكار والسلوكيات.",
            en: "Strong, peer-reviewed clinical tools (Physiological Sigh, DBT TIPP/STOP, ACT Defusion, CBT Thought Records, ERP, Urge Surfing, PMR) designed for practical daily use.",
            ku: "تەکنیکێن زانستی یێن نوو و بهێز بۆ ئارامکرنا سیستەمێ دەماری و رێڤەبرنا هزر و ڕەفتاران.",
          })}
        </p>
      </div>

      {/* Live Dual Breathing Pacers */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* NEW: Physiological Sigh (Stanford 2023) */}
        <section className="p-5 sm:p-6 rounded-2xl bg-gradient-to-br from-[#0B2340] to-[#0E7490] text-white flex flex-col justify-between gap-5 shadow-sm">
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="text-[11px] font-mono text-teal-200">
                {pick({ ar: "دراسة جامعة ستانفورد 2023", en: "Stanford RCT · 2023", ku: "ڤەکۆلینا ستانفورد ٢٠٢٣" })}
              </span>
              <h2 className="text-lg sm:text-xl font-bold mt-0.5 inline-flex items-center gap-2">
                <Wind className="w-5 h-5 text-teal-300 shrink-0" />
                {pick({ ar: "التنهد الفسيولوجي المزدوج", en: "Physiological Cyclic Sigh", ku: "هەناسەدانا دوو جاران" })}
              </h2>
              <p className="text-xs text-slate-200 mt-1 leading-relaxed">
                {pick({
                  ar: "شهيقان متتاليان من الأنف (2 ث + 1 ث) ثم زفير طويل بطيء (6 ث) — أسرع آلية مثبتة علمياً لخفض استثارة القلق فوراً.",
                  en: "Two quick nasal inhales (2s + 1s) followed by one long slow exhale (6s)—rapidly calms autonomic arousal.",
                  ku: "دوو هەناسێن ژ دفنێ و دەرئێخستنەکا درێژ (٦ چرکە) بۆ ئارامکرنا بلەز.",
                })}
              </p>
            </div>
            <span className="font-mono text-xs text-teal-200 shrink-0 tabular-nums">
              {pick({ ar: `${sighCycles} دورات`, en: `${sighCycles} cycles`, ku: `${sighCycles} جار` })}
            </span>
          </div>

          <div className="text-center py-2">
            <div className="text-4xl sm:text-5xl font-mono font-bold tabular-nums">
              {sighActive ? `${sighSec}s` : "2+1+6"}
            </div>
            <p className="text-sm font-medium text-teal-200 mt-2">
              {sighStages[sighStage].label}
            </p>
          </div>

          <button
            onClick={() => {
              setSighActive((v) => !v);
              setSighStage(0);
              setSighSec(2);
            }}
            className="w-full py-2.5 rounded-xl bg-teal-400 hover:bg-teal-300 text-[#0B2340] font-bold text-sm cursor-pointer transition-colors"
          >
            {sighActive ? t.common.pause : t.common.start}
          </button>
        </section>

        {/* Preserved Box Breathing 4-4-4-4 */}
        <section className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#0D1830] border border-slate-200 dark:border-slate-800 flex flex-col justify-between gap-5">
          <div>
            <span className="text-[11px] font-mono text-[#0E7490] dark:text-teal-400">
              {pick({ ar: "تقنية تنظيم التركيز", en: "Focus & Autonomic Pacing", ku: "ڕێکخستنا تەرکیزێ" })}
            </span>
            <h2 className="text-lg sm:text-xl font-bold text-[#0B2340] dark:text-white mt-0.5">
              {pick({ ar: "التنفس المربع (4-4-4-4)", en: "Box Breathing (4-4-4-4)", ku: "هەناسەدانا چوارگۆشە (٤-٤-٤-٤)" })}
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
              {pick({
                ar: "يساعد على استعادة الهدوء والتركيز قبل الامتحان أو النقاش أو نوبات التوتر.",
                en: "Steadies focus and calm before exams, demanding meetings, or tension spikes.",
                ku: "هاریکارە بۆ ئارامی و تەرکیزێ بەری تاقیکرنان.",
              })}
            </p>
          </div>
          <div className="text-center py-2">
            <div className="text-4xl sm:text-5xl font-mono font-bold tabular-nums text-[#0B2340] dark:text-white">
              {boxActive ? `${boxSec}s` : "4-4-4-4"}
            </div>
            <p className="text-sm font-medium text-[#0E7490] dark:text-teal-400 mt-2">
              {boxPhases[boxPhase]}
            </p>
          </div>
          <button
            onClick={() => {
              setBoxActive((v) => !v);
              setBoxPhase(0);
              setBoxSec(4);
            }}
            className="w-full py-2.5 rounded-xl bg-[#0B2340] dark:bg-[#0E7490] hover:opacity-95 text-white font-bold text-sm cursor-pointer transition-opacity"
          >
            {boxActive ? t.common.pause : t.common.start}
          </button>
        </section>
      </div>

      {/* Interactive Modern Therapy Labs: ACT Defusion + CBT Thought Record */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* ACT Cognitive Defusion Lab */}
        <section className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#0D1830] border border-slate-200 dark:border-slate-800 space-y-4">
          <div className="space-y-1">
            <span className="text-[11px] font-mono text-[#0E7490] dark:text-teal-400 inline-flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" />
              ACT · Steven Hayes
            </span>
            <h2 className="text-lg font-bold text-[#0B2340] dark:text-white">
              {pick({ ar: "فك الاندماج المعرفي (Cognitive Defusion)", en: "ACT Cognitive Defusion Tool", ku: "جوداکرنا خۆ ژ هزرێن تەنگاڤکەر (ACT)" })}
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              {pick({
                ar: "اكتب فكرة مزعجة لتشاهد فوراً كيف يحوّلها العلاج بالقبول والالتزام من «حقيقة مطلقة» إلى «مجرد حدث ذهني عابر».",
                en: "Type a sticky negative thought to instantly step back from it as a passing mental event rather than absolute truth.",
                ku: "هزرەکا تەنگاڤکەر بنڤیسە دا ب شێوەکێ زانستی ژ وێ دویر بکەڤی.",
              })}
            </p>
          </div>

          <input
            type="text"
            value={defusionInput}
            onChange={(e) => setDefusionInput(e.target.value)}
            placeholder={pick({
              ar: "مثال: سأفشل في الامتحان القادم",
              en: "Example: I am going to fail this exam",
              ku: "نموونە: ئەز دێ د تاقیکرنێ دا سەرنەکەڤم",
            })}
            className="w-full rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#0E7490]"
          />

          <div className="space-y-2.5 pt-1">
            {[
              {
                label: pick({ ar: "المستوى 1 — التسمية الهادئة:", en: "Step 1 — Notice the thought:", ku: "قۆناغا ١ — ناڤلێنان:" }),
                text: pick({
                  ar: `«ألاحظ الآن أنني أختبر فكرة تقول: ${defusionInput.trim() || "..."}»`,
                  en: `“I am having the thought that ${defusionInput.trim() || "..."}”`,
                  ku: `«ئەز نوکە هەست دکەم هزرەک دهێت کو دبێژیت: ${defusionInput.trim() || "..."}»`,
                }),
              },
              {
                label: pick({ ar: "المستوى 2 — المسافة الذهنية:", en: "Step 2 — Mental distance:", ku: "قۆناغا ٢ — دویرکەفتن:" }),
                text: pick({
                  ar: `«عقلي ينتج حالياً قصة تقول: ${defusionInput.trim() || "..."} — والفكرة ليست أمراً ولا حقيقة نهائية.»`,
                  en: `“My mind is generating the story that ${defusionInput.trim() || "..."} — a thought is not a command or fact.”`,
                  ku: `«مێشکێ من چیرۆکەکێ دروست دکەت: ${defusionInput.trim() || "..."} — و هزر نە ڕاستیەکا دوماهیێ یە.»`,
                }),
              },
            ].map((step, i) => (
              <div
                key={i}
                className="p-3.5 rounded-xl bg-teal-50/60 dark:bg-teal-950/25 border border-teal-200/70 dark:border-teal-900/60 space-y-1 text-xs sm:text-sm"
              >
                <div className="text-[11px] font-bold text-[#0E7490] dark:text-teal-400">
                  {step.label}
                </div>
                <p className="text-[#0B2340] dark:text-slate-100 leading-relaxed font-medium">
                  {step.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* CBT Thought Record Worksheet */}
        <section className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#0D1830] border border-slate-200 dark:border-slate-800 space-y-3.5">
          <div className="space-y-1">
            <span className="text-[11px] font-mono text-[#0E7490] dark:text-teal-400 inline-flex items-center gap-1">
              <Brain className="w-3.5 h-3.5" />
              CBT · Aaron Beck
            </span>
            <h2 className="text-lg font-bold text-[#0B2340] dark:text-white">
              {pick({ ar: "سجل إعادة هيكلة الأفكار (CBT)", en: "CBT Thought Record Worksheet", ku: "تۆمارا ڕێکخستنا هزران (CBT)" })}
            </h2>
          </div>

          <input
            type="text"
            value={cbtSit}
            onChange={(e) => setCbtSit(e.target.value)}
            placeholder={pick({ ar: "الموقف الذي أثار الضيق...", en: "Triggering situation...", ku: "ئەو رەوشا کو دوودلی چێکری..." })}
            className="w-full rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#0E7490]"
          />
          <input
            type="text"
            value={cbtThought}
            onChange={(e) => setCbtThought(e.target.value)}
            placeholder={pick({ ar: "الفكرة التلقائية السلبية...", en: "Automatic negative thought...", ku: "هزرا نەرێنی یا دەستبەجێ..." })}
            className="w-full rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#0E7490]"
          />
          <input
            type="text"
            value={cbtBalanced}
            onChange={(e) => setCbtBalanced(e.target.value)}
            placeholder={pick({ ar: "البديل الأكثر توازناً والمستند إلى الدليل...", en: "Balanced evidence-based reframe...", ku: "هزرا هەڤسەنگتر و پشتبەستن ب بەلگە..." })}
            className="w-full rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#0E7490]"
          />

          <button
            onClick={saveCbt}
            className="px-5 py-2 rounded-xl bg-[#0B2340] dark:bg-[#0E7490] text-white text-sm font-semibold cursor-pointer"
          >
            {pick({ ar: "حفظ السجل محلياً", en: "Save Record", ku: "پاشکەفتنا تۆمارێ" })}
          </button>

          {cbtRecords.length > 0 && (
            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-2 max-h-32 overflow-y-auto text-xs">
              {cbtRecords.slice(0, 4).map((rec) => (
                <div key={rec.id} className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-900/50 space-y-0.5">
                  <span className="font-mono text-[10px] text-slate-400">{rec.date}</span>
                  <p className="text-slate-500 line-through">{rec.thought}</p>
                  <p className="text-[#0B2340] dark:text-teal-300 font-medium">→ {rec.balanced}</p>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* 7 Modern Evidence-Based Clinical Techniques Accordion */}
      <section className="space-y-4">
        <div className="space-y-1">
          <h2 className="text-xl sm:text-2xl font-bold text-[#0B2340] dark:text-white">
            {pick({
              ar: "مكتبة التقنيات العلاجية الحديثة والقوية للتعامل مع الاضطرابات",
              en: "7 High-Impact Modern Evidence-Based Techniques",
              ku: "٧ تەکنیکێن نوو و بهێز بۆ مامەلەکرن دگەل تێکچوونان",
            })}
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            {pick({
              ar: "مبنية على مراجع سريرية معترف بها عالمياً — تُستخدم كمهارات مساندة وليست بديلاً عن العلاج المتخصص في الحالات الشديدة.",
              en: "Grounded in peer-reviewed clinical manuals—designed as supportive skills, not a substitute for specialist care in severe conditions.",
              ku: "ل سەر بنەمایێ ژێدەرێن زانستی یێن جیهانی — وەک شارەزاییێن هاریکار.",
            })}
          </p>
        </div>

        <div className="space-y-3">
          {MODERN_TECHNIQUES.map((tech) => {
            const isOpen = openTechId === tech.id;
            return (
              <article
                key={tech.id}
                className="rounded-2xl bg-white dark:bg-[#0D1830] border border-slate-200 dark:border-slate-800 overflow-hidden"
              >
                <button
                  onClick={() => setOpenTechId(isOpen ? "" : tech.id)}
                  className="w-full text-start p-4 sm:p-5 flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-50/70 dark:hover:bg-slate-800/30 transition-colors"
                >
                  <div className="flex items-start sm:items-center gap-3.5 min-w-0">
                    <span className="font-mono text-xs font-extrabold px-2.5 py-1.5 rounded-lg bg-[#0B2340] dark:bg-[#0E7490] text-white shrink-0">
                      {tech.acronym}
                    </span>
                    <div className="min-w-0">
                      <div className="text-[11px] font-medium text-[#0E7490] dark:text-teal-400">
                        {pick(tech.modality)}
                      </div>
                      <h3 className="text-sm sm:text-base font-bold text-[#0B2340] dark:text-white leading-snug">
                        {pick(tech.title)}
                      </h3>
                    </div>
                  </div>
                  {isOpen ? (
                    <ChevronUp className="w-5 h-5 text-slate-400 shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />
                  )}
                </button>

                {isOpen && (
                  <div className="px-4 sm:px-5 pb-5 pt-2 border-t border-slate-100 dark:border-slate-800 space-y-4">
                    <div className="grid md:grid-cols-2 gap-4 text-xs sm:text-sm">
                      <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/50 space-y-1">
                        <div className="font-bold text-[#0B2340] dark:text-white">
                          {pick({ ar: "متى تفيد؟", en: "Target concerns", ku: "بۆ چ مفادارە؟" })}
                        </div>
                        <p className="text-slate-600 dark:text-slate-300">{pick(tech.targets)}</p>
                      </div>
                      <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/50 space-y-1">
                        <div className="font-bold text-[#0B2340] dark:text-white">
                          {pick({ ar: "الآلية العلمية", en: "Scientific mechanism", ku: "میکانیزما زانستی" })}
                        </div>
                        <p className="text-slate-600 dark:text-slate-300">{pick(tech.mechanism)}</p>
                      </div>
                    </div>

                    <ol className="space-y-2 text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                      {tech.steps[language].map((s, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <span className="font-mono text-xs font-bold text-[#0E7490] dark:text-teal-400 shrink-0 mt-0.5">
                            {i + 1}.
                          </span>
                          <span>{s}</span>
                        </li>
                      ))}
                    </ol>

                    <p className="text-[11px] text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800">
                      <strong className="text-slate-700 dark:text-slate-300">{t.common.references}:</strong>{" "}
                      {tech.reference}
                    </p>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>

      {/* Private Reflection Journal & Eisenhower Matrix */}
      <div className="grid lg:grid-cols-12 gap-6">
        <section className="lg:col-span-6 p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#0D1830] border border-slate-200 dark:border-slate-800 space-y-4">
          <div>
            <h2 className="text-lg font-bold text-[#0B2340] dark:text-white">
              {pick({ ar: "مفكرة التأمل الانفعالي", en: "Emotional Reflection Journal", ku: "دەفتەرا هەست و هزران" })}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {pick({ ar: "تُحفظ محلياً في متصفحك فقط.", en: "Saved privately in your browser only.", ku: "ب تنێ ل سەر ئامیرێ تە دهێتە پاراستن." })}
            </p>
          </div>
          <textarea
            rows={3}
            value={journalText}
            onChange={(e) => setJournalText(e.target.value)}
            placeholder={pick({
              ar: "اكتب ما يشغل بالك أو 3 أشياء تشعر بالامتنان لها اليوم...",
              en: "Write what is on your mind, or 3 small things you appreciate today...",
              ku: "تشتێ د دلێ تە دا بنڤیسە، یان ٣ تشتێن تۆ سوپاسدارێ وان ی...",
            })}
            className="w-full rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 p-3 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#0E7490]"
          />
          <button
            onClick={saveEntry}
            className="px-5 py-2 rounded-xl bg-[#0B2340] dark:bg-[#0E7490] text-white text-sm font-semibold cursor-pointer"
          >
            {t.common.save}
          </button>

          {entries.length > 0 && (
            <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-2 max-h-36 overflow-y-auto">
              {entries.map((e) => (
                <div key={e.id} className="text-xs sm:text-sm border-b border-slate-100 dark:border-slate-800/60 pb-2 last:border-0">
                  <span className="text-[11px] font-mono text-slate-400">{e.date}</span>
                  <p className="text-slate-700 dark:text-slate-300 mt-0.5">{e.text}</p>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="lg:col-span-6 space-y-3">
          <h2 className="text-lg font-bold text-[#0B2340] dark:text-white">
            {pick({ ar: "مصفوفة أيزنهاور لترتيب الأولويات", en: "Eisenhower Prioritization Matrix", ku: "خشتێ ئایزنهۆر بۆ ڕێکخستنا کاران" })}
          </h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {matrix.map((m, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-white dark:bg-[#0D1830] border border-slate-200 dark:border-slate-800 space-y-1"
              >
                <div className="text-xs font-mono text-[#0E7490] dark:text-teal-400">
                  0{idx + 1}
                </div>
                <div className="font-bold text-sm text-[#0B2340] dark:text-white">{pick(m.title)}</div>
                <div className="text-xs text-slate-600 dark:text-slate-300">{pick(m.action)}</div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

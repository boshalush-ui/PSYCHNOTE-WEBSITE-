import { useMemo, useState } from "react";
import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  Phone,
  RotateCcw,
  Save,
  ShieldCheck,
} from "lucide-react";
import { toast } from "sonner";
import { useApp } from "../contexts/LanguageContext";
import { CLINICAL_SCALES, ScaleId, ScaleTone } from "../data/scalesData";
import clinicalScalesImg from "../assets/images/editorial_clinical_scales_1798857795781.jpg";

const SCALE_HISTORY_KEY = "psychnote_clinical_scale_history_v2";

interface SavedScaleResult {
  id: string;
  scaleId: ScaleId;
  code: string;
  displayScore: number;
  maxScore: number;
  unit: string;
  bandLabel: string;
  date: string;
}

function loadHistory(): SavedScaleResult[] {
  try {
    const raw = localStorage.getItem(SCALE_HISTORY_KEY);
    return raw ? (JSON.parse(raw) as SavedScaleResult[]) : [];
  } catch {
    return [];
  }
}

function getToneClasses(tone: ScaleTone) {
  if (tone === "positive") {
    return {
      bar: "bg-teal-600",
      badge: "bg-teal-50 dark:bg-teal-950/40 text-teal-800 dark:text-teal-300 border-teal-200 dark:border-teal-800",
      text: "text-teal-700 dark:text-teal-300",
    };
  }
  if (tone === "low") {
    return {
      bar: "bg-teal-500",
      badge: "bg-teal-50 dark:bg-teal-950/40 text-teal-800 dark:text-teal-300 border-teal-200 dark:border-teal-800",
      text: "text-teal-700 dark:text-teal-300",
    };
  }
  if (tone === "mild") {
    return {
      bar: "bg-sky-600",
      badge: "bg-sky-50 dark:bg-sky-950/40 text-sky-800 dark:text-sky-300 border-sky-200 dark:border-sky-800",
      text: "text-sky-700 dark:text-sky-300",
    };
  }
  if (tone === "moderate") {
    return {
      bar: "bg-amber-500",
      badge: "bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border-amber-200 dark:border-amber-800",
      text: "text-amber-700 dark:text-amber-300",
    };
  }
  return {
    bar: "bg-rose-600",
    badge: "bg-rose-50 dark:bg-rose-950/40 text-rose-800 dark:text-rose-300 border-rose-200 dark:border-rose-800",
    text: "text-rose-700 dark:text-rose-300",
  };
}

export function Assessment() {
  const { pick, t, language } = useApp();
  const [selectedId, setSelectedId] = useState<ScaleId>("gad7");
  const [answersMap, setAnswersMap] = useState<Record<string, (number | null)[]>>({});
  const [history, setHistory] = useState<SavedScaleResult[]>(loadHistory);
  const [showFormula, setShowFormula] = useState(false);

  const scale = useMemo(
    () => CLINICAL_SCALES.find((s) => s.id === selectedId) || CLINICAL_SCALES[0],
    [selectedId]
  );

  const answers: (number | null)[] = useMemo(() => {
    const existing = answersMap[scale.id];
    if (existing && existing.length === scale.items.length) return existing;
    return Array(scale.items.length).fill(null);
  }, [answersMap, scale]);

  // Real-time exact calculation updates instantly on every single answer click!
  const live = useMemo(() => scale.compute(answers), [scale, answers]);
  const tone = getToneClasses(live.band.tone);

  const setAnswer = (index: number, value: number) => {
    setAnswersMap((prev) => {
      const current = prev[scale.id]
        ? [...prev[scale.id]]
        : Array(scale.items.length).fill(null);
      current[index] = value;
      return { ...prev, [scale.id]: current };
    });
  };

  const resetScale = () => {
    setAnswersMap((prev) => ({
      ...prev,
      [scale.id]: Array(scale.items.length).fill(null),
    }));
  };

  const saveResult = () => {
    if (!live.isComplete) {
      toast.error(
        pick({
          ar: `أجب عن جميع البنود أولاً (${live.answeredCount}/${live.totalItems}).`,
          en: `Please answer all items first (${live.answeredCount}/${live.totalItems}).`,
          ku: `هەمی پرسیاران بەرسڤ بدە (${live.answeredCount}/${live.totalItems}).`,
        })
      );
      return;
    }
    const entry: SavedScaleResult = {
      id: `${scale.id}_${Date.now()}`,
      scaleId: scale.id,
      code: scale.code,
      displayScore: live.displayScore,
      maxScore: scale.maxScore,
      unit: scale.unit || "",
      bandLabel: pick(live.band.label),
      date: new Date().toLocaleDateString(language === "en" ? "en-US" : "ar-IQ"),
    };
    const next = [entry, ...history].slice(0, 20);
    setHistory(next);
    try {
      localStorage.setItem(SCALE_HISTORY_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
    toast.success(
      pick({
        ar: "تم حفظ نتيجة المقياس محلياً على جهازك.",
        en: "Screening result saved privately on this device.",
        ku: "ئەنجام ل سەر ئامیرێ تە هاتە پاشکەفتن.",
      })
    );
  };

  const clearHistory = () => {
    setHistory([]);
    try {
      localStorage.removeItem(SCALE_HISTORY_KEY);
    } catch {
      // ignore
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-3.5 sm:px-6 py-6 sm:py-10 space-y-6 sm:space-y-8 animate-fade-in">
      {/* Header */}
      <section className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-[#061121] text-white border border-slate-200/20 dark:border-slate-800 p-6 sm:p-10">
        <img
          src={clinicalScalesImg}
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#061121]/95 via-[#061121]/80 to-[#061121]/50 rtl:bg-gradient-to-l"
        />
        <div className="relative z-10 max-w-3xl space-y-2.5">
          <div className="text-xs font-semibold tracking-wide text-teal-300">
            GAD-7 · PHQ-9 · PSS-10 · ISI-7 · WHO-5 · PC-PTSD-5 · ASRS-6 · RSES-10
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold leading-tight tracking-tight">
            {pick({
              ar: "مقاييس الاضطرابات والفحص الذاتي المباشر",
              en: "Validated Disorder Scales (Live Scoring)",
              ku: "پیڤەرێن تێکچوونان و هەلسەنگاندنا ڕاستەوخۆ",
            })}
          </h1>
          <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
            {pick({
              ar: "8 مقاييس علمية معتمدة تحسب النتيجة بنفس اللحظة وفق المعادلات الأصلية الدقيقة (بما فيها البنود العكسية والعتبات الرسمية).",
              en: "8 standardized screening instruments with instant, real-time calculation following published scoring rules (including reverse-scored items and clinical cutoffs).",
              ku: "٨ پیڤەرێن زانستی یێن باوەرپێکری کو ئەنجامی د هەمان چرکێ دا ل سەر بنەمایێ هاوکێشێن دروست دهژمێرن.",
            })}
          </p>
        </div>
      </section>

      {/* Disclaimer */}
      <div className="p-4 rounded-xl bg-amber-50/80 dark:bg-amber-950/25 border border-amber-200 dark:border-amber-900/60 flex items-start gap-3 text-xs sm:text-sm text-amber-900 dark:text-amber-200 leading-relaxed">
        <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-amber-600 dark:text-amber-400" />
        <span>
          {pick({
            ar: "إخلاء مسؤولية مهم: هذه المقاييس لأغراض التوعية والفحص الأولي فقط وليست تشخيصاً طبياً. التشخيص الدقيق يتم حصرياً لدى الطبيب أو الأخصائي النفسي المؤهل.",
            en: "Important disclaimer: These instruments support educational screening only and never replace a clinical diagnosis by a licensed specialist.",
            ku: "تێبینیا گرنگ: ئەڤ پیڤەرە ب تنێ بۆ هۆشیاری و پشکنینا دەستپێکی نە و نە دەستنیشانکرنا پزیشکی نە.",
          })}
        </span>
      </div>

      {/* Scale Selector Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-3">
        {CLINICAL_SCALES.map((s) => {
          const active = s.id === scale.id;
          return (
            <button
              key={s.id}
              onClick={() => setSelectedId(s.id)}
              className={`text-start p-3 sm:p-4 rounded-xl border transition-colors cursor-pointer ${
                active
                  ? "bg-[#0B2340] dark:bg-[#0E7490] border-transparent text-white shadow-xs"
                  : "bg-white dark:bg-[#0D1830] border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 hover:border-[#0E7490]"
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className={`font-mono text-xs font-bold ${active ? "text-teal-300 dark:text-teal-100" : "text-[#0E7490] dark:text-teal-400"}`}>
                  {s.code}
                </span>
                <span className={`text-[11px] truncate ${active ? "text-slate-200" : "text-slate-500 dark:text-slate-400"}`}>
                  {pick(s.category)}
                </span>
              </div>
              <div className="text-xs sm:text-sm font-semibold leading-snug line-clamp-2">
                {pick(s.title).replace(/\s*\([^)]*\)\s*$/, "")}
              </div>
            </button>
          );
        })}
      </div>

      {/* Main Split: Questions + Instant Sticky Live Result */}
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Questions Column */}
        <section className="lg:col-span-8 p-4 sm:p-6 rounded-2xl bg-white dark:bg-[#0D1830] border border-slate-200 dark:border-slate-800 space-y-6 min-w-0">
          <div className="border-b border-slate-100 dark:border-slate-800 pb-4 space-y-1.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs font-bold text-[#0E7490] dark:text-teal-400">
                {scale.code} · {pick(scale.timeframe)}
              </span>
              <span className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                {live.answeredCount} / {live.totalItems}
              </span>
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-[#0B2340] dark:text-white">
              {pick(scale.title)}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {pick(scale.description)}
            </p>
          </div>

          <div className="space-y-5">
            {scale.items.map((item, idx) => {
              const current = answers[idx];
              return (
                <div
                  key={`${scale.id}_${idx}`}
                  className="space-y-2.5 pb-5 border-b border-slate-100 dark:border-slate-800 last:border-0 last:pb-0"
                >
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-sm font-semibold text-slate-900 dark:text-white leading-relaxed">
                      <span className="font-mono text-[#0E7490] dark:text-teal-400 me-2">
                        {idx + 1}.
                      </span>
                      {pick(item.text)}
                    </p>
                    {current !== null && (
                      <CheckCircle2 className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0 mt-1" />
                    )}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {scale.options.map((opt) => {
                      const selected = current === opt.value;
                      return (
                        <button
                          key={opt.value}
                          onClick={() => setAnswer(idx, opt.value)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
                            selected
                              ? "bg-[#0B2340] dark:bg-[#0E7490] text-white border-transparent"
                              : "bg-slate-50 dark:bg-slate-900/60 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-[#0E7490]"
                          }`}
                        >
                          <span>{pick(opt.label)}</span>
                          <span className={`font-mono text-[10px] tabular-nums ${selected ? "text-teal-200" : "text-slate-400"}`}>
                            ({opt.value})
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Live Real-Time Calculation Panel */}
        <aside className="lg:col-span-4 lg:sticky lg:top-20 space-y-4">
          <div className="p-5 rounded-2xl bg-white dark:bg-[#0D1830] border border-slate-200 dark:border-slate-800 space-y-4 shadow-xs">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-[#0E7490] dark:text-teal-400 inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4" />
                {pick({
                  ar: "الحساب الفوري المباشر",
                  en: "Live Instant Score",
                  ku: "هژمارتنا ڕاستەوخۆ",
                })}
              </span>
              <span className="font-mono text-xs text-slate-500 tabular-nums">
                {live.answeredCount}/{live.totalItems}
              </span>
            </div>

            {/* Big live score readout */}
            <div className="flex items-baseline justify-between gap-2 pt-1">
              <div className="font-mono tabular-nums">
                <span className="text-4xl font-extrabold text-[#0B2340] dark:text-white">
                  {live.displayScore}
                  {scale.unit || ""}
                </span>
                <span className="text-sm text-slate-500 dark:text-slate-400 ms-1.5">
                  / {scale.maxScore}
                  {scale.unit || ""}
                </span>
              </div>
              <span className="text-xs font-mono text-slate-500 tabular-nums">
                {live.percentage}%
              </span>
            </div>

            {/* Progress / Severity bar */}
            <div className="w-full h-2.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
              <div
                className={`h-full transition-all duration-300 ${tone.bar}`}
                style={{ width: `${live.answeredCount === 0 ? 0 : live.percentage}%` }}
              />
            </div>

            {live.answeredCount === 0 ? (
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                {pick({
                  ar: "ابدأ باختيار إجابة لأي بند ليتم حساب درجتك وتصنيفك لحظياً أثناء الإجابة.",
                  en: "Select an answer for any item to see your exact score and severity band update instantly.",
                  ku: "بەرسڤا هەر پرسیارەکێ بدە دا ئەنجام د هەمان چرکێ دا دیار ببیت.",
                })}
              </p>
            ) : (
              <div className={`p-3.5 rounded-xl border text-xs space-y-1.5 ${tone.badge}`}>
                <div className="font-bold text-sm">{pick(live.band.label)}</div>
                <p className="leading-relaxed opacity-90">{pick(live.band.interpretation)}</p>
                <p className="leading-relaxed font-medium pt-1 border-t border-current/15">
                  {pick(live.band.action)}
                </p>
              </div>
            )}

            {!live.isComplete && live.answeredCount > 0 && (
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                {pick({
                  ar: `النتيجة الحالية مبدئية — متبقّي ${live.totalItems - live.answeredCount} بند لإتمام الحساب النهائي.`,
                  en: `Provisional score — ${live.totalItems - live.answeredCount} item(s) left for final calculation.`,
                  ku: `ئەنجامێ دەمکی — ${live.totalItems - live.answeredCount} پرسیار ماینە.`,
                })}
              </p>
            )}

            {/* Safety Alert for PHQ-9 item 9 */}
            {live.safetyTriggered && scale.safetyMessage && (
              <div className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-300 dark:border-rose-800 space-y-2 text-xs text-rose-900 dark:text-rose-200">
                <div className="font-bold flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  {pick({ ar: "تنبيه أمان فوري", en: "Immediate Safety Notice", ku: "ئاگەهداریا سلامەتیێ" })}
                </div>
                <p className="leading-relaxed">{pick(scale.safetyMessage)}</p>
                <a
                  href="tel:80025050"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-700 hover:bg-rose-600 text-white font-bold"
                  dir="ltr"
                >
                  <Phone className="w-3.5 h-3.5" />
                  80025050
                </a>
              </div>
            )}

            {/* Actions */}
            <div className="flex items-center gap-2 pt-1">
              <button
                onClick={saveResult}
                className="flex-1 py-2.5 px-4 rounded-xl bg-[#0B2340] dark:bg-[#0E7490] hover:bg-[#103057] dark:hover:bg-teal-600 text-white text-xs sm:text-sm font-semibold transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Save className="w-4 h-4" />
                {t.common.save}
              </button>
              <button
                onClick={resetScale}
                className="py-2.5 px-3 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-medium inline-flex items-center justify-center gap-1 cursor-pointer"
                title={t.common.reset}
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>

            {/* Scoring Formula Transparency */}
            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2 text-[11px] text-slate-500 dark:text-slate-400">
              <button
                onClick={() => setShowFormula((v) => !v)}
                className="font-semibold text-[#0E7490] dark:text-teal-400 hover:underline cursor-pointer"
              >
                {showFormula
                  ? pick({ ar: "إخفاء تفاصيل الحساب", en: "Hide scoring breakdown", ku: "شارتنا هویرکاریان" })
                  : pick({ ar: "عرض طريقة الحساب الدقيقة", en: "Show exact scoring breakdown", ku: "نیشاندانا ڕێکا هژمارتنێ" })}
              </button>
              {showFormula && (
                <div className="space-y-1.5 bg-slate-50 dark:bg-slate-900/60 p-3 rounded-lg">
                  <p className="font-medium text-slate-700 dark:text-slate-200">
                    {pick(scale.scoringMethod)}
                  </p>
                  {live.breakdown.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 font-mono tabular-nums pt-1">
                      {live.breakdown.map((b) => (
                        <span
                          key={b.index}
                          className="px-1.5 py-0.5 rounded bg-white dark:bg-[#0D1830] border border-slate-200 dark:border-slate-700 text-[10px]"
                        >
                          Q{b.index + 1}:{b.raw}
                          {b.reversed ? `→${b.effective}` : ""}
                          {b.matchedThreshold !== undefined
                            ? b.matchedThreshold
                              ? "✓"
                              : "·"
                            : ""}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              )}
              <p className="leading-relaxed">
                <strong className="text-slate-700 dark:text-slate-300">
                  {t.common.references}:
                </strong>{" "}
                {scale.reference}
              </p>
            </div>
          </div>

          {/* Severity Bands Reference */}
          <div className="p-4 rounded-2xl bg-slate-100/70 dark:bg-[#0D1830]/60 border border-slate-200/80 dark:border-slate-800 space-y-2">
            <h3 className="text-xs font-bold text-[#0B2340] dark:text-white">
              {pick({ ar: "نطاقات التفسير الرسمية", en: "Official Score Bands", ku: "سنۆرێن فەرمی یێن نمران" })}
            </h3>
            <ul className="space-y-1 text-[11px] text-slate-600 dark:text-slate-300">
              {scale.bands.map((b, i) => (
                <li key={i} className="flex items-center justify-between gap-2">
                  <span>{pick(b.label)}</span>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>

      {/* Saved History */}
      {history.length > 0 && (
        <section className="space-y-2.5 pt-2">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-[#0B2340] dark:text-white">
              {pick({
                ar: "سجل نتائج المقاييس المحفوظة على جهازك",
                en: "Saved Screening History (Local Only)",
                ku: "تۆمارا ئەنجامێن پاشکەفتی ل سەر ئامیرێ تە",
              })}
            </h3>
            <button
              onClick={clearHistory}
              className="text-xs text-slate-500 hover:text-rose-600 cursor-pointer"
            >
              {pick({ ar: "مسح السجل", en: "Clear history", ku: "ژێبرنا تۆمارێ" })}
            </button>
          </div>
          <div className="divide-y divide-slate-200 dark:divide-slate-800 rounded-2xl bg-white dark:bg-[#0D1830] border border-slate-200 dark:border-slate-800 px-4">
            {history.slice(0, 8).map((item) => (
              <div
                key={item.id}
                className="py-3 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="font-mono text-xs font-bold text-[#0E7490] dark:text-teal-400 shrink-0">
                    {item.code}
                  </span>
                  <span className="text-slate-700 dark:text-slate-200 truncate">
                    {item.bandLabel}
                  </span>
                </div>
                <div className="flex items-center gap-3 font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400 shrink-0">
                  <strong className="text-[#0B2340] dark:text-white">
                    {item.displayScore}
                    {item.unit}/{item.maxScore}
                    {item.unit}
                  </strong>
                  <span>{item.date}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

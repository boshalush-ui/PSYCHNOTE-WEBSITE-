import { useEffect, useRef, useState } from "react";
import { FlaskConical, RotateCcw } from "lucide-react";
import { useApp } from "../contexts/LanguageContext";

type LabId = "reaction" | "stroop" | "memory" | "attention";

export function ExperimentLab() {
  const { pick, t } = useApp();
  const [activeLab, setActiveLab] = useState<LabId>("reaction");

  const labs: { id: LabId; title: { ar: string; en: string; ku: string }; subtitle: { ar: string; en: string; ku: string } }[] = [
    { id: "reaction", title: { ar: "زمن الاستجابة", en: "Reaction Time", ku: "دەمێ بەرسڤدانێ" }, subtitle: { ar: "سرعة معالجة الإشارة البصرية", en: "Visual processing latency (ms)", ku: "لەزاتیا بەرسڤدانا دیتنێ" } },
    { id: "stroop", title: { ar: "تأثير ستروب", en: "Stroop Effect", ku: "کارتێکرنا سترۆپ" }, subtitle: { ar: "التداخل بين القراءة وإدراك اللون", en: "Word vs. color interference", ku: "تێکچوونا د ناڤبەرا خواندن و ڕەنگی دا" } },
    { id: "memory", title: { ar: "الذاكرة العاملة", en: "Digit Span Memory", ku: "بیرا کارکەر" }, subtitle: { ar: "تذكر تسلسل الأرقام القصير", en: "Short-term sequence retention", ku: "بیرئینانا رێزبەندیا ژماران" } },
    { id: "attention", title: { ar: "الانتباه الانتقائي", en: "Selective Attention", ku: "سەرنجا هەلبژارتی" }, subtitle: { ar: "اكتشاف الهدف وسط المشتتات", en: "Visual search under distraction", ku: "دیتنا ئارمانجێ د ناڤ تێکەلیێ دا" } },
  ];

  return (
    <div className="max-w-6xl mx-auto px-3.5 sm:px-6 py-6 sm:py-10 space-y-6 sm:space-y-8 animate-fade-in">
      <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white flex items-center gap-2.5">
          <FlaskConical className="w-6 h-6 sm:w-7 sm:h-7 text-teal-600 dark:text-teal-400 shrink-0" />
          <span>{t.sections.experiments}</span>
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
          {pick({
            ar: "تجارب نفسية تعليمية تفاعلية تقيس الأداء اللحظي وتشرح المبدأ العلمي خلفه.",
            en: "Interactive psychology experiments demonstrating classic cognitive effects with live results.",
            ku: "ئەزموونێن دەروونی یێن کارلێکەر بۆ دیتنا پرەنسیپێن زانستی ب چاڤێن خۆ.",
          })}
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {labs.map((lab) => (
          <button
            key={lab.id}
            onClick={() => setActiveLab(lab.id)}
            className={`text-start p-4 rounded-xl border transition-colors cursor-pointer ${
              activeLab === lab.id
                ? "bg-teal-50 dark:bg-teal-900/30 border-teal-500 text-slate-900 dark:text-white"
                : "bg-white dark:bg-[#0C1530] border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300"
            }`}
          >
            <div className="font-bold text-sm">{pick(lab.title)}</div>
            <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              {pick(lab.subtitle)}
            </div>
          </button>
        ))}
      </div>

      <div className="p-4 sm:p-8 rounded-2xl bg-white dark:bg-[#0C1530] border border-slate-200 dark:border-slate-800">
        {activeLab === "reaction" && <ReactionExperiment />}
        {activeLab === "stroop" && <StroopExperiment />}
        {activeLab === "memory" && <MemoryExperiment />}
        {activeLab === "attention" && <AttentionExperiment />}
      </div>
    </div>
  );
}

function ReactionExperiment() {
  const { pick, t } = useApp();
  const [phase, setPhase] = useState<"idle" | "waiting" | "ready" | "early">("idle");
  const [times, setTimes] = useState<number[]>([]);
  const startTimeRef = useRef<number>(0);
  const timerRef = useRef<number | null>(null);

  useEffect(() => () => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
  }, []);

  const begin = () => {
    setPhase("waiting");
    const delay = 1400 + Math.random() * 2200;
    timerRef.current = window.setTimeout(() => {
      startTimeRef.current = performance.now();
      setPhase("ready");
    }, delay);
  };

  const handleTap = () => {
    if (phase === "waiting") {
      if (timerRef.current) window.clearTimeout(timerRef.current);
      setPhase("early");
    } else if (phase === "ready") {
      const ms = Math.round(performance.now() - startTimeRef.current);
      setTimes((prev) => [ms, ...prev].slice(0, 5));
      setPhase("idle");
    }
  };

  const avg = times.length ? Math.round(times.reduce((a, b) => a + b, 0) / times.length) : null;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">
          {pick({ ar: "تجربة زمن الاستجابة البصرية", en: "Visual Reaction Time Test", ku: "ئەزموونا دەمێ بەرسڤدانا دیتنێ" })}
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
          {pick({
            ar: "اضغط 'بدء'، وانتظر حتى يتحول المربع إلى اللون الفيروزي ثم انقر بأسرع ما يمكن.",
            en: "Click Start, wait for the panel to turn turquoise, then click as quickly as possible.",
            ku: "ل سەر دەستپێکردن کلیک بکە، چاڤەرێ بە هەتا ڕەنگێ پیروزەیی دهێت و بلەز کلیک بکە.",
          })}
        </p>
      </div>

      <button
        onClick={phase === "idle" || phase === "early" ? begin : handleTap}
        className={`w-full h-48 rounded-2xl text-white font-bold text-xl transition-colors cursor-pointer flex flex-col items-center justify-center gap-2 ${
          phase === "ready"
            ? "bg-teal-500 text-slate-950"
            : phase === "waiting"
            ? "bg-indigo-900"
            : phase === "early"
            ? "bg-rose-700"
            : "bg-[#0F172A] hover:bg-slate-800"
        }`}
      >
        {phase === "idle" && pick({ ar: "اضغط للبدء", en: "Click to Start", ku: "کلیک بکە بۆ دەستپێکرنێ" })}
        {phase === "waiting" && pick({ ar: "انتظر تغير اللون...", en: "Wait for turquoise...", ku: "چاڤەرێی ڕەنگێ پیروزەیی بە..." })}
        {phase === "ready" && pick({ ar: "اضغط الآن!", en: "CLICK NOW!", ku: "نوکە کلیک بکە!" })}
        {phase === "early" && pick({ ar: "مبكر جداً — اضغط للمحاولة مجدداً", en: "Too soon — click to retry", ku: "زوی بوو — دیسان هەول بدە" })}
      </button>

      <div className="flex flex-wrap items-center justify-between gap-4 text-sm">
        <div className="flex items-center gap-4">
          <span className="font-mono tabular-nums text-slate-700 dark:text-slate-200">
            {pick({ ar: "المتوسط", en: "Average", ku: "ناڤنجی" })}:{" "}
            <strong className="text-teal-600 dark:text-teal-400">
              {avg !== null ? `${avg} ms` : "—"}
            </strong>
          </span>
          <span className="text-xs font-mono tabular-nums text-slate-500">
            {times.map((ms) => `${ms}ms`).join(" · ")}
          </span>
        </div>
        <button
          onClick={() => setTimes([])}
          className="text-xs text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 inline-flex items-center gap-1 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          {t.common.reset}
        </button>
      </div>

      <p className="text-xs text-slate-500 dark:text-slate-400 pt-3 border-t border-slate-200 dark:border-slate-800 leading-relaxed">
        {pick({
          ar: "التفسير العلمي: يعكس زمن الاستجابة البسيط سرعة انتقال الإشارة من شبكية العين إلى القشرة البصرية ثم القشرة الحركية. يتراوح المعدل الشائع للبالغين بين 200 و300 مللي ثانية، ويتأثر بالنوم واليقظة. المرجع: Donders (1868).",
          en: "Scientific explanation: Simple reaction time reflects retinal-to-motor neural transmission (~200–300 ms typical). Fatigue and arousal measurably shift latency. Ref: Donders (1868).",
          ku: "شیکارکرنا زانستی: ئەڤە لەزاتیا گوهۆڕینا ئاماژەیان ژ چاڤی بۆ مێشک و لڤینێ نیشان ددەت (ب شێوەکێ ئاسایی ٢٠٠–٣٠٠ ms).",
        })}
      </p>
    </div>
  );
}

const STROOP_COLORS = [
  { id: "red", hex: "#EF4444", label: { ar: "أحمر", en: "RED", ku: "سور" } },
  { id: "blue", hex: "#3B82F6", label: { ar: "أزرق", en: "BLUE", ku: "شین" } },
  { id: "green", hex: "#10B981", label: { ar: "أخضر", en: "GREEN", ku: "کەسک" } },
  { id: "amber", hex: "#F59E0B", label: { ar: "أصفر", en: "YELLOW", ku: "زەر" } },
];

function StroopExperiment() {
  const { pick } = useApp();
  const [wordIdx, setWordIdx] = useState(0);
  const [inkIdx, setInkIdx] = useState(2);
  const [correct, setCorrect] = useState(0);
  const [total, setTotal] = useState(0);

  const nextTrial = () => {
    setWordIdx(Math.floor(Math.random() * STROOP_COLORS.length));
    setInkIdx(Math.floor(Math.random() * STROOP_COLORS.length));
  };

  const choose = (colorId: string) => {
    setTotal((t) => t + 1);
    if (colorId === STROOP_COLORS[inkIdx].id) setCorrect((c) => c + 1);
    nextTrial();
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">
          {pick({ ar: "اختبار تأثير ستروب (Stroop Effect)", en: "Stroop Color-Word Interference", ku: "تاقیکرنا سترۆپ" })}
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
          {pick({
            ar: "اختر لون الخط الفعلي الذي كُتبت به الكلمة، وتجاهل معنى الكلمة نفسها!",
            en: "Select the ink color of the displayed word — ignore what the word says!",
            ku: "ڕەنگێ نڤیسینێ هەلبژێرە و گرنگیێ ب واتایا پەیڤێ نەدە!",
          })}
        </p>
      </div>

      <div className="h-32 sm:h-40 rounded-2xl bg-slate-950 flex items-center justify-center px-3">
        <span
          className="text-3xl sm:text-5xl font-extrabold tracking-wide select-none text-center"
          style={{ color: STROOP_COLORS[inkIdx].hex }}
        >
          {pick(STROOP_COLORS[wordIdx].label)}
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {STROOP_COLORS.map((c) => (
          <button
            key={c.id}
            onClick={() => choose(c.id)}
            className="py-3 rounded-xl border border-slate-200 dark:border-slate-700 font-bold text-sm hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            {pick(c.label)}
          </button>
        ))}
      </div>

      <div className="text-sm font-mono tabular-nums text-slate-600 dark:text-slate-300">
        {pick({ ar: "الدقة", en: "Accuracy", ku: "دروستی" })}:{" "}
        <strong className="text-teal-600 dark:text-teal-400">
          {correct}/{total}
        </strong>
      </div>

      <p className="text-xs text-slate-500 dark:text-slate-400 pt-3 border-t border-slate-200 dark:border-slate-800 leading-relaxed">
        {pick({
          ar: "التفسير العلمي: لأن القراءة عملية شبه تلقائية، يتعارض المعنى مع لون الحبر مما يتطلب تحكماً تنفيذياً من القشرة الجبهية. المرجع: Stroop, J. R. (1935).",
          en: "Scientific explanation: Reading is highly automated, so incongruent words require prefrontal inhibitory control to name the ink color. Ref: Stroop (1935).",
          ku: "شیکارکرنا زانستی: ژ بەر کو خواندن کارەکێ ئۆتۆماتیکی یە، مێشک پێتڤی ب هێزا کۆنترۆلێ یە بۆ دیتنا ڕەنگێ ڕاست.",
        })}
      </p>
    </div>
  );
}

function MemoryExperiment() {
  const { pick } = useApp();
  const [level, setLevel] = useState(4);
  const [sequence, setSequence] = useState("");
  const [phase, setPhase] = useState<"idle" | "show" | "input" | "result">("idle");
  const [input, setInput] = useState("");
  const [passed, setPassed] = useState<boolean | null>(null);

  const start = (nextLen = level) => {
    const seq = Array.from({ length: nextLen }, () => Math.floor(Math.random() * 10)).join("");
    setSequence(seq);
    setInput("");
    setPassed(null);
    setPhase("show");
    window.setTimeout(() => setPhase("input"), 1400 + nextLen * 320);
  };

  const check = () => {
    const ok = input.trim() === sequence;
    setPassed(ok);
    setPhase("result");
    if (ok) setLevel((l) => Math.min(10, l + 1));
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">
          {pick({ ar: "اختبار سعة الذاكرة العاملة (Digit Span)", en: "Working Memory Digit Span", ku: "تاقیکرنا بیرا کارکەر" })}
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
          {pick({
            ar: "احفظ تسلسل الأرقام الظاهر ثم اكتبه بنفس الترتيب بعد اختفائه.",
            en: "Memorize the flashed digits, then enter them in the exact order shown.",
            ku: "رێزبەندیا ژماران د بیرا خۆ دا بهێلە و پشتی ڤەشارتنێ بنڤیسە.",
          })}
        </p>
      </div>

      <div className="p-4 sm:p-8 rounded-2xl bg-slate-100 dark:bg-slate-900 text-center space-y-4">
        {phase === "idle" && (
          <button
            onClick={() => start(level)}
            className="px-6 py-3 rounded-xl bg-teal-600 text-white font-bold cursor-pointer"
          >
            {pick({ ar: `بدء المستوى (${level} أرقام)`, en: `Start Level (${level} digits)`, ku: `دەستپێکرن (${level} ژمارە)` })}
          </button>
        )}
        {phase === "show" && (
          <div className="text-2xl sm:text-4xl font-mono font-bold tracking-[0.2em] sm:tracking-[0.3em] text-slate-900 dark:text-white tabular-nums break-all" dir="ltr">
            {sequence}
          </div>
        )}
        {phase === "input" && (
          <div className="flex flex-col sm:flex-row gap-2 justify-center max-w-sm mx-auto">
            <input
              type="text"
              inputMode="numeric"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              dir="ltr"
              placeholder="1234..."
              className="flex-1 h-11 px-4 rounded-xl bg-white dark:bg-[#0C1530] border border-slate-300 dark:border-slate-700 font-mono text-center text-lg"
            />
            <button
              onClick={check}
              className="px-5 py-2.5 rounded-xl bg-[#0F172A] dark:bg-teal-600 text-white font-bold cursor-pointer"
            >
              {pick({ ar: "تحقق", en: "Check", ku: "پشکنین" })}
            </button>
          </div>
        )}
        {phase === "result" && (
          <div className="space-y-3">
            <p className={`font-bold text-lg ${passed ? "text-teal-600" : "text-rose-600"}`}>
              {passed
                ? pick({ ar: "إجابة صحيحة! يمكنك التقدم لمستوى أصعب.", en: "Correct! Ready for a longer span.", ku: "ڕاستە! ئامادەی بۆ ئاستێ پتر." })
                : pick({ ar: `التسلسل الصحيح كان: ${sequence}`, en: `Correct sequence was: ${sequence}`, ku: `رێزبەندیا ڕاست ئەڤە بوو: ${sequence}` })}
            </p>
            <button
              onClick={() => start(passed ? level : 4)}
              className="px-5 py-2 rounded-xl bg-teal-600 text-white font-semibold cursor-pointer"
            >
              {passed
                ? pick({ ar: "المستوى التالي", en: "Next Level", ku: "ئاستێ دی" })
                : pick({ ar: "إعادة المحاولة", en: "Try Again", ku: "دیسان هەول بدە" })}
            </button>
          </div>
        )}
      </div>

      <p className="text-xs text-slate-500 dark:text-slate-400 pt-3 border-t border-slate-200 dark:border-slate-800 leading-relaxed">
        {pick({
          ar: "التفسير العلمي: تحتفظ الذاكرة العاملة لدى أغلب البالغين بنحو 5 إلى 9 عناصر (أو 4 مجموعات معرفية). المرجع: Miller (1956); Cowan (2001).",
          en: "Scientific explanation: Working memory typically holds roughly 4 chunks (5–9 raw items) without rehearsal strategies. Ref: Miller (1956); Cowan (2001).",
          ku: "شیکارکرنا زانستی: بیرا کارکەر یا مرۆڤی ب شێوەکێ ئاسایی ٥ هەتا ٩ ژماران بۆ دەمەکێ کورت دپارێزیت.",
        })}
      </p>
    </div>
  );
}

function AttentionExperiment() {
  const { pick } = useApp();
  const [targetIdx, setTargetIdx] = useState(() => Math.floor(Math.random() * 20));
  const [startMs, setStartMs] = useState(() => performance.now());
  const [lastDuration, setLastDuration] = useState<number | null>(null);

  const handlePick = (idx: number) => {
    if (idx === targetIdx) {
      setLastDuration(Math.round(performance.now() - startMs));
      setTargetIdx(Math.floor(Math.random() * 20));
      setStartMs(performance.now());
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">
          {pick({ ar: "اختبار الانتباه الانتقائي والبحث البصري", en: "Selective Attention Visual Search", ku: "تاقیکرنا سەرنجا هەلبژارتی" })}
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
          {pick({
            ar: "ابحث عن الرمز المختلف (◆) بين المشتتات (●) وانقر عليه بأسرع ما يمكن.",
            en: "Find the distinct diamond target (◆) hidden among circles (●) as quickly as possible.",
            ku: "نیشانا جودا (◆) د ناڤ بازنەیان (●) دا بدۆزە و بلەز کلیک ل سەر بکە.",
          })}
        </p>
      </div>

      <div className="grid grid-cols-5 gap-1.5 sm:gap-2.5 max-w-md mx-auto">
        {Array.from({ length: 20 }, (_, i) => (
          <button
            key={i}
            onClick={() => handlePick(i)}
            className="h-12 sm:h-14 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-teal-100 dark:hover:bg-teal-900/40 text-xl sm:text-2xl font-bold text-slate-700 dark:text-slate-200 cursor-pointer transition-colors"
          >
            {i === targetIdx ? "◆" : "●"}
          </button>
        ))}
      </div>

      <div className="text-center font-mono tabular-nums text-sm text-slate-600 dark:text-slate-300">
        {pick({ ar: "آخر زمن اكتشاف", en: "Last detection time", ku: "دەمێ دوماهیکێ یێ دیتنێ" })}:{" "}
        <strong className="text-teal-600 dark:text-teal-400">
          {lastDuration !== null ? `${lastDuration} ms` : "—"}
        </strong>
      </div>
    </div>
  );
}

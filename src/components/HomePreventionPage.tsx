import { useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Circle,
  Home,
  Phone,
  RotateCcw,
  ShieldCheck,
} from "lucide-react";
import { useApp } from "../contexts/LanguageContext";
import {
  DAILY_HOME_HABITS,
  HOME_PREVENTION_PILLARS,
} from "../data/homePreventionData";
import { RouteId } from "./Navbar";
import homeCalmImg from "../assets/images/editorial_home_calm_1798857795543.jpg";

const HABITS_STORAGE_KEY = "psychnote_home_prevention_daily_v1";

function getTodayKey() {
  return new Date().toISOString().split("T")[0];
}

function loadTodayChecked(): string[] {
  try {
    const raw = localStorage.getItem(HABITS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Record<string, string[]>;
    return parsed[getTodayKey()] || [];
  } catch {
    return [];
  }
}

interface HomePreventionPageProps {
  onNavigate?: (route: RouteId) => void;
}

export function HomePreventionPage({ onNavigate }: HomePreventionPageProps) {
  const { pick, language } = useApp();
  const [checkedIds, setCheckedIds] = useState<string[]>(loadTodayChecked);

  const persist = (next: string[]) => {
    setCheckedIds(next);
    try {
      const raw = localStorage.getItem(HABITS_STORAGE_KEY);
      const parsed = raw ? (JSON.parse(raw) as Record<string, string[]>) : {};
      parsed[getTodayKey()] = next;
      localStorage.setItem(HABITS_STORAGE_KEY, JSON.stringify(parsed));
    } catch {
      // ignore storage errors
    }
  };

  const toggleHabit = (id: string) => {
    const exists = checkedIds.includes(id);
    const next = exists ? checkedIds.filter((x) => x !== id) : [...checkedIds, id];
    persist(next);
  };

  const percent = Math.round((checkedIds.length / DAILY_HOME_HABITS.length) * 100);

  return (
    <div className="max-w-7xl mx-auto px-3.5 sm:px-6 py-6 sm:py-10 space-y-8 sm:space-y-10 animate-fade-in">
      {/* Header Banner */}
      <section className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-[#061121] text-white border border-slate-200/20 dark:border-slate-800 p-6 sm:p-10 lg:p-12 space-y-3">
        <img
          src={homeCalmImg}
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover opacity-45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#061121]/92 via-[#061121]/75 to-[#061121]/45 rtl:bg-gradient-to-l"
        />
        <div className="relative z-10 space-y-3 max-w-3xl">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-teal-300">
            <Home className="w-4 h-4" />
            <span>
              {pick({
                ar: "بروتوكول علمي عملي للاستخدام المنزلي اليومي",
                en: "Evidence-Based Daily Home Prevention Protocol",
                ku: "بەرنامێ زانستی بۆ خۆپاراستنا ڕۆژانە ل مالێ",
              })}
            </span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold leading-snug tracking-tight">
            {pick({
              ar: "الوقاية النفسية من المنزل",
              en: "Home Mental Health Prevention",
              ku: "خۆپاراستنا دەروونی ل مالێ",
            })}
          </h1>
          <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
            {pick({
              ar: "قبل أن تتراكم الضغوط وتتحول إلى اضطرابات مرهقة، يمكنك بناء حماية نفسية يومية داخل منزلك بالاستناد إلى 6 ركائز موثقة من منظمة الصحة العالمية والدراسات السريرية.",
              en: "Build everyday psychological resilience right from home using 6 peer-reviewed preventive pillars grounded in WHO and clinical science.",
              ku: "بەری فشار زێدە ببن و ببنە تێکچوون، دکاری د ناڤ مالا خۆ دا پاراستنەکا دەروونی یا ڕۆژانە ل سەر ٦ بنەمایێن زانستی ئاڤا بکەی.",
            })}
          </p>
        </div>
      </section>

      {/* Interactive Daily Home Prevention Tracker */}
      <section className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#0D1830] border border-slate-200 dark:border-slate-800 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-[#0B2340] dark:text-white inline-flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#0E7490] dark:text-teal-400" />
              {pick({
                ar: "متابعة عادات الوقاية المنزلية لليوم",
                en: "Today’s Home Prevention Checklist",
                ku: "لیستا خۆپاراستنا ئەڤرۆ ل مالێ",
              })}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {pick({
                ar: "تُحفظ تلقائياً على جهازك فقط دون الحاجة لحساب.",
                en: "Saved privately on your device — no account needed.",
                ku: "ب تنێ ل سەر ئامیرێ تە دهێتە پاراستن.",
              })}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-mono text-sm font-bold text-[#0E7490] dark:text-teal-400 tabular-nums">
              {checkedIds.length}/{DAILY_HOME_HABITS.length} ({percent}%)
            </span>
            {checkedIds.length > 0 && (
              <button
                onClick={() => persist([])}
                className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 hover:text-[#0B2340] dark:hover:text-white cursor-pointer"
                title={pick({ ar: "إعادة ضبط اليوم", en: "Reset today", ku: "دووبارەکرنا ئەڤرۆ" })}
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-[#0E7490] transition-all duration-300"
            style={{ width: `${percent}%` }}
          />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {DAILY_HOME_HABITS.map((habit) => {
            const done = checkedIds.includes(habit.id);
            return (
              <button
                key={habit.id}
                onClick={() => toggleHabit(habit.id)}
                className={`text-start p-3.5 rounded-xl border transition-colors flex items-start gap-2.5 cursor-pointer ${
                  done
                    ? "bg-teal-50/80 dark:bg-teal-950/35 border-[#0E7490] text-[#0B2340] dark:text-white"
                    : "bg-slate-50/70 dark:bg-slate-900/40 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-[#0E7490]"
                }`}
              >
                {done ? (
                  <CheckCircle2 className="w-4 h-4 text-[#0E7490] dark:text-teal-400 shrink-0 mt-0.5" />
                ) : (
                  <Circle className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                )}
                <span className={`text-xs sm:text-sm font-medium leading-snug ${done ? "line-through opacity-80" : ""}`}>
                  {pick(habit.label)}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 6 Evidence-Based Pillars */}
      <section className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {HOME_PREVENTION_PILLARS.map((pillar) => (
          <article
            key={pillar.id}
            className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#0D1830] border border-slate-200 dark:border-slate-800 flex flex-col justify-between gap-4"
          >
            <div className="space-y-3">
              <h3 className="text-base sm:text-lg font-bold text-[#0B2340] dark:text-white">
                {pick(pillar.title)}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {pick(pillar.summary)}
              </p>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-700 dark:text-slate-200 pt-2 border-t border-slate-100 dark:border-slate-800 leading-relaxed">
                {pillar.actions[language].map((act, idx) => (
                  <li key={idx}>• {act}</li>
                ))}
              </ul>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800">
              {pillar.evidence}
            </p>
          </article>
        ))}
      </section>

      {/* When Home Prevention Isn't Enough */}
      <section className="p-5 sm:p-6 rounded-2xl bg-rose-50/70 dark:bg-rose-950/25 border border-rose-200 dark:border-rose-900/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-rose-700 dark:text-rose-400 shrink-0 mt-0.5" />
          <div className="space-y-1 text-xs sm:text-sm text-rose-950 dark:text-rose-100">
            <h3 className="font-bold">
              {pick({
                ar: "متى لا تكفي الوقاية المنزلية وحدها؟",
                en: "When Is Home Prevention Not Enough?",
                ku: "کەنگی خۆپاراستنا مالێ ب تنێ بەس نینە؟",
              })}
            </h3>
            <p className="leading-relaxed opacity-90">
              {pick({
                ar: "إذا استمرت الأعراض لأكثر من أسبوعين، أو أعاقت النوم والدراسة، أو ظهرت أفكار إيذاء النفس، اطلب دعماً متخصصاً مباشرة.",
                en: "If distress lasts >2 weeks, disrupts sleep or study, or involves self-harm thoughts, seek professional care directly.",
                ku: "ئەگەر نیشان پتر ژ دوو حەفتیان بەردەوام بوون یان هزرێن زیان گەهاندنا ب خۆ هەبوون، سەرەدانا پسپۆری بکە.",
              })}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {onNavigate && (
            <button
              onClick={() => onNavigate("assessment")}
              className="px-4 py-2 rounded-xl bg-white dark:bg-[#0D1830] border border-rose-200 dark:border-rose-800 text-rose-900 dark:text-rose-200 text-xs font-semibold cursor-pointer"
            >
              {pick({ ar: "المقاييس الذاتية", en: "Run a Scale", ku: "پیڤەران ببینە" })}
            </button>
          )}
          <a
            href="tel:80025050"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-700 hover:bg-rose-600 text-white text-xs font-bold"
            dir="ltr"
          >
            <Phone className="w-3.5 h-3.5" />
            80025050
          </a>
        </div>
      </section>
    </div>
  );
}

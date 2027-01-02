import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { useApp } from "../contexts/LanguageContext";
import { DAILY_FACTS_TRILINGUAL } from "../data/psychologyData";
import { DailyTipBanner } from "./DailyTipBanner";

interface DailyContentProps {
  onOpenDailyTip?: () => void;
  dailyTipActive?: boolean;
}

export function DailyContent({
  onOpenDailyTip,
  dailyTipActive = false,
}: DailyContentProps) {
  const { pick, t } = useApp();
  const [filter, setFilter] = useState<"all" | "fact" | "myth" | "exercise">("all");
  const [query, setQuery] = useState("");

  const dayOfYear = Math.floor(
    (Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) /
      (1000 * 60 * 60 * 24)
  );
  const todayItem = DAILY_FACTS_TRILINGUAL[dayOfYear % DAILY_FACTS_TRILINGUAL.length];

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DAILY_FACTS_TRILINGUAL.filter((item) => {
      if (filter !== "all" && item.type !== filter) return false;
      if (!q) return true;
      return (
        pick(item.title).toLowerCase().includes(q) ||
        pick(item.content).toLowerCase().includes(q) ||
        pick(item.category).toLowerCase().includes(q)
      );
    });
  }, [filter, query, pick]);

  return (
    <div className="max-w-6xl mx-auto px-3.5 sm:px-6 py-6 sm:py-10 space-y-6 sm:space-y-8 animate-fade-in">
      <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
          {t.sections.content}
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
          {pick({
            ar: "حقائق يومية، وتصحيح مفاهيم خاطئة، وتمارين عملية مبنية على علم النفس.",
            en: "Daily scientific facts, myth corrections, and brief practical exercises.",
            ku: "ڕاستیێن ڕۆژانە، ڕاستڤەکرنا خەلەتیان، و ڕاهێنانێن کورت یێن دەروونی.",
          })}
        </p>
      </div>

      {onOpenDailyTip && (
        <DailyTipBanner
          onOpenSettings={onOpenDailyTip}
          reminderEnabled={dailyTipActive}
        />
      )}

      {/* Today's Spotlight */}
      <section className="rounded-2xl sm:rounded-3xl bg-white dark:bg-[#0B1528] border border-slate-200 dark:border-slate-800 p-5 sm:p-7 space-y-2.5">
        <div className="text-xs text-[#0E7490] dark:text-teal-400 font-semibold">
          {t.common.today} · {pick(todayItem.title)} · {pick(todayItem.category)}
        </div>
        <p className="text-base sm:text-xl font-bold leading-relaxed text-[#0B2340] dark:text-white max-w-3xl">
          {pick(todayItem.content)}
        </p>
      </section>

      {/* Filter & Search */}
      <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
        <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-1.5 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
          {(
            [
              { id: "all", label: t.common.all },
              { id: "fact", label: pick({ ar: "حقائق", en: "Facts", ku: "ڕاستی" }) },
              { id: "myth", label: pick({ ar: "خرافات", en: "Myths", ku: "ئەفسانە" }) },
              { id: "exercise", label: pick({ ar: "تمارين", en: "Exercises", ku: "ڕاهێنان" }) },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id)}
              className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium cursor-pointer ${
                filter === tab.id
                  ? "bg-white dark:bg-[#0C1530] text-slate-900 dark:text-white shadow-sm"
                  : "text-slate-600 dark:text-slate-300"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 start-3" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.common.searchPlaceholder}
            className="w-full h-10 ps-9 pe-3 rounded-xl bg-white dark:bg-[#0C1530] border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((item, idx) => (
          <article
            key={idx}
            className="p-5 rounded-xl bg-white dark:bg-[#0C1530] border border-slate-200 dark:border-slate-800 space-y-2"
          >
            <div className="text-xs text-teal-700 dark:text-teal-400 font-medium">
              {pick(item.title)} · {pick(item.category)}
            </div>
            <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
              {pick(item.content)}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}

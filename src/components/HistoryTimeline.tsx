import { useApp } from "../contexts/LanguageContext";
import { HISTORY_TIMELINE } from "../data/psychologyData";

export function HistoryTimeline() {
  const { pick, t } = useApp();

  return (
    <div className="max-w-5xl mx-auto px-3.5 sm:px-6 py-6 sm:py-10 space-y-6 sm:space-y-8 animate-fade-in">
      <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
          {t.sections.history}
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
          {pick({
            ar: "رحلة بصرية عبر أبرز المحطات والمدارس العلمية من عام 1879 حتى علم الأعصاب الحديث.",
            en: "A visual timeline from the first experimental laboratory (1879) to modern cognitive neuroscience.",
            ku: "گەشتەکا مێژوویی ل ناڤ گرنگترین قۆناغێن دەروونناسیێ ژ سالا ١٨٧٩ هەتا نها.",
          })}
        </p>
      </div>

      <ol className="relative space-y-4 sm:space-y-6 before:content-[''] before:absolute before:top-2 before:bottom-2 before:start-[14px] sm:before:start-[18px] before:w-px before:bg-slate-200 dark:before:bg-slate-800">
        {HISTORY_TIMELINE.map((ev) => (
          <li key={ev.year} className="relative ps-9 sm:ps-12">
            <span
              aria-hidden="true"
              className="absolute start-[7px] sm:start-[11px] top-2 w-3.5 h-3.5 rounded-full bg-teal-600 border-2 border-white dark:border-[#070D1F]"
            />
            <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#0C1530] border border-slate-200 dark:border-slate-800 space-y-1.5">
              <div className="flex flex-wrap items-center gap-2 text-xs text-teal-700 dark:text-teal-400 font-semibold">
                <span className="font-mono tabular-nums">{ev.year}</span>
                <span aria-hidden="true">·</span>
                <span>{pick(ev.figure)}</span>
              </div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                {pick(ev.title)}
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {pick(ev.description)}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

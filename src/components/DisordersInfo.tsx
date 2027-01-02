import { useMemo, useState } from "react";
import { ArrowRight, ClipboardCheck, Search } from "lucide-react";
import { useApp } from "../contexts/LanguageContext";
import {
  ALL_DISORDER_CATEGORIES,
  DISORDER_TO_SCALE,
  TOTAL_DISORDER_COUNT,
} from "../data/disordersMerged";
import brainLabImg from "../assets/images/editorial_brain_lab_1798857794356.jpg";

interface DisordersInfoProps {
  onOpenAssessment?: () => void;
}

export function DisordersInfo({ onOpenAssessment }: DisordersInfoProps) {
  const { pick, t, language } = useApp();
  const [catId, setCatId] = useState(ALL_DISORDER_CATEGORIES[0].id);
  const [query, setQuery] = useState("");

  const filteredResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return null;
    return ALL_DISORDER_CATEGORIES.flatMap((c) =>
      c.disorders
        .filter(
          (d) =>
            d.name.ar.toLowerCase().includes(q) ||
            d.name.en.toLowerCase().includes(q) ||
            d.name.ku.toLowerCase().includes(q) ||
            d.definition[language].toLowerCase().includes(q)
        )
        .map((d) => ({ category: c, disorder: d }))
    );
  }, [query, language]);

  const category =
    ALL_DISORDER_CATEGORIES.find((c) => c.id === catId) ||
    ALL_DISORDER_CATEGORIES[0];
  const [disorderId, setDisorderId] = useState(category.disorders[0].id);

  const allFlat = useMemo(
    () =>
      ALL_DISORDER_CATEGORIES.flatMap((c) =>
        c.disorders.map((d) => ({ category: c, disorder: d }))
      ),
    []
  );

  const selectedEntry = filteredResults
    ? filteredResults.find((x) => x.disorder.id === disorderId) ||
      filteredResults[0]
    : allFlat.find(
        (x) => x.category.id === category.id && x.disorder.id === disorderId
      ) || { category, disorder: category.disorders[0] };

  const activeCategory = selectedEntry?.category || category;
  const activeDisorder = selectedEntry?.disorder || category.disorders[0];
  const matchedScale = DISORDER_TO_SCALE[activeDisorder.id];

  const handleCategoryChange = (nextId: string) => {
    setCatId(nextId);
    setQuery("");
    const nextCat = ALL_DISORDER_CATEGORIES.find((c) => c.id === nextId);
    if (nextCat && nextCat.disorders.length > 0) {
      setDisorderId(nextCat.disorders[0].id);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-3.5 sm:px-6 py-6 sm:py-10 space-y-6 sm:space-y-8 animate-fade-in">
      {/* Header */}
      <section className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-[#061121] text-white border border-slate-200/20 dark:border-slate-800 p-6 sm:p-10 flex flex-col md:flex-row md:items-end justify-between gap-5">
        <img
          src={brainLabImg}
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#061121]/95 via-[#061121]/78 to-[#061121]/45 rtl:bg-gradient-to-l"
        />
        <div className="relative z-10 max-w-2xl space-y-2">
          <div className="text-xs font-semibold tracking-wide text-teal-300">
            DSM-5-TR · ICD-11 · {ALL_DISORDER_CATEGORIES.length} / {TOTAL_DISORDER_COUNT}
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold leading-tight tracking-tight">
            {t.sections.disorders}
          </h1>
          <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
            {pick({
              ar: `${ALL_DISORDER_CATEGORIES.length} تصنيفات معتمدة تضم ${TOTAL_DISORDER_COUNT} موضوعاً علمياً موثقاً للتوعية والفهم فقط.`,
              en: `${ALL_DISORDER_CATEGORIES.length} DSM-5-TR / ICD-11 categories spanning ${TOTAL_DISORDER_COUNT} evidence-based educational topics (non-diagnostic).`,
              ku: `${ALL_DISORDER_CATEGORIES.length} بەشێن فەرمی و ${TOTAL_DISORDER_COUNT} بابەتێن زانستی بۆ هۆشیاریێ.`,
            })}
          </p>
        </div>

        {/* Search input */}
        <div className="relative z-10 w-full md:w-72 shrink-0">
          <Search className="w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={pick({
              ar: "ابحث في الاضطرابات...",
              en: "Search disorders...",
              ku: "ل تێکچوونان بگەڕە...",
            })}
            className="w-full ps-9 pe-3 py-2.5 rounded-xl bg-white/95 dark:bg-[#0B1528]/95 border border-white/20 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-400"
          />
        </div>
      </section>

      {/* Category Filter Tabs */}
      {!filteredResults && (
        <div className="flex flex-wrap gap-2">
          {ALL_DISORDER_CATEGORIES.map((c) => (
            <button
              key={c.id}
              onClick={() => handleCategoryChange(c.id)}
              className={`px-3 sm:px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-medium transition-colors cursor-pointer inline-flex items-center justify-center gap-1.5 text-center leading-snug max-w-full ${
                catId === c.id
                  ? "bg-[#0B2340] dark:bg-[#0E7490] text-white border-transparent"
                  : "bg-white dark:bg-[#0D1830] border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:border-[#0E7490]"
              }`}
            >
              <span>{pick(c.title)}</span>
              <span className="font-mono tabular-nums text-[11px] opacity-75 shrink-0">
                {c.count}
              </span>
            </button>
          ))}
        </div>
      )}

      {filteredResults && filteredResults.length === 0 ? (
        <div className="p-8 rounded-2xl bg-white dark:bg-[#0D1830] border border-slate-200 dark:border-slate-800 text-center text-sm text-slate-500">
          {t.common.noResults}
        </div>
      ) : (
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          {/* Sidebar list */}
          <aside className="lg:col-span-4 space-y-2">
            {filteredResults ? (
              <>
                <p className="text-xs text-slate-500 dark:text-slate-400 px-1 mb-2">
                  {pick({
                    ar: `نتائج البحث: ${filteredResults.length}`,
                    en: `Search matches: ${filteredResults.length}`,
                    ku: `ئەنجام: ${filteredResults.length}`,
                  })}
                </p>
                {filteredResults.map((item) => (
                  <button
                    key={item.disorder.id}
                    onClick={() => setDisorderId(item.disorder.id)}
                    className={`w-full text-start p-3.5 rounded-xl border transition-colors cursor-pointer ${
                      activeDisorder.id === item.disorder.id
                        ? "bg-teal-50 dark:bg-teal-950/40 border-[#0E7490] text-[#0B2340] dark:text-white font-bold"
                        : "bg-white dark:bg-[#0D1830] border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300"
                    }`}
                  >
                    <div className="text-[11px] text-[#0E7490] dark:text-teal-400 font-medium">
                      {pick(item.category.title)}
                    </div>
                    <div className="text-sm">{pick(item.disorder.name)}</div>
                  </button>
                ))}
              </>
            ) : (
              <>
                <p className="text-xs text-slate-500 dark:text-slate-400 px-1 mb-2 leading-relaxed">
                  {pick(category.summary)}
                </p>
                {category.disorders.map((d) => (
                  <button
                    key={d.id}
                    onClick={() => setDisorderId(d.id)}
                    className={`w-full text-start p-3.5 rounded-xl border transition-colors cursor-pointer ${
                      activeDisorder.id === d.id
                        ? "bg-teal-50 dark:bg-teal-950/40 border-[#0E7490] text-[#0B2340] dark:text-white font-bold"
                        : "bg-white dark:bg-[#0D1830] border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/60"
                    }`}
                  >
                    <span className="text-sm">{pick(d.name)}</span>
                  </button>
                ))}
              </>
            )}
          </aside>

          {/* Detail Article */}
          <article className="lg:col-span-8 p-5 sm:p-8 rounded-2xl bg-white dark:bg-[#0D1830] border border-slate-200 dark:border-slate-800 space-y-6 min-w-0">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="space-y-2 max-w-2xl">
                <div className="text-xs font-bold text-[#0E7490] dark:text-teal-400">
                  {pick(activeCategory.title)}
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B2340] dark:text-white">
                  {pick(activeDisorder.name)}
                </h2>
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  {pick(activeDisorder.definition)}
                </p>
              </div>

              {matchedScale && onOpenAssessment && (
                <button
                  onClick={onOpenAssessment}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0B2340] dark:bg-[#0E7490] text-white text-xs font-semibold hover:opacity-95 transition-opacity cursor-pointer shrink-0"
                >
                  <ClipboardCheck className="w-4 h-4" />
                  <span>
                    {pick({
                      ar: `جرّب مقياس ${matchedScale}`,
                      en: `Try ${matchedScale} Scale`,
                      ku: `پیڤەرێ ${matchedScale} بجەربینە`,
                    })}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                </button>
              )}
            </div>

            <div className="grid sm:grid-cols-2 gap-6 pt-5 border-t border-slate-200 dark:border-slate-800">
              <div className="space-y-2">
                <h3 className="text-sm font-bold text-[#0B2340] dark:text-white">
                  {pick({ ar: "الأعراض الشائعة", en: "Common Symptoms", ku: "نیشانێن بەلاڤ" })}
                </h3>
                <ul className="space-y-1.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {activeDisorder.symptoms[language].map((s, i) => (
                    <li key={i}>• {s}</li>
                  ))}
                </ul>
              </div>
              <div className="space-y-2">
                <h3 className="text-sm font-bold text-[#0B2340] dark:text-white">
                  {pick({ ar: "العوامل المساهمة", en: "Contributing Factors", ku: "فاکتەرێن هاریکار" })}
                </h3>
                <ul className="space-y-1.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {activeDisorder.factors[language].map((f, i) => (
                    <li key={i}>• {f}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-800 space-y-1.5">
              <h3 className="text-xs font-bold text-[#0B2340] dark:text-white">
                {pick({ ar: "التفسير العلمي", en: "Scientific Explanation", ku: "شیکارکرنا زانستی" })}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {pick(activeDisorder.scientificExplanation)}
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <h3 className="text-sm font-bold text-[#0B2340] dark:text-white">
                  {pick({ ar: "طرق العلاج المدعومة", en: "Treatment Approaches", ku: "ڕێکێن چارەسەریێ" })}
                </h3>
                <ul className="space-y-1.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {activeDisorder.treatments[language].map((tr, i) => (
                    <li key={i}>• {tr}</li>
                  ))}
                </ul>
              </div>
              <div className="space-y-2">
                <h3 className="text-sm font-bold text-[#0B2340] dark:text-white">
                  {pick({ ar: "ملاحظة تشخيصية", en: "Diagnostic Information", ku: "تێبینیا دەستنیشانکرنێ" })}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {pick(activeDisorder.diagnosticNote)}
                </p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-teal-50/70 dark:bg-teal-950/25 border border-teal-200/80 dark:border-teal-900/60 text-sm text-teal-900 dark:text-teal-200 leading-relaxed">
              <strong>
                {pick({ ar: "متى تطلب المساعدة؟ ", en: "When to seek help: ", ku: "کەنگی داخوازا هاریکاریێ بکەی؟ " })}
              </strong>
              {pick(activeDisorder.whenToSeekHelp)}
            </div>

            <div className="text-xs text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-200 dark:border-slate-800">
              <strong className="text-slate-700 dark:text-slate-300">
                {t.common.references}:
              </strong>{" "}
              {activeDisorder.references.join(" · ")}
            </div>
          </article>
        </div>
      )}
    </div>
  );
}

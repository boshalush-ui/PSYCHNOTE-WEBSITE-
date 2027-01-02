import { useMemo, useState } from "react";
import {
  Building2,
  Check,
  Copy,
  FileImage,
  Mail,
  MapPin,
  Phone,
  Search,
  ShieldAlert,
  Stethoscope,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { useApp } from "../contexts/LanguageContext";
import {
  PSYCHMAP_CREDITS,
  PSYCHMAP_ENTRIES,
  PSYCHMAP_SOURCE_IMAGE,
  PsychMapEntry,
} from "../data/psychmapData";

export function PsychMapPage() {
  const { language, pick, t } = useApp();
  const [category, setCategory] = useState<"all" | "institution" | "professional">("all");
  const [cityFilter, setCityFilter] = useState<"all" | "duhok" | "zakho" | "regional">("all");
  const [query, setQuery] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [showSourceModal, setShowSourceModal] = useState(false);

  const labels = {
    title: {
      ar: "PSYCHMAP — دليلك للوصول إلى خدمات الصحة النفسية والمختصين",
      en: "PSYCHMAP — Discover Psychological Services Near You",
      ku: "PSYCHMAP — ڕێبەرا تە بۆ گەهشتن ب خزمەتێن ساخلەمیا دەروونی و پسپۆران",
    },
    subtitle: {
      ar: "دليل رقمي موثق يبدأ بمحافظة دهوك وزاخو في إقليم كوردستان، مستند مباشرةً إلى الدليل المطبوع المعتمد مع حفظ الأسماء والأرقام الأصلية دون أي تعديل.",
      en: "A verified digital directory focused initially on Duhok and Zakho in the Kurdistan Region, transcribed directly from the supplied printed source document.",
      ku: "ڕێبەرەکا دجیتال یا باوەرپێکری کو ژ دهۆک و زاخۆ دەست پێ دکەت و ناڤ و ژمارێن ئەسلی ژ لیستا چاپکری بێ گوهۆڕین پاراستی نە.",
    },
    all: { ar: "الجميع (14)", en: "All (14)", ku: "هەمی (14)" },
    institutions: {
      ar: "المؤسسات والمراكز المجانية (7)",
      en: "Institutions & Centers (7)",
      ku: "جهێن بێ بەرامبەر (7)",
    },
    professionals: {
      ar: "المختصون والأطباء الخاصون (7)",
      en: "Professionals & Doctors (7)",
      ku: "نۆژدارێن تایبەت (7)",
    },
    freeTag: { ar: "خدمة مجانية", en: "Free service", ku: "بێ بەرامبەر" },
    privateTag: { ar: "عيادة خاصة", en: "Private practice", ku: "تایبەت" },
    emergencyTag: { ar: "خط طوارئ", en: "Emergency hotline", ku: "هێلا تەنگاڤیێ" },
    originalLabel: { ar: "الاسم كما في المصدر", en: "Printed source name", ku: "ناڤ د سەرچاوێ دا" },
    viewSource: { ar: "عرض الدليل المطبوع الأصلي", en: "View Original Source Directory", ku: "نیشاندانا لیستا چاپکری یا ئەسلی" },
    creditsTitle: { ar: "توثيق المصدر الأصلي", en: "Source Document Credits", ku: "ئاماژەدان ب سەرچاوێ ئەسلی" },
    supervisedBy: { ar: "بإشراف", en: "Supervised by", ku: "ب سەرپەرشتیا" },
    preparedBy: { ar: "إعداد", en: "Prepared by", ku: "ئامادەکرن" },
    expansionNote: {
      ar: "نطاق التوسع القادم: زاخو ← مدن إقليم كوردستان ← محافظات العراق ← التوسع الدولي.",
      en: "Planned expansion: Zakho → Kurdistan Region cities → Iraq governorates → International coverage.",
      ku: "بەرنامێ بەرفرەهبوونێ: زاخۆ ← باژێرێن هەرێما کوردستانێ ← پارێزگەهێن عێراقێ ← جیهان.",
    },
    accuracyNote: {
      ar: "تنبيه دقة: لم يتم اختراع أو تخمين أي معلومات مفقودة. البيانات غير المطبوعة مثل أوقات الدوام أو البريد الإلكتروني مُشار إليها بـ 'قيد التحقق'.",
      en: "Accuracy notice: No missing details were invented. Unprinted items such as clinic hours or emails are marked 'Pending verification'.",
      ku: "تێبینیا ڕاستیێ: چ زانیاریێن نەدیار نەهاتینە زێدەکرن. تشتێن نەچاپکری وەکی دەمێن دەوامێ ب 'ل هیڤیا پشتراستکرنێ' هاتینە نیشانکرن.",
    },
    searchPlaceholder: {
      ar: "ابحث بالاسم، المدينة، المستشفى، أو رقم الهاتف...",
      en: "Search by name, city, hospital, or phone number...",
      ku: "ب ناڤ، باژێر، نەخۆشخانە، یان ژمارا تەلەفونێ بگەڕە...",
    },
    duhok: { ar: "دهوك", en: "Duhok", ku: "دهۆک" },
    zakho: { ar: "زاخو", en: "Zakho", ku: "زاخۆ" },
    regional: { ar: "خط طوارئ", en: "Hotline", ku: "هێلا گەرم" },
  };

  const filteredEntries = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PSYCHMAP_ENTRIES.filter((entry) => {
      if (category !== "all" && entry.type !== category) return false;
      if (cityFilter !== "all" && entry.cityKey !== cityFilter) return false;
      if (!q) return true;
      return (
        entry.originalName.toLowerCase().includes(q) ||
        entry.name.ar.toLowerCase().includes(q) ||
        entry.name.en.toLowerCase().includes(q) ||
        entry.name.ku.toLowerCase().includes(q) ||
        entry.address.ar.toLowerCase().includes(q) ||
        entry.address.en.toLowerCase().includes(q) ||
        entry.address.ku.toLowerCase().includes(q) ||
        (entry.printedEnglishLabel || "").toLowerCase().includes(q) ||
        entry.phone.includes(q)
      );
    });
  }, [category, cityFilter, query]);

  const handleCopy = async (entry: PsychMapEntry) => {
    try {
      await navigator.clipboard.writeText(entry.phone);
      setCopiedId(entry.id);
      toast.success(t.common.copied);
      setTimeout(() => setCopiedId(null), 1600);
    } catch {
      toast.error("Copy unavailable");
    }
  };

  const institutions = filteredEntries.filter((e) => e.type === "institution");
  const professionals = filteredEntries.filter((e) => e.type === "professional");

  const renderCard = (entry: PsychMapEntry) => (
    <article
      key={entry.id}
      className={`rounded-xl p-4 sm:p-5 border transition-colors bg-white dark:bg-[#0C1530] min-w-0 ${
        entry.isEmergencyHotline
          ? "border-rose-300 dark:border-rose-800/80"
          : "border-slate-200 dark:border-slate-800"
      }`}
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500 dark:text-slate-400 mb-1.5">
            <span className="font-mono tabular-nums">
              {String(entry.order).padStart(2, "0")}
            </span>
            <span aria-hidden="true">·</span>
            <span
              className={
                entry.isEmergencyHotline
                  ? "text-rose-700 dark:text-rose-400 font-semibold"
                  : entry.isFreeService
                  ? "text-teal-700 dark:text-teal-400 font-semibold"
                  : "text-indigo-700 dark:text-indigo-300 font-semibold"
              }
            >
              {entry.isEmergencyHotline
                ? pick(labels.emergencyTag)
                : entry.isFreeService
                ? pick(labels.freeTag)
                : pick(labels.privateTag)}
            </span>
            <span aria-hidden="true">·</span>
            <span>{pick(entry.city)}</span>
          </div>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-snug">
            {pick(entry.name)}
          </h3>
          {entry.originalName !== pick(entry.name) && (
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              {pick(labels.originalLabel)}: {entry.originalName}
            </p>
          )}
        </div>
        <div className="w-9 h-9 rounded-lg bg-slate-100 dark:bg-slate-800/80 flex items-center justify-center shrink-0 text-slate-600 dark:text-slate-300">
          {entry.isEmergencyHotline ? (
            <ShieldAlert className="w-4 h-4 text-rose-600 dark:text-rose-400" />
          ) : entry.type === "institution" ? (
            <Building2 className="w-4 h-4 text-teal-600 dark:text-teal-400" />
          ) : (
            <Stethoscope className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
          )}
        </div>
      </div>

      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
        {pick(entry.description)}
      </p>

      <div className="space-y-2 text-sm text-slate-700 dark:text-slate-300 mb-4 pt-3 border-t border-slate-100 dark:border-slate-800/80">
        <div className="flex items-start gap-2">
          <MapPin className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
          <span className="break-words min-w-0">{pick(entry.address)}</span>
        </div>
        <div className="flex items-center gap-2">
          <Phone className="w-4 h-4 text-slate-400 shrink-0" />
          <span className="font-mono tabular-nums font-semibold" dir="ltr">
            {entry.phone}
          </span>
        </div>
        {entry.email && (
          <div className="flex items-center gap-2 break-all">
            <Mail className="w-4 h-4 text-slate-400 shrink-0" />
            <a
              href={`mailto:${entry.email}`}
              className="text-teal-700 dark:text-teal-400 hover:underline text-xs sm:text-sm"
              dir="ltr"
            >
              {entry.email}
            </a>
          </div>
        )}
        <p className="text-xs text-amber-700 dark:text-amber-400 pt-1">
          {pick(entry.verificationNotes)}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <a
          href={`tel:${entry.phone}`}
          className={`px-4 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 ${
            entry.isEmergencyHotline
              ? "bg-rose-600 hover:bg-rose-700 text-white"
              : "bg-[#0F172A] dark:bg-teal-600 hover:bg-slate-800 dark:hover:bg-teal-500 text-white"
          }`}
        >
          <Phone className="w-3.5 h-3.5" />
          <span>{t.common.call}</span>
        </a>
        <button
          onClick={() => handleCopy(entry)}
          className="px-3.5 py-2 rounded-lg text-xs font-medium inline-flex items-center gap-1.5 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          {copiedId === entry.id ? (
            <Check className="w-3.5 h-3.5 text-teal-600" />
          ) : (
            <Copy className="w-3.5 h-3.5" />
          )}
          <span>{copiedId === entry.id ? t.common.copied : t.common.copy}</span>
        </button>
        {entry.email && (
          <a
            href={`mailto:${entry.email}`}
            className="px-3.5 py-2 rounded-lg text-xs font-medium inline-flex items-center gap-1.5 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>{t.common.email}</span>
          </a>
        )}
      </div>
    </article>
  );

  return (
    <div className="max-w-7xl mx-auto px-3.5 sm:px-6 py-6 sm:py-10 space-y-8 sm:space-y-10 animate-fade-in">
      {/* Header */}
      <section className="rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0B2340] to-[#0E7490] text-white p-5 sm:p-10 shadow-sm">
        <p className="text-xs text-teal-200 font-medium mb-2.5">
          {language === "ar"
            ? "دهوك وزاخو · إقليم كوردستان، العراق"
            : language === "ku"
            ? "دهۆک و زاخۆ · هەرێما کوردستانێ، عێراق"
            : "Duhok & Zakho · Kurdistan Region, Iraq"}
        </p>
        <h1 className="text-xl sm:text-4xl font-extrabold tracking-tight leading-snug max-w-3xl mb-3">
          {pick(labels.title)}
        </h1>
        <p className="text-sm sm:text-base text-slate-100 max-w-3xl leading-relaxed mb-5">
          {pick(labels.subtitle)}
        </p>
        <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3">
          <a
            href="tel:80025050"
            className="px-4 sm:px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
          >
            <ShieldAlert className="w-4 h-4 shrink-0" />
            <span className="font-mono tabular-nums">80025050</span>
            <span>·</span>
            <span>{pick(labels.emergencyTag)}</span>
          </a>
          <button
            onClick={() => setShowSourceModal(true)}
            className="px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs sm:text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <FileImage className="w-4 h-4 shrink-0" />
            <span>{pick(labels.viewSource)}</span>
          </button>
        </div>
      </section>

      {/* Filter & Search Bar */}
      <section className="space-y-4">
        <div className="flex flex-col lg:flex-row gap-3 lg:items-center lg:justify-between">
          <div className="grid grid-cols-1 sm:flex sm:flex-wrap gap-1.5 p-1 bg-slate-100 dark:bg-slate-800/80 rounded-xl">
            {(
              [
                { id: "all", label: pick(labels.all) },
                { id: "professional", label: pick(labels.professionals) },
                { id: "institution", label: pick(labels.institutions) },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                onClick={() => setCategory(tab.id)}
                className={`px-3 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer text-center leading-snug ${
                  category === tab.id
                    ? "bg-white dark:bg-[#0C1530] text-slate-900 dark:text-white shadow-sm"
                    : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 start-3" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={pick(labels.searchPlaceholder)}
              className="w-full h-10 ps-9 pe-3 rounded-xl bg-white dark:bg-[#0C1530] border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          {(
            [
              { id: "all", label: t.common.all },
              { id: "duhok", label: pick(labels.duhok) },
              { id: "zakho", label: pick(labels.zakho) },
              { id: "regional", label: pick(labels.regional) },
            ] as const
          ).map((c) => (
            <button
              key={c.id}
              onClick={() => setCityFilter(c.id)}
              className={`px-3 py-1.5 rounded-lg border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                cityFilter === c.id
                  ? "bg-teal-50 dark:bg-teal-900/30 border-teal-300 dark:border-teal-700 text-teal-800 dark:text-teal-200 font-semibold"
                  : "border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </section>

      {/* Results */}
      {filteredEntries.length === 0 ? (
        <div className="text-center py-14 rounded-xl bg-white dark:bg-[#0C1530] border border-slate-200 dark:border-slate-800">
          <p className="text-slate-600 dark:text-slate-300 mb-3">{t.common.noResults}</p>
          <button
            onClick={() => {
              setCategory("all");
              setCityFilter("all");
              setQuery("");
            }}
            className="px-4 py-2 rounded-lg bg-teal-600 text-white text-sm font-medium cursor-pointer"
          >
            {t.common.clearFilters}
          </button>
        </div>
      ) : (
        <div className="space-y-10">
          {(category === "all" || category === "professional") && professionals.length > 0 && (
            <section className="space-y-4">
              <div className="flex items-baseline justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                  {language === "ar"
                    ? "أ. المختصون والأطباء النفسيون"
                    : language === "ku"
                    ? "ئـ. نۆژدار و پسپۆرێن دەروونی"
                    : "A. Psychological Professionals"}
                </h2>
                <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                  {professionals.length}
                </span>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {professionals.map(renderCard)}
              </div>
            </section>
          )}

          {(category === "all" || category === "institution") && institutions.length > 0 && (
            <section className="space-y-4">
              <div className="flex items-baseline justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                  {language === "ar"
                    ? "ب. المؤسسات والمراكز النفسية المجانية"
                    : language === "ku"
                    ? "ب. جهێن بێ بەرامبەر و سەنتەرێن دەروونی"
                    : "B. Psychological Institutions and Centers"}
                </h2>
                <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                  {institutions.length}
                </span>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {institutions.map(renderCard)}
              </div>
            </section>
          )}
        </div>
      )}

      {/* Accuracy Notice & Source Credits */}
      <section className="grid md:grid-cols-2 gap-6 pt-4 border-t border-slate-200 dark:border-slate-800">
        <div className="space-y-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          <p className="font-semibold text-slate-900 dark:text-white">
            {pick(labels.creditsTitle)}
          </p>
          <p>
            {pick(labels.supervisedBy)}:{" "}
            <strong className="text-slate-900 dark:text-white">
              {PSYCHMAP_CREDITS.supervisor[language]}
            </strong>
          </p>
          <p>
            {pick(labels.preparedBy)}:{" "}
            {PSYCHMAP_CREDITS.preparers.map((p) => p[language]).join(" · ")}
          </p>
        </div>
        <div className="space-y-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          <p>{pick(labels.accuracyNote)}</p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {pick(labels.expansionNote)}
          </p>
        </div>
      </section>

      {/* Lightbox Modal for Original Source Photo */}
      {showSourceModal && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setShowSourceModal(false)}
        >
          <div
            className="relative max-w-2xl w-full max-h-[90vh] bg-white dark:bg-[#0C1530] rounded-2xl overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200 dark:border-slate-800">
              <span className="text-sm font-semibold text-slate-900 dark:text-white">
                {pick(labels.viewSource)}
              </span>
              <button
                onClick={() => setShowSourceModal(false)}
                className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                aria-label={t.common.close}
              >
                <X className="w-4 h-4 text-slate-600 dark:text-slate-300" />
              </button>
            </div>
            <div className="overflow-auto p-4 bg-slate-100 dark:bg-slate-900 flex justify-center">
              <img
                src={PSYCHMAP_SOURCE_IMAGE}
                alt="Original Duhok printed psychological services directory"
                className="max-h-[75vh] w-auto object-contain rounded-lg"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

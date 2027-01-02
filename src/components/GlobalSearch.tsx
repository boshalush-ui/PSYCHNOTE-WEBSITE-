import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, Search, X } from "lucide-react";
import { useApp } from "../contexts/LanguageContext";
import { PSYCHMAP_ENTRIES } from "../data/psychmapData";
import { ALL_DISORDER_CATEGORIES } from "../data/disordersMerged";
import { CLINICAL_SCALES } from "../data/scalesData";
import { MODERN_TECHNIQUES } from "../data/modernTechniquesData";
import { HOME_PREVENTION_PILLARS } from "../data/homePreventionData";
import {
  ARTICLES_DATA,
  DICTIONARY_TERMS,
  THEORIES_DATA,
} from "../data/psychologyData";
import { RouteId } from "./Navbar";

interface GlobalSearchProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (route: RouteId) => void;
}

interface SearchHit {
  id: string;
  route: RouteId;
  category: string;
  title: string;
  subtitle: string;
}

export function GlobalSearch({ open, onClose, onNavigate }: GlobalSearchProps) {
  const { pick, t } = useApp();
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      setQuery("");
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const index = useMemo<SearchHit[]>(() => {
    const items: SearchHit[] = [];

    PSYCHMAP_ENTRIES.forEach((e) => {
      items.push({
        id: `pm-${e.id}`,
        route: "psychmap",
        category: "PSYCHMAP",
        title: `${pick(e.name)} (${e.originalName})`,
        subtitle: `${pick(e.city)} · ${e.phone}`,
      });
    });

    ALL_DISORDER_CATEGORIES.forEach((cat) => {
      cat.disorders.forEach((d) => {
        items.push({
          id: `dis-${d.id}`,
          route: "disorders",
          category: t.sections.disorders,
          title: pick(d.name),
          subtitle: pick(d.definition),
        });
      });
    });

    CLINICAL_SCALES.forEach((sc) => {
      items.push({
        id: `sc-${sc.id}`,
        route: "assessment",
        category: t.sections.assessment,
        title: `${sc.code} — ${pick(sc.title)}`,
        subtitle: pick(sc.description),
      });
    });

    MODERN_TECHNIQUES.forEach((tech) => {
      items.push({
        id: `tech-${tech.id}`,
        route: "tools",
        category: t.sections.tools,
        title: `${tech.acronym} — ${pick(tech.title)}`,
        subtitle: pick(tech.targets),
      });
    });

    HOME_PREVENTION_PILLARS.forEach((p) => {
      items.push({
        id: `prev-${p.id}`,
        route: "prevention",
        category: t.sections.prevention,
        title: pick(p.title),
        subtitle: pick(p.summary),
      });
    });

    THEORIES_DATA.forEach((th) => {
      items.push({
        id: `th-${th.id}`,
        route: "theories",
        category: t.sections.theories,
        title: `${pick(th.title)} — ${pick(th.author)}`,
        subtitle: pick(th.description),
      });
    });

    DICTIONARY_TERMS.forEach((term) => {
      items.push({
        id: `dict-${term.id}`,
        route: "dictionary",
        category: t.sections.dictionary,
        title: `${term.ar} / ${term.en} / ${term.ku}`,
        subtitle: pick(term.definition),
      });
    });

    ARTICLES_DATA.forEach((art) => {
      items.push({
        id: `art-${art.id}`,
        route: "articles",
        category: t.sections.articles,
        title: pick(art.title),
        subtitle: pick(art.excerpt),
      });
    });

    return items;
  }, [pick, t]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return index.slice(0, 8);
    return index
      .filter(
        (h) =>
          h.title.toLowerCase().includes(q) ||
          h.subtitle.toLowerCase().includes(q) ||
          h.category.toLowerCase().includes(q)
      )
      .slice(0, 14);
  }, [query, index]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-start justify-center p-3 pt-12 sm:p-4 sm:pt-24"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-white dark:bg-[#0C1530] border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden animate-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-200 dark:border-slate-800">
          <Search className="w-5 h-5 text-slate-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.common.searchPlaceholder}
            className="w-full bg-transparent text-slate-900 dark:text-slate-100 placeholder:text-slate-400 text-sm sm:text-base focus:outline-none"
          />
          <button
            onClick={onClose}
            aria-label={t.common.close}
            className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2">
          {results.length === 0 ? (
            <p className="py-10 text-center text-sm text-slate-500 dark:text-slate-400">
              {t.common.noResults}
            </p>
          ) : (
            results.map((hit) => (
              <button
                key={hit.id}
                onClick={() => {
                  onNavigate(hit.route);
                  onClose();
                }}
                className="w-full text-start px-3.5 py-3 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800/70 transition-colors flex items-center justify-between gap-3 cursor-pointer"
              >
                <div className="min-w-0">
                  <div className="text-xs text-teal-700 dark:text-teal-400 font-medium mb-0.5">
                    {hit.category}
                  </div>
                  <div className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                    {hit.title}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                    {hit.subtitle}
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 shrink-0 rtl:rotate-180" />
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

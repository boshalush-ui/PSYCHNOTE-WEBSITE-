import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  Bell,
  BookOpen,
  Brain,
  ChevronDown,
  ClipboardCheck,
  Clock,
  Compass,
  FileText,
  FlaskConical,
  Globe,
  GraduationCap,
  HeartPulse,
  Home,
  Info,
  MapPin,
  Menu,
  Moon,
  Search,
  ShieldAlert,
  Smile,
  Sparkles,
  Sun,
  Wrench,
  X,
} from "lucide-react";
import { Language, useApp } from "../contexts/LanguageContext";
import { PsychNoteLogo } from "./PsychNoteLogo";
import { PWAInstallButton } from "./PWAInstallButton";
import { EASE_OUT_EXPO, ScrollProgressHairline } from "./motion/MotionPrimitives";

export type RouteId =
  | "home"
  | "mood"
  | "emergency"
  | "assessment"
  | "student"
  | "content"
  | "theories"
  | "safety"
  | "disorders"
  | "brain"
  | "experiments"
  | "patterns"
  | "science"
  | "everyday"
  | "history"
  | "tools"
  | "prevention"
  | "dictionary"
  | "psychmap"
  | "articles"
  | "about";

interface NavbarProps {
  activeRoute: RouteId;
  onNavigate: (route: RouteId) => void;
  onOpenSearch: () => void;
  onOpenDailyTip: () => void;
  dailyTipActive?: boolean;
}

const CIHAN_LOGO_URL = "https://i.ibb.co/tPzWHtjF/logo-cihan.png";
const CIHAN_SITE_URL = "https://duhokcihan.edu.krd/ar";

const LANGUAGES: { code: Language; label: string; short: string }[] = [
  { code: "ku", label: "کوردی (بادینی)", short: "KU" },
  { code: "ar", label: "العربية", short: "AR" },
  { code: "en", label: "English", short: "EN" },
];

export function CihanLogo({ className = "h-9 w-auto" }: { className?: string }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span className="inline-flex items-center px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-[11px] font-bold text-[#0B2340] dark:text-slate-200 whitespace-nowrap">
        Cihan University
      </span>
    );
  }

  return (
    <img
      src={CIHAN_LOGO_URL}
      alt="Cihan University Duhok"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`${className} object-contain`}
    />
  );
}

export function Navbar({
  activeRoute,
  onNavigate,
  onOpenSearch,
  onOpenDailyTip,
  dailyTipActive = false,
}: NavbarProps) {
  const { language, setLanguage, theme, toggleTheme, pick, t } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);

  const navGroups: {
    title: { ar: string; en: string; ku: string };
    items: { id: RouteId; label: string; Icon: typeof Brain }[];
  }[] = [
    {
      title: {
        ar: "الدعم والعناية",
        en: "Care & Support",
        ku: "پشتگیری",
      },
      items: [
        { id: "mood", label: t.sections.mood, Icon: Smile },
        { id: "emergency", label: t.sections.emergency, Icon: HeartPulse },
        { id: "assessment", label: t.sections.assessment, Icon: ClipboardCheck },
        { id: "student", label: t.sections.student, Icon: GraduationCap },
        { id: "prevention", label: t.sections.prevention, Icon: Home },
        { id: "tools", label: t.sections.tools, Icon: Wrench },
        { id: "safety", label: t.sections.safety, Icon: ShieldAlert },
      ],
    },
    {
      title: {
        ar: "المعرفة العلمية",
        en: "Knowledge",
        ku: "زانست",
      },
      items: [
        { id: "brain", label: t.sections.brain, Icon: Brain },
        { id: "disorders", label: t.sections.disorders, Icon: Activity },
        { id: "theories", label: t.sections.theories, Icon: BookOpen },
        { id: "science", label: t.sections.science, Icon: Sparkles },
        { id: "content", label: t.sections.content, Icon: FileText },
        { id: "everyday", label: t.sections.everyday, Icon: Compass },
        { id: "history", label: t.sections.history, Icon: Clock },
      ],
    },
    {
      title: {
        ar: "تفاعلي ومرجعي",
        en: "Directory & Labs",
        ku: "سەرچاوە",
      },
      items: [
        { id: "psychmap", label: t.sections.psychmap, Icon: MapPin },
        { id: "experiments", label: t.sections.experiments, Icon: FlaskConical },
        { id: "patterns", label: t.sections.patterns, Icon: Compass },
        { id: "dictionary", label: t.sections.dictionary, Icon: BookOpen },
        { id: "articles", label: t.sections.articles, Icon: FileText },
        { id: "about", label: t.sections.about, Icon: Info },
      ],
    },
  ];

  const handleGo = (route: RouteId) => {
    onNavigate(route);
    setMobileOpen(false);
    setMoreOpen(false);
    setLangOpen(false);
  };

  const primaryLinks: { id: RouteId; label: string }[] = [
    { id: "home", label: t.nav.home },
    { id: "psychmap", label: t.nav.psychmap },
  ];

  const secondaryLinks: { id: RouteId; label: string }[] = [
    { id: "articles", label: t.nav.articles },
    { id: "about", label: t.nav.about },
  ];

  const isSectionRoute =
    activeRoute !== "home" &&
    activeRoute !== "psychmap" &&
    activeRoute !== "articles" &&
    activeRoute !== "about";

  return (
    <header className="sticky top-0 z-40 bg-white/90 dark:bg-[#060D1A]/90 backdrop-blur-xl border-b border-slate-200/80 dark:border-slate-800/80 transition-colors">
      <div className="max-w-7xl mx-auto h-14 sm:h-16 px-3.5 sm:px-6 flex items-center justify-between gap-4">
        {/* Brand Zone: Cihan University (sm+) + Official PSYCHNOTE Logo & Name */}
        <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 shrink">
          <a
            href={CIHAN_SITE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex shrink-0 items-center bg-white rounded-md p-0.5 border border-slate-200/80 hover:border-[#0E7490]/50 transition-colors"
            title="Cihan University Duhok"
          >
            <CihanLogo className="h-7 w-auto" />
          </a>

          <div
            className="hidden sm:block w-px h-5 bg-slate-200 dark:bg-slate-800 shrink-0"
            aria-hidden="true"
          />

          <button
            onClick={() => handleGo("home")}
            className="flex items-center gap-2 min-w-0 shrink cursor-pointer rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0E7490] group"
            aria-label="PSYCHNOTE"
          >
            <span className="inline-flex items-center bg-white rounded-md px-0.5 py-0.5 border border-slate-200/70 dark:border-transparent shrink-0 transition-transform duration-200 group-hover:scale-[1.04]">
              <PsychNoteLogo className="h-7 sm:h-8 w-auto rounded-[3px]" />
            </span>
            <span className="font-display text-[15px] sm:text-lg font-extrabold tracking-tight text-[#0B2340] dark:text-white whitespace-nowrap">
              PSYCH<span className="text-[#0E7490] dark:text-teal-400">NOTE</span>
            </span>
          </button>
        </div>

        {/* Desktop Single-Row Navigation with sliding layoutId underline */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-600 dark:text-slate-300">
          {primaryLinks.map((link) => {
            const active = activeRoute === link.id;
            return (
              <button
                key={link.id}
                onClick={() => handleGo(link.id)}
                className={`relative whitespace-nowrap shrink-0 py-2 transition-colors cursor-pointer ${
                  active
                    ? "text-[#0B2340] dark:text-white font-semibold"
                    : "hover:text-[#0B2340] dark:hover:text-white"
                }`}
              >
                {link.label}
                {active && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-x-0 -bottom-[1px] h-[2px] bg-[#0E7490] dark:bg-teal-400 rounded-full"
                  />
                )}
              </button>
            );
          })}

          <div
            className="relative"
            onMouseEnter={() => setMoreOpen(true)}
            onMouseLeave={() => setMoreOpen(false)}
          >
            <button
              onClick={() => setMoreOpen((v) => !v)}
              className={`relative whitespace-nowrap shrink-0 py-2 flex items-center gap-1 transition-colors cursor-pointer ${
                moreOpen || isSectionRoute
                  ? "text-[#0B2340] dark:text-white font-semibold"
                  : "hover:text-[#0B2340] dark:hover:text-white"
              }`}
            >
              <span>{t.nav.sections}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${moreOpen ? "rotate-180" : ""}`}
              />
              {isSectionRoute && (
                <motion.span
                  layoutId="nav-active-underline"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="absolute inset-x-0 -bottom-[1px] h-[2px] bg-[#0E7490] dark:bg-teal-400 rounded-full"
                />
              )}
            </button>

            <AnimatePresence>
              {moreOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.98 }}
                  transition={{ duration: 0.16, ease: EASE_OUT_EXPO }}
                  className="absolute top-full left-1/2 -translate-x-1/2 pt-3 w-[650px] z-50"
                >
                  <div className="bg-white dark:bg-[#0B1528] border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl shadow-slate-900/10 dark:shadow-black/40 p-5 grid grid-cols-3 gap-6">
                    {navGroups.map((group) => (
                      <div key={group.title.en} className="space-y-2">
                        <div className="px-2 pb-1.5 text-[11px] font-bold tracking-wide text-slate-400 dark:text-slate-500 border-b border-slate-100 dark:border-slate-800">
                          {pick(group.title)}
                        </div>
                        <div className="space-y-0.5">
                          {group.items.map(({ id, label, Icon }) => (
                            <button
                              key={id}
                              onClick={() => handleGo(id)}
                              className={`w-full text-start px-2 py-1.5 rounded-lg text-xs flex items-center gap-2 transition-colors cursor-pointer ${
                                activeRoute === id
                                  ? "bg-teal-50 dark:bg-teal-900/30 text-[#0E7490] dark:text-teal-300 font-semibold"
                                  : "text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/70"
                              }`}
                            >
                              <Icon className="w-3.5 h-3.5 shrink-0 opacity-75" />
                              <span className="truncate">{label}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {secondaryLinks.map((link) => {
            const active = activeRoute === link.id;
            return (
              <button
                key={link.id}
                onClick={() => handleGo(link.id)}
                className={`relative whitespace-nowrap shrink-0 py-2 transition-colors cursor-pointer ${
                  active
                    ? "text-[#0B2340] dark:text-white font-semibold"
                    : "hover:text-[#0B2340] dark:hover:text-white"
                }`}
              >
                {link.label}
                {active && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-x-0 -bottom-[1px] h-[2px] bg-[#0E7490] dark:bg-teal-400 rounded-full"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Utility Controls */}
        <div className="flex items-center gap-1 shrink-0">
          <PWAInstallButton compact />

          <button
            onClick={onOpenDailyTip}
            aria-label={pick({
              ar: "الرسالة التوعوية اليومية",
              en: "Daily Awareness Tip",
              ku: "ئامۆژگاریا هۆشیاریا ڕۆژانە",
            })}
            title={pick({
              ar: "الرسالة التوعوية اليومية",
              en: "Daily Awareness Tip",
              ku: "ئامۆژگاریا هۆشیاریا ڕۆژانە",
            })}
            className={`h-9 w-9 flex items-center justify-center rounded-lg transition-colors cursor-pointer ${
              dailyTipActive
                ? "text-[#0E7490] dark:text-teal-400 bg-teal-50 dark:bg-teal-950/50 hover:bg-teal-100 dark:hover:bg-teal-900/50"
                : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/80"
            }`}
          >
            <Bell className="w-4 h-4" />
          </button>

          <button
            onClick={onOpenSearch}
            aria-label={t.nav.search}
            className="h-9 w-9 flex items-center justify-center rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/80 transition-colors cursor-pointer"
          >
            <Search className="w-4 h-4" />
          </button>

          <div className="relative">
            <button
              onClick={() => setLangOpen((v) => !v)}
              aria-label="Language"
              className="h-9 px-2 flex items-center gap-1 rounded-lg text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/80 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Globe className="w-3.5 h-3.5 text-[#0E7490] dark:text-teal-400" />
              <span className="font-mono uppercase">{language}</span>
            </button>

            <AnimatePresence>
              {langOpen && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setLangOpen(false)}
                  />
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 4, scale: 0.97 }}
                    transition={{ duration: 0.14, ease: EASE_OUT_EXPO }}
                    className="absolute top-full end-0 mt-2 w-44 z-50 bg-white dark:bg-[#0B1528] border border-slate-200 dark:border-slate-800 rounded-xl shadow-xl p-1.5"
                  >
                    {LANGUAGES.map((l) => (
                      <button
                        key={l.code}
                        onClick={() => {
                          setLanguage(l.code);
                          setLangOpen(false);
                        }}
                        className={`w-full text-start px-3 py-2 rounded-lg text-sm flex items-center justify-between transition-colors cursor-pointer ${
                          language === l.code
                            ? "bg-teal-50 dark:bg-teal-900/30 text-[#0E7490] dark:text-teal-300 font-semibold"
                            : "text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                        }`}
                      >
                        <span>{l.label}</span>
                        <span className="text-[11px] font-mono opacity-60">{l.short}</span>
                      </button>
                    ))}
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>

          <button
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Light mode" : "Dark mode"}
            className="h-9 w-9 flex items-center justify-center rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/80 transition-colors cursor-pointer"
          >
            {theme === "dark" ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4" />
            )}
          </button>

          <button
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={t.nav.menu}
            className="lg:hidden h-9 w-9 flex items-center justify-center rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/80 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <ScrollProgressHairline />

      {/* Clean Animated Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
            className="lg:hidden fixed inset-x-0 top-14 h-[calc(100dvh-3.5rem)] z-50 bg-[#F6F8FB] dark:bg-[#060D1A] overflow-y-auto border-t border-slate-200 dark:border-slate-800 p-4"
          >
            <div className="max-w-md mx-auto space-y-6 pb-12">
              <div className="flex items-center justify-between gap-3 p-3 rounded-xl bg-white dark:bg-[#0B1528] border border-slate-200 dark:border-slate-800">
                <a
                  href={CIHAN_SITE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 min-w-0"
                >
                  <span className="bg-white rounded p-0.5 border border-slate-200/60 shrink-0">
                    <CihanLogo className="h-7 w-auto" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-[#0B2340] dark:text-white truncate">
                      {pick({
                        ar: "جامعة جيهان دهوك",
                        en: "Cihan University Duhok",
                        ku: "زانکۆیا جیهان دهۆک",
                      })}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400" dir="ltr">
                      KOSRAT A. JOQI
                    </div>
                  </div>
                </a>
              </div>

              <div className="flex justify-center">
                <PWAInstallButton />
              </div>

              <button
                onClick={() => handleGo("home")}
                className={`w-full px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                  activeRoute === "home"
                    ? "bg-[#0B2340] dark:bg-[#0E7490] text-white"
                    : "bg-white dark:bg-[#0B1528] text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-800"
                }`}
              >
                {t.sections.home}
              </button>

              {navGroups.map((group) => (
                <div key={group.title.en} className="space-y-2">
                  <h3 className="text-[11px] font-bold tracking-wide text-slate-400 dark:text-slate-500 px-1">
                    {pick(group.title)}
                  </h3>
                  <div className="grid grid-cols-2 gap-2">
                    {group.items.map(({ id, label, Icon }) => (
                      <button
                        key={id}
                        onClick={() => handleGo(id)}
                        className={`px-3 py-2.5 rounded-xl text-xs flex items-center gap-2 text-start transition-colors min-w-0 cursor-pointer ${
                          activeRoute === id
                            ? "bg-[#0E7490] text-white font-semibold"
                            : "bg-white dark:bg-[#0B1528] text-slate-700 dark:text-slate-200 border border-slate-200/80 dark:border-slate-800"
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5 shrink-0 opacity-80" />
                        <span className="truncate">{label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              ))}

              <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex items-center justify-center gap-3 text-xs font-semibold">
                <a
                  href="https://www.instagram.com/k0srat1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 rounded-lg bg-white dark:bg-[#0B1528] border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200"
                  dir="ltr"
                >
                  Instagram · @k0srat1
                </a>
                <a
                  href="https://t.me/ETUU4"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 rounded-lg bg-white dark:bg-[#0B1528] border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200"
                  dir="ltr"
                >
                  Telegram · @ETUU4
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

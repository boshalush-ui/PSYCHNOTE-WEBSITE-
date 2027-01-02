import { useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { Toaster } from "sonner";
import { AppProvider, useApp } from "./contexts/LanguageContext";
import { CihanLogo, Navbar, RouteId } from "./components/Navbar";
import { PsychNoteLogo } from "./components/PsychNoteLogo";
import { GlobalSearch } from "./components/GlobalSearch";
import { HomePage } from "./components/HomePage";
import { MoodTracker } from "./components/MoodTracker";
import { EmergencySupport } from "./components/EmergencySupport";
import { Assessment } from "./components/Assessment";
import { StudentCorner } from "./components/StudentCorner";
import { DailyContent } from "./components/DailyContent";
import { TheoriesPage } from "./components/TheoriesPage";
import { SafetyPage } from "./components/SafetyPage";
import { DisordersInfo } from "./components/DisordersInfo";
import { BrainPage } from "./components/BrainPage";
import { ExperimentLab } from "./components/ExperimentLab";
import { DiscoverPatterns } from "./components/DiscoverPatterns";
import { ScienceSaysPage } from "./components/ScienceSaysPage";
import { EverydayLifePage } from "./components/EverydayLifePage";
import { HistoryTimeline } from "./components/HistoryTimeline";
import { ToolsPage } from "./components/ToolsPage";
import { HomePreventionPage } from "./components/HomePreventionPage";
import { DictionaryPage } from "./components/DictionaryPage";
import { PsychMapPage } from "./components/PsychMapPage";
import { ArticlesPage } from "./components/ArticlesPage";
import { AboutPage } from "./components/AboutPage";
import { OfflineIndicator } from "./components/OfflineIndicator";
import { DailyTipModal } from "./components/DailyTipModal";
import { useDailyTipNotification } from "./hooks/useDailyTipNotification";
import { EASE_OUT_EXPO } from "./components/motion/MotionPrimitives";

function AppShell() {
  const { dir, pick, t } = useApp();
  const [route, setRoute] = useState<RouteId>("home");
  const [searchOpen, setSearchOpen] = useState(false);
  const [tipModalOpen, setTipModalOpen] = useState(false);
  const dailyTip = useDailyTipNotification();
  const dailyTipActive = dailyTip.settings.enabled && dailyTip.permission === "granted";

  const navigate = (next: RouteId) => {
    setRoute(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        dir={dir}
        className="min-h-screen flex flex-col bg-[#F6F8FB] text-slate-900 dark:bg-[#060D1A] dark:text-slate-100 transition-colors"
      >
        <Navbar
          activeRoute={route}
          onNavigate={navigate}
          onOpenSearch={() => setSearchOpen(true)}
          onOpenDailyTip={() => setTipModalOpen(true)}
          dailyTipActive={dailyTipActive}
        />

        <main className="flex-1 min-w-0">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={route}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
            >
              {route === "home" && (
                <HomePage
                  onNavigate={navigate}
                  onOpenDailyTip={() => setTipModalOpen(true)}
                  dailyTipActive={dailyTipActive}
                />
              )}
              {route === "mood" && <MoodTracker />}
              {route === "emergency" && <EmergencySupport />}
              {route === "assessment" && <Assessment />}
              {route === "student" && <StudentCorner />}
              {route === "content" && (
                <DailyContent
                  onOpenDailyTip={() => setTipModalOpen(true)}
                  dailyTipActive={dailyTipActive}
                />
              )}
              {route === "theories" && <TheoriesPage />}
              {route === "safety" && <SafetyPage />}
              {route === "disorders" && (
                <DisordersInfo onOpenAssessment={() => navigate("assessment")} />
              )}
              {route === "brain" && <BrainPage />}
              {route === "experiments" && <ExperimentLab />}
              {route === "patterns" && <DiscoverPatterns />}
              {route === "science" && <ScienceSaysPage />}
              {route === "everyday" && <EverydayLifePage />}
              {route === "history" && <HistoryTimeline />}
              {route === "tools" && <ToolsPage />}
              {route === "prevention" && <HomePreventionPage onNavigate={navigate} />}
              {route === "dictionary" && <DictionaryPage />}
              {route === "psychmap" && <PsychMapPage />}
              {route === "articles" && <ArticlesPage />}
              {route === "about" && <AboutPage />}
            </motion.div>
          </AnimatePresence>
        </main>

        <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#081224] mt-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-12 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
              {/* Brand & Affiliation */}
              <div className="md:col-span-5 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="bg-white rounded-lg px-1.5 py-1 border border-slate-200/80 shrink-0">
                    <PsychNoteLogo className="h-10 w-auto" />
                  </div>
                  <div className="w-px h-8 bg-slate-200 dark:bg-slate-700" aria-hidden="true" />
                  <a
                    href="https://duhokcihan.edu.krd/ar"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white rounded-lg p-1 border border-slate-200/80 shrink-0 hover:opacity-85 transition-opacity"
                    title="Cihan University Duhok"
                  >
                    <CihanLogo className="h-10 w-auto" />
                  </a>
                </div>
                <div className="space-y-1">
                  <div className="font-display font-extrabold text-base tracking-tight text-[#0B2340] dark:text-white">
                    PSYCH<span className="text-[#0E7490] dark:text-teal-400">NOTE</span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    {t.brandSlogan}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {pick({
                      ar: "جامعة جيهان دهوك — قسم علم النفس",
                      en: "Cihan University Duhok — Psychology Dept.",
                      ku: "زانکۆیا جیهان دهۆک — بەشێ دەروونناسیێ",
                    })}
                  </p>
                </div>
              </div>

              {/* Navigation */}
              <div className="md:col-span-4 space-y-3">
                <h3 className="text-xs font-bold text-[#0B2340] dark:text-white">
                  {t.nav.sections}
                </h3>
                <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs text-slate-600 dark:text-slate-400">
                  {(
                    [
                      ["psychmap", "PSYCHMAP"],
                      ["mood", t.sections.mood],
                      ["emergency", t.sections.emergency],
                      ["assessment", t.sections.assessment],
                      ["prevention", t.sections.prevention],
                      ["student", t.sections.student],
                      ["brain", t.sections.brain],
                      ["disorders", t.sections.disorders],
                      ["tools", t.sections.tools],
                      ["experiments", t.sections.experiments],
                      ["dictionary", t.sections.dictionary],
                      ["about", t.nav.about],
                    ] as [RouteId, string][]
                  ).map(([id, label]) => (
                    <button
                      key={id}
                      onClick={() => navigate(id)}
                      className="text-start hover:text-[#0E7490] dark:hover:text-teal-300 transition-colors cursor-pointer truncate"
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Developer & Emergency */}
              <div className="md:col-span-3 space-y-3">
                <h3 className="text-xs font-bold text-[#0B2340] dark:text-white" dir="ltr">
                  KOSRAT A. JOQI
                </h3>
                <div className="flex flex-wrap gap-2">
                  <a
                    href="https://www.instagram.com/k0srat1"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-[#0E7490] hover:text-[#0E7490] transition-colors"
                    dir="ltr"
                  >
                    Instagram · @k0srat1
                  </a>
                  <a
                    href="https://t.me/ETUU4"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-[#0E7490] hover:text-[#0E7490] transition-colors"
                    dir="ltr"
                  >
                    Telegram · @ETUU4
                  </a>
                </div>
                <a
                  href="tel:80025050"
                  className="inline-block text-xs font-medium text-rose-700 dark:text-rose-400 hover:underline pt-1"
                >
                  {t.footer.emergencyNote}
                </a>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
              <p>© 2025–2027 PSYCHNOTE. {t.footer.rights}</p>
              <p className="font-medium text-slate-700 dark:text-slate-300">
                {t.footer.developedBy}
              </p>
            </div>
          </div>
        </footer>

        <GlobalSearch
          open={searchOpen}
          onClose={() => setSearchOpen(false)}
          onNavigate={navigate}
        />
        <DailyTipModal
          open={tipModalOpen}
          onClose={() => setTipModalOpen(false)}
          todayTip={dailyTip.todayTip}
          enabled={dailyTip.settings.enabled}
          preferredTime={dailyTip.settings.preferredTime}
          permission={dailyTip.permission}
          onEnable={dailyTip.enableReminders}
          onDisable={dailyTip.disableReminders}
          onTimeChange={dailyTip.setPreferredTime}
          onTest={dailyTip.sendTestNotification}
        />
        <OfflineIndicator />
        <Toaster position="bottom-center" />
      </div>
    </MotionConfig>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}

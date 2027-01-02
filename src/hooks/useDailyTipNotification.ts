import { useCallback, useEffect, useState } from "react";
import { useApp } from "../contexts/LanguageContext";
import {
  DAILY_AWARENESS_TIPS,
  DailyTipItem,
  getDailyTip,
  getTodayKey,
} from "../data/dailyTipsData";

const STORAGE_KEY = "psychnote_daily_tip_settings_v1";

export interface DailyTipSettings {
  enabled: boolean;
  preferredTime: string; // "HH:MM" 24h
  lastNotifiedDate: string;
}

const DEFAULT_SETTINGS: DailyTipSettings = {
  enabled: false,
  preferredTime: "09:00",
  lastNotifiedDate: "",
};

function loadSettings(): DailyTipSettings {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    return { ...DEFAULT_SETTINGS, ...(JSON.parse(raw) as Partial<DailyTipSettings>) };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

function saveSettings(next: DailyTipSettings) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // ignore quota/private-mode errors
  }
}

export function useDailyTipNotification() {
  const { pick, language } = useApp();
  const [settings, setSettings] = useState<DailyTipSettings>(loadSettings);
  const [permission, setPermission] = useState<NotificationPermission | "unsupported">(() => {
    if (typeof window === "undefined" || !("Notification" in window)) {
      return "unsupported";
    }
    return Notification.permission;
  });

  const todayTip: DailyTipItem = getDailyTip();

  const updateSettings = useCallback((patch: Partial<DailyTipSettings>) => {
    setSettings((prev) => {
      const next = { ...prev, ...patch };
      saveSettings(next);
      return next;
    });
  }, []);

  const showTipNotification = useCallback(
    async (tip: DailyTipItem = todayTip, isTest = false): Promise<boolean> => {
      if (typeof window === "undefined" || !("Notification" in window)) return false;
      if (Notification.permission !== "granted") return false;

      const titlePrefix = isTest
        ? pick({
            ar: "PSYCHNOTE · تجربة الإشعار",
            en: "PSYCHNOTE · Test Reminder",
            ku: "PSYCHNOTE · تاقیکرنا ئاگەهداریێ",
          })
        : pick({
            ar: `PSYCHNOTE · ${pick(tip.title)}`,
            en: `PSYCHNOTE · ${pick(tip.title)}`,
            ku: `PSYCHNOTE · ${pick(tip.title)}`,
          });

      const body = pick(tip.message);
      const options: NotificationOptions = {
        body,
        icon: "/pwa-192x192.png",
        badge: "/pwa-192x192.png",
        tag: isTest ? `psychnote-tip-test-${Date.now()}` : `psychnote-tip-${getTodayKey()}`,
        lang: language === "ku" ? "ku-Arab" : language,
        dir: language === "en" ? "ltr" : "rtl",
      };

      try {
        if ("serviceWorker" in navigator) {
          const reg = await navigator.serviceWorker.ready;
          if (reg && typeof reg.showNotification === "function") {
            await reg.showNotification(titlePrefix, options);
            return true;
          }
        }
      } catch {
        // fallback to Notification constructor below
      }

      try {
        new Notification(titlePrefix, options);
        return true;
      } catch {
        return false;
      }
    },
    [pick, language, todayTip]
  );

  const enableReminders = useCallback(async (): Promise<"granted" | "denied" | "unsupported"> => {
    if (typeof window === "undefined" || !("Notification" in window)) {
      setPermission("unsupported");
      return "unsupported";
    }
    try {
      const result = await Notification.requestPermission();
      setPermission(result);
      if (result === "granted") {
        updateSettings({ enabled: true });
        return "granted";
      }
      updateSettings({ enabled: false });
      return "denied";
    } catch {
      return "denied";
    }
  }, [updateSettings]);

  const disableReminders = useCallback(() => {
    updateSettings({ enabled: false });
  }, [updateSettings]);

  // Automatic check on load and every 30s while app/PWA is open
  useEffect(() => {
    if (!settings.enabled) return;
    if (typeof window === "undefined" || !("Notification" in window)) return;
    if (Notification.permission !== "granted") return;

    const checkAndNotify = () => {
      const now = new Date();
      const today = getTodayKey(now);
      if (settings.lastNotifiedDate === today) return;

      const [hh, mm] = settings.preferredTime.split(":").map(Number);
      const targetMinutes = (Number.isFinite(hh) ? hh : 9) * 60 + (Number.isFinite(mm) ? mm : 0);
      const currentMinutes = now.getHours() * 60 + now.getMinutes();

      if (currentMinutes >= targetMinutes) {
        updateSettings({ lastNotifiedDate: today });
        void showTipNotification(getDailyTip(now), false);
      }
    };

    checkAndNotify();
    const timer = window.setInterval(checkAndNotify, 30000);
    return () => window.clearInterval(timer);
  }, [settings.enabled, settings.preferredTime, settings.lastNotifiedDate, showTipNotification, updateSettings]);

  const sendTestNotification = useCallback(async (): Promise<"sent" | "denied" | "unsupported"> => {
    if (typeof window === "undefined" || !("Notification" in window)) {
      setPermission("unsupported");
      return "unsupported";
    }
    let current = Notification.permission;
    if (current === "default") {
      current = await Notification.requestPermission();
      setPermission(current);
    }
    if (current !== "granted") {
      return "denied";
    }
    const randomTip = DAILY_AWARENESS_TIPS[Math.floor(Math.random() * DAILY_AWARENESS_TIPS.length)];
    const ok = await showTipNotification(randomTip, true);
    return ok ? "sent" : "denied";
  }, [showTipNotification]);

  return {
    todayTip,
    settings,
    permission,
    enableReminders,
    disableReminders,
    setPreferredTime: (preferredTime: string) => updateSettings({ preferredTime }),
    sendTestNotification,
  };
}

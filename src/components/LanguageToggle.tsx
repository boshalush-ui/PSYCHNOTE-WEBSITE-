import { useTranslation } from '../contexts/TranslationContext';

export function LanguageToggle() {
  const { language, setLanguage } = useTranslation();

  return (
    <button
      onClick={() => setLanguage(language === 'ar' ? 'en' : 'ar')}
      className="flex items-center gap-2 px-3 py-2 bg-white/90 backdrop-blur-sm border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
      aria-label={language === 'ar' ? 'Switch to English' : 'التبديل إلى العربية'}
    >
      <span className="text-sm font-medium">
        {language === 'ar' ? '🇺🇸 EN' : '🇸🇦 AR'}
      </span>
    </button>
  );
}

import { Home, Languages, ShieldCheck } from 'lucide-react';
import { TRANSLATIONS } from '../i18n/translations';
import { AppScreen, Language } from '../types';

interface TopBarProps {
  currentScreen: AppScreen;
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  onNavigate: (screen: AppScreen) => void;
}

export function TopBar({
  currentScreen,
  language,
  onChangeLanguage,
  onNavigate,
}: TopBarProps) {
  const isHome = currentScreen === 'home';
  const t = TRANSLATIONS[language];

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-slate-200 shadow-xs">
      <div className="max-w-5xl mx-auto px-3 sm:px-6 py-2 flex items-center justify-between gap-2 sm:gap-4 min-h-[60px]">
        {/* Left: App Brand on Home, or Clear Home Button on Feature Screens */}
        {isHome ? (
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="text-left font-bold text-slate-900 tracking-tight text-base sm:text-xl whitespace-nowrap shrink-0 py-2 rounded-lg hover:text-[#0f5c5c] transition-colors"
          >
            {t.appTitleShort}
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-1.5 sm:gap-2 min-h-[46px] px-3 sm:px-4 py-2 rounded-xl bg-[#0f5c5c] text-white font-semibold hover:bg-[#0b4747] active:scale-[0.98] transition-all whitespace-nowrap shrink-0"
            aria-label={t.returnHome}
          >
            <Home className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span>{t.home}</span>
          </button>
        )}

        {/* Desktop quick links */}
        <nav
          aria-label="Primary sections"
          className="hidden lg:flex items-center gap-5 text-base font-medium text-slate-700"
        >
          <button
            type="button"
            onClick={() => onNavigate('sos')}
            className={`py-2 whitespace-nowrap shrink-0 transition-colors hover:text-[#0f5c5c] ${
              currentScreen === 'sos'
                ? 'text-[#0f5c5c] font-bold underline underline-offset-4'
                : ''
            }`}
          >
            {t.navQuickHelp}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('medicines')}
            className={`py-2 whitespace-nowrap shrink-0 transition-colors hover:text-[#0f5c5c] ${
              currentScreen === 'medicines'
                ? 'text-[#0f5c5c] font-bold underline underline-offset-4'
                : ''
            }`}
          >
            {t.navMedicines}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('voice-help')}
            className={`py-2 whitespace-nowrap shrink-0 transition-colors hover:text-[#0f5c5c] ${
              currentScreen === 'voice-help'
                ? 'text-[#0f5c5c] font-bold underline underline-offset-4'
                : ''
            }`}
          >
            {t.navPhoneHelp}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('appointments')}
            className={`py-2 whitespace-nowrap shrink-0 transition-colors hover:text-[#0f5c5c] ${
              currentScreen === 'appointments'
                ? 'text-[#0f5c5c] font-bold underline underline-offset-4'
                : ''
            }`}
          >
            {t.navAppointments}
          </button>
        </nav>

        {/* Right: Visible Language Selector (English / ಕನ್ನಡ) + Privacy */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          <div
            role="group"
            aria-label={t.languageLabel}
            className="inline-flex items-center p-0.5 rounded-xl border border-slate-300 bg-slate-100 shrink-0"
          >
            <Languages
              className="w-4 h-4 text-[#0f5c5c] ml-1.5 mr-1 hidden sm:block shrink-0"
              aria-hidden="true"
            />
            <button
              type="button"
              onClick={() => onChangeLanguage('en')}
              aria-pressed={language === 'en'}
              className={`min-h-[40px] px-2.5 sm:px-3 py-1.5 rounded-lg text-sm font-bold transition-colors whitespace-nowrap ${
                language === 'en'
                  ? 'bg-[#0f5c5c] text-white shadow-xs'
                  : 'text-slate-800 hover:bg-slate-200'
              }`}
            >
              <span className="sm:hidden">EN</span>
              <span className="hidden sm:inline">English</span>
            </button>
            <button
              type="button"
              onClick={() => onChangeLanguage('kn')}
              aria-pressed={language === 'kn'}
              className={`min-h-[40px] px-2.5 sm:px-3 py-1.5 rounded-lg text-sm font-bold transition-colors whitespace-nowrap ${
                language === 'kn'
                  ? 'bg-[#0f5c5c] text-white shadow-xs'
                  : 'text-slate-800 hover:bg-slate-200'
              }`}
            >
              ಕನ್ನಡ
            </button>
          </div>

          {currentScreen !== 'privacy' && (
            <button
              type="button"
              onClick={() => onNavigate('privacy')}
              className="inline-flex items-center gap-1.5 min-h-[44px] px-2.5 sm:px-3.5 py-2 rounded-xl border border-slate-300 bg-slate-50 text-slate-900 font-medium hover:bg-slate-100 active:scale-[0.98] transition-all whitespace-nowrap shrink-0"
              aria-label={t.privacyNav}
            >
              <ShieldCheck
                className="w-5 h-5 text-[#0f5c5c] shrink-0"
                aria-hidden="true"
              />
              <span className="hidden md:inline">{t.privacyNav}</span>
              <span className="md:hidden text-sm font-semibold">
                {t.privacyShort}
              </span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}

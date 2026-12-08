import { Home, ShieldCheck } from 'lucide-react';
import { AppScreen } from '../types';

interface TopBarProps {
  currentScreen: AppScreen;
  onNavigate: (screen: AppScreen) => void;
}

const SCREEN_TITLES: Record<AppScreen, string> = {
  home: 'Senior Assistance',
  sos: 'Quick Help and SOS',
  medicines: 'Medicine Reminders',
  'voice-help': 'Voice-Guided Phone Help',
  appointments: 'Appointments and Visits',
  privacy: 'Data and Privacy',
};

export function TopBar({ currentScreen, onNavigate }: TopBarProps) {
  const isHome = currentScreen === 'home';

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-slate-200 shadow-xs">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-2.5 flex items-center justify-between gap-3 min-h-[60px]">
        {isHome ? (
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="text-left font-bold text-slate-900 tracking-tight text-lg sm:text-xl whitespace-nowrap shrink-0 py-2 rounded-lg hover:text-[#0f5c5c] transition-colors"
          >
            Senior Assistance
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-2 min-h-[48px] px-4 py-2 rounded-xl bg-[#0f5c5c] text-white font-semibold hover:bg-[#0b4747] active:scale-[0.98] transition-all whitespace-nowrap shrink-0"
            aria-label="Return to Home screen"
          >
            <Home className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span>Home</span>
          </button>
        )}

        {/* Desktop quick links for spacious multi-column browsing */}
        <nav
          aria-label="Primary sections"
          className="hidden lg:flex items-center gap-5 text-base font-medium text-slate-700"
        >
          <button
            type="button"
            onClick={() => onNavigate('sos')}
            className={`py-2 whitespace-nowrap shrink-0 transition-colors hover:text-[#0f5c5c] ${
              currentScreen === 'sos' ? 'text-[#0f5c5c] font-bold underline underline-offset-4' : ''
            }`}
          >
            Quick Help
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
            Medicines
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
            Phone Help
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
            Appointments
          </button>
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          {!isHome && (
            <span className="hidden sm:inline lg:hidden text-sm font-semibold text-slate-700 truncate max-w-[220px]">
              {SCREEN_TITLES[currentScreen]}
            </span>
          )}
          {currentScreen !== 'privacy' && (
            <button
              type="button"
              onClick={() => onNavigate('privacy')}
              className="inline-flex items-center gap-2 min-h-[48px] px-3.5 py-2 rounded-xl border border-slate-300 bg-slate-50 text-slate-900 font-medium hover:bg-slate-100 active:scale-[0.98] transition-all whitespace-nowrap shrink-0"
              aria-label="Open Data and Privacy settings"
            >
              <ShieldCheck className="w-5 h-5 text-[#0f5c5c] shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">Data &amp; Privacy</span>
              <span className="sm:hidden">Privacy</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}

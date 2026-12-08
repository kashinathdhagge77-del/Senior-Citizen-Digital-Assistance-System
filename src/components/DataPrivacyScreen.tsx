import { useState } from 'react';
import {
  CheckCircle2,
  Home,
  Languages,
  RotateCcw,
  ShieldCheck,
  Trash2,
  Type,
} from 'lucide-react';
import { TRANSLATIONS } from '../i18n/translations';
import { AppPreferences, AppScreen, Language } from '../types';
import { ConfirmDialog } from './ConfirmDialog';

interface DataPrivacyScreenProps {
  contactCount: number;
  medicineCount: number;
  appointmentCount: number;
  preferences: AppPreferences;
  onToggleTextSize: () => void;
  onChangeLanguage: (lang: Language) => void;
  onResetSampleData: () => void;
  onClearAllData: () => void;
  onNavigate: (screen: AppScreen) => void;
}

export function DataPrivacyScreen({
  contactCount,
  medicineCount,
  appointmentCount,
  preferences,
  onToggleTextSize,
  onChangeLanguage,
  onResetSampleData,
  onClearAllData,
  onNavigate,
}: DataPrivacyScreenProps) {
  const language = preferences.language;
  const t = TRANSLATIONS[language];

  const [confirmMode, setConfirmMode] = useState<'none' | 'reset' | 'clear'>(
    'none'
  );
  const [statusMessageKey, setStatusMessageKey] = useState<
    'none' | 'restored' | 'cleared'
  >('none');

  const handleConfirmReset = () => {
    onResetSampleData();
    setConfirmMode('none');
    setStatusMessageKey('restored');
  };

  const handleConfirmClear = () => {
    onClearAllData();
    setConfirmMode('none');
    setStatusMessageKey('cleared');
  };

  return (
    <div className="space-y-7">
      <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 space-y-4 shadow-xs">
        <div className="flex items-start gap-3">
          <div
            className="p-3 rounded-xl bg-teal-50 text-[#0f5c5c] shrink-0"
            aria-hidden="true"
          >
            <ShieldCheck className="w-7 h-7" />
          </div>
          <div className="space-y-1.5">
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
              {t.privacyScreen.title}
            </h1>
            <p className="text-slate-700">{t.privacyScreen.subtitle}</p>
          </div>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2 text-slate-800">
          <p className="font-semibold text-slate-900">
            {t.privacyScreen.howProtectedTitle}
          </p>
          <ul className="list-disc pl-6 space-y-1">
            <li>{t.privacyScreen.bullet1}</li>
            <li>{t.privacyScreen.bullet2}</li>
            <li>{t.privacyScreen.bullet3}</li>
          </ul>
        </div>
      </section>

      {statusMessageKey !== 'none' && (
        <div
          role="status"
          className="flex items-start gap-3 bg-emerald-50 border-2 border-[#166534] rounded-2xl p-4 sm:p-5 text-[#14532d] font-semibold"
        >
          <CheckCircle2 className="w-6 h-6 shrink-0 mt-0.5" aria-hidden="true" />
          <span>
            {statusMessageKey === 'restored'
              ? t.privacyScreen.restoredMsg
              : t.privacyScreen.clearedMsg}
          </span>
        </div>
      )}

      {/* Language Preference */}
      <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-4 shadow-xs">
        <h2 className="text-xl font-bold text-slate-900">
          {t.privacyScreen.languageHeading}
        </h2>
        <p className="text-slate-700">{t.privacyScreen.languageDesc}</p>
        <div
          role="group"
          aria-label={t.languageLabel}
          className="flex flex-col sm:flex-row gap-3"
        >
          <button
            type="button"
            onClick={() => onChangeLanguage('en')}
            aria-pressed={language === 'en'}
            className={`inline-flex items-center justify-center gap-2.5 min-h-[52px] px-6 py-3 rounded-xl border-2 font-bold transition-all ${
              language === 'en'
                ? 'border-[#0f5c5c] bg-[#0f5c5c] text-white'
                : 'border-slate-300 bg-slate-50 text-slate-900 hover:bg-slate-100'
            }`}
          >
            <Languages className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span>English</span>
          </button>
          <button
            type="button"
            onClick={() => onChangeLanguage('kn')}
            aria-pressed={language === 'kn'}
            className={`inline-flex items-center justify-center gap-2.5 min-h-[52px] px-6 py-3 rounded-xl border-2 font-bold transition-all ${
              language === 'kn'
                ? 'border-[#0f5c5c] bg-[#0f5c5c] text-white'
                : 'border-slate-300 bg-slate-50 text-slate-900 hover:bg-slate-100'
            }`}
          >
            <Languages className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span>ಕನ್ನಡ (Kannada)</span>
          </button>
        </div>
      </section>

      {/* Comfort & Display */}
      <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-4 shadow-xs">
        <h2 className="text-xl font-bold text-slate-900">
          {t.privacyScreen.readingComfort}
        </h2>
        <p className="text-slate-700">{t.privacyScreen.readingComfortDesc}</p>
        <button
          type="button"
          onClick={onToggleTextSize}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 min-h-[52px] px-5 py-3 rounded-xl border-2 border-slate-300 bg-slate-50 text-slate-900 font-semibold hover:bg-slate-100"
        >
          <Type className="w-5 h-5 text-[#0f5c5c]" aria-hidden="true" />
          <span>
            {preferences.textSize === 'large'
              ? t.privacyScreen.textSizeLargerDesc
              : t.privacyScreen.textSizeStandardDesc}
          </span>
        </button>
      </section>

      {/* Summary of Saved Records & Management */}
      <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-5 shadow-xs">
        <div className="space-y-1.5">
          <h2 className="text-xl font-bold text-slate-900">
            {t.privacyScreen.storedHeading}
          </h2>
          <p className="text-slate-700 tabular-nums">
            {t.privacyScreen.storedCounts(
              contactCount,
              medicineCount,
              appointmentCount
            )}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
          <button
            type="button"
            onClick={() => setConfirmMode('reset')}
            className="inline-flex items-center justify-center gap-2.5 min-h-[56px] px-5 py-3 rounded-xl border-2 border-slate-300 bg-slate-50 text-slate-900 font-semibold hover:bg-slate-100"
          >
            <RotateCcw className="w-5 h-5" aria-hidden="true" />
            <span>{t.privacyScreen.restoreSampleBtn}</span>
          </button>

          <button
            type="button"
            onClick={() => setConfirmMode('clear')}
            className="inline-flex items-center justify-center gap-2.5 min-h-[56px] px-5 py-3 rounded-xl border-2 border-red-700 bg-red-50 text-red-900 font-bold hover:bg-red-100"
          >
            <Trash2 className="w-5 h-5" aria-hidden="true" />
            <span>{t.privacyScreen.clearAllBtn}</span>
          </button>
        </div>
      </section>

      <div className="pt-2">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 min-h-[52px] px-6 py-3 rounded-xl border-2 border-slate-300 bg-white text-slate-900 font-semibold hover:bg-slate-100"
        >
          <Home className="w-5 h-5" aria-hidden="true" />
          <span>{t.returnHome}</span>
        </button>
      </div>

      <ConfirmDialog
        open={confirmMode === 'reset'}
        title={t.privacyScreen.restoreTitle}
        description={t.privacyScreen.restoreDesc}
        confirmLabel={t.privacyScreen.restoreConfirm}
        cancelLabel={t.common.cancel}
        tone="primary"
        onConfirm={handleConfirmReset}
        onCancel={() => setConfirmMode('none')}
      />

      <ConfirmDialog
        open={confirmMode === 'clear'}
        title={t.privacyScreen.clearTitle}
        description={t.privacyScreen.clearDesc}
        confirmLabel={t.privacyScreen.clearConfirm}
        cancelLabel={t.privacyScreen.clearCancel}
        tone="danger"
        onConfirm={handleConfirmClear}
        onCancel={() => setConfirmMode('none')}
      />
    </div>
  );
}

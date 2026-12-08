import {
  Calendar,
  Check,
  ChevronRight,
  Languages,
  PhoneCall,
  Pill,
  ShieldCheck,
  SkipForward,
  Type,
  Volume2,
} from 'lucide-react';
import { TRANSLATIONS } from '../i18n/translations';
import {
  AppPreferences,
  AppScreen,
  AppointmentItem,
  Language,
  MedicineReminder,
  MedicineStatus,
} from '../types';
import {
  formatReadableDate,
  formatTime12h,
  getTodayDateKey,
  getTodayWeekday,
  isMedicineScheduledForDay,
  sortAppointmentsChronological,
  sortMedicinesByTime,
} from '../utils/storage';

interface HomeDashboardProps {
  medicines: MedicineReminder[];
  appointments: AppointmentItem[];
  preferences: AppPreferences;
  onNavigate: (screen: AppScreen) => void;
  onUpdateMedicineStatus: (
    id: string,
    status: 'taken' | 'skipped' | 'upcoming'
  ) => void;
  onToggleTextSize: () => void;
  onChangeLanguage: (lang: Language) => void;
}

export function HomeDashboard({
  medicines,
  appointments,
  preferences,
  onNavigate,
  onUpdateMedicineStatus,
  onToggleTextSize,
  onChangeLanguage,
}: HomeDashboardProps) {
  const language = preferences.language;
  const t = TRANSLATIONS[language];
  const todayKey = getTodayDateKey();
  const todayWeekday = getTodayWeekday();
  const todayWeekdayLabel = t.weekdays[todayWeekday];

  const todayDisplay = new Date().toLocaleDateString(
    language === 'kn' ? 'kn-IN' : 'en-US',
    {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    }
  );

  const todaysMedicines = sortMedicinesByTime(
    medicines.filter((med) => isMedicineScheduledForDay(med, todayWeekday))
  );

  const upcomingAppointments = sortAppointmentsChronological(
    appointments.filter((appt) => !appt.completed && appt.date >= todayKey)
  );
  const todaysAppointments = upcomingAppointments.filter(
    (appt) => appt.date === todayKey
  );
  const previewAppointments =
    todaysAppointments.length > 0
      ? todaysAppointments
      : upcomingAppointments.slice(0, 3);

  return (
    <div className="space-y-8">
      {/* Welcoming Intro Section */}
      <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 shadow-xs space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-2 max-w-2xl">
            <p className="text-sm font-semibold text-[#0f5c5c] tabular-nums">
              {todayDisplay}
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 leading-tight">
              {t.appTitleFull}
            </h1>
            <p className="text-slate-700">{t.homeScreen.introSubtitle}</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            {/* Explicit Language Picker Card on Home for Easy Access */}
            <div
              role="group"
              aria-label={t.languageLabel}
              className="inline-flex items-center p-1 rounded-xl border-2 border-slate-300 bg-slate-50 min-h-[52px]"
            >
              <Languages
                className="w-5 h-5 text-[#0f5c5c] mx-2 shrink-0"
                aria-hidden="true"
              />
              <button
                type="button"
                onClick={() => onChangeLanguage('en')}
                aria-pressed={language === 'en'}
                className={`flex-1 sm:flex-initial min-h-[42px] px-3.5 py-1.5 rounded-lg font-bold transition-colors ${
                  language === 'en'
                    ? 'bg-[#0f5c5c] text-white'
                    : 'text-slate-900 hover:bg-slate-200'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => onChangeLanguage('kn')}
                aria-pressed={language === 'kn'}
                className={`flex-1 sm:flex-initial min-h-[42px] px-3.5 py-1.5 rounded-lg font-bold transition-colors ${
                  language === 'kn'
                    ? 'bg-[#0f5c5c] text-white'
                    : 'text-slate-900 hover:bg-slate-200'
                }`}
              >
                ಕನ್ನಡ
              </button>
            </div>

            <button
              type="button"
              onClick={onToggleTextSize}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 min-h-[52px] px-5 py-3 rounded-xl border-2 border-slate-300 bg-slate-50 text-slate-900 font-semibold hover:bg-slate-100 active:scale-[0.98] transition-all"
            >
              <Type className="w-5 h-5 text-[#0f5c5c]" aria-hidden="true" />
              <span>
                {preferences.textSize === 'large'
                  ? t.homeScreen.textSizeLargerOn
                  : t.homeScreen.textSizeStandard}
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* Four Main Feature Cards */}
      <section aria-labelledby="main-features-heading" className="space-y-4">
        <h2
          id="main-features-heading"
          className="text-xl sm:text-2xl font-bold text-slate-900"
        >
          {t.homeScreen.whatToDo}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {/* Card 1: Quick Help and SOS */}
          <button
            type="button"
            onClick={() => onNavigate('sos')}
            className="text-left bg-white rounded-2xl border-2 border-red-200 hover:border-red-700 p-5 sm:p-6 shadow-xs hover:shadow-sm transition-all flex items-start justify-between gap-4 min-h-[120px] active:scale-[0.99]"
          >
            <div className="flex items-start gap-4">
              <div
                className="p-3.5 rounded-2xl bg-red-700 text-white shrink-0"
                aria-hidden="true"
              >
                <PhoneCall className="w-7 h-7" />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-xl font-bold text-slate-900">
                  {t.homeScreen.cards.sosTitle}
                </h3>
                <p className="text-slate-700">{t.homeScreen.cards.sosDesc}</p>
              </div>
            </div>
            <ChevronRight
              className="w-6 h-6 text-slate-500 shrink-0 mt-1"
              aria-hidden="true"
            />
          </button>

          {/* Card 2: Medicine Reminders */}
          <button
            type="button"
            onClick={() => onNavigate('medicines')}
            className="text-left bg-white rounded-2xl border-2 border-slate-200 hover:border-[#0f5c5c] p-5 sm:p-6 shadow-xs hover:shadow-sm transition-all flex items-start justify-between gap-4 min-h-[120px] active:scale-[0.99]"
          >
            <div className="flex items-start gap-4">
              <div
                className="p-3.5 rounded-2xl bg-[#0f5c5c] text-white shrink-0"
                aria-hidden="true"
              >
                <Pill className="w-7 h-7" />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-xl font-bold text-slate-900">
                  {t.homeScreen.cards.medsTitle}
                </h3>
                <p className="text-slate-700">{t.homeScreen.cards.medsDesc}</p>
              </div>
            </div>
            <ChevronRight
              className="w-6 h-6 text-slate-500 shrink-0 mt-1"
              aria-hidden="true"
            />
          </button>

          {/* Card 3: Voice-Guided Phone Help */}
          <button
            type="button"
            onClick={() => onNavigate('voice-help')}
            className="text-left bg-white rounded-2xl border-2 border-slate-200 hover:border-[#0f5c5c] p-5 sm:p-6 shadow-xs hover:shadow-sm transition-all flex items-start justify-between gap-4 min-h-[120px] active:scale-[0.99]"
          >
            <div className="flex items-start gap-4">
              <div
                className="p-3.5 rounded-2xl bg-slate-800 text-white shrink-0"
                aria-hidden="true"
              >
                <Volume2 className="w-7 h-7" />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-xl font-bold text-slate-900">
                  {t.homeScreen.cards.voiceTitle}
                </h3>
                <p className="text-slate-700">{t.homeScreen.cards.voiceDesc}</p>
              </div>
            </div>
            <ChevronRight
              className="w-6 h-6 text-slate-500 shrink-0 mt-1"
              aria-hidden="true"
            />
          </button>

          {/* Card 4: Appointments and Visits */}
          <button
            type="button"
            onClick={() => onNavigate('appointments')}
            className="text-left bg-white rounded-2xl border-2 border-slate-200 hover:border-[#0f5c5c] p-5 sm:p-6 shadow-xs hover:shadow-sm transition-all flex items-start justify-between gap-4 min-h-[120px] active:scale-[0.99]"
          >
            <div className="flex items-start gap-4">
              <div
                className="p-3.5 rounded-2xl bg-[#1e4d6b] text-white shrink-0"
                aria-hidden="true"
              >
                <Calendar className="w-7 h-7" />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-xl font-bold text-slate-900">
                  {t.homeScreen.cards.apptsTitle}
                </h3>
                <p className="text-slate-700">{t.homeScreen.cards.apptsDesc}</p>
              </div>
            </div>
            <ChevronRight
              className="w-6 h-6 text-slate-500 shrink-0 mt-1"
              aria-hidden="true"
            />
          </button>
        </div>
      </section>

      {/* Today's Upcoming Reminders Summary */}
      <section aria-labelledby="today-summary-heading" className="space-y-4">
        <h2
          id="today-summary-heading"
          className="text-xl sm:text-2xl font-bold text-slate-900"
        >
          {t.homeScreen.todaysReminders}
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-start">
          {/* Today's Medicines */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-4 shadow-xs">
            <div className="flex items-center justify-between gap-3 border-b border-slate-200 pb-3">
              <h3 className="text-lg font-bold text-slate-900">
                {t.homeScreen.todaysMedicines}
              </h3>
              <button
                type="button"
                onClick={() => onNavigate('medicines')}
                className="min-h-[44px] px-3 py-1.5 text-base font-semibold text-[#0f5c5c] hover:underline whitespace-nowrap shrink-0"
              >
                {t.homeScreen.manageAll}
              </button>
            </div>

            {todaysMedicines.length === 0 ? (
              <div className="py-4 space-y-3">
                <p className="text-slate-700">
                  {t.homeScreen.noMedsToday(todayWeekdayLabel)}
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('medicines')}
                  className="inline-flex items-center justify-center min-h-[48px] px-4 py-2.5 rounded-xl border border-slate-300 bg-slate-50 font-semibold text-slate-900 hover:bg-slate-100"
                >
                  {t.homeScreen.openMeds}
                </button>
              </div>
            ) : (
              <ul className="divide-y divide-slate-200">
                {todaysMedicines.map((med) => {
                  const status: MedicineStatus =
                    med.statusByDate[todayKey] ?? 'upcoming';
                  return (
                    <li
                      key={med.id}
                      className="py-4 first:pt-1 last:pb-1 space-y-3"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <span className="font-bold text-slate-900">
                          {med.name}
                        </span>
                        <span className="text-base font-semibold text-[#0f5c5c] tabular-nums">
                          {formatTime12h(med.time, language)}
                        </span>
                      </div>

                      <div className="text-sm font-medium text-slate-700">
                        {status === 'taken' && (
                          <span className="text-[#166534] font-bold">
                            {t.homeScreen.statusTakenToday}
                          </span>
                        )}
                        {status === 'skipped' && (
                          <span className="text-[#92400e] font-bold">
                            {t.homeScreen.statusSkippedToday}
                          </span>
                        )}
                        {status === 'upcoming' && (
                          <span>{t.homeScreen.statusWaiting}</span>
                        )}
                        {med.instructions && (
                          <>
                            <span aria-hidden="true"> · </span>
                            <span>{med.instructions}</span>
                          </>
                        )}
                      </div>

                      {status === 'upcoming' ? (
                        <div className="flex flex-wrap gap-2.5">
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateMedicineStatus(med.id, 'taken')
                            }
                            className="inline-flex items-center justify-center gap-2 min-h-[48px] px-4 py-2 rounded-xl bg-[#166534] text-white font-semibold hover:bg-[#14532d] active:scale-[0.98] transition-all"
                          >
                            <Check className="w-5 h-5" aria-hidden="true" />
                            <span>{t.homeScreen.taken}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateMedicineStatus(med.id, 'skipped')
                            }
                            className="inline-flex items-center justify-center gap-2 min-h-[48px] px-4 py-2 rounded-xl border border-slate-300 bg-slate-50 text-slate-900 font-semibold hover:bg-slate-100 active:scale-[0.98] transition-all"
                          >
                            <SkipForward
                              className="w-5 h-5"
                              aria-hidden="true"
                            />
                            <span>{t.homeScreen.skip}</span>
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateMedicineStatus(med.id, 'upcoming')
                          }
                          className="min-h-[44px] px-3 py-1.5 text-sm font-semibold text-slate-700 underline hover:text-slate-900"
                        >
                          {t.homeScreen.undoToday}
                        </button>
                      )}
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          {/* Upcoming Appointments */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-4 shadow-xs">
            <div className="flex items-center justify-between gap-3 border-b border-slate-200 pb-3">
              <h3 className="text-lg font-bold text-slate-900">
                {todaysAppointments.length > 0
                  ? t.homeScreen.todaysAppts
                  : t.homeScreen.nextAppts}
              </h3>
              <button
                type="button"
                onClick={() => onNavigate('appointments')}
                className="min-h-[44px] px-3 py-1.5 text-base font-semibold text-[#0f5c5c] hover:underline whitespace-nowrap shrink-0"
              >
                {t.homeScreen.manageAll}
              </button>
            </div>

            {previewAppointments.length === 0 ? (
              <div className="py-4 space-y-3">
                <p className="text-slate-700">
                  {t.homeScreen.noUpcomingAppts}
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('appointments')}
                  className="inline-flex items-center justify-center min-h-[48px] px-4 py-2.5 rounded-xl border border-slate-300 bg-slate-50 font-semibold text-slate-900 hover:bg-slate-100"
                >
                  {t.homeScreen.addApptBtn}
                </button>
              </div>
            ) : (
              <ul className="divide-y divide-slate-200">
                {previewAppointments.map((appt) => (
                  <li
                    key={appt.id}
                    className="py-4 first:pt-1 last:pb-1 space-y-1.5"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="font-bold text-slate-900">
                        {appt.title}
                      </span>
                      <span className="text-base font-semibold text-[#0f5c5c] tabular-nums">
                        {formatTime12h(appt.time, language)}
                      </span>
                    </div>
                    <p className="text-sm text-slate-700">
                      <span>{t.categories[appt.category]}</span>
                      <span aria-hidden="true"> · </span>
                      <span className="tabular-nums">
                        {formatReadableDate(appt.date, language)}
                      </span>
                    </p>
                    <p className="text-sm text-slate-700">
                      {t.common.placeLabel}: {appt.place}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>

      {/* Device Storage Reassurance Footer Card */}
      <section className="bg-slate-100 rounded-2xl border border-slate-200 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <ShieldCheck
            className="w-6 h-6 text-[#0f5c5c] shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <p className="text-base text-slate-800">
            <strong>{t.homeScreen.privacyTitle}</strong>{' '}
            {t.homeScreen.privacyBody}
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('privacy')}
          className="min-h-[48px] px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-900 font-semibold hover:bg-slate-50 whitespace-nowrap shrink-0"
        >
          {t.homeScreen.manageDeviceData}
        </button>
      </section>
    </div>
  );
}

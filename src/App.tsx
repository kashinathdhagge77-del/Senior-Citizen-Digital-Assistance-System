import { useCallback, useEffect, useState } from 'react';
import { AppointmentReminders } from './components/AppointmentReminders';
import { DataPrivacyScreen } from './components/DataPrivacyScreen';
import { HomeDashboard } from './components/HomeDashboard';
import { InAppReminderBanner } from './components/InAppReminderBanner';
import { MedicineReminders } from './components/MedicineReminders';
import { QuickHelpSOS } from './components/QuickHelpSOS';
import { TopBar } from './components/TopBar';
import { VoicePhoneHelp } from './components/VoicePhoneHelp';
import {
  getSampleAppointments,
  getSampleContacts,
  getSampleMedicines,
  localizeSampleAppointment,
  localizeSampleContact,
  localizeSampleMedicine,
} from './data/sampleData';
import { TRANSLATIONS } from './i18n/translations';
import {
  AppPreferences,
  AppScreen,
  AppointmentItem,
  InAppAlert,
  Language,
  MedicineReminder,
  TrustedContact,
} from './types';
import {
  clearAllAppStorage,
  formatTime12h,
  getCurrentTimeHHMM,
  getDefaultPreferences,
  getTodayDateKey,
  getTodayWeekday,
  isMedicineScheduledForDay,
  readFromStorage,
  readPreferences,
  STORAGE_KEYS,
  writeToStorage,
} from './utils/storage';

function loadInitialContacts(language: Language): TrustedContact[] {
  const existing = window.localStorage.getItem(STORAGE_KEYS.CONTACTS);
  if (existing === null) {
    const sample = getSampleContacts(language);
    writeToStorage(STORAGE_KEYS.CONTACTS, sample);
    return sample;
  }
  return readFromStorage<TrustedContact[]>(STORAGE_KEYS.CONTACTS, []).map((c) =>
    localizeSampleContact(c, language)
  );
}

function loadInitialMedicines(language: Language): MedicineReminder[] {
  const existing = window.localStorage.getItem(STORAGE_KEYS.MEDICINES);
  if (existing === null) {
    const sample = getSampleMedicines(language);
    writeToStorage(STORAGE_KEYS.MEDICINES, sample);
    return sample;
  }
  return readFromStorage<MedicineReminder[]>(STORAGE_KEYS.MEDICINES, []).map(
    (m) => localizeSampleMedicine(m, language)
  );
}

function loadInitialAppointments(language: Language): AppointmentItem[] {
  const existing = window.localStorage.getItem(STORAGE_KEYS.APPOINTMENTS);
  if (existing === null) {
    const sample = getSampleAppointments(language);
    writeToStorage(STORAGE_KEYS.APPOINTMENTS, sample);
    return sample;
  }
  return readFromStorage<AppointmentItem[]>(STORAGE_KEYS.APPOINTMENTS, []).map(
    (a) => localizeSampleAppointment(a, language)
  );
}

function getBrowserNotificationPermission():
  | NotificationPermission
  | 'unsupported' {
  if (typeof window === 'undefined' || !('Notification' in window)) {
    return 'unsupported';
  }
  return Notification.permission;
}

export default function App() {
  const [preferences, setPreferences] =
    useState<AppPreferences>(readPreferences);
  const language = preferences.language;
  const t = TRANSLATIONS[language];

  const [currentScreen, setCurrentScreen] = useState<AppScreen>('home');
  const [contacts, setContacts] = useState<TrustedContact[]>(() =>
    loadInitialContacts(preferences.language)
  );
  const [medicines, setMedicines] = useState<MedicineReminder[]>(() =>
    loadInitialMedicines(preferences.language)
  );
  const [appointments, setAppointments] = useState<AppointmentItem[]>(() =>
    loadInitialAppointments(preferences.language)
  );

  const [permissionState, setPermissionState] = useState<
    NotificationPermission | 'unsupported'
  >(getBrowserNotificationPermission);

  const [dismissedAlertIds, setDismissedAlertIds] = useState<string[]>(() =>
    readFromStorage<string[]>(STORAGE_KEYS.DISMISSED_ALERTS, [])
  );
  const [activeAlert, setActiveAlert] = useState<InAppAlert | null>(null);

  // Sync text size, document lang, page title, and preferences in localStorage
  useEffect(() => {
    const root = document.documentElement;
    if (preferences.textSize === 'large') {
      root.classList.add('text-extra-large');
    } else {
      root.classList.remove('text-extra-large');
    }
    root.lang = preferences.language;
    document.title = TRANSLATIONS[preferences.language].appTitleFull;
    writeToStorage(STORAGE_KEYS.PREFERENCES, preferences);
  }, [preferences]);

  const handleNavigate = useCallback((screen: AppScreen) => {
    setCurrentScreen(screen);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleChangeLanguage = useCallback((nextLang: Language) => {
    setPreferences((prev) => ({ ...prev, language: nextLang }));
    setContacts((prev) => {
      const next = prev.map((c) => localizeSampleContact(c, nextLang));
      writeToStorage(STORAGE_KEYS.CONTACTS, next);
      return next;
    });
    setMedicines((prev) => {
      const next = prev.map((m) => localizeSampleMedicine(m, nextLang));
      writeToStorage(STORAGE_KEYS.MEDICINES, next);
      return next;
    });
    setAppointments((prev) => {
      const next = prev.map((a) => localizeSampleAppointment(a, nextLang));
      writeToStorage(STORAGE_KEYS.APPOINTMENTS, next);
      return next;
    });
    setActiveAlert(null);
  }, []);

  const handleSaveContacts = useCallback((next: TrustedContact[]) => {
    setContacts(next);
    writeToStorage(STORAGE_KEYS.CONTACTS, next);
  }, []);

  const handleSaveMedicines = useCallback((next: MedicineReminder[]) => {
    setMedicines(next);
    writeToStorage(STORAGE_KEYS.MEDICINES, next);
  }, []);

  const handleSaveAppointments = useCallback((next: AppointmentItem[]) => {
    setAppointments(next);
    writeToStorage(STORAGE_KEYS.APPOINTMENTS, next);
  }, []);

  const handleUpdateMedicineStatus = useCallback(
    (id: string, status: 'taken' | 'skipped' | 'upcoming') => {
      const todayKey = getTodayDateKey();
      setMedicines((prev) => {
        const updated = prev.map((med) => {
          if (med.id !== id) return med;
          const nextMap = { ...med.statusByDate };
          if (status === 'upcoming') {
            delete nextMap[todayKey];
          } else {
            nextMap[todayKey] = status;
          }
          return { ...med, statusByDate: nextMap };
        });
        writeToStorage(STORAGE_KEYS.MEDICINES, updated);
        return updated;
      });
    },
    []
  );

  const handleToggleTextSize = useCallback(() => {
    setPreferences((prev) => ({
      ...prev,
      textSize: prev.textSize === 'large' ? 'standard' : 'large',
    }));
  }, []);

  const handleRequestNotifications = useCallback(async () => {
    if (typeof window === 'undefined' || !('Notification' in window)) {
      setPermissionState('unsupported');
      return;
    }

    try {
      const result = await Notification.requestPermission();
      setPermissionState(result);
      if (result === 'granted') {
        setPreferences((prev) => ({ ...prev, notificationsEnabled: true }));
      } else {
        setPreferences((prev) => ({ ...prev, notificationsEnabled: false }));
      }
    } catch {
      setPermissionState(Notification.permission);
    }
  }, []);

  const handleDisableNotifications = useCallback(() => {
    setPreferences((prev) => ({ ...prev, notificationsEnabled: false }));
  }, []);

  const handleResetSampleData = useCallback(() => {
    const sampleContacts = getSampleContacts(language);
    const sampleMedicines = getSampleMedicines(language);
    const sampleAppointments = getSampleAppointments(language);

    setContacts(sampleContacts);
    setMedicines(sampleMedicines);
    setAppointments(sampleAppointments);
    setDismissedAlertIds([]);
    setActiveAlert(null);

    writeToStorage(STORAGE_KEYS.CONTACTS, sampleContacts);
    writeToStorage(STORAGE_KEYS.MEDICINES, sampleMedicines);
    writeToStorage(STORAGE_KEYS.APPOINTMENTS, sampleAppointments);
    writeToStorage(STORAGE_KEYS.DISMISSED_ALERTS, []);
  }, [language]);

  const handleClearAllData = useCallback(() => {
    const currentLang = preferences.language;
    clearAllAppStorage();
    setContacts([]);
    setMedicines([]);
    setAppointments([]);
    setDismissedAlertIds([]);
    setActiveAlert(null);
    const resetPrefs: AppPreferences = {
      ...getDefaultPreferences(),
      language: currentLang,
    };
    setPreferences(resetPrefs);

    writeToStorage(STORAGE_KEYS.CONTACTS, []);
    writeToStorage(STORAGE_KEYS.MEDICINES, []);
    writeToStorage(STORAGE_KEYS.APPOINTMENTS, []);
    writeToStorage(STORAGE_KEYS.PREFERENCES, resetPrefs);
    writeToStorage(STORAGE_KEYS.DISMISSED_ALERTS, []);
  }, [preferences.language]);

  const dismissAlert = useCallback((alertId: string) => {
    setDismissedAlertIds((prev) => {
      const next = prev.includes(alertId) ? prev : [...prev, alertId];
      writeToStorage(STORAGE_KEYS.DISMISSED_ALERTS, next);
      return next;
    });
    setActiveAlert((curr) => (curr?.id === alertId ? null : curr));
  }, []);

  const handleAlertPrimaryAction = useCallback(
    (alert: InAppAlert) => {
      if (alert.kind === 'medicine') {
        handleUpdateMedicineStatus(alert.itemId, 'taken');
      } else {
        setAppointments((prev) => {
          const updated = prev.map((a) =>
            a.id === alert.itemId ? { ...a, completed: true } : a
          );
          writeToStorage(STORAGE_KEYS.APPOINTMENTS, updated);
          return updated;
        });
      }
      dismissAlert(alert.id);
    },
    [dismissAlert, handleUpdateMedicineStatus]
  );

  // Check for due reminders while the website is open
  useEffect(() => {
    const checkDueReminders = () => {
      const now = new Date();
      const todayKey = getTodayDateKey(now);
      const todayWeekday = getTodayWeekday(now);
      const currentHHMM = getCurrentTimeHHMM(now);
      const activeTranslations = TRANSLATIONS[language];

      for (const med of medicines) {
        if (!isMedicineScheduledForDay(med, todayWeekday)) continue;
        if (med.statusByDate[todayKey]) continue;
        if (med.time !== currentHHMM) continue;

        const alertId = `med-${med.id}-${todayKey}-${med.time}`;
        if (dismissedAlertIds.includes(alertId)) continue;

        const timeLabel = formatTime12h(med.time, language);
        const nextAlert: InAppAlert = {
          id: alertId,
          kind: 'medicine',
          itemId: med.id,
          title: med.name,
          subtitle:
            med.instructions || activeTranslations.inAppAlert.medDueFallback,
          timeLabel,
        };
        setActiveAlert(nextAlert);

        if (
          preferences.notificationsEnabled &&
          typeof window !== 'undefined' &&
          'Notification' in window &&
          Notification.permission === 'granted'
        ) {
          try {
            new Notification(
              `${activeTranslations.inAppAlert.medicineNow}: ${med.name}`,
              {
                body: med.instructions || timeLabel,
              }
            );
          } catch {
            // Ignore notification errors in restricted browser contexts
          }
        }
        return;
      }

      for (const appt of appointments) {
        if (appt.completed) continue;
        if (appt.date !== todayKey || appt.time !== currentHHMM) continue;

        const alertId = `appt-${appt.id}-${todayKey}-${appt.time}`;
        if (dismissedAlertIds.includes(alertId)) continue;

        const timeLabel = formatTime12h(appt.time, language);
        const nextAlert: InAppAlert = {
          id: alertId,
          kind: 'appointment',
          itemId: appt.id,
          title: appt.title,
          subtitle: `${activeTranslations.categories[appt.category]} · ${
            activeTranslations.common.placeLabel
          }: ${appt.place}`,
          timeLabel,
        };
        setActiveAlert(nextAlert);

        if (
          preferences.notificationsEnabled &&
          typeof window !== 'undefined' &&
          'Notification' in window &&
          Notification.permission === 'granted'
        ) {
          try {
            new Notification(
              `${activeTranslations.inAppAlert.appointmentUpcoming}: ${appt.title}`,
              {
                body: `${timeLabel} · ${appt.place}`,
              }
            );
          } catch {
            // Ignore notification errors
          }
        }
        return;
      }
    };

    checkDueReminders();
    const timer = window.setInterval(checkDueReminders, 15000);
    return () => window.clearInterval(timer);
  }, [
    appointments,
    dismissedAlertIds,
    language,
    medicines,
    preferences.notificationsEnabled,
  ]);

  return (
    <div className="min-h-screen flex flex-col bg-[#f6f7f5] text-slate-900">
      <TopBar
        currentScreen={currentScreen}
        language={language}
        onChangeLanguage={handleChangeLanguage}
        onNavigate={handleNavigate}
      />

      <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {activeAlert && (
          <InAppReminderBanner
            alert={activeAlert}
            language={language}
            onPrimaryAction={handleAlertPrimaryAction}
            onDismiss={dismissAlert}
          />
        )}

        {currentScreen === 'home' && (
          <HomeDashboard
            medicines={medicines}
            appointments={appointments}
            preferences={preferences}
            onNavigate={handleNavigate}
            onUpdateMedicineStatus={handleUpdateMedicineStatus}
            onToggleTextSize={handleToggleTextSize}
            onChangeLanguage={handleChangeLanguage}
          />
        )}

        {currentScreen === 'sos' && (
          <QuickHelpSOS
            language={language}
            contacts={contacts}
            onSaveContacts={handleSaveContacts}
            onNavigate={handleNavigate}
          />
        )}

        {currentScreen === 'medicines' && (
          <MedicineReminders
            language={language}
            medicines={medicines}
            notificationsEnabled={preferences.notificationsEnabled}
            permissionState={permissionState}
            onSaveMedicines={handleSaveMedicines}
            onUpdateMedicineStatus={handleUpdateMedicineStatus}
            onRequestNotifications={handleRequestNotifications}
            onDisableNotifications={handleDisableNotifications}
            onNavigate={handleNavigate}
          />
        )}

        {currentScreen === 'voice-help' && (
          <VoicePhoneHelp language={language} onNavigate={handleNavigate} />
        )}

        {currentScreen === 'appointments' && (
          <AppointmentReminders
            language={language}
            appointments={appointments}
            notificationsEnabled={preferences.notificationsEnabled}
            permissionState={permissionState}
            onSaveAppointments={handleSaveAppointments}
            onRequestNotifications={handleRequestNotifications}
            onDisableNotifications={handleDisableNotifications}
            onNavigate={handleNavigate}
          />
        )}

        {currentScreen === 'privacy' && (
          <DataPrivacyScreen
            contactCount={contacts.length}
            medicineCount={medicines.length}
            appointmentCount={appointments.length}
            preferences={preferences}
            onToggleTextSize={handleToggleTextSize}
            onChangeLanguage={handleChangeLanguage}
            onResetSampleData={handleResetSampleData}
            onClearAllData={handleClearAllData}
            onNavigate={handleNavigate}
          />
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white mt-8">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm text-slate-700">
          <p>{t.footer.left}</p>
          <p>{t.footer.right}</p>
        </div>
      </footer>
    </div>
  );
}

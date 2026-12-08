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
} from './data/sampleData';
import {
  AppPreferences,
  AppScreen,
  AppointmentItem,
  InAppAlert,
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
  STORAGE_KEYS,
  writeToStorage,
} from './utils/storage';

function loadInitialContacts(): TrustedContact[] {
  const existing = window.localStorage.getItem(STORAGE_KEYS.CONTACTS);
  if (existing === null) {
    const sample = getSampleContacts();
    writeToStorage(STORAGE_KEYS.CONTACTS, sample);
    return sample;
  }
  return readFromStorage<TrustedContact[]>(STORAGE_KEYS.CONTACTS, []);
}

function loadInitialMedicines(): MedicineReminder[] {
  const existing = window.localStorage.getItem(STORAGE_KEYS.MEDICINES);
  if (existing === null) {
    const sample = getSampleMedicines();
    writeToStorage(STORAGE_KEYS.MEDICINES, sample);
    return sample;
  }
  return readFromStorage<MedicineReminder[]>(STORAGE_KEYS.MEDICINES, []);
}

function loadInitialAppointments(): AppointmentItem[] {
  const existing = window.localStorage.getItem(STORAGE_KEYS.APPOINTMENTS);
  if (existing === null) {
    const sample = getSampleAppointments();
    writeToStorage(STORAGE_KEYS.APPOINTMENTS, sample);
    return sample;
  }
  return readFromStorage<AppointmentItem[]>(STORAGE_KEYS.APPOINTMENTS, []);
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
  const [currentScreen, setCurrentScreen] = useState<AppScreen>('home');
  const [contacts, setContacts] = useState<TrustedContact[]>(loadInitialContacts);
  const [medicines, setMedicines] =
    useState<MedicineReminder[]>(loadInitialMedicines);
  const [appointments, setAppointments] = useState<AppointmentItem[]>(
    loadInitialAppointments
  );
  const [preferences, setPreferences] = useState<AppPreferences>(() =>
    readFromStorage<AppPreferences>(
      STORAGE_KEYS.PREFERENCES,
      getDefaultPreferences()
    )
  );

  const [permissionState, setPermissionState] = useState<
    NotificationPermission | 'unsupported'
  >(getBrowserNotificationPermission);

  const [dismissedAlertIds, setDismissedAlertIds] = useState<string[]>(() =>
    readFromStorage<string[]>(STORAGE_KEYS.DISMISSED_ALERTS, [])
  );
  const [activeAlert, setActiveAlert] = useState<InAppAlert | null>(null);

  // Apply text size preference to root <html> element for consistent rem scaling
  useEffect(() => {
    const root = document.documentElement;
    if (preferences.textSize === 'large') {
      root.classList.add('text-extra-large');
    } else {
      root.classList.remove('text-extra-large');
    }
    writeToStorage(STORAGE_KEYS.PREFERENCES, preferences);
  }, [preferences]);

  const handleNavigate = useCallback((screen: AppScreen) => {
    setCurrentScreen(screen);
    window.scrollTo({ top: 0, behavior: 'smooth' });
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
    const sampleContacts = getSampleContacts();
    const sampleMedicines = getSampleMedicines();
    const sampleAppointments = getSampleAppointments();

    setContacts(sampleContacts);
    setMedicines(sampleMedicines);
    setAppointments(sampleAppointments);
    setDismissedAlertIds([]);
    setActiveAlert(null);

    writeToStorage(STORAGE_KEYS.CONTACTS, sampleContacts);
    writeToStorage(STORAGE_KEYS.MEDICINES, sampleMedicines);
    writeToStorage(STORAGE_KEYS.APPOINTMENTS, sampleAppointments);
    writeToStorage(STORAGE_KEYS.DISMISSED_ALERTS, []);
  }, []);

  const handleClearAllData = useCallback(() => {
    clearAllAppStorage();
    setContacts([]);
    setMedicines([]);
    setAppointments([]);
    setDismissedAlertIds([]);
    setActiveAlert(null);
    setPreferences(getDefaultPreferences());

    // Persist explicit empty arrays so refreshing preserves cleared state
    writeToStorage(STORAGE_KEYS.CONTACTS, []);
    writeToStorage(STORAGE_KEYS.MEDICINES, []);
    writeToStorage(STORAGE_KEYS.APPOINTMENTS, []);
    writeToStorage(STORAGE_KEYS.PREFERENCES, getDefaultPreferences());
    writeToStorage(STORAGE_KEYS.DISMISSED_ALERTS, []);
  }, []);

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

      // 1. Check due medicine reminders for current minute
      for (const med of medicines) {
        if (!isMedicineScheduledForDay(med, todayWeekday)) continue;
        if (med.statusByDate[todayKey]) continue;
        if (med.time !== currentHHMM) continue;

        const alertId = `med-${med.id}-${todayKey}-${med.time}`;
        if (dismissedAlertIds.includes(alertId)) continue;

        const nextAlert: InAppAlert = {
          id: alertId,
          kind: 'medicine',
          itemId: med.id,
          title: med.name,
          subtitle: med.instructions || 'Scheduled for right now.',
          timeLabel: formatTime12h(med.time),
        };
        setActiveAlert(nextAlert);

        if (
          preferences.notificationsEnabled &&
          typeof window !== 'undefined' &&
          'Notification' in window &&
          Notification.permission === 'granted'
        ) {
          try {
            new Notification(`Medicine Reminder: ${med.name}`, {
              body: med.instructions || `Scheduled for ${nextAlert.timeLabel}`,
            });
          } catch {
            // Ignore notification errors in restricted browser contexts
          }
        }
        return;
      }

      // 2. Check due appointments for current minute
      for (const appt of appointments) {
        if (appt.completed) continue;
        if (appt.date !== todayKey || appt.time !== currentHHMM) continue;

        const alertId = `appt-${appt.id}-${todayKey}-${appt.time}`;
        if (dismissedAlertIds.includes(alertId)) continue;

        const nextAlert: InAppAlert = {
          id: alertId,
          kind: 'appointment',
          itemId: appt.id,
          title: appt.title,
          subtitle: `${appt.category} · Place: ${appt.place}`,
          timeLabel: formatTime12h(appt.time),
        };
        setActiveAlert(nextAlert);

        if (
          preferences.notificationsEnabled &&
          typeof window !== 'undefined' &&
          'Notification' in window &&
          Notification.permission === 'granted'
        ) {
          try {
            new Notification(`Appointment Reminder: ${appt.title}`, {
              body: `${nextAlert.timeLabel} at ${appt.place}`,
            });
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
    medicines,
    preferences.notificationsEnabled,
  ]);

  return (
    <div className="min-h-screen flex flex-col bg-[#f6f7f5] text-slate-900">
      <TopBar currentScreen={currentScreen} onNavigate={handleNavigate} />

      <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {activeAlert && (
          <InAppReminderBanner
            alert={activeAlert}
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
          />
        )}

        {currentScreen === 'sos' && (
          <QuickHelpSOS
            contacts={contacts}
            onSaveContacts={handleSaveContacts}
            onNavigate={handleNavigate}
          />
        )}

        {currentScreen === 'medicines' && (
          <MedicineReminders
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
          <VoicePhoneHelp onNavigate={handleNavigate} />
        )}

        {currentScreen === 'appointments' && (
          <AppointmentReminders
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
            onResetSampleData={handleResetSampleData}
            onClearAllData={handleClearAllData}
            onNavigate={handleNavigate}
          />
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white mt-8">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm text-slate-700">
          <p>
            Senior Citizen Digital Assistance System · Student Community
            Prototype
          </p>
          <p>
            Saved privately in your browser on this device · Does not replace
            emergency or medical services.
          </p>
        </div>
      </footer>
    </div>
  );
}

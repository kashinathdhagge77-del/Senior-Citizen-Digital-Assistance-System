import {
  AppointmentItem,
  AppPreferences,
  Language,
  MedicineReminder,
  TrustedContact,
  Weekday,
} from '../types';

export const STORAGE_KEYS = {
  CONTACTS: 'scdas_trusted_contacts_v1',
  MEDICINES: 'scdas_medicine_reminders_v1',
  APPOINTMENTS: 'scdas_appointments_v1',
  PREFERENCES: 'scdas_preferences_v1',
  DISMISSED_ALERTS: 'scdas_dismissed_alerts_v1',
} as const;

export const WEEKDAYS: Weekday[] = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export function getTodayDateKey(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getOffsetDateKey(daysFromToday: number): string {
  const date = new Date();
  date.setDate(date.getDate() + daysFromToday);
  return getTodayDateKey(date);
}

export function getTodayWeekday(date: Date = new Date()): Weekday {
  return WEEKDAYS[date.getDay()];
}

export function getCurrentTimeHHMM(date: Date = new Date()): string {
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  return `${hours}:${minutes}`;
}

export function formatTime12h(time24: string, language: Language = 'en'): string {
  if (!time24 || !time24.includes(':')) return time24;
  const [hourStr, minuteStr] = time24.split(':');
  const hour = Number(hourStr);
  const minute = Number(minuteStr);
  if (Number.isNaN(hour) || Number.isNaN(minute)) return time24;

  const hour12 = hour % 12 === 0 ? 12 : hour % 12;
  const minutePad = String(minute).padStart(2, '0');

  if (language === 'kn') {
    let knPeriod = 'ರಾತ್ರಿ';
    if (hour >= 4 && hour < 12) knPeriod = 'ಬೆಳಿಗ್ಗೆ';
    else if (hour >= 12 && hour < 17) knPeriod = 'ಮಧ್ಯಾಹ್ನ';
    else if (hour >= 17 && hour < 20) knPeriod = 'ಸಂಜೆ';
    return `${knPeriod} ${hour12}:${minutePad}`;
  }

  const period = hour >= 12 ? 'PM' : 'AM';
  return `${hour12}:${minutePad} ${period}`;
}

export function formatReadableDate(
  dateStr: string,
  language: Language = 'en'
): string {
  if (!dateStr) return '';
  const parts = dateStr.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return dateStr;
  const date = new Date(parts[0], parts[1] - 1, parts[2]);
  const todayKey = getTodayDateKey();
  const tomorrowKey = getOffsetDateKey(1);

  const locale = language === 'kn' ? 'kn-IN' : 'en-US';
  const formatted = date.toLocaleDateString(locale, {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  if (dateStr === todayKey) {
    return `${language === 'kn' ? 'ಇಂದು' : 'Today'} (${formatted})`;
  }
  if (dateStr === tomorrowKey) {
    return `${language === 'kn' ? 'ನಾಳೆ' : 'Tomorrow'} (${formatted})`;
  }
  return formatted;
}

export function sanitizePhoneForHref(phone: string): string {
  return phone.replace(/[^\d+]/g, '');
}

export function isValidPhoneInput(phone: string): boolean {
  const digits = phone.replace(/\D/g, '');
  return digits.length >= 3 && digits.length <= 16;
}

export function isMedicineScheduledForDay(
  medicine: MedicineReminder,
  weekday: Weekday
): boolean {
  if (!medicine.repeatDays || medicine.repeatDays.length === 0) return true;
  return medicine.repeatDays.includes(weekday);
}

export function readFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function writeToStorage<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage quota or private browsing restriction; state remains in memory
  }
}

export function clearAllAppStorage(): void {
  try {
    Object.values(STORAGE_KEYS).forEach((key) => {
      window.localStorage.removeItem(key);
    });
  } catch {
    // Ignore storage removal errors
  }
}

export function createId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export function sortMedicinesByTime(items: MedicineReminder[]): MedicineReminder[] {
  return [...items].sort((a, b) => a.time.localeCompare(b.time));
}

export function sortAppointmentsChronological(items: AppointmentItem[]): AppointmentItem[] {
  return [...items].sort((a, b) => {
    const keyA = `${a.date}T${a.time}`;
    const keyB = `${b.date}T${b.time}`;
    return keyA.localeCompare(keyB);
  });
}

export function getDefaultPreferences(): AppPreferences {
  return {
    textSize: 'standard',
    notificationsEnabled: false,
    language: 'en',
  };
}

export function readPreferences(): AppPreferences {
  const stored = readFromStorage<Partial<AppPreferences>>(
    STORAGE_KEYS.PREFERENCES,
    {}
  );
  return {
    ...getDefaultPreferences(),
    ...stored,
    language: stored.language === 'kn' ? 'kn' : 'en',
    textSize: stored.textSize === 'large' ? 'large' : 'standard',
    notificationsEnabled: Boolean(stored.notificationsEnabled),
  };
}

export function saveTrustedContacts(contacts: TrustedContact[]): void {
  writeToStorage(STORAGE_KEYS.CONTACTS, contacts);
}

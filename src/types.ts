export type AppScreen =
  | 'home'
  | 'sos'
  | 'medicines'
  | 'voice-help'
  | 'appointments'
  | 'privacy';

export type Weekday = 'Sun' | 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat';

export interface TrustedContact {
  id: string;
  name: string;
  relationship: string;
  phone: string;
}

export type MedicineStatus = 'upcoming' | 'taken' | 'skipped';

export interface MedicineReminder {
  id: string;
  name: string;
  time: string; // HH:MM (24-hour)
  instructions: string;
  repeatDays: Weekday[]; // Empty means every day
  statusByDate: Record<string, 'taken' | 'skipped' | undefined>;
}

export type AppointmentCategory =
  | 'Doctor Appointment'
  | 'Community Event'
  | 'Family Visit'
  | 'Other';

export interface AppointmentItem {
  id: string;
  title: string;
  category: AppointmentCategory;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  place: string;
  contactName: string;
  contactPhone: string;
  completed: boolean;
}

export interface VoiceGuideStep {
  title: string;
  instruction: string;
  tip?: string;
}

export interface VoiceGuideTopic {
  id: string;
  title: string;
  summary: string;
  steps: VoiceGuideStep[];
}

export type Language = 'en' | 'kn';

export interface AppPreferences {
  textSize: 'standard' | 'large';
  notificationsEnabled: boolean;
  language: Language;
}

export interface InAppAlert {
  id: string;
  kind: 'medicine' | 'appointment';
  itemId: string;
  title: string;
  subtitle: string;
  timeLabel: string;
}

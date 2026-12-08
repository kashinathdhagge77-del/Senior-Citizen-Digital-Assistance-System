import {
  AppointmentItem,
  Language,
  MedicineReminder,
  TrustedContact,
} from '../types';
import { getOffsetDateKey } from '../utils/storage';

const SAMPLE_CONTACTS_BY_LANG: Record<Language, TrustedContact[]> = {
  en: [
    {
      id: 'sample-contact-1',
      name: 'Maya Patel (Sample)',
      relationship: 'Daughter',
      phone: '555-0142',
    },
    {
      id: 'sample-contact-2',
      name: 'David Chen (Sample)',
      relationship: 'Neighbor',
      phone: '555-0188',
    },
    {
      id: 'sample-contact-3',
      name: 'Oakwood Clinic Desk (Sample)',
      relationship: 'Doctor Office',
      phone: '555-0195',
    },
  ],
  kn: [
    {
      id: 'sample-contact-1',
      name: 'ಮಾಯಾ ಪಟೇಲ್ (ಮಾದರಿ)',
      relationship: 'ಮಗಳು',
      phone: '555-0142',
    },
    {
      id: 'sample-contact-2',
      name: 'ಡೇವಿಡ್ ಚೆನ್ (ಮಾದರಿ)',
      relationship: 'ನೆರೆಯವರು',
      phone: '555-0188',
    },
    {
      id: 'sample-contact-3',
      name: 'ಓಕ್‌ವುಡ್ ಕ್ಲಿನಿಕ್ ಡೆಸ್ಕ್ (ಮಾದರಿ)',
      relationship: 'ವೈದ್ಯರ ಕಚೇರಿ',
      phone: '555-0195',
    },
  ],
};

const SAMPLE_MEDICINES_BY_LANG: Record<Language, MedicineReminder[]> = {
  en: [
    {
      id: 'sample-med-1',
      name: 'Morning Vitamin D (Sample)',
      time: '08:30',
      instructions: 'Take after breakfast with a full glass of water.',
      repeatDays: [],
      statusByDate: {},
    },
    {
      id: 'sample-med-2',
      name: 'Afternoon Eye Drops (Sample)',
      time: '14:00',
      instructions: 'One drop in each eye, then rest eyes for 2 minutes.',
      repeatDays: ['Mon', 'Wed', 'Fri'],
      statusByDate: {},
    },
    {
      id: 'sample-med-3',
      name: 'Evening Calcium Tablet (Sample)',
      time: '20:00',
      instructions: 'Take after dinner.',
      repeatDays: [],
      statusByDate: {},
    },
  ],
  kn: [
    {
      id: 'sample-med-1',
      name: 'ಬೆಳಗಿನ ವಿಟಮಿನ್ ಡಿ (ಮಾದರಿ)',
      time: '08:30',
      instructions: 'ಬೆಳಗಿನ ತಿಂಡಿಯ ನಂತರ ಒಂದು ಲೋಟ ನೀರಿನೊಂದಿಗೆ ತೆಗೆದುಕೊಳ್ಳಿ.',
      repeatDays: [],
      statusByDate: {},
    },
    {
      id: 'sample-med-2',
      name: 'ಮಧ್ಯಾಹ್ನದ ಕಣ್ಣಿನ ಹನಿಗಳು (ಮಾದರಿ)',
      time: '14:00',
      instructions: 'ಪ್ರತಿ ಕಣ್ಣಿಗೆ ಒಂದು ಹನಿ ಹಾಕಿ, ನಂತರ 2 ನಿಮಿಷ ಕಣ್ಣು ಮುಚ್ಚಿ ವಿಶ್ರಾಂತಿ ಪಡೆಯಿರಿ.',
      repeatDays: ['Mon', 'Wed', 'Fri'],
      statusByDate: {},
    },
    {
      id: 'sample-med-3',
      name: 'ರಾತ್ರಿಯ ಕ್ಯಾಲ್ಸಿಯಂ ಮಾತ್ರೆ (ಮಾದರಿ)',
      time: '20:00',
      instructions: 'ರಾತ್ರಿ ಊಟದ ನಂತರ ತೆಗೆದುಕೊಳ್ಳಿ.',
      repeatDays: [],
      statusByDate: {},
    },
  ],
};

function buildSampleAppointments(language: Language): AppointmentItem[] {
  if (language === 'kn') {
    return [
      {
        id: 'sample-appt-1',
        title: 'ವಾರ್ಷಿಕ ಕಣ್ಣಿನ ತಪಾಸಣೆ (ಮಾದರಿ)',
        category: 'Doctor Appointment',
        date: getOffsetDateKey(0),
        time: '15:30',
        place: 'ಸಮುದಾಯ ಆರೋಗ್ಯ ಕೇಂದ್ರ, ಕೊಠಡಿ 204',
        contactName: 'ಕ್ಲಿನಿಕ್ ಸ್ವಾಗತ ಕೊಠಡಿ',
        contactPhone: '555-0195',
        completed: false,
      },
      {
        id: 'sample-appt-2',
        title: 'ಬುಧವಾರದ ಚಹಾ ಮತ್ತು ಓದುವ ಕೂಟ (ಮಾದರಿ)',
        category: 'Community Event',
        date: getOffsetDateKey(2),
        time: '10:30',
        place: 'ಬಡಾವಣೆ ಹಿರಿಯರ ಕೇಂದ್ರದ ಸಭಾಂಗಣ',
        contactName: 'ಕಾರ್ಯಕ್ರಮ ವಿಭಾಗ',
        contactPhone: '555-0120',
        completed: false,
      },
      {
        id: 'sample-appt-3',
        title: 'ಭಾನುವಾರ ಕುಟುಂಬದೊಂದಿಗೆ ಭೋಜನ (ಮಾದರಿ)',
        category: 'Family Visit',
        date: getOffsetDateKey(4),
        time: '12:30',
        place: 'ಮನೆ',
        contactName: 'ಮಾಯಾ ಪಟೇಲ್',
        contactPhone: '555-0142',
        completed: false,
      },
    ];
  }

  return [
    {
      id: 'sample-appt-1',
      title: 'Annual Eye Checkup (Sample)',
      category: 'Doctor Appointment',
      date: getOffsetDateKey(0),
      time: '15:30',
      place: 'Community Health Clinic, Room 204',
      contactName: 'Clinic Reception',
      contactPhone: '555-0195',
      completed: false,
    },
    {
      id: 'sample-appt-2',
      title: 'Wednesday Tea & Reading Club (Sample)',
      category: 'Community Event',
      date: getOffsetDateKey(2),
      time: '10:30',
      place: 'Neighborhood Senior Center Hall',
      contactName: 'Program Desk',
      contactPhone: '555-0120',
      completed: false,
    },
    {
      id: 'sample-appt-3',
      title: 'Sunday Lunch with Family (Sample)',
      category: 'Family Visit',
      date: getOffsetDateKey(4),
      time: '12:30',
      place: 'Home',
      contactName: 'Maya Patel',
      contactPhone: '555-0142',
      completed: false,
    },
  ];
}

export function getSampleContacts(language: Language = 'en'): TrustedContact[] {
  return SAMPLE_CONTACTS_BY_LANG[language].map((item) => ({ ...item }));
}

export function getSampleMedicines(language: Language = 'en'): MedicineReminder[] {
  return SAMPLE_MEDICINES_BY_LANG[language].map((item) => ({
    ...item,
    repeatDays: [...item.repeatDays],
    statusByDate: { ...item.statusByDate },
  }));
}

export function getSampleAppointments(language: Language = 'en'): AppointmentItem[] {
  return buildSampleAppointments(language);
}

/**
 * Translates unedited sample records when the user switches languages,
 * while leaving any user-edited or user-created items untouched.
 */
export function localizeSampleContact(
  contact: TrustedContact,
  language: Language
): TrustedContact {
  const otherLang: Language = language === 'en' ? 'kn' : 'en';
  const matchOther = SAMPLE_CONTACTS_BY_LANG[otherLang].find(
    (s) => s.id === contact.id
  );
  const matchTarget = SAMPLE_CONTACTS_BY_LANG[language].find(
    (s) => s.id === contact.id
  );
  if (!matchOther || !matchTarget) return contact;

  return {
    ...contact,
    name: contact.name === matchOther.name ? matchTarget.name : contact.name,
    relationship:
      contact.relationship === matchOther.relationship
        ? matchTarget.relationship
        : contact.relationship,
  };
}

export function localizeSampleMedicine(
  med: MedicineReminder,
  language: Language
): MedicineReminder {
  const otherLang: Language = language === 'en' ? 'kn' : 'en';
  const matchOther = SAMPLE_MEDICINES_BY_LANG[otherLang].find(
    (s) => s.id === med.id
  );
  const matchTarget = SAMPLE_MEDICINES_BY_LANG[language].find(
    (s) => s.id === med.id
  );
  if (!matchOther || !matchTarget) return med;

  return {
    ...med,
    name: med.name === matchOther.name ? matchTarget.name : med.name,
    instructions:
      med.instructions === matchOther.instructions
        ? matchTarget.instructions
        : med.instructions,
  };
}

export function localizeSampleAppointment(
  appt: AppointmentItem,
  language: Language
): AppointmentItem {
  const otherLang: Language = language === 'en' ? 'kn' : 'en';
  const matchOther = buildSampleAppointments(otherLang).find(
    (s) => s.id === appt.id
  );
  const matchTarget = buildSampleAppointments(language).find(
    (s) => s.id === appt.id
  );
  if (!matchOther || !matchTarget) return appt;

  return {
    ...appt,
    title: appt.title === matchOther.title ? matchTarget.title : appt.title,
    place: appt.place === matchOther.place ? matchTarget.place : appt.place,
    contactName:
      appt.contactName === matchOther.contactName
        ? matchTarget.contactName
        : appt.contactName,
  };
}

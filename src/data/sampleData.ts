import {
  AppointmentItem,
  MedicineReminder,
  TrustedContact,
  VoiceGuideTopic,
} from '../types';
import { getOffsetDateKey } from '../utils/storage';

export function getSampleContacts(): TrustedContact[] {
  return [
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
  ];
}

export function getSampleMedicines(): MedicineReminder[] {
  return [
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
  ];
}

export function getSampleAppointments(): AppointmentItem[] {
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

export const VOICE_GUIDE_TOPICS: VoiceGuideTopic[] = [
  {
    id: 'video-call',
    title: 'How to Make a Video Call',
    summary: 'Call a family member so you can see and hear each other.',
    steps: [
      {
        title: 'Open your messaging or video app',
        instruction:
          'Look on your home screen for the green phone, WhatsApp, or FaceTime icon, and tap it once.',
        tip: 'Hold your phone comfortably with both hands or rest it on a table.',
      },
      {
        title: 'Choose the person you want to call',
        instruction:
          'Tap the name of your family member or friend from your recent list or contacts.',
        tip: 'If you do not see their name, tap Search at the top and type their first name.',
      },
      {
        title: 'Tap the video camera button',
        instruction:
          'Look near the top right corner for a small camera icon, and tap it once to start the video call.',
      },
      {
        title: 'Wait for them to answer',
        instruction:
          'Hold the phone at eye level and wait a few seconds while it rings. When they answer, their face will appear on your screen.',
      },
      {
        title: 'End the call when finished',
        instruction:
          'When you are ready to say goodbye, tap the round red phone button at the bottom of the screen.',
      },
    ],
  },
  {
    id: 'send-message',
    title: 'How to Send a Text Message',
    summary: 'Write and send a short written note to someone.',
    steps: [
      {
        title: 'Open the Messages app',
        instruction:
          'Look on your phone screen for the speech bubble icon labeled Messages, and tap it once.',
      },
      {
        title: 'Start a new message or pick a person',
        instruction:
          'Tap a person’s name in your list, or tap the New Message button to pick someone from your contacts.',
      },
      {
        title: 'Tap inside the typing box',
        instruction:
          'Tap the white box near the bottom that says "Text message" or "Type a message". The keyboard will pop up.',
      },
      {
        title: 'Type your message slowly',
        instruction:
          'Tap the letters to write a short message, such as "I am home safely" or "Please call me when free".',
        tip: 'If you make a mistake, tap the backspace key with an X on it to erase.',
      },
      {
        title: 'Tap the Send arrow',
        instruction:
          'When your message looks right, tap the blue or green arrow button next to the box to send it.',
      },
    ],
  },
  {
    id: 'increase-text-size',
    title: 'How to Increase Text Size on Your Phone',
    summary: 'Make words larger and easier to read across your phone.',
    steps: [
      {
        title: 'Open your phone Settings',
        instruction:
          'Find the gray gear icon named Settings on your phone screen, and tap it once.',
      },
      {
        title: 'Find Display or Accessibility',
        instruction:
          'Scroll down slowly with one finger and tap Display & Brightness, or Display.',
      },
      {
        title: 'Tap Text Size or Font Size',
        instruction:
          'Look for the option labeled Text Size or Font Size and tap it.',
      },
      {
        title: 'Move the slider to the right',
        instruction:
          'Press your finger on the circle on the line and slide it gently to the right until the sample words look comfortable to read.',
      },
      {
        title: 'Return to your home screen',
        instruction:
          'Press your phone’s Home button or swipe up from the very bottom edge to go back. Your new larger text is saved automatically.',
      },
    ],
  },
  {
    id: 'answer-silence-call',
    title: 'How to Answer or Silence a Phone Call',
    summary: 'Pick up a ringing call or quietly stop the ringing if busy.',
    steps: [
      {
        title: 'Look at the screen to see who is calling',
        instruction:
          'When your phone rings, do not rush. Read the name or number shown at the top of the screen.',
      },
      {
        title: 'Answer the call',
        instruction:
          'Tap or slide the green phone button labeled Answer or Accept, then hold the phone up to your ear.',
      },
      {
        title: 'Use Speakerphone if preferred',
        instruction:
          'If you want to hear without holding the phone to your ear, tap the Speaker icon on the screen.',
      },
      {
        title: 'Silence a call without hanging up',
        instruction:
          'If you do not want to answer right now, press the volume down button on the side of your phone once to mute the ringtone.',
      },
    ],
  },
  {
    id: 'connect-wifi',
    title: 'How to Connect to Home Wi-Fi',
    summary: 'Join your home wireless internet so apps work smoothly.',
    steps: [
      {
        title: 'Open Settings',
        instruction:
          'Tap the gear icon labeled Settings on your phone screen.',
      },
      {
        title: 'Tap Wi-Fi or Network & Internet',
        instruction:
          'Near the top of the Settings list, tap Wi-Fi.',
      },
      {
        title: 'Make sure Wi-Fi is switched On',
        instruction:
          'If the switch next to Wi-Fi is off, tap it once so it turns green or blue.',
      },
      {
        title: 'Tap your home Wi-Fi name',
        instruction:
          'Wait a few seconds for names to appear, then tap the name of your home Wi-Fi network.',
      },
      {
        title: 'Enter your password and tap Join',
        instruction:
          'Type your Wi-Fi password carefully (capital letters matter), then tap Join or Connect.',
      },
    ],
  },
];

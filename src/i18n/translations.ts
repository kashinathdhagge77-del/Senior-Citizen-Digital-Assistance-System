import {
  AppointmentCategory,
  Language,
  VoiceGuideTopic,
  Weekday,
} from '../types';

export const VOICE_GUIDE_TOPICS_BY_LANG: Record<Language, VoiceGuideTopic[]> = {
  en: [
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
          instruction: 'Near the top of the Settings list, tap Wi-Fi.',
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
  ],
  kn: [
    {
      id: 'video-call',
      title: 'ವೀಡಿಯೊ ಕರೆ ಮಾಡುವುದು ಹೇಗೆ',
      summary: 'ಕುಟುಂಬದವರನ್ನು ನೋಡಿ ಮಾತನಾಡಲು ವೀಡಿಯೊ ಕರೆ ಮಾಡಿ.',
      steps: [
        {
          title: 'ನಿಮ್ಮ ವೀಡಿಯೊ ಅಥವಾ ಸಂದೇಶ ಆ್ಯಪ್ ತೆರೆಯಿರಿ',
          instruction:
            'ನಿಮ್ಮ ಫೋನ್‌ನ ಮುಖಪುಟದಲ್ಲಿರುವ ಹಸಿರು ಫೋನ್, ವಾಟ್ಸಾಪ್ (WhatsApp), ಅಥವಾ ಫೇಸ್‌ಟೈಮ್ (FaceTime) ಚಿಹ್ನೆಯ ಮೇಲೆ ಒಮ್ಮೆ ಒತ್ತಿರಿ.',
          tip: 'ಫೋನ್ ಅನ್ನು ಎರಡು ಕೈಗಳಿಂದ ಆರಾಮವಾಗಿ ಹಿಡಿದುಕೊಳ್ಳಿ ಅಥವಾ ಮೇಜಿನ ಮೇಲೆ ಇರಿಸಿ.',
        },
        {
          title: 'ನೀವು ಕರೆ ಮಾಡಬೇಕಾದ ವ್ಯಕ್ತಿಯನ್ನು ಆರಿಸಿ',
          instruction:
            'ನಿಮ್ಮ ಸಂಪರ್ಕ ಪಟ್ಟಿಯಲ್ಲಿರುವ ಕುಟುಂಬದ ಸದಸ್ಯರು ಅಥವಾ ಸ್ನೇಹಿತರ ಹೆಸರಿನ ಮೇಲೆ ಒತ್ತಿರಿ.',
          tip: 'ಅವರ ಹೆಸರು ಕಾಣದಿದ್ದರೆ, ಮೇಲ್ಭಾಗದಲ್ಲಿರುವ ಹುಡುಕಾಟ (Search) ಬಟನ್ ಒತ್ತಿ ಅವರ ಹೆಸರನ್ನು ಟೈಪ್ ಮಾಡಿ.',
        },
        {
          title: 'ವೀಡಿಯೊ ಕ್ಯಾಮೆರಾ ಬಟನ್ ಒತ್ತಿರಿ',
          instruction:
            'ಪರದೆಯ ಮೇಲಿನ ಬಲ ಮೂಲೆಯಲ್ಲಿರುವ ಚಿಕ್ಕ ಕ್ಯಾಮೆರಾ ಚಿಹ್ನೆಯನ್ನು ಒಮ್ಮೆ ಒತ್ತಿ ವೀಡಿಯೊ ಕರೆಯನ್ನು ಪ್ರಾರಂಭಿಸಿ.',
        },
        {
          title: 'ಅವರು ಕರೆ ಸ್ವೀಕರಿಸುವವರೆಗೆ ಕಾಯಿರಿ',
          instruction:
            'ಫೋನ್ ಅನ್ನು ಕಣ್ಣಿನ ಮಟ್ಟದಲ್ಲಿ ಹಿಡಿದು ಕೆಲವು ಸೆಕೆಂಡುಗಳು ಕಾಯಿರಿ. ಅವರು ಕರೆ ಸ್ವೀಕರಿಸಿದಾಗ ಅವರ ಮುಖ ಪರದೆಯ ಮೇಲೆ ಕಾಣಿಸುತ್ತದೆ.',
        },
        {
          title: 'ಮಾತು ಮುಗಿದ ಮೇಲೆ ಕರೆ ಕಡಿತಗೊಳಿಸಿ',
          instruction:
            'ನೀವು ಮಾತು ಮುಗಿಸಿದ ನಂತರ, ಪರದೆಯ ಕೆಳಭಾಗದಲ್ಲಿರುವ ಗುಂಡಾದ ಕೆಂಪು ಫೋನ್ ಬಟನ್ ಒತ್ತಿರಿ.',
        },
      ],
    },
    {
      id: 'send-message',
      title: 'ಪಠ್ಯ ಸಂದೇಶ (ಮೆಸೇಜ್) ಕಳುಹಿಸುವುದು ಹೇಗೆ',
      summary: 'ಒಬ್ಬರಿಗೆ ಚಿಕ್ಕ ಲಿಖಿತ ಸಂದೇಶವನ್ನು ಬರೆದು ಕಳುಹಿಸಿ.',
      steps: [
        {
          title: 'ಸಂದೇಶಗಳು (Messages) ಆ್ಯಪ್ ತೆರೆಯಿರಿ',
          instruction:
            'ನಿಮ್ಮ ಫೋನ್ ಪರದೆಯ ಮೇಲೆ Messages ಎಂದು ಬರೆದಿರುವ ಚಿಹ್ನೆಯ ಮೇಲೆ ಒಮ್ಮೆ ಒತ್ತಿರಿ.',
        },
        {
          title: 'ಹೊಸ ಸಂದೇಶ ಪ್ರಾರಂಭಿಸಿ ಅಥವಾ ವ್ಯಕ್ತಿಯನ್ನು ಆರಿಸಿ',
          instruction:
            'ಪಟ್ಟಿಯಲ್ಲಿರುವ ವ್ಯಕ್ತಿಯ ಹೆಸರನ್ನು ಒತ್ತಿರಿ, ಅಥವಾ ಹೊಸ ಸಂದೇಶ (New Message) ಬಟನ್ ಒತ್ತಿ ಸಂಪರ್ಕಗಳಿಂದ ಒಬ್ಬರನ್ನು ಆರಿಸಿ.',
        },
        {
          title: 'ಟೈಪ್ ಮಾಡುವ ಬಾಕ್ಸ್ ಒಳಗೆ ಒತ್ತಿರಿ',
          instruction:
            'ಪರದೆಯ ಕೆಳಭಾಗದಲ್ಲಿ "Text message" ಅಥವಾ "Type a message" ಎಂದು ಬರೆದಿರುವ ಬಿಳಿ ಬಾಕ್ಸ್ ಮೇಲೆ ಒತ್ತಿರಿ. ಆಗ ಕೀಬೋರ್ಡ್ ತೆರೆಯುತ್ತದೆ.',
        },
        {
          title: 'ನಿಮ್ಮ ಸಂದೇಶವನ್ನು ನಿಧಾನವಾಗಿ ಟೈಪ್ ಮಾಡಿ',
          instruction:
            '"ನಾನು ಸುರಕ್ಷಿತವಾಗಿ ಮನೆಗೆ ಬಂದಿದ್ದೇನೆ" ಅಥವಾ "ಬಿಡುವಿದ್ದಾಗ ಕರೆ ಮಾಡಿ" ಎಂಬಂತೆ ಚಿಕ್ಕ ಸಂದೇಶ ಬರೆಯಿರಿ.',
          tip: 'ತಪ್ಪಾಗಿ ಟೈಪ್ ಮಾಡಿದರೆ, X ಗುರುತು ಇರುವ ಅಳಿಸುವ (Backspace) ಬಟನ್ ಒತ್ತಿ ಸರಿಪಡಿಸಿ.',
        },
        {
          title: 'ಕಳುಹಿಸು (Send) ಬಾಣದ ಗುರುತನ್ನು ಒತ್ತಿರಿ',
          instruction:
            'ನಿಮ್ಮ ಸಂದೇಶ ಸರಿಯಾಗಿ ಕಂಡಾಗ, ಬಾಕ್ಸ್ ಪಕ್ಕದಲ್ಲಿರುವ ನೀಲಿ ಅಥವಾ ಹಸಿರು ಬಾಣದ ಬಟನ್ ಒತ್ತಿ ಕಳುಹಿಸಿ.',
        },
      ],
    },
    {
      id: 'increase-text-size',
      title: 'ಫೋನ್‌ನಲ್ಲಿ ಅಕ್ಷರಗಳ ಗಾತ್ರವನ್ನು ದೊಡ್ಡದು ಮಾಡುವುದು ಹೇಗೆ',
      summary: 'ನಿಮ್ಮ ಫೋನ್‌ನಲ್ಲಿರುವ ಪದಗಳು ದೊಡ್ಡದಾಗಿ ಮತ್ತು ಸುಲಭವಾಗಿ ಓದುವಂತೆ ಮಾಡಿ.',
      steps: [
        {
          title: 'ನಿಮ್ಮ ಫೋನ್ ಸೆಟ್ಟಿಂಗ್ಸ್ (Settings) ತೆರೆಯಿರಿ',
          instruction:
            'ನಿಮ್ಮ ಫೋನ್ ಪರದೆಯ ಮೇಲೆ Settings ಎಂದು ಹೆಸರಿರುವ ಬೂದು ಬಣ್ಣದ ಚಕ್ರದ ಚಿಹ್ನೆಯನ್ನು ಹುಡುಕಿ ಒಮ್ಮೆ ಒತ್ತಿರಿ.',
        },
        {
          title: 'Display ಅಥವಾ Accessibility ಹುಡುಕಿ',
          instruction:
            'ಒಂದು ಬೆರಳಿನಿಂದ ನಿಧಾನವಾಗಿ ಕೆಳಗೆ ಸರಿಸಿ, Display & Brightness ಅಥವಾ Display ಮೇಲೆ ಒತ್ತಿರಿ.',
        },
        {
          title: 'Text Size ಅಥವಾ Font Size ಒತ್ತಿರಿ',
          instruction:
            'Text Size ಅಥವಾ Font Size ಎಂದು ಬರೆದಿರುವ ಆಯ್ಕೆಯನ್ನು ಹುಡುಕಿ ಒತ್ತಿರಿ.',
        },
        {
          title: 'ಸ್ಲೈಡರ್ ಅನ್ನು ಬಲಭಾಗಕ್ಕೆ ಸರಿಸಿ',
          instruction:
            'ಗೆರೆಯ ಮೇಲಿರುವ ಗುಂಡಾದ ಬಟನ್ ಮೇಲೆ ಬೆರಳಿಟ್ಟು, ಮಾದರಿ ಪದಗಳು ನಿಮಗೆ ಓದಲು ಆರಾಮವಾಗುವವರೆಗೆ ನಿಧಾನವಾಗಿ ಬಲಕ್ಕೆ ಸರಿಸಿ.',
        },
        {
          title: 'ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ',
          instruction:
            'ಹಿಂದೆ ಹೋಗಲು ನಿಮ್ಮ ಫೋನ್‌ನ Home ಬಟನ್ ಒತ್ತಿರಿ ಅಥವಾ ಕೆಳಗಿನ ಅಂಚಿನಿಂದ ಮೇಲಕ್ಕೆ ಸರಿಸಿ. ದೊಡ್ಡ ಅಕ್ಷರಗಳು ತಾವಾಗಿಯೇ ಉಳಿಯುತ್ತವೆ.',
        },
      ],
    },
    {
      id: 'answer-silence-call',
      title: 'ಫೋನ್ ಕರೆಯನ್ನು ಸ್ವೀಕರಿಸುವುದು ಅಥವಾ ಶಬ್ದ ನಿಲ್ಲಿಸುವುದು ಹೇಗೆ',
      summary: 'ಬರುತ್ತಿರುವ ಕರೆಯನ್ನು ಎತ್ತಿ ಮಾತನಾಡಿ ಅಥವಾ ಬಿಡುವಿಲ್ಲದಿದ್ದಾಗ ರಿಂಗ್ ಶಬ್ದವನ್ನು ನಿಲ್ಲಿಸಿ.',
      steps: [
        {
          title: 'ಯಾರು ಕರೆ ಮಾಡುತ್ತಿದ್ದಾರೆ ಎಂದು ಪರದೆಯನ್ನು ನೋಡಿ',
          instruction:
            'ನಿಮ್ಮ ಫೋನ್ ರಿಂಗ್ ಆದಾಗ ಗಾಬರಿಯಾಗಬೇಡಿ. ಪರದೆಯ ಮೇಲ್ಭಾಗದಲ್ಲಿ ಕಾಣಿಸುವ ಹೆಸರು ಅಥವಾ ಸಂಖ್ಯೆಯನ್ನು ಓದಿ.',
        },
        {
          title: 'ಕರೆಯನ್ನು ಸ್ವೀಕರಿಸಿ',
          instruction:
            'Answer ಅಥವಾ Accept ಎಂದು ಬರೆದಿರುವ ಹಸಿರು ಫೋನ್ ಬಟನ್ ಒತ್ತಿ ಅಥವಾ ಸರಿಸಿ, ನಂತರ ಫೋನ್ ಅನ್ನು ಕಿವಿಯ ಹತ್ತಿರ ಹಿಡಿಯಿರಿ.',
        },
        {
          title: 'ಬೇಕಾದರೆ ಸ್ಪೀಕರ್‌ಫೋನ್ ಬಳಸಿ',
          instruction:
            'ಫೋನ್ ಅನ್ನು ಕಿವಿಗೆ ಹಿಡಿಯದೆ ಕೇಳಬೇಕೆಂದರೆ, ಪರದೆಯ ಮೇಲಿರುವ Speaker ಚಿಹ್ನೆಯನ್ನು ಒತ್ತಿರಿ.',
        },
        {
          title: 'ಕರೆ ಕಡಿತಗೊಳಿಸದೆ ಶಬ್ದ ನಿಲ್ಲಿಸಿ',
          instruction:
            'ನೀವು ಈಗ ಕರೆ ಎತ್ತಲು ಸಾಧ್ಯವಿಲ್ಲದಿದ್ದರೆ, ರಿಂಗ್ ಶಬ್ದ ನಿಲ್ಲಿಸಲು ಫೋನ್‌ನ ಪಕ್ಕದಲ್ಲಿರುವ ಶಬ್ದ ಕಡಿಮೆ ಮಾಡುವ (Volume Down) ಬಟನ್ ಅನ್ನು ಒಮ್ಮೆ ಒತ್ತಿರಿ.',
        },
      ],
    },
    {
      id: 'connect-wifi',
      title: 'ಮನೆಯ ವೈ-ಫೈ (Wi-Fi) ಗೆ ಸಂಪರ್ಕಿಸುವುದು ಹೇಗೆ',
      summary: 'ಆ್ಯಪ್‌ಗಳು ಸರಾಗವಾಗಿ ಕೆಲಸ ಮಾಡಲು ಮನೆಯ ವೈ-ಫೈಗೆ ಸೇರಿಕೊಳ್ಳಿ.',
      steps: [
        {
          title: 'Settings ತೆರೆಯಿರಿ',
          instruction:
            'ನಿಮ್ಮ ಫೋನ್ ಪರದೆಯ ಮೇಲೆ Settings ಎಂದು ಬರೆದಿರುವ ಚಕ್ರದ ಚಿಹ್ನೆಯನ್ನು ಒತ್ತಿರಿ.',
        },
        {
          title: 'Wi-Fi ಅಥವಾ Network & Internet ಒತ್ತಿರಿ',
          instruction: 'Settings ಪಟ್ಟಿಯ ಮೇಲ್ಭಾಗದಲ್ಲಿರುವ Wi-Fi ಮೇಲೆ ಒತ್ತಿರಿ.',
        },
        {
          title: 'Wi-Fi ಆನ್ ಆಗಿದೆಯೇ ಎಂದು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ',
          instruction:
            'Wi-Fi ಪಕ್ಕದಲ್ಲಿರುವ ಸ್ವಿಚ್ ಆಫ್ ಆಗಿದ್ದರೆ, ಅದು ಹಸಿರು ಅಥವಾ ನೀಲಿ ಬಣ್ಣಕ್ಕೆ ತಿರುಗುವಂತೆ ಒಮ್ಮೆ ಒತ್ತಿರಿ.',
        },
        {
          title: 'ನಿಮ್ಮ ಮನೆಯ ವೈ-ಫೈ ಹೆಸರನ್ನು ಒತ್ತಿರಿ',
          instruction:
            'ಹೆಸರುಗಳು ಕಾಣಿಸಲು ಕೆಲವು ಸೆಕೆಂಡುಗಳು ಕಾಯಿರಿ, ನಂತರ ನಿಮ್ಮ ಮನೆಯ ವೈ-ಫೈ ಹೆಸರಿನ ಮೇಲೆ ಒತ್ತಿರಿ.',
        },
        {
          title: 'ಪಾಸ್‌ವರ್ಡ್ ಹಾಕಿ Join ಒತ್ತಿರಿ',
          instruction:
            'ನಿಮ್ಮ ವೈ-ಫೈ ಪಾಸ್‌ವರ್ಡ್ ಅನ್ನು ಎಚ್ಚರಿಕೆಯಿಂದ ಟೈಪ್ ಮಾಡಿ (ದೊಡ್ಡ ಮತ್ತು ಸಣ್ಣ ಅಕ್ಷರಗಳನ್ನು ಗಮನಿಸಿ), ನಂತರ Join ಅಥವಾ Connect ಒತ್ತಿರಿ.',
        },
      ],
    },
  ],
};

export interface Translations {
  appTitleShort: string;
  appTitleFull: string;
  home: string;
  returnHome: string;
  privacyShort: string;
  privacyNav: string;
  navQuickHelp: string;
  navMedicines: string;
  navPhoneHelp: string;
  navAppointments: string;
  languageLabel: string;
  screenTitles: {
    home: string;
    sos: string;
    medicines: string;
    'voice-help': string;
    appointments: string;
    privacy: string;
  };
  common: {
    cancel: string;
    edit: string;
    delete: string;
    remove: string;
    saveChanges: string;
    today: string;
    tomorrow: string;
    everyDay: string;
    placeLabel: string;
    contactLabel: string;
    dismiss: string;
    yesDelete: string;
    keepItem: string;
  };
  weekdays: Record<Weekday, string>;
  categories: Record<AppointmentCategory, string>;
  homeScreen: {
    introSubtitle: string;
    textSizeStandard: string;
    textSizeLargerOn: string;
    whatToDo: string;
    cards: {
      sosTitle: string;
      sosDesc: string;
      medsTitle: string;
      medsDesc: string;
      voiceTitle: string;
      voiceDesc: string;
      apptsTitle: string;
      apptsDesc: string;
    };
    todaysReminders: string;
    todaysMedicines: string;
    manageAll: string;
    noMedsToday: (day: string) => string;
    openMeds: string;
    statusTakenToday: string;
    statusSkippedToday: string;
    statusWaiting: string;
    taken: string;
    skip: string;
    undoToday: string;
    todaysAppts: string;
    nextAppts: string;
    noUpcomingAppts: string;
    addApptBtn: string;
    privacyTitle: string;
    privacyBody: string;
    manageDeviceData: string;
  };
  sosScreen: {
    title: string;
    subtitle: string;
    sosButton: string;
    sosSafetyNote: string;
    trustedContacts: string;
    addTrustedContact: string;
    editFormTitle: string;
    addFormTitle: string;
    errNameRequired: string;
    errPhoneInvalid: string;
    fullNameLabel: string;
    fullNamePlaceholder: string;
    relLabel: string;
    relPlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    saveContact: string;
    emptyTitle: string;
    emptyDesc: string;
    callPerson: (name: string) => string;
    deleteDialogTitle: string;
    deleteDialogDesc: (name: string) => string;
    deleteConfirmBtn: string;
    deleteCancelBtn: string;
    confirmScreen: {
      heading: string;
      intro: string;
      cancelSafeBtn: string;
      importantTitle: string;
      importantBody: string;
      step1Heading: string;
      noContactsHint: string;
      step2Heading: string;
      step2Desc: string;
      locChecking: string;
      locCheckBtn: string;
      locUnsupported: string;
      locDenied: string;
      locTimeout: string;
      locGenericErr: string;
      locReported: string;
      locCoords: (lat: string, lon: string, acc?: number) => string;
      locIncludeCheckbox: string;
      step3Heading: string;
      preparedMessageLabel: string;
      defaultHelpMessage: string;
      locationSuffix: (lat: string, lon: string) => string;
      callAppBtn: (name: string) => string;
      smsAppToBtn: (name: string) => string;
      smsAppBtn: string;
      smsHint: string;
      copiedBtn: string;
      copyBtn: string;
    };
  };
  medicinesScreen: {
    title: string;
    subtitle: string;
    addBtn: string;
    disclaimerPrefix: string;
    disclaimerBody: string;
    editFormTitle: string;
    addFormTitle: string;
    errNameRequired: string;
    errTimeRequired: string;
    nameLabel: string;
    namePlaceholder: string;
    timeLabel: string;
    instructionsLabel: string;
    instructionsPlaceholder: string;
    repeatLegend: string;
    selectedSchedule: string;
    saveReminder: string;
    todaysSchedule: (day: string) => string;
    emptyTitle: string;
    emptyDesc: string;
    noMedsTodayTitle: (day: string) => string;
    noMedsTodayDesc: string;
    statusTaken: string;
    statusSkipped: string;
    statusUpcoming: string;
    takenBtn: string;
    skipBtn: string;
    resetStatusBtn: string;
    otherDaysHeading: string;
    daysPrefix: string;
    deleteTitle: string;
    deleteDesc: (name: string) => string;
    keepReminder: string;
  };
  voiceHelpScreen: {
    title: string;
    subtitle: string;
    noSpeechBanner: string;
    chooseGuide: string;
    stepsCount: (count: number) => string;
    chooseAnotherTopic: string;
    stepOf: (current: number, total: number) => string;
    helpfulTipPrefix: string;
    noSpeechCard: string;
    noKannadaVoiceCard: string;
    speechFailedNotice: string;
    speechBlockedNotice: string;
    speakBtn: string;
    speakingBtn: string;
    stopBtn: string;
    repeatBtn: string;
    backBtn: string;
    nextBtn: string;
    allGuidesBtn: string;
    spokenStepPrefix: (current: number, total: number) => string;
    spokenTipPrefix: string;
  };
  appointmentsScreen: {
    title: string;
    subtitle: string;
    addBtn: string;
    editFormTitle: string;
    addFormTitle: string;
    errTitleRequired: string;
    errDateRequired: string;
    errTimeRequired: string;
    errPlaceRequired: string;
    errPhoneInvalid: string;
    titleLabel: string;
    titlePlaceholder: string;
    categoryLabel: string;
    dateLabel: string;
    timeLabel: string;
    placeLabel: string;
    placePlaceholder: string;
    contactNameLabel: string;
    contactNamePlaceholder: string;
    contactPhoneLabel: string;
    contactPhonePlaceholder: string;
    saveBtn: string;
    upcomingHeading: string;
    emptyTitle: string;
    emptyDesc: string;
    markComplete: string;
    callContact: string;
    hideCompleted: (count: number) => string;
    showCompleted: (count: number) => string;
    completedPrefix: string;
    markUpcoming: string;
    deleteTitle: string;
    deleteDesc: (title: string) => string;
  };
  notifications: {
    heading: string;
    unsupported: string;
    grantedAndOn: string;
    denied: string;
    defaultPrompt: string;
    turnOff: string;
    turnOn: string;
    offlineNote: string;
  };
  inAppAlert: {
    medicineNow: string;
    appointmentUpcoming: string;
    markTaken: string;
    markComplete: string;
    medDueFallback: string;
  };
  privacyScreen: {
    title: string;
    subtitle: string;
    howProtectedTitle: string;
    bullet1: string;
    bullet2: string;
    bullet3: string;
    readingComfort: string;
    readingComfortDesc: string;
    textSizeLargerDesc: string;
    textSizeStandardDesc: string;
    languageHeading: string;
    languageDesc: string;
    storedHeading: string;
    storedCounts: (contacts: number, meds: number, appts: number) => string;
    restoreSampleBtn: string;
    clearAllBtn: string;
    restoredMsg: string;
    clearedMsg: string;
    restoreTitle: string;
    restoreDesc: string;
    restoreConfirm: string;
    clearTitle: string;
    clearDesc: string;
    clearConfirm: string;
    clearCancel: string;
  };
  footer: {
    left: string;
    right: string;
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  en: {
    appTitleShort: 'Senior Assistance',
    appTitleFull: 'Senior Citizen Digital Assistance System',
    home: 'Home',
    returnHome: 'Return to Home Screen',
    privacyShort: 'Privacy',
    privacyNav: 'Data & Privacy',
    navQuickHelp: 'Quick Help',
    navMedicines: 'Medicines',
    navPhoneHelp: 'Phone Help',
    navAppointments: 'Appointments',
    languageLabel: 'Language',
    screenTitles: {
      home: 'Senior Assistance',
      sos: 'Quick Help and SOS',
      medicines: 'Medicine Reminders',
      'voice-help': 'Voice-Guided Phone Help',
      appointments: 'Appointments and Visits',
      privacy: 'Data and Privacy',
    },
    common: {
      cancel: 'Cancel',
      edit: 'Edit',
      delete: 'Delete',
      remove: 'Remove',
      saveChanges: 'Save Changes',
      today: 'Today',
      tomorrow: 'Tomorrow',
      everyDay: 'Every day',
      placeLabel: 'Place',
      contactLabel: 'Contact',
      dismiss: 'Dismiss',
      yesDelete: 'Yes, Delete',
      keepItem: 'Keep Item',
    },
    weekdays: {
      Sun: 'Sun',
      Mon: 'Mon',
      Tue: 'Tue',
      Wed: 'Wed',
      Thu: 'Thu',
      Fri: 'Fri',
      Sat: 'Sat',
    },
    categories: {
      'Doctor Appointment': 'Doctor Appointment',
      'Community Event': 'Community Event',
      'Family Visit': 'Family Visit',
      Other: 'Other',
    },
    homeScreen: {
      introSubtitle:
        'Choose one of the four helpers below. Everything you save stays privately on this device.',
      textSizeStandard: 'Text Size: Standard',
      textSizeLargerOn: 'Text Size: Larger (On)',
      whatToDo: 'What would you like to do?',
      cards: {
        sosTitle: 'Quick Help and SOS',
        sosDesc: 'Call a trusted person or prepare an urgent help message.',
        medsTitle: 'Medicine Reminders',
        medsDesc: 'Check today’s medicines and mark them Taken or Skipped.',
        voiceTitle: 'Voice-Guided Phone Help',
        voiceDesc: 'Listen to or read simple step-by-step guides for your phone.',
        apptsTitle: 'Appointments and Visits',
        apptsDesc: 'See upcoming doctor visits, family plans, and events.',
      },
      todaysReminders: 'Today’s Upcoming Reminders',
      todaysMedicines: 'Today’s Medicines',
      manageAll: 'Manage All',
      noMedsToday: (day) => `No medicines are scheduled for today (${day}).`,
      openMeds: 'Open Medicine Reminders',
      statusTakenToday: 'Status: Taken today',
      statusSkippedToday: 'Status: Skipped today',
      statusWaiting: 'Status: Waiting to be taken',
      taken: 'Taken',
      skip: 'Skip',
      undoToday: 'Undo status for today',
      todaysAppts: 'Today’s Appointments & Visits',
      nextAppts: 'Next Upcoming Appointments',
      noUpcomingAppts: 'You have no upcoming appointments or visits saved right now.',
      addApptBtn: 'Add an Appointment or Visit',
      privacyTitle: 'Your privacy:',
      privacyBody:
        'Your contacts, medicines, and appointments are saved only on this device. Nothing is sent to an external server.',
      manageDeviceData: 'Manage Device Data',
    },
    sosScreen: {
      title: 'Quick Help and SOS',
      subtitle:
        'Call one of your trusted people quickly, or tap the SOS Help button to review call and message options.',
      sosButton: 'SOS — Get Help Now',
      sosSafetyNote:
        'For your safety, tapping SOS opens a confirmation screen first so you do not call someone by accident. This tool depends on your device, browser, permissions, and network connection, and does not replace official emergency services.',
      trustedContacts: 'Trusted Contacts',
      addTrustedContact: 'Add Trusted Contact',
      editFormTitle: 'Edit Trusted Contact',
      addFormTitle: 'Add a Trusted Contact',
      errNameRequired: 'Please enter the contact’s name.',
      errPhoneInvalid:
        'Please enter a valid phone number (at least 3 digits, for example 555-0142).',
      fullNameLabel: 'Full Name (Required)',
      fullNamePlaceholder: 'For example: Asha Devi',
      relLabel: 'Who is this person? (Optional)',
      relPlaceholder: 'For example: Daughter, Neighbor, Doctor',
      phoneLabel: 'Phone Number (Required)',
      phonePlaceholder: 'For example: 555-0142',
      saveContact: 'Save Contact',
      emptyTitle: 'No trusted contacts saved yet',
      emptyDesc:
        'Tap "Add Trusted Contact" above to save a family member, neighbor, or doctor’s phone number for quick calling.',
      callPerson: (name) => `Call ${name}`,
      deleteDialogTitle: 'Remove Trusted Contact?',
      deleteDialogDesc: (name) =>
        `Are you sure you want to remove ${name} from your trusted contacts?`,
      deleteConfirmBtn: 'Yes, Remove Contact',
      deleteCancelBtn: 'Keep Contact',
      confirmScreen: {
        heading: 'Confirm Quick Help / SOS',
        intro:
          'Nothing has been called or sent yet. Choose a contact below to open your phone or message app, or tap Cancel to go back safely.',
        cancelSafeBtn: 'Cancel — Go Back Safely',
        importantTitle: 'Important Note:',
        importantBody:
          'This feature opens your device’s own calling or messaging app. It depends on your device, browser, permissions, and network connection, and does not replace official emergency services (such as 911, 112, or 999).',
        step1Heading: '1. Who would you like to contact?',
        noContactsHint:
          'You do not have any trusted contacts saved yet. You can go back to add one, or use the message preparation box below.',
        step2Heading: '2. Optional: Check your location for a message',
        step2Desc:
          'Your location is never tracked in the background. If you tap the button below, your browser will ask your permission once so you can see your coordinates before deciding whether to include them.',
        locChecking: 'Checking your location...',
        locCheckBtn: 'Check My Current Location (Optional)',
        locUnsupported:
          'This browser does not support checking your location. You can still call or write a message without location.',
        locDenied:
          'Location permission was not granted. Your location was not read or shared.',
        locTimeout:
          'Finding your location took too long. Please try again or continue without location.',
        locGenericErr:
          'Could not get your location right now. You can still call or send a message without it.',
        locReported: 'Your device reported this location:',
        locCoords: (lat, lon, acc) =>
          `Latitude: ${lat} · Longitude: ${lon}${
            acc !== undefined ? ` (within about ${acc} meters)` : ''
          }`,
        locIncludeCheckbox: 'Include these coordinates in my prepared help message',
        step3Heading: '3. Open your phone or messaging app',
        preparedMessageLabel: 'Message text that will be prepared:',
        defaultHelpMessage:
          'Hello, I need some help right now. Please call me back or check on me when you can.',
        locationSuffix: (lat, lon) =>
          ` My approximate location coordinates: ${lat}, ${lon}.`,
        callAppBtn: (name) => `Open Phone App to Call ${name}`,
        smsAppToBtn: (name) => `Prepare Text Message to ${name}`,
        smsAppBtn: 'Prepare Text Message',
        smsHint:
          'Tapping above opens your phone or SMS app. You still press Call or Send inside that app.',
        copiedBtn: 'Message Copied',
        copyBtn: 'Copy Message Text',
      },
    },
    medicinesScreen: {
      title: 'Medicine Reminders',
      subtitle:
        'Keep track of your daily medicines and mark each one Taken or Skipped.',
      addBtn: 'Add Medicine',
      disclaimerPrefix: 'Important:',
      disclaimerBody:
        'This tool is a personal reminder list only. It does not recommend medicines, change doses, or give medical advice. Enter only the schedule given by your doctor or pharmacist.',
      editFormTitle: 'Edit Medicine Reminder',
      addFormTitle: 'Add a Medicine Reminder',
      errNameRequired: 'Please enter the medicine name.',
      errTimeRequired: 'Please choose a reminder time.',
      nameLabel: 'Medicine Name (Required)',
      namePlaceholder: 'For example: Morning Vitamin D',
      timeLabel: 'Reminder Time (Required)',
      instructionsLabel: 'Simple Instructions (Optional)',
      instructionsPlaceholder: 'For example: Take after breakfast with water',
      repeatLegend: 'Repeat Days (Leave all unchecked for Every Day)',
      selectedSchedule: 'Selected schedule:',
      saveReminder: 'Save Medicine Reminder',
      todaysSchedule: (day) => `Today’s Schedule (${day})`,
      emptyTitle: 'No medicine reminders yet',
      emptyDesc:
        'Tap "Add Medicine" above to add your first medicine name, time, and simple instructions.',
      noMedsTodayTitle: (day) => `No medicines are scheduled for ${day}.`,
      noMedsTodayDesc: 'Your reminders scheduled for other days are listed below.',
      statusTaken: 'Status: Taken today',
      statusSkipped: 'Status: Skipped today',
      statusUpcoming: 'Status: Upcoming',
      takenBtn: 'Taken',
      skipBtn: 'Skip',
      resetStatusBtn: 'Reset Today’s Status',
      otherDaysHeading: 'Scheduled for Other Days',
      daysPrefix: 'Days:',
      deleteTitle: 'Delete Medicine Reminder?',
      deleteDesc: (name) => `Are you sure you want to delete "${name}"?`,
      keepReminder: 'Keep Reminder',
    },
    voiceHelpScreen: {
      title: 'Voice-Guided Phone Help',
      subtitle:
        'Choose a topic below to see one calm step at a time. You can also listen to each step spoken out loud.',
      noSpeechBanner:
        'Voice playback is not supported in this browser, so guides will be shown in clear written steps.',
      chooseGuide: 'Choose a Phone Guide',
      stepsCount: (count) => `${count} simple steps`,
      chooseAnotherTopic: 'Choose Another Topic',
      stepOf: (current, total) => `Step ${current} of ${total}`,
      helpfulTipPrefix: 'Helpful tip:',
      noSpeechCard:
        'Voice reading is not available on this browser. You can read every step clearly on this screen.',
      noKannadaVoiceCard:
        'Kannada voice reading is not available on this browser. You can read every step clearly in Kannada text above.',
      speechFailedNotice:
        'Your browser could not play voice audio right now. You can still follow every step in text above.',
      speechBlockedNotice:
        'Voice reading could not start on this device. All steps remain easy to read on screen.',
      speakBtn: 'Speak',
      speakingBtn: 'Speaking...',
      stopBtn: 'Stop Voice',
      repeatBtn: 'Repeat',
      backBtn: 'Back',
      nextBtn: 'Next',
      allGuidesBtn: 'All Guides',
      spokenStepPrefix: (current, total) => `Step ${current} of ${total}.`,
      spokenTipPrefix: 'Helpful tip:',
    },
    appointmentsScreen: {
      title: 'Appointments and Visits',
      subtitle:
        'Keep track of doctor appointments, community events, and family visits in date order.',
      addBtn: 'Add Appointment',
      editFormTitle: 'Edit Appointment or Visit',
      addFormTitle: 'Add Appointment or Visit',
      errTitleRequired: 'Please enter a title for this appointment or visit.',
      errDateRequired: 'Please choose a date.',
      errTimeRequired: 'Please choose a time.',
      errPlaceRequired: 'Please enter the place or address.',
      errPhoneInvalid:
        'If entering a phone number, please include at least 3 digits.',
      titleLabel: 'Title (Required)',
      titlePlaceholder: 'For example: Annual Eye Checkup',
      categoryLabel: 'Category',
      dateLabel: 'Date (Required)',
      timeLabel: 'Time (Required)',
      placeLabel: 'Place or Address (Required)',
      placePlaceholder: 'For example: Community Clinic, Room 204',
      contactNameLabel: 'Contact Person (Optional)',
      contactNamePlaceholder: 'For example: Clinic Reception',
      contactPhoneLabel: 'Contact Phone (Optional)',
      contactPhonePlaceholder: 'For example: 555-0195',
      saveBtn: 'Save Appointment',
      upcomingHeading: 'Upcoming Appointments & Visits',
      emptyTitle: 'No upcoming appointments or visits',
      emptyDesc:
        'Tap "Add Appointment" above to save a doctor visit, community event, or family gathering.',
      markComplete: 'Mark Complete',
      callContact: 'Call Contact',
      hideCompleted: (count) => `Hide Completed (${count})`,
      showCompleted: (count) => `Show Completed (${count})`,
      completedPrefix: 'Completed',
      markUpcoming: 'Mark Upcoming',
      deleteTitle: 'Delete Appointment?',
      deleteDesc: (title) => `Are you sure you want to delete "${title}"?`,
    },
    notifications: {
      heading: 'Reminder Alerts',
      unsupported:
        'This browser does not support pop-up notifications, so alerts will appear inside this page while it is open.',
      grantedAndOn:
        'Browser notifications are turned on, and reminders also appear at the top of this page while open.',
      denied:
        'Browser notifications are blocked in your browser settings. Reminders will still appear on this page while it is open.',
      defaultPrompt:
        'Reminders appear on this page while it is open. You can also turn on browser notifications if you wish.',
      turnOff: 'Turn Off Browser Alerts',
      turnOn: 'Turn On Browser Alerts',
      offlineNote:
        'Note: Browser reminders may not work when this website is closed, your screen is locked, or your device is offline.',
    },
    inAppAlert: {
      medicineNow: 'Medicine Reminder Now',
      appointmentUpcoming: 'Upcoming Appointment',
      markTaken: 'Mark Taken',
      markComplete: 'Mark Complete',
      medDueFallback: 'Scheduled for right now.',
    },
    privacyScreen: {
      title: 'Data and Privacy',
      subtitle:
        'Everything you enter in this prototype is stored only on this device using your browser’s local storage.',
      howProtectedTitle: 'How your privacy is protected:',
      bullet1: 'No account or sign-in is required.',
      bullet2:
        'Your contacts, medicine reminders, and appointments are never sent to a server.',
      bullet3:
        'Location is only checked if you tap the location button inside Quick Help and grant permission.',
      readingComfort: 'Reading Comfort',
      readingComfortDesc:
        'Choose the text size that feels easiest to read on your screen.',
      textSizeLargerDesc: 'Current Text Size: Larger (Tap to switch to Standard)',
      textSizeStandardDesc: 'Current Text Size: Standard (Tap to switch to Larger)',
      languageHeading: 'Language / ಭಾಷೆ',
      languageDesc:
        'Choose English or Kannada (ಕನ್ನಡ). Your choice stays saved on this device.',
      storedHeading: 'Information Stored on This Device',
      storedCounts: (contacts, meds, appts) =>
        `Trusted Contacts: ${contacts} · Medicine Reminders: ${meds} · Appointments & Visits: ${appts}`,
      restoreSampleBtn: 'Restore Sample Preview Data',
      clearAllBtn: 'Clear All Data on This Device',
      restoredMsg: 'Sample preview data has been restored on this device.',
      clearedMsg:
        'All contacts, medicine reminders, and appointments on this device have been cleared.',
      restoreTitle: 'Restore Sample Preview Data?',
      restoreDesc:
        'This will replace your current contacts, medicine reminders, and appointments with fictional sample items for demonstration.',
      restoreConfirm: 'Yes, Restore Sample Data',
      clearTitle: 'Clear All Data on This Device?',
      clearDesc:
        'This will permanently remove all saved trusted contacts, medicine reminders, and appointments from this browser.',
      clearConfirm: 'Yes, Clear All Data',
      clearCancel: 'Cancel — Keep My Data',
    },
    footer: {
      left: 'Senior Citizen Digital Assistance System · Student Community Prototype',
      right:
        'Saved privately in your browser on this device · Does not replace emergency or medical services.',
    },
  },
  kn: {
    appTitleShort: 'ಹಿರಿಯರ ಸಹಾಯ',
    appTitleFull: 'ಹಿರಿಯ ನಾಗರಿಕರ ಡಿಜಿಟಲ್ ಸಹಾಯ ವ್ಯವಸ್ಥೆ',
    home: 'ಮುಖಪುಟ',
    returnHome: 'ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ',
    privacyShort: 'ಗೌಪ್ಯತೆ',
    privacyNav: 'ಮಾಹಿತಿ ಮತ್ತು ಗೌಪ್ಯತೆ',
    navQuickHelp: 'ತುರ್ತು ಸಹಾಯ',
    navMedicines: 'ಔಷಧಿಗಳು',
    navPhoneHelp: 'ಫೋನ್ ಸಹಾಯ',
    navAppointments: 'ಭೇಟಿಗಳು',
    languageLabel: 'ಭಾಷೆ',
    screenTitles: {
      home: 'ಹಿರಿಯರ ಸಹಾಯ',
      sos: 'ತುರ್ತು ಸಹಾಯ ಮತ್ತು SOS',
      medicines: 'ಔಷಧಿ ಜ್ಞಾಪನೆಗಳು',
      'voice-help': 'ಧ್ವನಿ ಮಾರ್ಗದರ್ಶಿತ ಫೋನ್ ಸಹಾಯ',
      appointments: 'ಭೇಟಿ ಮತ್ತು ಕಾರ್ಯಕ್ರಮಗಳು',
      privacy: 'ಮಾಹಿತಿ ಮತ್ತು ಗೌಪ್ಯತೆ',
    },
    common: {
      cancel: 'ರದ್ದುಮಾಡಿ',
      edit: 'ಬದಲಾಯಿಸಿ',
      delete: 'ಅಳಿಸಿ',
      remove: 'ತೆಗೆದುಹಾಕಿ',
      saveChanges: 'ಬದಲಾವಣೆಗಳನ್ನು ಉಳಿಸಿ',
      today: 'ಇಂದು',
      tomorrow: 'ನಾಳೆ',
      everyDay: 'ಪ್ರತಿದಿನ',
      placeLabel: 'ಸ್ಥಳ',
      contactLabel: 'ಸಂಪರ್ಕ',
      dismiss: 'ಮುಚ್ಚಿ',
      yesDelete: 'ಹೌದು, ಅಳಿಸಿ',
      keepItem: 'ಇರಿಸಿಕೊಳ್ಳಿ',
    },
    weekdays: {
      Sun: 'ಭಾನು',
      Mon: 'ಸೋಮ',
      Tue: 'ಮಂಗಳ',
      Wed: 'ಬುಧ',
      Thu: 'ಗುರು',
      Fri: 'ಶುಕ್ರ',
      Sat: 'ಶನಿ',
    },
    categories: {
      'Doctor Appointment': 'ವೈದ್ಯರ ಭೇಟಿ',
      'Community Event': 'ಸಮುದಾಯ ಕಾರ್ಯಕ್ರಮ',
      'Family Visit': 'ಕುಟುಂಬದ ಭೇಟಿ',
      Other: 'ಇತರೆ',
    },
    homeScreen: {
      introSubtitle:
        'ಕೆಳಗಿನ ನಾಲ್ಕು ಸಹಾಯಗಳಲ್ಲಿ ಒಂದನ್ನು ಆರಿಸಿ. ನೀವು ಉಳಿಸುವ ಎಲ್ಲಾ ಮಾಹಿತಿಯು ಈ ಸಾಧನದಲ್ಲಿ ಮಾತ್ರ ಸುರಕ್ಷಿತವಾಗಿ ಉಳಿಯುತ್ತದೆ.',
      textSizeStandard: 'ಅಕ್ಷರದ ಗಾತ್ರ: ಸಾಮಾನ್ಯ',
      textSizeLargerOn: 'ಅಕ್ಷರದ ಗಾತ್ರ: ದೊಡ್ಡದು (ಚಾಲಿತ)',
      whatToDo: 'ನೀವು ಏನು ಮಾಡಲು ಬಯಸುತ್ತೀರಿ?',
      cards: {
        sosTitle: 'ತುರ್ತು ಸಹಾಯ ಮತ್ತು SOS',
        sosDesc: 'ನಂಬಿಕಸ್ಥರಿಗೆ ಕರೆ ಮಾಡಿ ಅಥವಾ ತುರ್ತು ಸಹಾಯ ಸಂದೇಶ ಸಿದ್ಧಪಡಿಸಿ.',
        medsTitle: 'ಔಷಧಿ ಜ್ಞಾಪನೆಗಳು',
        medsDesc: 'ಇಂದಿನ ಔಷಧಿಗಳನ್ನು ನೋಡಿ ಮತ್ತು ತೆಗೆದುಕೊಂಡೆ ಅಥವಾ ಬಿಟ್ಟೆ ಎಂದು ಗುರುತಿಸಿ.',
        voiceTitle: 'ಧ್ವನಿ ಮಾರ್ಗದರ್ಶಿತ ಫೋನ್ ಸಹಾಯ',
        voiceDesc: 'ನಿಮ್ಮ ಫೋನ್ ಬಳಸಲು ಸರಳ ಹಂತ-ಹಂತದ ಮಾರ್ಗದರ್ಶಿಯನ್ನು ಕೇಳಿ ಅಥವಾ ಓದಿ.',
        apptsTitle: 'ಭೇಟಿ ಮತ್ತು ಕಾರ್ಯಕ್ರಮಗಳು',
        apptsDesc: 'ಮುಂಬರುವ ವೈದ್ಯರ ಭೇಟಿ, ಕುಟುಂಬದ ಭೇಟಿ ಮತ್ತು ಕಾರ್ಯಕ್ರಮಗಳನ್ನು ನೋಡಿ.',
      },
      todaysReminders: 'ಇಂದಿನ ಮುಂಬರುವ ಜ್ಞಾಪನೆಗಳು',
      todaysMedicines: 'ಇಂದಿನ ಔಷಧಿಗಳು',
      manageAll: 'ಎಲ್ಲವನ್ನು ನೋಡಿ',
      noMedsToday: (day) => `ಇಂದಿಗೆ (${day}) ಯಾವುದೇ ಔಷಧಿಗಳನ್ನು ನಿಗದಿಪಡಿಸಿಲ್ಲ.`,
      openMeds: 'ಔಷಧಿ ಜ್ಞಾಪನೆಗಳನ್ನು ತೆರೆಯಿರಿ',
      statusTakenToday: 'ಸ್ಥಿತಿ: ಇಂದು ತೆಗೆದುಕೊಳ್ಳಲಾಗಿದೆ',
      statusSkippedToday: 'ಸ್ಥಿತಿ: ಇಂದು ಬಿಡಲಾಗಿದೆ',
      statusWaiting: 'ಸ್ಥಿತಿ: ಇನ್ನೂ ತೆಗೆದುಕೊಳ್ಳಬೇಕಾಗಿದೆ',
      taken: 'ತೆಗೆದುಕೊಂಡೆ',
      skip: 'ಬಿಟ್ಟುಬಿಡಿ',
      undoToday: 'ಇಂದಿನ ಸ್ಥಿತಿಯನ್ನು ರದ್ದುಮಾಡಿ',
      todaysAppts: 'ಇಂದಿನ ಭೇಟಿಗಳು ಮತ್ತು ಕಾರ್ಯಕ್ರಮಗಳು',
      nextAppts: 'ಮುಂದಿನ ಮುಂಬರುವ ಭೇಟಿಗಳು',
      noUpcomingAppts: 'ಸದ್ಯಕ್ಕೆ ಯಾವುದೇ ಮುಂಬರುವ ಭೇಟಿಗಳು ಅಥವಾ ಕಾರ್ಯಕ್ರಮಗಳು ಉಳಿಸಲಾಗಿಲ್ಲ.',
      addApptBtn: 'ಭೇಟಿ ಅಥವಾ ಕಾರ್ಯಕ್ರಮವನ್ನು ಸೇರಿಸಿ',
      privacyTitle: 'ನಿಮ್ಮ ಗೌಪ್ಯತೆ:',
      privacyBody:
        'ನಿಮ್ಮ ಸಂಪರ್ಕಗಳು, ಔಷಧಿಗಳು ಮತ್ತು ಭೇಟಿಗಳ ವಿವರಗಳು ಈ ಸಾಧನದಲ್ಲಿ ಮಾತ್ರ ಉಳಿಯುತ್ತವೆ. ಯಾವುದೇ ಹೊರಗಿನ ಸರ್ವರ್‌ಗೆ ಕಳುಹಿಸಲಾಗುವುದಿಲ್ಲ.',
      manageDeviceData: 'ಸಾಧನದ ಮಾಹಿತಿಯನ್ನು ನಿರ್ವಹಿಸಿ',
    },
    sosScreen: {
      title: 'ತುರ್ತು ಸಹಾಯ ಮತ್ತು SOS',
      subtitle:
        'ನಿಮ್ಮ ನಂಬಿಕಸ್ಥ ವ್ಯಕ್ತಿಗೆ ಬೇಗನೆ ಕರೆ ಮಾಡಿ, ಅಥವಾ ಕರೆ ಮತ್ತು ಸಂದೇಶದ ಆಯ್ಕೆಗಳನ್ನು ನೋಡಲು SOS ಸಹಾಯ ಬಟನ್ ಒತ್ತಿರಿ.',
      sosButton: 'SOS — ಈಗಲೇ ಸಹಾಯ ಪಡೆಯಿರಿ',
      sosSafetyNote:
        'ನಿಮ್ಮ ಸುರಕ್ಷತೆಗಾಗಿ, ಆಕಸ್ಮಿಕವಾಗಿ ಕರೆ ಹೋಗದಂತೆ ತಡೆಯಲು SOS ಒತ್ತಿದಾಗ ಮೊದಲು ದೃಢೀಕರಣ ಪರದೆ ತೆರೆಯುತ್ತದೆ. ಈ ಸೌಲಭ್ಯವು ನಿಮ್ಮ ಫೋನ್, ಬ್ರೌಸರ್, ಅನುಮತಿಗಳು ಮತ್ತು ನೆಟ್‌ವರ್ಕ್ ಮೇಲೆ ಅವಲಂಬಿತವಾಗಿದೆ ಹಾಗೂ ಅಧಿಕೃತ ತುರ್ತು ಸೇವೆಗಳಿಗೆ ಬದಲಿಯಲ್ಲ.',
      trustedContacts: 'ನಂಬಿಕಸ್ಥ ಸಂಪರ್ಕಗಳು',
      addTrustedContact: 'ನಂಬಿಕಸ್ಥ ಸಂಪರ್ಕವನ್ನು ಸೇರಿಸಿ',
      editFormTitle: 'ನಂಬಿಕಸ್ಥ ಸಂಪರ್ಕವನ್ನು ಬದಲಾಯಿಸಿ',
      addFormTitle: 'ಹೊಸ ನಂಬಿಕಸ್ಥ ಸಂಪರ್ಕವನ್ನು ಸೇರಿಸಿ',
      errNameRequired: 'ದಯವಿಟ್ಟು ಸಂಪರ್ಕದ ಹೆಸರನ್ನು ನಮೂದಿಸಿ.',
      errPhoneInvalid:
        'ದಯವಿಟ್ಟು ಸರಿಯಾದ ಫೋನ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ (ಕನಿಷ್ಠ 3 ಅಂಕಿಗಳು, ಉದಾಹರಣೆಗೆ 555-0142).',
      fullNameLabel: 'ಪೂರ್ಣ ಹೆಸರು (ಕಡ್ಡಾಯ)',
      fullNamePlaceholder: 'ಉದಾಹರಣೆ: ಆಶಾ ದೇವಿ',
      relLabel: 'ಇವರು ನಿಮಗೆ ಯಾರು? (ಐಚ್ಛಿಕ)',
      relPlaceholder: 'ಉದಾಹರಣೆ: ಮಗಳು, ನೆರೆಯವರು, ವೈದ್ಯರು',
      phoneLabel: 'ಫೋನ್ ಸಂಖ್ಯೆ (ಕಡ್ಡಾಯ)',
      phonePlaceholder: 'ಉದಾಹರಣೆ: 555-0142',
      saveContact: 'ಸಂಪರ್ಕವನ್ನು ಉಳಿಸಿ',
      emptyTitle: 'ಇನ್ನೂ ಯಾವುದೇ ನಂಬಿಕಸ್ಥ ಸಂಪರ್ಕವನ್ನು ಉಳಿಸಲಾಗಿಲ್ಲ',
      emptyDesc:
        'ಬೇಗನೆ ಕರೆ ಮಾಡಲು ಕುಟುಂಬದ ಸದಸ್ಯರು, ನೆರೆಯವರು ಅಥವಾ ವೈದ್ಯರ ಫೋನ್ ಸಂಖ್ಯೆಯನ್ನು ಸೇರಿಸಲು ಮೇಲಿನ "ನಂಬಿಕಸ್ಥ ಸಂಪರ್ಕವನ್ನು ಸೇರಿಸಿ" ಬಟನ್ ಒತ್ತಿರಿ.',
      callPerson: (name) => `${name} ಅವರಿಗೆ ಕರೆ ಮಾಡಿ`,
      deleteDialogTitle: 'ನಂಬಿಕಸ್ಥ ಸಂಪರ್ಕವನ್ನು ತೆಗೆದುಹಾಕುವುದೇ?',
      deleteDialogDesc: (name) =>
        `ನಿಮ್ಮ ನಂಬಿಕಸ್ಥ ಸಂಪರ್ಕಗಳಿಂದ ${name} ಅವರನ್ನು ತೆಗೆದುಹಾಕಲು ನೀವು ಖಚಿತವಾಗಿ ಬಯಸುತ್ತೀರಾ?`,
      deleteConfirmBtn: 'ಹೌದು, ಸಂಪರ್ಕ ತೆಗೆದುಹಾಕಿ',
      deleteCancelBtn: 'ಸಂಪರ್ಕ ಇರಿಸಿಕೊಳ್ಳಿ',
      confirmScreen: {
        heading: 'ತುರ್ತು ಸಹಾಯ / SOS ದೃಢೀಕರಿಸಿ',
        intro:
          'ಇನ್ನೂ ಯಾವುದೇ ಕರೆ ಮಾಡಲಾಗಿಲ್ಲ ಅಥವಾ ಸಂದೇಶ ಕಳುಹಿಸಲಾಗಿಲ್ಲ. ನಿಮ್ಮ ಫೋನ್ ಅಥವಾ ಸಂದೇಶ ಆ್ಯಪ್ ತೆರೆಯಲು ಕೆಳಗೆ ಸಂಪರ್ಕವನ್ನು ಆರಿಸಿ, ಅಥವಾ ಸುರಕ್ಷಿತವಾಗಿ ಹಿಂದೆ ಹೋಗಲು ರದ್ದುಮಾಡಿ ಒತ್ತಿರಿ.',
        cancelSafeBtn: 'ರದ್ದುಮಾಡಿ — ಸುರಕ್ಷಿತವಾಗಿ ಹಿಂದೆ ಹೋಗಿ',
        importantTitle: 'ಮುಖ್ಯ ಸೂಚನೆ:',
        importantBody:
          'ಈ ಸೌಲಭ್ಯವು ನಿಮ್ಮ ಸಾಧನದ ಫೋನ್ ಅಥವಾ ಸಂದೇಶ ಆ್ಯಪ್ ಅನ್ನು ಮಾತ್ರ ತೆರೆಯುತ್ತದೆ. ಇದು ನಿಮ್ಮ ಸಾಧನ, ಬ್ರೌಸರ್, ಅನುಮತಿಗಳು ಮತ್ತು ನೆಟ್‌ವರ್ಕ್ ಮೇಲೆ ಅವಲಂಬಿತವಾಗಿದೆ ಹಾಗೂ ಅಧಿಕೃತ ತುರ್ತು ಸೇವೆಗಳಿಗೆ (112, 108, 911 ಇತ್ಯಾದಿ) ಬದಲಿಯಲ್ಲ.',
        step1Heading: '1. ನೀವು ಯಾರನ್ನು ಸಂಪರ್ಕಿಸಲು ಬಯಸುತ್ತೀರಿ?',
        noContactsHint:
          'ನೀವು ಇನ್ನೂ ಯಾವುದೇ ನಂಬಿಕಸ್ಥ ಸಂಪರ್ಕವನ್ನು ಉಳಿಸಿಲ್ಲ. ನೀವು ಹಿಂದೆ ಹೋಗಿ ಒಬ್ಬರನ್ನು ಸೇರಿಸಬಹುದು, ಅಥವಾ ಕೆಳಗಿನ ಸಂದೇಶ ಸಿದ್ಧತೆ ಬಾಕ್ಸ್ ಬಳಸಬಹುದು.',
        step2Heading: '2. ಐಚ್ಛಿಕ: ಸಂದೇಶಕ್ಕಾಗಿ ನಿಮ್ಮ ಸ್ಥಳವನ್ನು ಪರಿಶೀಲಿಸಿ',
        step2Desc:
          'ನಿಮ್ಮ ಸ್ಥಳವನ್ನು ಹಿನ್ನೆಲೆಯಲ್ಲಿ ಎಂದಿಗೂ ಟ್ರ್ಯಾಕ್ ಮಾಡಲಾಗುವುದಿಲ್ಲ. ನೀವು ಕೆಳಗಿನ ಬಟನ್ ಒತ್ತಿದರೆ, ನಿಮ್ಮ ಬ್ರೌಸರ್ ಒಮ್ಮೆ ಅನುಮತಿ ಕೇಳುತ್ತದೆ; ನಂತರ ನೀವು ಅದನ್ನು ಸಂದೇಶದಲ್ಲಿ ಸೇರಿಸಬೇಕೇ ಬೇಡವೇ ಎಂದು ನಿರ್ಧರಿಸಬಹುದು.',
        locChecking: 'ನಿಮ್ಮ ಸ್ಥಳವನ್ನು ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ...',
        locCheckBtn: 'ನನ್ನ ಈಗಿನ ಸ್ಥಳವನ್ನು ಪರಿಶೀಲಿಸಿ (ಐಚ್ಛಿಕ)',
        locUnsupported:
          'ಈ ಬ್ರೌಸರ್ ನಿಮ್ಮ ಸ್ಥಳವನ್ನು ಪರಿಶೀಲಿಸುವುದನ್ನು ಬೆಂಬಲಿಸುವುದಿಲ್ಲ. ಸ್ಥಳವಿಲ್ಲದೆಯೇ ನೀವು ಕರೆ ಮಾಡಬಹುದು ಅಥವಾ ಸಂದೇಶ ಬರೆಯಬಹುದು.',
        locDenied:
          'ಸ್ಥಳದ ಅನುಮತಿ ನೀಡಲಾಗಿಲ್ಲ. ನಿಮ್ಮ ಸ್ಥಳವನ್ನು ಓದಲಾಗಿಲ್ಲ ಅಥವಾ ಹಂಚಿಕೊಳ್ಳಲಾಗಿಲ್ಲ.',
        locTimeout:
          'ನಿಮ್ಮ ಸ್ಥಳವನ್ನು ಹುಡುಕಲು ಹೆಚ್ಚು ಸಮಯ ತೆಗೆದುಕೊಂಡಿತು. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ ಅಥವಾ ಸ್ಥಳವಿಲ್ಲದೆ ಮುಂದುವರಿಯಿರಿ.',
        locGenericErr:
          'ಈಗ ನಿಮ್ಮ ಸ್ಥಳವನ್ನು ಪಡೆಯಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಸ್ಥಳವಿಲ್ಲದೆಯೇ ನೀವು ಕರೆ ಅಥವಾ ಸಂದೇಶ ಕಳುಹಿಸಬಹುದು.',
        locReported: 'ನಿಮ್ಮ ಸಾಧನವು ಈ ಸ್ಥಳವನ್ನು ತೋರಿಸಿದೆ:',
        locCoords: (lat, lon, acc) =>
          `ಅಕ್ಷಾಂಶ: ${lat} · ರೇಖಾಂಶ: ${lon}${
            acc !== undefined ? ` (ಸುಮಾರು ${acc} ಮೀಟರ್ ವ್ಯಾಪ್ತಿಯಲ್ಲಿ)` : ''
          }`,
        locIncludeCheckbox: 'ನಾನು ಸಿದ್ಧಪಡಿಸುವ ಸಹಾಯ ಸಂದೇಶದಲ್ಲಿ ಈ ಸ್ಥಳದ ವಿವರಗಳನ್ನು ಸೇರಿಸಿ',
        step3Heading: '3. ನಿಮ್ಮ ಫೋನ್ ಅಥವಾ ಸಂದೇಶ ಆ್ಯಪ್ ತೆರೆಯಿರಿ',
        preparedMessageLabel: 'ಸಿದ್ಧಪಡಿಸಲಾಗುವ ಸಂದೇಶದ ಪಠ್ಯ:',
        defaultHelpMessage:
          'ನಮಸ್ಕಾರ, ನನಗೆ ಈಗ ಸ್ವಲ್ಪ ಸಹಾಯ ಬೇಕಾಗಿದೆ. ದಯವಿಟ್ಟು ಸಾಧ್ಯವಾದಾಗ ನನಗೆ ಕರೆ ಮಾಡಿ ಅಥವಾ ಬಂದು ನೋಡಿ.',
        locationSuffix: (lat, lon) =>
          ` ನನ್ನ ಅಂದಾಜು ಸ್ಥಳದ ನಿರ್ದೇಶಾಂಕಗಳು: ${lat}, ${lon}.`,
        callAppBtn: (name) => `${name} ಅವರಿಗೆ ಕರೆ ಮಾಡಲು ಫೋನ್ ಆ್ಯಪ್ ತೆರೆಯಿರಿ`,
        smsAppToBtn: (name) => `${name} ಅವರಿಗೆ ಪಠ್ಯ ಸಂದೇಶ ಸಿದ್ಧಪಡಿಸಿ`,
        smsAppBtn: 'ಪಠ್ಯ ಸಂದೇಶ ಸಿದ್ಧಪಡಿಸಿ',
        smsHint:
          'ಮೇಲೆ ಒತ್ತಿದಾಗ ನಿಮ್ಮ ಫೋನ್ ಅಥವಾ SMS ಆ್ಯಪ್ ತೆರೆಯುತ್ತದೆ. ಕರೆ ಮಾಡಲು ಅಥವಾ ಕಳುಹಿಸಲು ಆ ಆ್ಯಪ್ ಒಳಗೆ ನೀವೇ ಒತ್ತಬೇಕು.',
        copiedBtn: 'ಸಂದೇಶ ನಕಲಿಸಲಾಗಿದೆ',
        copyBtn: 'ಸಂದೇಶದ ಪಠ್ಯವನ್ನು ನಕಲಿಸಿ',
      },
    },
    medicinesScreen: {
      title: 'ಔಷಧಿ ಜ್ಞಾಪನೆಗಳು',
      subtitle:
        'ನಿಮ್ಮ ದೈನಂದಿನ ಔಷಧಿಗಳ ವಿವರಗಳನ್ನು ಇರಿಸಿ ಮತ್ತು ಪ್ರತಿಯೊಂದನ್ನು ತೆಗೆದುಕೊಂಡೆ ಅಥವಾ ಬಿಟ್ಟೆ ಎಂದು ಗುರುತಿಸಿ.',
      addBtn: 'ಔಷಧಿ ಸೇರಿಸಿ',
      disclaimerPrefix: 'ಮುಖ್ಯ ಸೂಚನೆ:',
      disclaimerBody:
        'ಈ ಸೌಲಭ್ಯವು ವೈಯಕ್ತಿಕ ಜ್ಞಾಪನೆ ಪಟ್ಟಿ ಮಾತ್ರ. ಇದು ಯಾವುದೇ ಔಷಧಿಯನ್ನು ಶಿಫಾರಸು ಮಾಡುವುದಿಲ್ಲ, ಪ್ರಮಾಣವನ್ನು ಬದಲಾಯಿಸುವುದಿಲ್ಲ ಅಥವಾ ವೈದ್ಯಕೀಯ ಸಲಹೆ ನೀಡುವುದಿಲ್ಲ. ನಿಮ್ಮ ವೈದ್ಯರು ಅಥವಾ ಔಷಧಿ ತಜ್ಞರು ನೀಡಿದ ವೇಳಾಪಟ್ಟಿಯನ್ನು ಮಾತ್ರ ನಮೂದಿಸಿ.',
      editFormTitle: 'ಔಷಧಿ ಜ್ಞಾಪನೆಯನ್ನು ಬದಲಾಯಿಸಿ',
      addFormTitle: 'ಹೊಸ ಔಷಧಿ ಜ್ಞಾಪನೆಯನ್ನು ಸೇರಿಸಿ',
      errNameRequired: 'ದಯವಿಟ್ಟು ಔಷಧಿಯ ಹೆಸರನ್ನು ನಮೂದಿಸಿ.',
      errTimeRequired: 'ದಯವಿಟ್ಟು ಜ್ಞಾಪನೆ ಸಮಯವನ್ನು ಆರಿಸಿ.',
      nameLabel: 'ಔಷಧಿಯ ಹೆಸರು (ಕಡ್ಡಾಯ)',
      namePlaceholder: 'ಉದಾಹರಣೆ: ಬೆಳಗಿನ ವಿಟಮಿನ್ ಡಿ',
      timeLabel: 'ಜ್ಞಾಪನೆ ಸಮಯ (ಕಡ್ಡಾಯ)',
      instructionsLabel: 'ಸರಳ ಸೂಚನೆಗಳು (ಐಚ್ಛಿಕ)',
      instructionsPlaceholder: 'ಉದಾಹರಣೆ: ಬೆಳಗಿನ ತಿಂಡಿಯ ನಂತರ ನೀರಿನೊಂದಿಗೆ ತೆಗೆದುಕೊಳ್ಳಿ',
      repeatLegend: 'ಪುನರಾವರ್ತನೆ ದಿನಗಳು (ಪ್ರತಿದಿನಕ್ಕೆ ಎಲ್ಲವನ್ನೂ ಆಯ್ಕೆ ಮಾಡದೆ ಬಿಡಿ)',
      selectedSchedule: 'ಆಯ್ಕೆ ಮಾಡಿದ ವೇಳಾಪಟ್ಟಿ:',
      saveReminder: 'ಔಷಧಿ ಜ್ಞಾಪನೆ ಉಳಿಸಿ',
      todaysSchedule: (day) => `ಇಂದಿನ ವೇಳಾಪಟ್ಟಿ (${day})`,
      emptyTitle: 'ಇನ್ನೂ ಯಾವುದೇ ಔಷಧಿ ಜ್ಞಾಪನೆಗಳಿಲ್ಲ',
      emptyDesc:
        'ನಿಮ್ಮ ಮೊದಲ ಔಷಧಿಯ ಹೆಸರು, ಸಮಯ ಮತ್ತು ಸರಳ ಸೂಚನೆಗಳನ್ನು ಸೇರಿಸಲು ಮೇಲಿನ "ಔಷಧಿ ಸೇರಿಸಿ" ಬಟನ್ ಒತ್ತಿರಿ.',
      noMedsTodayTitle: (day) => `${day} ದಿನಕ್ಕೆ ಯಾವುದೇ ಔಷಧಿಗಳನ್ನು ನಿಗದಿಪಡಿಸಿಲ್ಲ.`,
      noMedsTodayDesc: 'ಇತರ ದಿನಗಳಿಗೆ ನಿಗದಿಪಡಿಸಿದ ನಿಮ್ಮ ಜ್ಞಾಪನೆಗಳನ್ನು ಕೆಳಗೆ ಪಟ್ಟಿ ಮಾಡಲಾಗಿದೆ.',
      statusTaken: 'ಸ್ಥಿತಿ: ಇಂದು ತೆಗೆದುಕೊಳ್ಳಲಾಗಿದೆ',
      statusSkipped: 'ಸ್ಥಿತಿ: ಇಂದು ಬಿಡಲಾಗಿದೆ',
      statusUpcoming: 'ಸ್ಥಿತಿ: ಬಾಕಿ ಇದೆ',
      takenBtn: 'ತೆಗೆದುಕೊಂಡೆ',
      skipBtn: 'ಬಿಟ್ಟುಬಿಡಿ',
      resetStatusBtn: 'ಇಂದಿನ ಸ್ಥಿತಿಯನ್ನು ಮರುಹೊಂದಿಸಿ',
      otherDaysHeading: 'ಇತರ ದಿನಗಳಿಗೆ ನಿಗದಿಪಡಿಸಿದ ಔಷಧಿಗಳು',
      daysPrefix: 'ದಿನಗಳು:',
      deleteTitle: 'ಔಷಧಿ ಜ್ಞಾಪನೆಯನ್ನು ಅಳಿಸುವುದೇ?',
      deleteDesc: (name) => `"${name}" ಅನ್ನು ಅಳಿಸಲು ನೀವು ಖಚಿತವಾಗಿ ಬಯಸುತ್ತೀರಾ?`,
      keepReminder: 'ಜ್ಞಾಪನೆ ಇರಿಸಿಕೊಳ್ಳಿ',
    },
    voiceHelpScreen: {
      title: 'ಧ್ವನಿ ಮಾರ್ಗದರ್ಶಿತ ಫೋನ್ ಸಹಾಯ',
      subtitle:
        'ಒಂದೊಂದೇ ಸರಳ ಹಂತವನ್ನು ನೋಡಲು ಕೆಳಗಿನ ವಿಷಯವನ್ನು ಆರಿಸಿ. ನೀವು ಪ್ರತಿ ಹಂತವನ್ನು ಧ್ವನಿಯಲ್ಲೂ ಕೇಳಬಹುದು.',
      noSpeechBanner:
        'ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಧ್ವನಿ ಪಠಣ ಬೆಂಬಲಿತವಾಗಿಲ್ಲ, ಆದ್ದರಿಂದ ಮಾರ್ಗದರ್ಶಿಗಳನ್ನು ಸ್ಪಷ್ಟವಾದ ಕನ್ನಡ ಪಠ್ಯದಲ್ಲಿ ತೋರಿಸಲಾಗುತ್ತದೆ.',
      chooseGuide: 'ಫೋನ್ ಮಾರ್ಗದರ್ಶಿಯನ್ನು ಆರಿಸಿ',
      stepsCount: (count) => `${count} ಸರಳ ಹಂತಗಳು`,
      chooseAnotherTopic: 'ಬೇರೆ ವಿಷಯವನ್ನು ಆರಿಸಿ',
      stepOf: (current, total) => `ಹಂತ ${current} / ${total}`,
      helpfulTipPrefix: 'ಉಪಯುಕ್ತ ಸಲಹೆ:',
      noSpeechCard:
        'ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಧ್ವನಿ ಓದುವಿಕೆ ಲಭ್ಯವಿಲ್ಲ. ಆದರೆ ಈ ಪರದೆಯಲ್ಲಿ ಪ್ರತಿ ಹಂತವನ್ನು ಸ್ಪಷ್ಟವಾಗಿ ಓದಬಹುದು.',
      noKannadaVoiceCard:
        'ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಕನ್ನಡ ಧ್ವನಿ ಪಠಣ ಸೌಲಭ್ಯ ಲಭ್ಯವಿಲ್ಲ. ಆದರೆ ಮೇಲಿನ ಎಲ್ಲಾ ಹಂತಗಳನ್ನು ಸ್ಪಷ್ಟವಾದ ಕನ್ನಡ ಪಠ್ಯದಲ್ಲಿ ಸುಲಭವಾಗಿ ಓದಬಹುದು.',
      speechFailedNotice:
        'ಈಗ ನಿಮ್ಮ ಬ್ರೌಸರ್ ಧ್ವನಿಯನ್ನು ಪ್ಲೇ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಮೇಲಿನ ಪಠ್ಯದಲ್ಲಿ ಪ್ರತಿ ಹಂತವನ್ನು ನೀವು ಅನುಸರಿಸಬಹುದು.',
      speechBlockedNotice:
        'ಈ ಸಾಧನದಲ್ಲಿ ಧ್ವನಿ ಓದುವಿಕೆ ಪ್ರಾರಂಭವಾಗಲಿಲ್ಲ. ಪರದೆಯ ಮೇಲೆ ಎಲ್ಲಾ ಹಂತಗಳು ಸ್ಪಷ್ಟವಾಗಿ ಕಾಣಿಸುತ್ತವೆ.',
      speakBtn: 'ಮಾತನಾಡು (ಓದು)',
      speakingBtn: 'ಓದುತ್ತಿದೆ...',
      stopBtn: 'ಧ್ವನಿ ನಿಲ್ಲಿಸಿ',
      repeatBtn: 'ಮತ್ತೆ ಕೇಳಿ',
      backBtn: 'ಹಿಂದೆ',
      nextBtn: 'ಮುಂದೆ',
      allGuidesBtn: 'ಎಲ್ಲಾ ಮಾರ್ಗದರ್ಶಿಗಳು',
      spokenStepPrefix: (current, total) => `${total} ರಲ್ಲಿ ಹಂತ ${current}.`,
      spokenTipPrefix: 'ಉಪಯುಕ್ತ ಸಲಹೆ:',
    },
    appointmentsScreen: {
      title: 'ಭೇಟಿ ಮತ್ತು ಕಾರ್ಯಕ್ರಮಗಳು',
      subtitle:
        'ವೈದ್ಯರ ಭೇಟಿಗಳು, ಸಮುದಾಯ ಕಾರ್ಯಕ್ರಮಗಳು ಮತ್ತು ಕುಟುಂಬದ ಭೇಟಿಗಳನ್ನು ದಿನಾಂಕದ ಕ್ರಮದಲ್ಲಿ ಇರಿಸಿ.',
      addBtn: 'ಭೇಟಿ ಸೇರಿಸಿ',
      editFormTitle: 'ಭೇಟಿ ಅಥವಾ ಕಾರ್ಯಕ್ರಮವನ್ನು ಬದಲಾಯಿಸಿ',
      addFormTitle: 'ಹೊಸ ಭೇಟಿ ಅಥವಾ ಕಾರ್ಯಕ್ರಮ ಸೇರಿಸಿ',
      errTitleRequired: 'ದಯವಿಟ್ಟು ಈ ಭೇಟಿ ಅಥವಾ ಕಾರ್ಯಕ್ರಮದ ಶೀರ್ಷಿಕೆಯನ್ನು ನಮೂದಿಸಿ.',
      errDateRequired: 'ದಯವಿಟ್ಟು ದಿನಾಂಕವನ್ನು ಆರಿಸಿ.',
      errTimeRequired: 'ದಯವಿಟ್ಟು ಸಮಯವನ್ನು ಆರಿಸಿ.',
      errPlaceRequired: 'ದಯವಿಟ್ಟು ಸ್ಥಳ ಅಥವಾ ವಿಳಾಸವನ್ನು ನಮೂದಿಸಿ.',
      errPhoneInvalid:
        'ಫೋನ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸುವುದಾದರೆ, ದಯವಿಟ್ಟು ಕನಿಷ್ಠ 3 ಅಂಕಿಗಳನ್ನು ನಮೂದಿಸಿ.',
      titleLabel: 'ಶೀರ್ಷಿಕೆ (ಕಡ್ಡಾಯ)',
      titlePlaceholder: 'ಉದಾಹರಣೆ: ವಾರ್ಷಿಕ ಕಣ್ಣಿನ ತಪಾಸಣೆ',
      categoryLabel: 'ವರ್ಗ',
      dateLabel: 'ದಿನಾಂಕ (ಕಡ್ಡಾಯ)',
      timeLabel: 'ಸಮಯ (ಕಡ್ಡಾಯ)',
      placeLabel: 'ಸ್ಥಳ ಅಥವಾ ವಿಳಾಸ (ಕಡ್ಡಾಯ)',
      placePlaceholder: 'ಉದಾಹರಣೆ: ಸಮುದಾಯ ಆರೋಗ್ಯ ಕೇಂದ್ರ, ಕೊಠಡಿ 204',
      contactNameLabel: 'ಸಂಪರ್ಕ ವ್ಯಕ್ತಿ (ಐಚ್ಛಿಕ)',
      contactNamePlaceholder: 'ಉದಾಹರಣೆ: ಕ್ಲಿನಿಕ್ ಸ್ವಾಗತ ಕೊಠಡಿ',
      contactPhoneLabel: 'ಸಂಪರ್ಕ ಫೋನ್ ಸಂಖ್ಯೆ (ಐಚ್ಛಿಕ)',
      contactPhonePlaceholder: 'ಉದಾಹರಣೆ: 555-0195',
      saveBtn: 'ಭೇಟಿಯನ್ನು ಉಳಿಸಿ',
      upcomingHeading: 'ಮುಂಬರುವ ಭೇಟಿಗಳು ಮತ್ತು ಕಾರ್ಯಕ್ರಮಗಳು',
      emptyTitle: 'ಯಾವುದೇ ಮುಂಬರುವ ಭೇಟಿಗಳು ಅಥವಾ ಕಾರ್ಯಕ್ರಮಗಳಿಲ್ಲ',
      emptyDesc:
        'ವೈದ್ಯರ ಭೇಟಿ, ಸಮುದಾಯ ಕಾರ್ಯಕ್ರಮ ಅಥವಾ ಕುಟುಂಬದ ಭೇಟಿಯನ್ನು ಉಳಿಸಲು ಮೇಲಿನ "ಭೇಟಿ ಸೇರಿಸಿ" ಬಟನ್ ಒತ್ತಿರಿ.',
      markComplete: 'ಪೂರ್ಣಗೊಂಡಿದೆ ಎಂದು ಗುರುತಿಸಿ',
      callContact: 'ಸಂಪರ್ಕಕ್ಕೆ ಕರೆ ಮಾಡಿ',
      hideCompleted: (count) => `ಪೂರ್ಣಗೊಂಡವುಗಳನ್ನು ಮರೆಮಾಡಿ (${count})`,
      showCompleted: (count) => `ಪೂರ್ಣಗೊಂಡವುಗಳನ್ನು ತೋರಿಸಿ (${count})`,
      completedPrefix: 'ಪೂರ್ಣಗೊಂಡಿದೆ',
      markUpcoming: 'ಮುಂಬರುವ ಪಟ್ಟಿಗೆ ಸೇರಿಸಿ',
      deleteTitle: 'ಭೇಟಿಯನ್ನು ಅಳಿಸುವುದೇ?',
      deleteDesc: (title) => `"${title}" ಅನ್ನು ಅಳಿಸಲು ನೀವು ಖಚಿತವಾಗಿ ಬಯಸುತ್ತೀರಾ?`,
    },
    notifications: {
      heading: 'ಜ್ಞಾಪನೆ ಸೂಚನೆಗಳು',
      unsupported:
        'ಈ ಬ್ರೌಸರ್ ಪಾಪ್-ಅಪ್ ಸೂಚನೆಗಳನ್ನು ಬೆಂಬಲಿಸುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ಈ ಪುಟ ತೆರೆದಿರುವಾಗ ಇಲ್ಲಿಯೇ ಸೂಚನೆಗಳು ಕಾಣಿಸುತ್ತವೆ.',
      grantedAndOn:
        'ಬ್ರೌಸರ್ ಸೂಚನೆಗಳು ಚಾಲನೆಯಲ್ಲಿವೆ, ಮತ್ತು ಈ ಪುಟ ತೆರೆದಿರುವಾಗ ಮೇಲ್ಭಾಗದಲ್ಲೂ ಜ್ಞಾಪನೆಗಳು ಕಾಣಿಸುತ್ತವೆ.',
      denied:
        'ನಿಮ್ಮ ಬ್ರೌಸರ್ ಸೆಟ್ಟಿಂಗ್‌ಗಳಲ್ಲಿ ಸೂಚನೆಗಳನ್ನು ನಿರ್ಬಂಧಿಸಲಾಗಿದೆ. ಈ ಪುಟ ತೆರೆದಿರುವಾಗ ಇಲ್ಲಿಯೇ ಜ್ಞಾಪನೆಗಳು ಕಾಣಿಸುತ್ತವೆ.',
      defaultPrompt:
        'ಈ ಪುಟ ತೆರೆದಿರುವಾಗ ಜ್ಞಾಪನೆಗಳು ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತವೆ. ನೀವು ಬಯಸಿದರೆ ಬ್ರೌಸರ್ ಸೂಚನೆಗಳನ್ನು ಸಹ ಆನ್ ಮಾಡಬಹುದು.',
      turnOff: 'ಬ್ರೌಸರ್ ಸೂಚನೆಗಳನ್ನು ಆಫ್ ಮಾಡಿ',
      turnOn: 'ಬ್ರೌಸರ್ ಸೂಚನೆಗಳನ್ನು ಆನ್ ಮಾಡಿ',
      offlineNote:
        'ಸೂಚನೆ: ಈ ವೆಬ್‌ಸೈಟ್ ಮುಚ್ಚಿದ್ದರೆ, ಪರದೆ ಲಾಕ್ ಆಗಿದ್ದರೆ ಅಥವಾ ಇಂಟರ್ನೆಟ್ ಇಲ್ಲದಿದ್ದರೆ ಬ್ರೌಸರ್ ಜ್ಞಾಪನೆಗಳು ಕೆಲಸ ಮಾಡದಿರಬಹುದು.',
    },
    inAppAlert: {
      medicineNow: 'ಈಗಿನ ಔಷಧಿ ಜ್ಞಾಪನೆ',
      appointmentUpcoming: 'ಮುಂಬರುವ ಭೇಟಿ',
      markTaken: 'ತೆಗೆದುಕೊಂಡೆ ಎಂದು ಗುರುತಿಸಿ',
      markComplete: 'ಪೂರ್ಣಗೊಂಡಿದೆ ಎಂದು ಗುರುತಿಸಿ',
      medDueFallback: 'ಈಗಿನ ಸಮಯಕ್ಕೆ ನಿಗದಿಯಾಗಿದೆ.',
    },
    privacyScreen: {
      title: 'ಮಾಹಿತಿ ಮತ್ತು ಗೌಪ್ಯತೆ',
      subtitle:
        'ಈ ಮಾದರಿ ವ್ಯವಸ್ಥೆಯಲ್ಲಿ ನೀವು ನಮೂದಿಸುವ ಎಲ್ಲಾ ವಿವರಗಳು ನಿಮ್ಮ ಬ್ರೌಸರ್‌ನ ಸ್ಥಳೀಯ ಸಂಗ್ರಹಣೆಯ ಮೂಲಕ ಈ ಸಾಧನದಲ್ಲಿ ಮಾತ್ರ ಉಳಿಯುತ್ತವೆ.',
      howProtectedTitle: 'ನಿಮ್ಮ ಗೌಪ್ಯತೆಯನ್ನು ಹೇಗೆ ರಕ್ಷಿಸಲಾಗುತ್ತದೆ:',
      bullet1: 'ಯಾವುದೇ ಖಾತೆ ಅಥವಾ ಲಾಗಿನ್ ಅಗತ್ಯವಿಲ್ಲ.',
      bullet2:
        'ನಿಮ್ಮ ಸಂಪರ್ಕಗಳು, ಔಷಧಿ ಜ್ಞಾಪನೆಗಳು ಮತ್ತು ಭೇಟಿಗಳ ವಿವರಗಳನ್ನು ಯಾವುದೇ ಸರ್ವರ್‌ಗೆ ಕಳುಹಿಸಲಾಗುವುದಿಲ್ಲ.',
      bullet3:
        'ನೀವು ತುರ್ತು ಸಹಾಯ ವಿಭಾಗದಲ್ಲಿ ಸ್ಥಳ ಬಟನ್ ಒತ್ತಿ ಅನುಮತಿ ನೀಡಿದರೆ ಮಾತ್ರ ಸ್ಥಳವನ್ನು ಪರಿಶೀಲಿಸಲಾಗುತ್ತದೆ.',
      readingComfort: 'ಓದುವ ಸೌಕರ್ಯ',
      readingComfortDesc:
        'ನಿಮ್ಮ ಪರದೆಯಲ್ಲಿ ಓದಲು ಸುಲಭವಾಗುವ ಅಕ್ಷರದ ಗಾತ್ರವನ್ನು ಆರಿಸಿ.',
      textSizeLargerDesc: 'ಈಗಿನ ಅಕ್ಷರದ ಗಾತ್ರ: ದೊಡ್ಡದು (ಸಾಮಾನ್ಯಕ್ಕೆ ಬದಲಾಯಿಸಲು ಒತ್ತಿರಿ)',
      textSizeStandardDesc: 'ಈಗಿನ ಅಕ್ಷರದ ಗಾತ್ರ: ಸಾಮಾನ್ಯ (ದೊಡ್ಡದಕ್ಕೆ ಬದಲಾಯಿಸಲು ಒತ್ತಿರಿ)',
      languageHeading: 'ಭಾಷೆ / Language',
      languageDesc:
        'ಇಂಗ್ಲಿಷ್ ಅಥವಾ ಕನ್ನಡವನ್ನು ಆರಿಸಿ. ನಿಮ್ಮ ಆಯ್ಕೆ ಈ ಸಾಧನದಲ್ಲಿ ಉಳಿಯುತ್ತದೆ.',
      storedHeading: 'ಈ ಸಾಧನದಲ್ಲಿ ಉಳಿಸಲಾಗಿರುವ ಮಾಹಿತಿ',
      storedCounts: (contacts, meds, appts) =>
        `ನಂಬಿಕಸ್ಥ ಸಂಪರ್ಕಗಳು: ${contacts} · ಔಷಧಿ ಜ್ಞಾಪನೆಗಳು: ${meds} · ಭೇಟಿ ಮತ್ತು ಕಾರ್ಯಕ್ರಮಗಳು: ${appts}`,
      restoreSampleBtn: 'ಮಾದರಿ ವಿವರಗಳನ್ನು ಮರುಸ್ಥಾಪಿಸಿ',
      clearAllBtn: 'ಈ ಸಾಧನದ ಎಲ್ಲಾ ಮಾಹಿತಿಯನ್ನು ಅಳಿಸಿ',
      restoredMsg: 'ಈ ಸಾಧನದಲ್ಲಿ ಮಾದರಿ ವಿವರಗಳನ್ನು ಮರುಸ್ಥಾಪಿಸಲಾಗಿದೆ.',
      clearedMsg:
        'ಈ ಸಾಧನದಲ್ಲಿ ಉಳಿಸಲಾಗಿದ್ದ ಎಲ್ಲಾ ಸಂಪರ್ಕಗಳು, ಔಷಧಿ ಜ್ಞಾಪನೆಗಳು ಮತ್ತು ಭೇಟಿಗಳನ್ನು ಅಳಿಸಲಾಗಿದೆ.',
      restoreTitle: 'ಮಾದರಿ ವಿವರಗಳನ್ನು ಮರುಸ್ಥಾಪಿಸುವುದೇ?',
      restoreDesc:
        'ಇದು ನಿಮ್ಮ ಈಗಿನ ಸಂಪರ್ಕಗಳು, ಔಷಧಿ ಜ್ಞಾಪನೆಗಳು ಮತ್ತು ಭೇಟಿಗಳನ್ನು ಪ್ರದರ್ಶನಕ್ಕಾಗಿ ಇರುವ ಕಾಲ್ಪನಿಕ ಮಾದರಿ ವಿವರಗಳಿಂದ ಬದಲಾಯಿಸುತ್ತದೆ.',
      restoreConfirm: 'ಹೌದು, ಮಾದರಿ ವಿವರ ಮರುಸ್ಥಾಪಿಸಿ',
      clearTitle: 'ಈ ಸಾಧನದ ಎಲ್ಲಾ ಮಾಹಿತಿಯನ್ನು ಅಳಿಸುವುದೇ?',
      clearDesc:
        'ಇದು ಈ ಬ್ರೌಸರ್‌ನಿಂದ ಉಳಿಸಿದ ಎಲ್ಲಾ ನಂಬಿಕಸ್ಥ ಸಂಪರ್ಕಗಳು, ಔಷಧಿ ಜ್ಞಾಪನೆಗಳು ಮತ್ತು ಭೇಟಿಗಳನ್ನು ಶಾಶ್ವತವಾಗಿ ತೆಗೆದುಹಾಕುತ್ತದೆ.',
      clearConfirm: 'ಹೌದು, ಎಲ್ಲಾ ಮಾಹಿತಿ ಅಳಿಸಿ',
      clearCancel: 'ರದ್ದುಮಾಡಿ — ನನ್ನ ಮಾಹಿತಿ ಇರಿಸಿಕೊಳ್ಳಿ',
    },
    footer: {
      left: 'ಹಿರಿಯ ನಾಗರಿಕರ ಡಿಜಿಟಲ್ ಸಹಾಯ ವ್ಯವಸ್ಥೆ · ವಿದ್ಯಾರ್ಥಿ ಸಮುದಾಯ ಯೋಜನೆ',
      right:
        'ನಿಮ್ಮ ಸಾಧನದ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಮಾತ್ರ ಖಾಸಗಿಯಾಗಿ ಉಳಿಸಲಾಗಿದೆ · ತುರ್ತು ಅಥವಾ ವೈದ್ಯಕೀಯ ಸೇವೆಗಳಿಗೆ ಬದಲಿಯಲ್ಲ.',
    },
  },
};

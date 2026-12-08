import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  Home,
  List,
  RotateCcw,
  Square,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  TRANSLATIONS,
  VOICE_GUIDE_TOPICS_BY_LANG,
} from '../i18n/translations';
import { AppScreen, Language, VoiceGuideTopic } from '../types';

interface VoicePhoneHelpProps {
  language: Language;
  onNavigate: (screen: AppScreen) => void;
}

export function VoicePhoneHelp({ language, onNavigate }: VoicePhoneHelpProps) {
  const t = TRANSLATIONS[language];
  const v = t.voiceHelpScreen;
  const topics = VOICE_GUIDE_TOPICS_BY_LANG[language];

  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(null);
  const [stepIndex, setStepIndex] = useState(0);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speechNoticeKey, setSpeechNoticeKey] = useState<
    'none' | 'noKannada' | 'failed' | 'blocked'
  >('none');
  const [availableVoices, setAvailableVoices] = useState<
    SpeechSynthesisVoice[]
  >([]);

  const speechSupported =
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof SpeechSynthesisUtterance !== 'undefined';

  const selectedTopic: VoiceGuideTopic | null =
    selectedTopicId !== null
      ? topics.find((item) => item.id === selectedTopicId) ?? null
      : null;

  const stopSpeech = () => {
    if (speechSupported) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  };

  useEffect(() => {
    if (!speechSupported) return;

    const loadVoices = () => {
      const list = window.speechSynthesis.getVoices();
      setAvailableVoices(list);
    };

    loadVoices();
    window.speechSynthesis.addEventListener('voiceschanged', loadVoices);
    return () => {
      window.speechSynthesis.removeEventListener('voiceschanged', loadVoices);
      window.speechSynthesis.cancel();
    };
  }, [speechSupported]);

  // Stop active voice and clear notice when user switches language
  useEffect(() => {
    stopSpeech();
    setSpeechNoticeKey('none');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [language]);

  const speakCurrentStep = (topic: VoiceGuideTopic, index: number) => {
    const step = topic.steps[index];
    if (!step) return;

    if (!speechSupported) {
      setSpeechNoticeKey('blocked');
      return;
    }

    const voices =
      availableVoices.length > 0
        ? availableVoices
        : window.speechSynthesis.getVoices();

    if (language === 'kn') {
      const kannadaVoice = voices.find((voice) =>
        voice.lang.toLowerCase().startsWith('kn')
      );
      if (voices.length > 0 && !kannadaVoice) {
        setIsSpeaking(false);
        setSpeechNoticeKey('noKannada');
        return;
      }
    }

    try {
      setSpeechNoticeKey('none');
      window.speechSynthesis.cancel();

      const spokenText = `${v.spokenStepPrefix(
        index + 1,
        topic.steps.length
      )} ${step.title}. ${step.instruction}${
        step.tip ? ` ${v.spokenTipPrefix} ${step.tip}` : ''
      }`;

      const utterance = new SpeechSynthesisUtterance(spokenText);
      utterance.lang = language === 'kn' ? 'kn-IN' : 'en-US';

      const targetPrefix = language === 'kn' ? 'kn' : 'en';
      const preferredVoice = voices.find((voice) =>
        voice.lang.toLowerCase().startsWith(targetPrefix)
      );
      if (preferredVoice) {
        utterance.voice = preferredVoice;
        utterance.lang = preferredVoice.lang;
      }

      utterance.rate = 0.9;
      utterance.pitch = 1;
      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => {
        setIsSpeaking(false);
        setSpeechNoticeKey(language === 'kn' ? 'noKannada' : 'failed');
      };

      window.speechSynthesis.speak(utterance);
      setIsSpeaking(true);
    } catch {
      setIsSpeaking(false);
      setSpeechNoticeKey('blocked');
    }
  };

  const handleOpenTopic = (topic: VoiceGuideTopic) => {
    stopSpeech();
    setSpeechNoticeKey('none');
    setSelectedTopicId(topic.id);
    setStepIndex(0);
  };

  const handleBackToTopics = () => {
    stopSpeech();
    setSpeechNoticeKey('none');
    setSelectedTopicId(null);
    setStepIndex(0);
  };

  const handlePreviousStep = () => {
    if (!selectedTopic || stepIndex === 0) return;
    stopSpeech();
    setSpeechNoticeKey('none');
    setStepIndex((prev) => prev - 1);
  };

  const handleNextStep = () => {
    if (!selectedTopic) return;
    stopSpeech();
    setSpeechNoticeKey('none');
    if (stepIndex < selectedTopic.steps.length - 1) {
      setStepIndex((prev) => prev + 1);
    }
  };

  if (!selectedTopic) {
    return (
      <div className="space-y-7">
        <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 space-y-3 shadow-xs">
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
            {v.title}
          </h1>
          <p className="text-slate-700">{v.subtitle}</p>

          {!speechSupported && (
            <div className="bg-amber-50 border border-amber-300 rounded-xl p-4 flex items-start gap-3 text-slate-900">
              <VolumeX
                className="w-6 h-6 text-amber-800 shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <p>{v.noSpeechBanner}</p>
            </div>
          )}
        </section>

        <section aria-labelledby="guide-topics-heading" className="space-y-4">
          <h2
            id="guide-topics-heading"
            className="text-xl sm:text-2xl font-bold text-slate-900"
          >
            {v.chooseGuide}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {topics.map((topic) => (
              <button
                key={topic.id}
                type="button"
                onClick={() => handleOpenTopic(topic)}
                className="text-left bg-white rounded-2xl border-2 border-slate-200 hover:border-[#0f5c5c] p-5 sm:p-6 shadow-xs transition-all flex items-center justify-between gap-4 min-h-[108px] active:scale-[0.99]"
              >
                <div className="space-y-1.5">
                  <h3 className="text-xl font-bold text-slate-900">
                    {topic.title}
                  </h3>
                  <p className="text-slate-700">{topic.summary}</p>
                  <p className="text-sm font-semibold text-[#0f5c5c]">
                    {v.stepsCount(topic.steps.length)}
                  </p>
                </div>
                <ChevronRight
                  className="w-6 h-6 text-slate-500 shrink-0"
                  aria-hidden="true"
                />
              </button>
            ))}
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
      </div>
    );
  }

  const currentStep = selectedTopic.steps[stepIndex];
  const isFirst = stepIndex === 0;
  const isLast = stepIndex === selectedTopic.steps.length - 1;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={handleBackToTopics}
          className="inline-flex items-center gap-2 min-h-[48px] px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-900 font-semibold hover:bg-slate-100"
        >
          <List className="w-5 h-5" aria-hidden="true" />
          <span>{v.chooseAnotherTopic}</span>
        </button>

        <span className="text-base font-bold text-[#0f5c5c] tabular-nums">
          {v.stepOf(stepIndex + 1, selectedTopic.steps.length)}
        </span>
      </div>

      <section
        aria-labelledby="active-guide-title"
        className="bg-white rounded-2xl border-2 border-slate-200 p-5 sm:p-8 space-y-6 shadow-xs"
      >
        <div className="space-y-1 border-b border-slate-200 pb-4">
          <p className="text-sm font-semibold text-slate-600">
            {selectedTopic.title}
          </p>
          <h1
            id="active-guide-title"
            className="text-2xl sm:text-3xl font-bold text-slate-900"
          >
            {currentStep.title}
          </h1>
        </div>

        <div className="space-y-4">
          <p className="text-xl sm:text-2xl text-slate-900 leading-relaxed">
            {currentStep.instruction}
          </p>

          {currentStep.tip && (
            <div className="bg-slate-50 border border-slate-300 rounded-xl p-4 text-slate-800">
              <strong>{v.helpfulTipPrefix}</strong> {currentStep.tip}
            </div>
          )}
        </div>

        {!speechSupported && (
          <div className="bg-amber-50 border border-amber-300 rounded-xl p-4 text-slate-900">
            {v.noSpeechCard}
          </div>
        )}
        {speechNoticeKey !== 'none' && (
          <div
            role="status"
            className="bg-amber-50 border border-amber-300 rounded-xl p-4 text-slate-900"
          >
            {speechNoticeKey === 'noKannada' && v.noKannadaVoiceCard}
            {speechNoticeKey === 'failed' && v.speechFailedNotice}
            {speechNoticeKey === 'blocked' && v.speechBlockedNotice}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          <button
            type="button"
            onClick={() => speakCurrentStep(selectedTopic, stepIndex)}
            className="inline-flex items-center justify-center gap-2.5 min-h-[56px] px-5 py-3.5 rounded-xl bg-[#0f5c5c] text-white font-bold hover:bg-[#0b4747] active:scale-[0.98] transition-all"
          >
            <Volume2 className="w-6 h-6 shrink-0" aria-hidden="true" />
            <span>{isSpeaking ? v.speakingBtn : v.speakBtn}</span>
          </button>

          {isSpeaking ? (
            <button
              type="button"
              onClick={stopSpeech}
              className="inline-flex items-center justify-center gap-2.5 min-h-[56px] px-5 py-3.5 rounded-xl border-2 border-red-700 bg-red-50 text-red-900 font-bold hover:bg-red-100 active:scale-[0.98] transition-all"
            >
              <Square className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>{v.stopBtn}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => speakCurrentStep(selectedTopic, stepIndex)}
              className="inline-flex items-center justify-center gap-2.5 min-h-[56px] px-5 py-3.5 rounded-xl border-2 border-slate-300 bg-slate-50 text-slate-900 font-bold hover:bg-slate-100 active:scale-[0.98] transition-all"
            >
              <RotateCcw className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>{v.repeatBtn}</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 gap-3 border-t border-slate-200 pt-5">
          <button
            type="button"
            onClick={handlePreviousStep}
            disabled={isFirst}
            className="inline-flex items-center justify-center gap-2 min-h-[56px] px-4 py-3 rounded-xl border-2 border-slate-300 bg-white text-slate-900 font-bold hover:bg-slate-100 disabled:opacity-45 disabled:cursor-not-allowed"
          >
            <ArrowLeft className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span>{v.backBtn}</span>
          </button>

          {isLast ? (
            <button
              type="button"
              onClick={handleBackToTopics}
              className="inline-flex items-center justify-center gap-2 min-h-[56px] px-4 py-3 rounded-xl bg-[#166534] text-white font-bold hover:bg-[#14532d]"
            >
              <span>{v.allGuidesBtn}</span>
              <List className="w-5 h-5 shrink-0" aria-hidden="true" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleNextStep}
              className="inline-flex items-center justify-center gap-2 min-h-[56px] px-4 py-3 rounded-xl bg-slate-900 text-white font-bold hover:bg-slate-800"
            >
              <span>{v.nextBtn}</span>
              <ArrowRight className="w-5 h-5 shrink-0" aria-hidden="true" />
            </button>
          )}
        </div>
      </section>

      <div className="pt-2">
        <button
          type="button"
          onClick={() => {
            stopSpeech();
            onNavigate('home');
          }}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 min-h-[52px] px-6 py-3 rounded-xl border-2 border-slate-300 bg-white text-slate-900 font-semibold hover:bg-slate-100"
        >
          <Home className="w-5 h-5" aria-hidden="true" />
          <span>{t.returnHome}</span>
        </button>
      </div>
    </div>
  );
}

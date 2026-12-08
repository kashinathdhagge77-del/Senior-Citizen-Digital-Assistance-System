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
import { VOICE_GUIDE_TOPICS } from '../data/sampleData';
import { AppScreen, VoiceGuideTopic } from '../types';

interface VoicePhoneHelpProps {
  onNavigate: (screen: AppScreen) => void;
}

export function VoicePhoneHelp({ onNavigate }: VoicePhoneHelpProps) {
  const [selectedTopic, setSelectedTopic] = useState<VoiceGuideTopic | null>(
    null
  );
  const [stepIndex, setStepIndex] = useState(0);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speechError, setSpeechError] = useState('');

  const speechSupported =
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof SpeechSynthesisUtterance !== 'undefined';

  const stopSpeech = () => {
    if (speechSupported) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  };

  useEffect(() => {
    return () => {
      if (
        typeof window !== 'undefined' &&
        'speechSynthesis' in window
      ) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const speakCurrentStep = (topic: VoiceGuideTopic, index: number) => {
    const step = topic.steps[index];
    if (!step) return;

    if (!speechSupported) {
      setSpeechError(
        'Voice reading is not available on this browser. Please read the clear step text shown on your screen.'
      );
      return;
    }

    try {
      setSpeechError('');
      window.speechSynthesis.cancel();

      const spokenText = `Step ${index + 1} of ${topic.steps.length}. ${
        step.title
      }. ${step.instruction}${step.tip ? ` Helpful tip: ${step.tip}` : ''}`;

      const utterance = new SpeechSynthesisUtterance(spokenText);
      utterance.rate = 0.9;
      utterance.pitch = 1;
      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => {
        setIsSpeaking(false);
        setSpeechError(
          'Your browser could not play voice audio right now. You can still follow every step in text below.'
        );
      };

      window.speechSynthesis.speak(utterance);
      setIsSpeaking(true);
    } catch {
      setIsSpeaking(false);
      setSpeechError(
        'Voice reading could not start on this device. All steps remain easy to read on screen.'
      );
    }
  };

  const handleOpenTopic = (topic: VoiceGuideTopic) => {
    stopSpeech();
    setSpeechError('');
    setSelectedTopic(topic);
    setStepIndex(0);
  };

  const handleBackToTopics = () => {
    stopSpeech();
    setSpeechError('');
    setSelectedTopic(null);
    setStepIndex(0);
  };

  const handlePreviousStep = () => {
    if (!selectedTopic || stepIndex === 0) return;
    stopSpeech();
    setStepIndex((prev) => prev - 1);
  };

  const handleNextStep = () => {
    if (!selectedTopic) return;
    stopSpeech();
    if (stepIndex < selectedTopic.steps.length - 1) {
      setStepIndex((prev) => prev + 1);
    }
  };

  // Topic List View
  if (!selectedTopic) {
    return (
      <div className="space-y-7">
        <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 space-y-3 shadow-xs">
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
            Voice-Guided Phone Help
          </h1>
          <p className="text-slate-700">
            Choose a topic below to see one calm step at a time. You can also
            listen to each step spoken out loud.
          </p>

          {!speechSupported && (
            <div className="bg-amber-50 border border-amber-300 rounded-xl p-4 flex items-start gap-3 text-slate-900">
              <VolumeX
                className="w-6 h-6 text-amber-800 shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <p>
                Voice playback is not supported in this browser, so guides will
                be shown in clear written steps.
              </p>
            </div>
          )}
        </section>

        <section aria-labelledby="guide-topics-heading" className="space-y-4">
          <h2
            id="guide-topics-heading"
            className="text-xl sm:text-2xl font-bold text-slate-900"
          >
            Choose a Phone Guide
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {VOICE_GUIDE_TOPICS.map((topic) => (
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
                    {topic.steps.length} simple steps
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
            <span>Return to Home Screen</span>
          </button>
        </div>
      </div>
    );
  }

  // Active Step-by-Step Guide View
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
          <span>Choose Another Topic</span>
        </button>

        <span className="text-base font-bold text-[#0f5c5c] tabular-nums">
          Step {stepIndex + 1} of {selectedTopic.steps.length}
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

        {/* Always-Visible Readable Instruction */}
        <div className="space-y-4">
          <p className="text-xl sm:text-2xl text-slate-900 leading-relaxed">
            {currentStep.instruction}
          </p>

          {currentStep.tip && (
            <div className="bg-slate-50 border border-slate-300 rounded-xl p-4 text-slate-800">
              <strong>Helpful tip:</strong> {currentStep.tip}
            </div>
          )}
        </div>

        {/* Speech Unavailable or Playback Notice */}
        {!speechSupported && (
          <div className="bg-amber-50 border border-amber-300 rounded-xl p-4 text-slate-900">
            Voice reading is not available on this browser. You can read every
            step clearly on this screen.
          </div>
        )}
        {speechError && (
          <div
            role="status"
            className="bg-amber-50 border border-amber-300 rounded-xl p-4 text-slate-900"
          >
            {speechError}
          </div>
        )}

        {/* Large Voice Controls: Speak & Repeat (& Stop when active) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          <button
            type="button"
            onClick={() => speakCurrentStep(selectedTopic, stepIndex)}
            className="inline-flex items-center justify-center gap-2.5 min-h-[56px] px-5 py-3.5 rounded-xl bg-[#0f5c5c] text-white font-bold hover:bg-[#0b4747] active:scale-[0.98] transition-all"
          >
            <Volume2 className="w-6 h-6 shrink-0" aria-hidden="true" />
            <span>{isSpeaking ? 'Speaking...' : 'Speak'}</span>
          </button>

          {isSpeaking ? (
            <button
              type="button"
              onClick={stopSpeech}
              className="inline-flex items-center justify-center gap-2.5 min-h-[56px] px-5 py-3.5 rounded-xl border-2 border-red-700 bg-red-50 text-red-900 font-bold hover:bg-red-100 active:scale-[0.98] transition-all"
            >
              <Square className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>Stop Voice</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => speakCurrentStep(selectedTopic, stepIndex)}
              className="inline-flex items-center justify-center gap-2.5 min-h-[56px] px-5 py-3.5 rounded-xl border-2 border-slate-300 bg-slate-50 text-slate-900 font-bold hover:bg-slate-100 active:scale-[0.98] transition-all"
            >
              <RotateCcw className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>Repeat</span>
            </button>
          )}
        </div>

        {/* Large Step Navigation: Back & Next */}
        <div className="grid grid-cols-2 gap-3 border-t border-slate-200 pt-5">
          <button
            type="button"
            onClick={handlePreviousStep}
            disabled={isFirst}
            className="inline-flex items-center justify-center gap-2 min-h-[56px] px-4 py-3 rounded-xl border-2 border-slate-300 bg-white text-slate-900 font-bold hover:bg-slate-100 disabled:opacity-45 disabled:cursor-not-allowed"
          >
            <ArrowLeft className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span>Back</span>
          </button>

          {isLast ? (
            <button
              type="button"
              onClick={handleBackToTopics}
              className="inline-flex items-center justify-center gap-2 min-h-[56px] px-4 py-3 rounded-xl bg-[#166534] text-white font-bold hover:bg-[#14532d]"
            >
              <span>All Guides</span>
              <List className="w-5 h-5 shrink-0" aria-hidden="true" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleNextStep}
              className="inline-flex items-center justify-center gap-2 min-h-[56px] px-4 py-3 rounded-xl bg-slate-900 text-white font-bold hover:bg-slate-800"
            >
              <span>Next</span>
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
          <span>Return to Home Screen</span>
        </button>
      </div>
    </div>
  );
}

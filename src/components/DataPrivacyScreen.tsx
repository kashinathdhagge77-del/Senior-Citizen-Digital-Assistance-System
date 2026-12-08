import { useState } from 'react';
import {
  CheckCircle2,
  Home,
  RotateCcw,
  ShieldCheck,
  Trash2,
  Type,
} from 'lucide-react';
import { AppPreferences, AppScreen } from '../types';
import { ConfirmDialog } from './ConfirmDialog';

interface DataPrivacyScreenProps {
  contactCount: number;
  medicineCount: number;
  appointmentCount: number;
  preferences: AppPreferences;
  onToggleTextSize: () => void;
  onResetSampleData: () => void;
  onClearAllData: () => void;
  onNavigate: (screen: AppScreen) => void;
}

export function DataPrivacyScreen({
  contactCount,
  medicineCount,
  appointmentCount,
  preferences,
  onToggleTextSize,
  onResetSampleData,
  onClearAllData,
  onNavigate,
}: DataPrivacyScreenProps) {
  const [confirmMode, setConfirmMode] = useState<'none' | 'reset' | 'clear'>(
    'none'
  );
  const [statusMessage, setStatusMessage] = useState('');

  const handleConfirmReset = () => {
    onResetSampleData();
    setConfirmMode('none');
    setStatusMessage('Sample preview data has been restored on this device.');
  };

  const handleConfirmClear = () => {
    onClearAllData();
    setConfirmMode('none');
    setStatusMessage(
      'All contacts, medicine reminders, and appointments on this device have been cleared.'
    );
  };

  return (
    <div className="space-y-7">
      <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 space-y-4 shadow-xs">
        <div className="flex items-start gap-3">
          <div
            className="p-3 rounded-xl bg-teal-50 text-[#0f5c5c] shrink-0"
            aria-hidden="true"
          >
            <ShieldCheck className="w-7 h-7" />
          </div>
          <div className="space-y-1.5">
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
              Data and Privacy
            </h1>
            <p className="text-slate-700">
              Everything you enter in this prototype is stored only on this
              device using your browser’s local storage.
            </p>
          </div>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2 text-slate-800">
          <p className="font-semibold text-slate-900">
            How your privacy is protected:
          </p>
          <ul className="list-disc pl-6 space-y-1">
            <li>No account or sign-in is required.</li>
            <li>
              Your contacts, medicine reminders, and appointments are never sent
              to a server.
            </li>
            <li>
              Location is only checked if you tap the location button inside
              Quick Help and grant permission.
            </li>
          </ul>
        </div>
      </section>

      {statusMessage && (
        <div
          role="status"
          className="flex items-start gap-3 bg-emerald-50 border-2 border-[#166534] rounded-2xl p-4 sm:p-5 text-[#14532d] font-semibold"
        >
          <CheckCircle2 className="w-6 h-6 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{statusMessage}</span>
        </div>
      )}

      {/* Comfort & Display */}
      <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-4 shadow-xs">
        <h2 className="text-xl font-bold text-slate-900">
          Reading Comfort
        </h2>
        <p className="text-slate-700">
          Choose the text size that feels easiest to read on your screen.
        </p>
        <button
          type="button"
          onClick={onToggleTextSize}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 min-h-[52px] px-5 py-3 rounded-xl border-2 border-slate-300 bg-slate-50 text-slate-900 font-semibold hover:bg-slate-100"
        >
          <Type className="w-5 h-5 text-[#0f5c5c]" aria-hidden="true" />
          <span>
            Current Text Size:{' '}
            {preferences.textSize === 'large'
              ? 'Larger (Tap to switch to Standard)'
              : 'Standard (Tap to switch to Larger)'}
          </span>
        </button>
      </section>

      {/* Summary of Saved Records & Management */}
      <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-5 shadow-xs">
        <div className="space-y-1.5">
          <h2 className="text-xl font-bold text-slate-900">
            Information Stored on This Device
          </h2>
          <p className="text-slate-700 tabular-nums">
            Trusted Contacts: <strong>{contactCount}</strong> · Medicine
            Reminders: <strong>{medicineCount}</strong> · Appointments &amp;
            Visits: <strong>{appointmentCount}</strong>
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
          <button
            type="button"
            onClick={() => setConfirmMode('reset')}
            className="inline-flex items-center justify-center gap-2.5 min-h-[56px] px-5 py-3 rounded-xl border-2 border-slate-300 bg-slate-50 text-slate-900 font-semibold hover:bg-slate-100"
          >
            <RotateCcw className="w-5 h-5" aria-hidden="true" />
            <span>Restore Sample Preview Data</span>
          </button>

          <button
            type="button"
            onClick={() => setConfirmMode('clear')}
            className="inline-flex items-center justify-center gap-2.5 min-h-[56px] px-5 py-3 rounded-xl border-2 border-red-700 bg-red-50 text-red-900 font-bold hover:bg-red-100"
          >
            <Trash2 className="w-5 h-5" aria-hidden="true" />
            <span>Clear All Data on This Device</span>
          </button>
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

      <ConfirmDialog
        open={confirmMode === 'reset'}
        title="Restore Sample Preview Data?"
        description="This will replace your current contacts, medicine reminders, and appointments with fictional sample items for demonstration."
        confirmLabel="Yes, Restore Sample Data"
        cancelLabel="Cancel"
        tone="primary"
        onConfirm={handleConfirmReset}
        onCancel={() => setConfirmMode('none')}
      />

      <ConfirmDialog
        open={confirmMode === 'clear'}
        title="Clear All Data on This Device?"
        description="This will permanently remove all saved trusted contacts, medicine reminders, and appointments from this browser."
        confirmLabel="Yes, Clear All Data"
        cancelLabel="Cancel — Keep My Data"
        tone="danger"
        onConfirm={handleConfirmClear}
        onCancel={() => setConfirmMode('none')}
      />
    </div>
  );
}

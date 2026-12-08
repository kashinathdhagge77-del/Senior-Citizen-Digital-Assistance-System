import { BellRing, Check, X } from 'lucide-react';
import { TRANSLATIONS } from '../i18n/translations';
import { InAppAlert, Language } from '../types';

interface InAppReminderBannerProps {
  alert: InAppAlert;
  language: Language;
  onPrimaryAction: (alert: InAppAlert) => void;
  onDismiss: (alertId: string) => void;
}

export function InAppReminderBanner({
  alert,
  language,
  onPrimaryAction,
  onDismiss,
}: InAppReminderBannerProps) {
  const t = TRANSLATIONS[language];

  return (
    <div
      role="alert"
      aria-live="assertive"
      className="bg-amber-50 border-2 border-amber-700 rounded-2xl p-4 sm:p-5 shadow-sm mb-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div
            className="p-2.5 rounded-xl bg-amber-200 text-amber-950 shrink-0"
            aria-hidden="true"
          >
            <BellRing className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <p className="text-sm font-bold text-amber-950">
              {alert.kind === 'medicine'
                ? t.inAppAlert.medicineNow
                : t.inAppAlert.appointmentUpcoming}{' '}
              · <span className="tabular-nums">{alert.timeLabel}</span>
            </p>
            <h2 className="text-xl font-bold text-slate-900">{alert.title}</h2>
            {alert.subtitle && (
              <p className="text-slate-800">{alert.subtitle}</p>
            )}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => onPrimaryAction(alert)}
            className="inline-flex items-center justify-center gap-2 min-h-[48px] px-4 py-2.5 rounded-xl bg-[#166534] text-white font-semibold hover:bg-[#14532d] active:scale-[0.98] transition-all"
          >
            <Check className="w-5 h-5" aria-hidden="true" />
            <span>
              {alert.kind === 'medicine'
                ? t.inAppAlert.markTaken
                : t.inAppAlert.markComplete}
            </span>
          </button>
          <button
            type="button"
            onClick={() => onDismiss(alert.id)}
            className="inline-flex items-center justify-center gap-2 min-h-[48px] px-4 py-2.5 rounded-xl border border-slate-400 bg-white text-slate-900 font-semibold hover:bg-slate-100 active:scale-[0.98] transition-all"
          >
            <X className="w-5 h-5" aria-hidden="true" />
            <span>{t.common.dismiss}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

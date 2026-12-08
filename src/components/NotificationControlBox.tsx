import { Bell, BellOff } from 'lucide-react';
import { TRANSLATIONS } from '../i18n/translations';
import { Language } from '../types';

interface NotificationControlBoxProps {
  language: Language;
  notificationsEnabled: boolean;
  permissionState: NotificationPermission | 'unsupported';
  onRequestEnable: () => void;
  onDisable: () => void;
}

export function NotificationControlBox({
  language,
  notificationsEnabled,
  permissionState,
  onRequestEnable,
  onDisable,
}: NotificationControlBoxProps) {
  const t = TRANSLATIONS[language].notifications;
  const isUnsupported = permissionState === 'unsupported';
  const isDenied = permissionState === 'denied';
  const isGrantedAndOn =
    permissionState === 'granted' && notificationsEnabled;

  return (
    <div className="bg-slate-50 rounded-2xl border border-slate-300 p-4 sm:p-5 space-y-3">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start gap-3">
          {isGrantedAndOn ? (
            <Bell
              className="w-6 h-6 text-[#0f5c5c] shrink-0 mt-0.5"
              aria-hidden="true"
            />
          ) : (
            <BellOff
              className="w-6 h-6 text-slate-600 shrink-0 mt-0.5"
              aria-hidden="true"
            />
          )}
          <div className="space-y-1">
            <h2 className="text-lg font-bold text-slate-900">{t.heading}</h2>
            <p className="text-base text-slate-800">
              {isUnsupported && t.unsupported}
              {!isUnsupported && isGrantedAndOn && t.grantedAndOn}
              {!isUnsupported && isDenied && t.denied}
              {!isUnsupported && !isGrantedAndOn && !isDenied && t.defaultPrompt}
            </p>
          </div>
        </div>

        {!isUnsupported && !isDenied && (
          <div className="shrink-0">
            {isGrantedAndOn ? (
              <button
                type="button"
                onClick={onDisable}
                className="w-full sm:w-auto min-h-[48px] px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-900 font-semibold hover:bg-slate-100 whitespace-nowrap"
              >
                {t.turnOff}
              </button>
            ) : (
              <button
                type="button"
                onClick={onRequestEnable}
                className="w-full sm:w-auto min-h-[48px] px-4 py-2.5 rounded-xl bg-[#0f5c5c] text-white font-semibold hover:bg-[#0b4747] whitespace-nowrap"
              >
                {t.turnOn}
              </button>
            )}
          </div>
        )}
      </div>

      <p className="text-sm text-slate-700">{t.offlineNote}</p>
    </div>
  );
}

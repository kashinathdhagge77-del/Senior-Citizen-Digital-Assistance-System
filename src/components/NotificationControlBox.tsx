import { Bell, BellOff } from 'lucide-react';

interface NotificationControlBoxProps {
  notificationsEnabled: boolean;
  permissionState: NotificationPermission | 'unsupported';
  onRequestEnable: () => void;
  onDisable: () => void;
}

export function NotificationControlBox({
  notificationsEnabled,
  permissionState,
  onRequestEnable,
  onDisable,
}: NotificationControlBoxProps) {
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
            <h2 className="text-lg font-bold text-slate-900">
              Reminder Alerts
            </h2>
            <p className="text-base text-slate-800">
              {isUnsupported &&
                'This browser does not support pop-up notifications, so alerts will appear inside this page while it is open.'}
              {!isUnsupported &&
                isGrantedAndOn &&
                'Browser notifications are turned on, and reminders also appear at the top of this page while open.'}
              {!isUnsupported &&
                isDenied &&
                'Browser notifications are blocked in your browser settings. Reminders will still appear on this page while it is open.'}
              {!isUnsupported &&
                !isGrantedAndOn &&
                !isDenied &&
                'Reminders appear on this page while it is open. You can also turn on browser notifications if you wish.'}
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
                Turn Off Browser Alerts
              </button>
            ) : (
              <button
                type="button"
                onClick={onRequestEnable}
                className="w-full sm:w-auto min-h-[48px] px-4 py-2.5 rounded-xl bg-[#0f5c5c] text-white font-semibold hover:bg-[#0b4747] whitespace-nowrap"
              >
                Turn On Browser Alerts
              </button>
            )}
          </div>
        )}
      </div>

      <p className="text-sm text-slate-700">
        Note: Browser reminders may not work when this website is closed, your
        screen is locked, or your device is offline.
      </p>
    </div>
  );
}

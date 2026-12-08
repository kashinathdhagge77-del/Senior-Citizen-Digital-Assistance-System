import { useState } from 'react';
import {
  AlertCircle,
  Check,
  Edit3,
  Home,
  Pill,
  Plus,
  SkipForward,
  Trash2,
} from 'lucide-react';
import {
  AppScreen,
  MedicineReminder,
  MedicineStatus,
  Weekday,
} from '../types';
import {
  createId,
  formatTime12h,
  getTodayDateKey,
  getTodayWeekday,
  isMedicineScheduledForDay,
  sortMedicinesByTime,
  WEEKDAYS,
} from '../utils/storage';
import { ConfirmDialog } from './ConfirmDialog';
import { NotificationControlBox } from './NotificationControlBox';

interface MedicineRemindersProps {
  medicines: MedicineReminder[];
  notificationsEnabled: boolean;
  permissionState: NotificationPermission | 'unsupported';
  onSaveMedicines: (medicines: MedicineReminder[]) => void;
  onUpdateMedicineStatus: (
    id: string,
    status: 'taken' | 'skipped' | 'upcoming'
  ) => void;
  onRequestNotifications: () => void;
  onDisableNotifications: () => void;
  onNavigate: (screen: AppScreen) => void;
}

export function MedicineReminders({
  medicines,
  notificationsEnabled,
  permissionState,
  onSaveMedicines,
  onUpdateMedicineStatus,
  onRequestNotifications,
  onDisableNotifications,
  onNavigate,
}: MedicineRemindersProps) {
  const todayKey = getTodayDateKey();
  const todayWeekday = getTodayWeekday();

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [nameInput, setNameInput] = useState('');
  const [timeInput, setTimeInput] = useState('09:00');
  const [instructionsInput, setInstructionsInput] = useState('');
  const [repeatDays, setRepeatDays] = useState<Weekday[]>([]);
  const [formError, setFormError] = useState('');

  const [medicineToDelete, setMedicineToDelete] =
    useState<MedicineReminder | null>(null);

  const sortedAll = sortMedicinesByTime(medicines);
  const todaysMedicines = sortedAll.filter((med) =>
    isMedicineScheduledForDay(med, todayWeekday)
  );
  const otherDayMedicines = sortedAll.filter(
    (med) => !isMedicineScheduledForDay(med, todayWeekday)
  );

  const startAdd = () => {
    setEditingId(null);
    setNameInput('');
    setTimeInput('09:00');
    setInstructionsInput('');
    setRepeatDays([]);
    setFormError('');
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const startEdit = (med: MedicineReminder) => {
    setEditingId(med.id);
    setNameInput(med.name);
    setTimeInput(med.time);
    setInstructionsInput(med.instructions);
    setRepeatDays(med.repeatDays);
    setFormError('');
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleRepeatDay = (day: Weekday) => {
    setRepeatDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = nameInput.trim();
    const trimmedTime = timeInput.trim();
    const trimmedInstructions = instructionsInput.trim();

    if (!trimmedName) {
      setFormError('Please enter the medicine name.');
      return;
    }
    if (!trimmedTime) {
      setFormError('Please choose a reminder time.');
      return;
    }

    if (editingId) {
      const updated = medicines.map((m) =>
        m.id === editingId
          ? {
              ...m,
              name: trimmedName,
              time: trimmedTime,
              instructions: trimmedInstructions,
              repeatDays,
            }
          : m
      );
      onSaveMedicines(updated);
    } else {
      const created: MedicineReminder = {
        id: createId('med'),
        name: trimmedName,
        time: trimmedTime,
        instructions: trimmedInstructions,
        repeatDays,
        statusByDate: {},
      };
      onSaveMedicines([...medicines, created]);
    }

    setShowForm(false);
    setEditingId(null);
    setFormError('');
  };

  const confirmDelete = () => {
    if (!medicineToDelete) return;
    onSaveMedicines(medicines.filter((m) => m.id !== medicineToDelete.id));
    setMedicineToDelete(null);
  };

  const formatRepeatSummary = (days: Weekday[]): string => {
    if (!days || days.length === 0 || days.length === 7) return 'Every day';
    return days.join(', ');
  };

  return (
    <div className="space-y-7">
      {/* Header */}
      <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 space-y-4 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
              Medicine Reminders
            </h1>
            <p className="text-slate-700">
              Keep track of your daily medicines and mark each one Taken or
              Skipped.
            </p>
          </div>
          {!showForm && (
            <button
              type="button"
              onClick={startAdd}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[52px] px-5 py-3 rounded-xl bg-[#0f5c5c] text-white font-semibold hover:bg-[#0b4747] active:scale-[0.98] transition-all shrink-0"
            >
              <Plus className="w-5 h-5" aria-hidden="true" />
              <span>Add Medicine</span>
            </button>
          )}
        </div>

        {/* Medical Safety Disclaimer */}
        <div className="bg-slate-50 border border-slate-300 rounded-xl p-4 text-sm text-slate-800">
          <strong>Important:</strong> This tool is a personal reminder list
          only. It does not recommend medicines, change doses, or give medical
          advice. Enter only the schedule given by your doctor or pharmacist.
        </div>

        <NotificationControlBox
          notificationsEnabled={notificationsEnabled}
          permissionState={permissionState}
          onRequestEnable={onRequestNotifications}
          onDisable={onDisableNotifications}
        />
      </section>

      {/* Add / Edit Medicine Form */}
      {showForm && (
        <form
          onSubmit={handleSave}
          noValidate
          className="bg-white rounded-2xl border-2 border-[#0f5c5c] p-5 sm:p-6 space-y-5 shadow-xs"
        >
          <h2 className="text-xl font-bold text-slate-900">
            {editingId ? 'Edit Medicine Reminder' : 'Add a Medicine Reminder'}
          </h2>

          {formError && (
            <div
              role="alert"
              className="flex items-start gap-2.5 bg-red-50 border border-red-300 rounded-xl p-4 text-red-900 font-medium"
            >
              <AlertCircle
                className="w-5 h-5 shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>{formError}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-1">
              <label
                htmlFor="med-name"
                className="block font-semibold text-slate-900 mb-1.5"
              >
                Medicine Name (Required)
              </label>
              <input
                id="med-name"
                type="text"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                placeholder="For example: Morning Vitamin D"
                className="w-full min-h-[52px] px-4 py-3 rounded-xl border-2 border-slate-300 bg-white text-slate-900 focus:border-[#0f5c5c]"
                required
              />
            </div>

            <div className="sm:col-span-1">
              <label
                htmlFor="med-time"
                className="block font-semibold text-slate-900 mb-1.5"
              >
                Reminder Time (Required)
              </label>
              <input
                id="med-time"
                type="time"
                value={timeInput}
                onChange={(e) => setTimeInput(e.target.value)}
                className="w-full min-h-[52px] px-4 py-3 rounded-xl border-2 border-slate-300 bg-white text-slate-900 tabular-nums focus:border-[#0f5c5c]"
                required
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="med-instructions"
              className="block font-semibold text-slate-900 mb-1.5"
            >
              Simple Instructions (Optional)
            </label>
            <input
              id="med-instructions"
              type="text"
              value={instructionsInput}
              onChange={(e) => setInstructionsInput(e.target.value)}
              placeholder="For example: Take after breakfast with water"
              className="w-full min-h-[52px] px-4 py-3 rounded-xl border-2 border-slate-300 bg-white text-slate-900 focus:border-[#0f5c5c]"
            />
          </div>

          <fieldset className="space-y-2.5">
            <legend className="font-semibold text-slate-900">
              Repeat Days (Leave all unchecked for Every Day)
            </legend>
            <div className="flex flex-wrap gap-2">
              {WEEKDAYS.map((day) => {
                const active = repeatDays.includes(day);
                return (
                  <button
                    key={day}
                    type="button"
                    onClick={() => toggleRepeatDay(day)}
                    aria-pressed={active}
                    className={`min-h-[48px] min-w-[56px] px-3.5 py-2 rounded-xl border-2 font-semibold transition-all ${
                      active
                        ? 'border-[#0f5c5c] bg-[#0f5c5c] text-white'
                        : 'border-slate-300 bg-white text-slate-900 hover:bg-slate-100'
                    }`}
                  >
                    {day}
                  </button>
                );
              })}
            </div>
            <p className="text-sm text-slate-700">
              Selected schedule: {formatRepeatSummary(repeatDays)}
            </p>
          </fieldset>

          <div className="flex flex-col-reverse sm:flex-row gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                setShowForm(false);
                setEditingId(null);
                setFormError('');
              }}
              className="w-full sm:w-auto min-h-[52px] px-5 py-3 rounded-xl border-2 border-slate-300 bg-white text-slate-900 font-semibold hover:bg-slate-100"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="w-full sm:w-auto min-h-[52px] px-6 py-3 rounded-xl bg-[#0f5c5c] text-white font-semibold hover:bg-[#0b4747]"
            >
              {editingId ? 'Save Changes' : 'Save Medicine Reminder'}
            </button>
          </div>
        </form>
      )}

      {/* Daily List */}
      <section aria-labelledby="daily-meds-heading" className="space-y-4">
        <h2
          id="daily-meds-heading"
          className="text-xl sm:text-2xl font-bold text-slate-900"
        >
          Today’s Schedule ({todayWeekday})
        </h2>

        {medicines.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-6 text-center space-y-4">
            <div
              className="w-14 h-14 mx-auto rounded-2xl bg-slate-100 text-[#0f5c5c] flex items-center justify-center"
              aria-hidden="true"
            >
              <Pill className="w-7 h-7" />
            </div>
            <div className="space-y-1.5 max-w-md mx-auto">
              <h3 className="text-xl font-bold text-slate-900">
                No medicine reminders yet
              </h3>
              <p className="text-slate-700">
                Tap "Add Medicine" above to add your first medicine name, time,
                and simple instructions.
              </p>
            </div>
          </div>
        ) : todaysMedicines.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-2">
            <p className="font-semibold text-slate-900">
              No medicines are scheduled for {todayWeekday}.
            </p>
            <p className="text-slate-700">
              Your reminders scheduled for other days are listed below.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {todaysMedicines.map((med) => {
              const status: MedicineStatus =
                med.statusByDate[todayKey] ?? 'upcoming';

              return (
                <article
                  key={med.id}
                  className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-4 shadow-xs"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                    <div className="space-y-1">
                      <h3 className="text-xl font-bold text-slate-900">
                        {med.name}
                      </h3>
                      <p className="text-base text-slate-700">
                        <span className="font-semibold text-[#0f5c5c] tabular-nums">
                          {formatTime12h(med.time)}
                        </span>
                        <span aria-hidden="true"> · </span>
                        <span>{formatRepeatSummary(med.repeatDays)}</span>
                      </p>
                    </div>

                    <div className="text-base font-bold shrink-0">
                      {status === 'taken' && (
                        <span className="inline-flex items-center gap-1.5 text-[#166534]">
                          <Check className="w-5 h-5" aria-hidden="true" />
                          <span>Status: Taken today</span>
                        </span>
                      )}
                      {status === 'skipped' && (
                        <span className="inline-flex items-center gap-1.5 text-[#92400e]">
                          <SkipForward className="w-5 h-5" aria-hidden="true" />
                          <span>Status: Skipped today</span>
                        </span>
                      )}
                      {status === 'upcoming' && (
                        <span className="text-slate-700">
                          Status: Upcoming
                        </span>
                      )}
                    </div>
                  </div>

                  {med.instructions && (
                    <p className="text-slate-800 bg-slate-50 border border-slate-200 rounded-xl p-3.5">
                      {med.instructions}
                    </p>
                  )}

                  {/* Large Taken / Skip Actions */}
                  <div className="flex flex-col sm:flex-row flex-wrap gap-3 pt-1">
                    {status === 'upcoming' ? (
                      <>
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateMedicineStatus(med.id, 'taken')
                          }
                          className="flex-1 inline-flex items-center justify-center gap-2 min-h-[54px] px-5 py-3 rounded-xl bg-[#166534] text-white font-bold hover:bg-[#14532d] active:scale-[0.98] transition-all"
                        >
                          <Check className="w-5 h-5" aria-hidden="true" />
                          <span>Taken</span>
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateMedicineStatus(med.id, 'skipped')
                          }
                          className="flex-1 inline-flex items-center justify-center gap-2 min-h-[54px] px-5 py-3 rounded-xl border-2 border-amber-700 bg-amber-50 text-amber-950 font-bold hover:bg-amber-100 active:scale-[0.98] transition-all"
                        >
                          <SkipForward className="w-5 h-5" aria-hidden="true" />
                          <span>Skip</span>
                        </button>
                      </>
                    ) : (
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateMedicineStatus(med.id, 'upcoming')
                        }
                        className="inline-flex items-center justify-center min-h-[48px] px-4 py-2.5 rounded-xl border border-slate-300 bg-slate-50 text-slate-900 font-semibold hover:bg-slate-100"
                      >
                        Reset Today’s Status
                      </button>
                    )}

                    <div className="flex gap-2.5">
                      <button
                        type="button"
                        onClick={() => startEdit(med)}
                        className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 min-h-[48px] px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-900 font-semibold hover:bg-slate-100"
                      >
                        <Edit3 className="w-4 h-4" aria-hidden="true" />
                        <span>Edit</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setMedicineToDelete(med)}
                        className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 min-h-[48px] px-4 py-2.5 rounded-xl border border-red-300 bg-red-50 text-red-900 font-semibold hover:bg-red-100"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                        <span>Delete</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Other Days' Medicines so they remain editable */}
      {otherDayMedicines.length > 0 && (
        <section
          aria-labelledby="other-days-meds-heading"
          className="space-y-4 pt-2"
        >
          <h2
            id="other-days-meds-heading"
            className="text-xl font-bold text-slate-900"
          >
            Scheduled for Other Days
          </h2>
          <div className="space-y-3">
            {otherDayMedicines.map((med) => (
              <article
                key={med.id}
                className="bg-white rounded-2xl border border-slate-200 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <h3 className="text-lg font-bold text-slate-900">
                    {med.name}
                  </h3>
                  <p className="text-slate-700">
                    <span className="font-semibold tabular-nums">
                      {formatTime12h(med.time)}
                    </span>
                    <span aria-hidden="true"> · </span>
                    <span>Days: {formatRepeatSummary(med.repeatDays)}</span>
                  </p>
                  {med.instructions && (
                    <p className="text-sm text-slate-700">{med.instructions}</p>
                  )}
                </div>

                <div className="flex gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => startEdit(med)}
                    className="inline-flex items-center justify-center gap-2 min-h-[48px] px-4 py-2 rounded-xl border border-slate-300 bg-white text-slate-900 font-semibold hover:bg-slate-100"
                  >
                    <Edit3 className="w-4 h-4" aria-hidden="true" />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setMedicineToDelete(med)}
                    className="inline-flex items-center justify-center gap-2 min-h-[48px] px-4 py-2 rounded-xl border border-red-300 bg-red-50 text-red-900 font-semibold hover:bg-red-100"
                  >
                    <Trash2 className="w-4 h-4" aria-hidden="true" />
                    <span>Delete</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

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
        open={medicineToDelete !== null}
        title="Delete Medicine Reminder?"
        description={
          medicineToDelete
            ? `Are you sure you want to delete "${medicineToDelete.name}"?`
            : ''
        }
        confirmLabel="Yes, Delete"
        cancelLabel="Keep Reminder"
        tone="danger"
        onConfirm={confirmDelete}
        onCancel={() => setMedicineToDelete(null)}
      />
    </div>
  );
}

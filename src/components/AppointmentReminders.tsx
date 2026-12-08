import { useState } from 'react';
import {
  AlertCircle,
  Calendar,
  Check,
  Edit3,
  Home,
  MapPin,
  Phone,
  Plus,
  Trash2,
  User,
} from 'lucide-react';
import { TRANSLATIONS } from '../i18n/translations';
import {
  AppointmentCategory,
  AppointmentItem,
  AppScreen,
  Language,
} from '../types';
import {
  createId,
  formatReadableDate,
  formatTime12h,
  getTodayDateKey,
  isValidPhoneInput,
  sanitizePhoneForHref,
  sortAppointmentsChronological,
} from '../utils/storage';
import { ConfirmDialog } from './ConfirmDialog';
import { NotificationControlBox } from './NotificationControlBox';

interface AppointmentRemindersProps {
  language: Language;
  appointments: AppointmentItem[];
  notificationsEnabled: boolean;
  permissionState: NotificationPermission | 'unsupported';
  onSaveAppointments: (appointments: AppointmentItem[]) => void;
  onRequestNotifications: () => void;
  onDisableNotifications: () => void;
  onNavigate: (screen: AppScreen) => void;
}

const CATEGORIES: AppointmentCategory[] = [
  'Doctor Appointment',
  'Community Event',
  'Family Visit',
  'Other',
];

export function AppointmentReminders({
  language,
  appointments,
  notificationsEnabled,
  permissionState,
  onSaveAppointments,
  onRequestNotifications,
  onDisableNotifications,
  onNavigate,
}: AppointmentRemindersProps) {
  const t = TRANSLATIONS[language];
  const a = t.appointmentsScreen;

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [titleInput, setTitleInput] = useState('');
  const [categoryInput, setCategoryInput] =
    useState<AppointmentCategory>('Doctor Appointment');
  const [dateInput, setDateInput] = useState(getTodayDateKey());
  const [timeInput, setTimeInput] = useState('10:00');
  const [placeInput, setPlaceInput] = useState('');
  const [contactNameInput, setContactNameInput] = useState('');
  const [contactPhoneInput, setContactPhoneInput] = useState('');
  const [formErrorKey, setFormErrorKey] = useState<
    'none' | 'title' | 'date' | 'time' | 'place' | 'phone'
  >('none');

  const [showCompleted, setShowCompleted] = useState(false);
  const [itemToDelete, setItemToDelete] = useState<AppointmentItem | null>(
    null
  );

  const sorted = sortAppointmentsChronological(appointments);
  const upcomingItems = sorted.filter((item) => !item.completed);
  const completedItems = sorted.filter((item) => item.completed);

  const startAdd = () => {
    setEditingId(null);
    setTitleInput('');
    setCategoryInput('Doctor Appointment');
    setDateInput(getTodayDateKey());
    setTimeInput('10:00');
    setPlaceInput('');
    setContactNameInput('');
    setContactPhoneInput('');
    setFormErrorKey('none');
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const startEdit = (item: AppointmentItem) => {
    setEditingId(item.id);
    setTitleInput(item.title);
    setCategoryInput(item.category);
    setDateInput(item.date);
    setTimeInput(item.time);
    setPlaceInput(item.place);
    setContactNameInput(item.contactName);
    setContactPhoneInput(item.contactPhone);
    setFormErrorKey('none');
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedTitle = titleInput.trim();
    const trimmedPlace = placeInput.trim();
    const trimmedContactName = contactNameInput.trim();
    const trimmedContactPhone = contactPhoneInput.trim();

    if (!trimmedTitle) {
      setFormErrorKey('title');
      return;
    }
    if (!dateInput) {
      setFormErrorKey('date');
      return;
    }
    if (!timeInput) {
      setFormErrorKey('time');
      return;
    }
    if (!trimmedPlace) {
      setFormErrorKey('place');
      return;
    }
    if (trimmedContactPhone && !isValidPhoneInput(trimmedContactPhone)) {
      setFormErrorKey('phone');
      return;
    }

    if (editingId) {
      const updated = appointments.map((item) =>
        item.id === editingId
          ? {
              ...item,
              title: trimmedTitle,
              category: categoryInput,
              date: dateInput,
              time: timeInput,
              place: trimmedPlace,
              contactName: trimmedContactName,
              contactPhone: trimmedContactPhone,
            }
          : item
      );
      onSaveAppointments(updated);
    } else {
      const created: AppointmentItem = {
        id: createId('appt'),
        title: trimmedTitle,
        category: categoryInput,
        date: dateInput,
        time: timeInput,
        place: trimmedPlace,
        contactName: trimmedContactName,
        contactPhone: trimmedContactPhone,
        completed: false,
      };
      onSaveAppointments([...appointments, created]);
    }

    setShowForm(false);
    setEditingId(null);
    setFormErrorKey('none');
  };

  const toggleComplete = (id: string) => {
    onSaveAppointments(
      appointments.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  const confirmDelete = () => {
    if (!itemToDelete) return;
    onSaveAppointments(
      appointments.filter((item) => item.id !== itemToDelete.id)
    );
    setItemToDelete(null);
  };

  const getFormErrorText = (): string => {
    if (formErrorKey === 'title') return a.errTitleRequired;
    if (formErrorKey === 'date') return a.errDateRequired;
    if (formErrorKey === 'time') return a.errTimeRequired;
    if (formErrorKey === 'place') return a.errPlaceRequired;
    if (formErrorKey === 'phone') return a.errPhoneInvalid;
    return '';
  };

  return (
    <div className="space-y-7">
      <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 space-y-5 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
              {a.title}
            </h1>
            <p className="text-slate-700">{a.subtitle}</p>
          </div>
          {!showForm && (
            <button
              type="button"
              onClick={startAdd}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[52px] px-5 py-3 rounded-xl bg-[#0f5c5c] text-white font-semibold hover:bg-[#0b4747] active:scale-[0.98] transition-all shrink-0"
            >
              <Plus className="w-5 h-5" aria-hidden="true" />
              <span>{a.addBtn}</span>
            </button>
          )}
        </div>

        <NotificationControlBox
          language={language}
          notificationsEnabled={notificationsEnabled}
          permissionState={permissionState}
          onRequestEnable={onRequestNotifications}
          onDisable={onDisableNotifications}
        />
      </section>

      {showForm && (
        <form
          onSubmit={handleSave}
          noValidate
          className="bg-white rounded-2xl border-2 border-[#0f5c5c] p-5 sm:p-6 space-y-5 shadow-xs"
        >
          <h2 className="text-xl font-bold text-slate-900">
            {editingId ? a.editFormTitle : a.addFormTitle}
          </h2>

          {formErrorKey !== 'none' && (
            <div
              role="alert"
              className="flex items-start gap-2.5 bg-red-50 border border-red-300 rounded-xl p-4 text-red-900 font-medium"
            >
              <AlertCircle
                className="w-5 h-5 shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>{getFormErrorText()}</span>
            </div>
          )}

          <div>
            <label
              htmlFor="appt-title"
              className="block font-semibold text-slate-900 mb-1.5"
            >
              {a.titleLabel}
            </label>
            <input
              id="appt-title"
              type="text"
              value={titleInput}
              onChange={(e) => setTitleInput(e.target.value)}
              placeholder={a.titlePlaceholder}
              className="w-full min-h-[52px] px-4 py-3 rounded-xl border-2 border-slate-300 bg-white text-slate-900 focus:border-[#0f5c5c]"
              required
            />
          </div>

          <fieldset className="space-y-2">
            <legend className="font-semibold text-slate-900">
              {a.categoryLabel}
            </legend>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {CATEGORIES.map((cat) => {
                const active = categoryInput === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategoryInput(cat)}
                    aria-pressed={active}
                    className={`min-h-[48px] px-4 py-2.5 rounded-xl border-2 font-semibold text-left transition-all ${
                      active
                        ? 'border-[#0f5c5c] bg-[#0f5c5c] text-white'
                        : 'border-slate-300 bg-white text-slate-900 hover:bg-slate-100'
                    }`}
                  >
                    {t.categories[cat]}
                  </button>
                );
              })}
            </div>
          </fieldset>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="appt-date"
                className="block font-semibold text-slate-900 mb-1.5"
              >
                {a.dateLabel}
              </label>
              <input
                id="appt-date"
                type="date"
                value={dateInput}
                onChange={(e) => setDateInput(e.target.value)}
                className="w-full min-h-[52px] px-4 py-3 rounded-xl border-2 border-slate-300 bg-white text-slate-900 tabular-nums focus:border-[#0f5c5c]"
                required
              />
            </div>

            <div>
              <label
                htmlFor="appt-time"
                className="block font-semibold text-slate-900 mb-1.5"
              >
                {a.timeLabel}
              </label>
              <input
                id="appt-time"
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
              htmlFor="appt-place"
              className="block font-semibold text-slate-900 mb-1.5"
            >
              {a.placeLabel}
            </label>
            <input
              id="appt-place"
              type="text"
              value={placeInput}
              onChange={(e) => setPlaceInput(e.target.value)}
              placeholder={a.placePlaceholder}
              className="w-full min-h-[52px] px-4 py-3 rounded-xl border-2 border-slate-300 bg-white text-slate-900 focus:border-[#0f5c5c]"
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="appt-contact-name"
                className="block font-semibold text-slate-900 mb-1.5"
              >
                {a.contactNameLabel}
              </label>
              <input
                id="appt-contact-name"
                type="text"
                value={contactNameInput}
                onChange={(e) => setContactNameInput(e.target.value)}
                placeholder={a.contactNamePlaceholder}
                className="w-full min-h-[52px] px-4 py-3 rounded-xl border-2 border-slate-300 bg-white text-slate-900 focus:border-[#0f5c5c]"
              />
            </div>

            <div>
              <label
                htmlFor="appt-contact-phone"
                className="block font-semibold text-slate-900 mb-1.5"
              >
                {a.contactPhoneLabel}
              </label>
              <input
                id="appt-contact-phone"
                type="tel"
                value={contactPhoneInput}
                onChange={(e) => setContactPhoneInput(e.target.value)}
                placeholder={a.contactPhonePlaceholder}
                className="w-full min-h-[52px] px-4 py-3 rounded-xl border-2 border-slate-300 bg-white text-slate-900 tabular-nums focus:border-[#0f5c5c]"
              />
            </div>
          </div>

          <div className="flex flex-col-reverse sm:flex-row gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                setShowForm(false);
                setEditingId(null);
                setFormErrorKey('none');
              }}
              className="w-full sm:w-auto min-h-[52px] px-5 py-3 rounded-xl border-2 border-slate-300 bg-white text-slate-900 font-semibold hover:bg-slate-100"
            >
              {t.common.cancel}
            </button>
            <button
              type="submit"
              className="w-full sm:w-auto min-h-[52px] px-6 py-3 rounded-xl bg-[#0f5c5c] text-white font-semibold hover:bg-[#0b4747]"
            >
              {editingId ? t.common.saveChanges : a.saveBtn}
            </button>
          </div>
        </form>
      )}

      <section aria-labelledby="upcoming-appts-heading" className="space-y-4">
        <h2
          id="upcoming-appts-heading"
          className="text-xl sm:text-2xl font-bold text-slate-900"
        >
          {a.upcomingHeading}
        </h2>

        {upcomingItems.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-6 text-center space-y-4">
            <div
              className="w-14 h-14 mx-auto rounded-2xl bg-slate-100 text-[#0f5c5c] flex items-center justify-center"
              aria-hidden="true"
            >
              <Calendar className="w-7 h-7" />
            </div>
            <div className="space-y-1.5 max-w-md mx-auto">
              <h3 className="text-xl font-bold text-slate-900">
                {a.emptyTitle}
              </h3>
              <p className="text-slate-700">{a.emptyDesc}</p>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {upcomingItems.map((appt) => (
              <article
                key={appt.id}
                className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-4 shadow-xs"
              >
                <div className="space-y-1">
                  <p className="text-sm font-semibold text-[#0f5c5c]">
                    {t.categories[appt.category]}
                  </p>
                  <h3 className="text-xl font-bold text-slate-900">
                    {appt.title}
                  </h3>
                  <p className="text-base font-semibold text-slate-800 tabular-nums">
                    {formatReadableDate(appt.date, language)} ·{' '}
                    {formatTime12h(appt.time, language)}
                  </p>
                </div>

                <div className="space-y-1.5 text-slate-800 bg-slate-50 border border-slate-200 rounded-xl p-4">
                  <div className="flex items-start gap-2.5">
                    <MapPin
                      className="w-5 h-5 text-slate-600 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{appt.place}</span>
                  </div>
                  {(appt.contactName || appt.contactPhone) && (
                    <div className="flex items-start gap-2.5">
                      <User
                        className="w-5 h-5 text-slate-600 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span className="tabular-nums">
                        {appt.contactName || t.common.contactLabel}
                        {appt.contactPhone ? ` · ${appt.contactPhone}` : ''}
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() => toggleComplete(appt.id)}
                    className="inline-flex items-center justify-center gap-2 min-h-[52px] px-5 py-3 rounded-xl bg-[#166534] text-white font-bold hover:bg-[#14532d] active:scale-[0.98] transition-all"
                  >
                    <Check className="w-5 h-5" aria-hidden="true" />
                    <span>{a.markComplete}</span>
                  </button>

                  {appt.contactPhone && (
                    <a
                      href={`tel:${sanitizePhoneForHref(appt.contactPhone)}`}
                      className="inline-flex items-center justify-center gap-2 min-h-[52px] px-5 py-3 rounded-xl bg-[#0f5c5c] text-white font-semibold hover:bg-[#0b4747]"
                    >
                      <Phone className="w-5 h-5" aria-hidden="true" />
                      <span>{a.callContact}</span>
                    </a>
                  )}

                  <div className="flex gap-2.5 sm:ml-auto">
                    <button
                      type="button"
                      onClick={() => startEdit(appt)}
                      className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 min-h-[48px] px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-900 font-semibold hover:bg-slate-100"
                    >
                      <Edit3 className="w-4 h-4" aria-hidden="true" />
                      <span>{t.common.edit}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setItemToDelete(appt)}
                      className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 min-h-[48px] px-4 py-2.5 rounded-xl border border-red-300 bg-red-50 text-red-900 font-semibold hover:bg-red-100"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                      <span>{t.common.delete}</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {completedItems.length > 0 && (
        <section className="space-y-4 pt-2">
          <button
            type="button"
            onClick={() => setShowCompleted((prev) => !prev)}
            aria-expanded={showCompleted}
            className="min-h-[48px] px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-900 font-semibold hover:bg-slate-100"
          >
            {showCompleted
              ? a.hideCompleted(completedItems.length)
              : a.showCompleted(completedItems.length)}
          </button>

          {showCompleted && (
            <div className="space-y-3">
              {completedItems.map((appt) => (
                <article
                  key={appt.id}
                  className="bg-slate-50 rounded-2xl border border-slate-200 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <p className="text-sm font-bold text-[#166534]">
                      {a.completedPrefix} · {t.categories[appt.category]}
                    </p>
                    <h3 className="text-lg font-bold text-slate-900">
                      {appt.title}
                    </h3>
                    <p className="text-sm text-slate-700 tabular-nums">
                      {formatReadableDate(appt.date, language)} ·{' '}
                      {formatTime12h(appt.time, language)} · {appt.place}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => toggleComplete(appt.id)}
                      className="min-h-[48px] px-4 py-2 rounded-xl border border-slate-300 bg-white text-slate-900 font-semibold hover:bg-slate-100"
                    >
                      {a.markUpcoming}
                    </button>
                    <button
                      type="button"
                      onClick={() => setItemToDelete(appt)}
                      className="inline-flex items-center justify-center gap-2 min-h-[48px] px-4 py-2 rounded-xl border border-red-300 bg-red-50 text-red-900 font-semibold hover:bg-red-100"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                      <span>{t.common.delete}</span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      )}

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

      <ConfirmDialog
        open={itemToDelete !== null}
        title={a.deleteTitle}
        description={itemToDelete ? a.deleteDesc(itemToDelete.title) : ''}
        confirmLabel={t.common.yesDelete}
        cancelLabel={t.common.keepItem}
        tone="danger"
        onConfirm={confirmDelete}
        onCancel={() => setItemToDelete(null)}
      />
    </div>
  );
}

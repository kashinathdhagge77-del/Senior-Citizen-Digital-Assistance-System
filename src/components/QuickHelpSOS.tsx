import { useState } from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  Edit3,
  Home,
  MapPin,
  MessageSquare,
  Phone,
  Plus,
  ShieldAlert,
  Trash2,
  UserPlus,
} from 'lucide-react';
import { AppScreen, TrustedContact } from '../types';
import {
  createId,
  isValidPhoneInput,
  sanitizePhoneForHref,
} from '../utils/storage';
import { ConfirmDialog } from './ConfirmDialog';

interface QuickHelpSOSProps {
  contacts: TrustedContact[];
  onSaveContacts: (contacts: TrustedContact[]) => void;
  onNavigate: (screen: AppScreen) => void;
}

interface LocationState {
  status: 'idle' | 'loading' | 'ready' | 'error';
  latitude?: number;
  longitude?: number;
  accuracyMeters?: number;
  errorMessage?: string;
}

export function QuickHelpSOS({
  contacts,
  onSaveContacts,
  onNavigate,
}: QuickHelpSOSProps) {
  const [sosStep, setSosStep] = useState<'idle' | 'confirm'>('idle');
  const [selectedContactId, setSelectedContactId] = useState<string>(
    contacts[0]?.id ?? ''
  );
  const [locationState, setLocationState] = useState<LocationState>({
    status: 'idle',
  });
  const [includeLocationInMessage, setIncludeLocationInMessage] =
    useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);

  // Add / Edit Contact Form State
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [nameInput, setNameInput] = useState('');
  const [relationshipInput, setRelationshipInput] = useState('');
  const [phoneInput, setPhoneInput] = useState('');
  const [formError, setFormError] = useState('');

  // Delete confirmation state
  const [contactToDelete, setContactToDelete] =
    useState<TrustedContact | null>(null);

  const effectiveSelectedContact =
    contacts.find((c) => c.id === selectedContactId) ?? contacts[0] ?? null;

  const openSosConfirmation = () => {
    setSelectedContactId(contacts[0]?.id ?? '');
    setLocationState({ status: 'idle' });
    setIncludeLocationInMessage(false);
    setCopiedMessage(false);
    setSosStep('confirm');
  };

  const closeSosConfirmation = () => {
    setSosStep('idle');
    setLocationState({ status: 'idle' });
    setIncludeLocationInMessage(false);
    setCopiedMessage(false);
  };

  const handleRequestLocation = () => {
    if (!('geolocation' in navigator)) {
      setLocationState({
        status: 'error',
        errorMessage:
          'This browser does not support checking your location. You can still call or write a message without location.',
      });
      return;
    }

    setLocationState({ status: 'loading' });
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocationState({
          status: 'ready',
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracyMeters: Math.round(position.coords.accuracy),
        });
      },
      (err) => {
        let message =
          'Could not get your location right now. You can still call or send a message without it.';
        if (err.code === err.PERMISSION_DENIED) {
          message =
            'Location permission was not granted. Your location was not read or shared.';
        } else if (err.code === err.TIMEOUT) {
          message =
            'Finding your location took too long. Please try again or continue without location.';
        }
        setLocationState({
          status: 'error',
          errorMessage: message,
        });
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      }
    );
  };

  const buildHelpMessage = (): string => {
    const base =
      'Hello, I need some help right now. Please call me back or check on me when you can.';
    if (
      includeLocationInMessage &&
      locationState.status === 'ready' &&
      locationState.latitude !== undefined &&
      locationState.longitude !== undefined
    ) {
      const lat = locationState.latitude.toFixed(5);
      const lon = locationState.longitude.toFixed(5);
      return `${base} My approximate location coordinates: ${lat}, ${lon}.`;
    }
    return base;
  };

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(buildHelpMessage());
      setCopiedMessage(true);
      window.setTimeout(() => setCopiedMessage(false), 3000);
    } catch {
      setCopiedMessage(false);
    }
  };

  const startAddContact = () => {
    setEditingId(null);
    setNameInput('');
    setRelationshipInput('');
    setPhoneInput('');
    setFormError('');
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const startEditContact = (contact: TrustedContact) => {
    setEditingId(contact.id);
    setNameInput(contact.name);
    setRelationshipInput(contact.relationship);
    setPhoneInput(contact.phone);
    setFormError('');
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSaveContact = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = nameInput.trim();
    const trimmedPhone = phoneInput.trim();
    const trimmedRel = relationshipInput.trim();

    if (!trimmedName) {
      setFormError('Please enter the contact’s name.');
      return;
    }
    if (!trimmedPhone || !isValidPhoneInput(trimmedPhone)) {
      setFormError(
        'Please enter a valid phone number (at least 3 digits, for example 555-0142).'
      );
      return;
    }

    if (editingId) {
      const updated = contacts.map((c) =>
        c.id === editingId
          ? {
              ...c,
              name: trimmedName,
              relationship: trimmedRel,
              phone: trimmedPhone,
            }
          : c
      );
      onSaveContacts(updated);
    } else {
      const created: TrustedContact = {
        id: createId('contact'),
        name: trimmedName,
        relationship: trimmedRel,
        phone: trimmedPhone,
      };
      onSaveContacts([...contacts, created]);
    }

    setShowForm(false);
    setEditingId(null);
    setFormError('');
  };

  const confirmDeleteContact = () => {
    if (!contactToDelete) return;
    const filtered = contacts.filter((c) => c.id !== contactToDelete.id);
    onSaveContacts(filtered);
    setContactToDelete(null);
  };

  // SOS Confirmation View (Prevents accidental taps and gives clear choices)
  if (sosStep === 'confirm') {
    const messageBody = buildHelpMessage();
    const smsHref = effectiveSelectedContact
      ? `sms:${sanitizePhoneForHref(
          effectiveSelectedContact.phone
        )}?body=${encodeURIComponent(messageBody)}`
      : `sms:?body=${encodeURIComponent(messageBody)}`;

    return (
      <div className="space-y-6">
        <section
          aria-labelledby="sos-confirm-heading"
          className="bg-white rounded-2xl border-2 border-red-700 p-5 sm:p-7 space-y-6 shadow-sm"
        >
          <div className="flex items-start gap-3">
            <div
              className="p-3 rounded-xl bg-red-100 text-red-800 shrink-0"
              aria-hidden="true"
            >
              <ShieldAlert className="w-7 h-7" />
            </div>
            <div className="space-y-2">
              <h1
                id="sos-confirm-heading"
                className="text-2xl sm:text-3xl font-bold text-slate-900"
              >
                Confirm Quick Help / SOS
              </h1>
              <p className="text-slate-800">
                Nothing has been called or sent yet. Choose a contact below to
                open your phone or message app, or tap Cancel to go back safely.
              </p>
            </div>
          </div>

          {/* Cancel First for Easy Accidental-Tap Recovery */}
          <button
            type="button"
            onClick={closeSosConfirmation}
            className="w-full min-h-[56px] px-5 py-3.5 rounded-xl border-2 border-slate-400 bg-slate-100 text-slate-900 font-bold hover:bg-slate-200 active:scale-[0.98] transition-all"
          >
            Cancel — Go Back Safely
          </button>

          {/* Honest Disclaimer */}
          <div className="bg-amber-50 border border-amber-300 rounded-xl p-4 text-base text-slate-900 space-y-1">
            <p className="font-bold">Important Note:</p>
            <p>
              This feature opens your device’s own calling or messaging app. It
              depends on your device, browser, permissions, and network
              connection, and <strong>does not replace official emergency services</strong>{' '}
              (such as 911, 112, or 999).
            </p>
          </div>

          {/* Contact Selection */}
          <div className="space-y-3">
            <h2 className="text-lg font-bold text-slate-900">
              1. Who would you like to contact?
            </h2>

            {contacts.length === 0 ? (
              <div className="bg-slate-50 border border-slate-300 rounded-xl p-4 space-y-3">
                <p className="text-slate-800">
                  You do not have any trusted contacts saved yet. You can go back
                  to add one, or use the message preparation box below.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {contacts.map((contact) => {
                  const isSelected =
                    effectiveSelectedContact?.id === contact.id;
                  return (
                    <button
                      key={contact.id}
                      type="button"
                      onClick={() => setSelectedContactId(contact.id)}
                      className={`text-left p-4 rounded-xl border-2 min-h-[64px] transition-all ${
                        isSelected
                          ? 'border-[#0f5c5c] bg-teal-50'
                          : 'border-slate-300 bg-white hover:bg-slate-50'
                      }`}
                    >
                      <div className="font-bold text-slate-900">
                        {contact.name}
                      </div>
                      <div className="text-sm text-slate-700 tabular-nums">
                        {contact.relationship
                          ? `${contact.relationship} · `
                          : ''}
                        {contact.phone}
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Optional Location Check (Only with explicit permission) */}
          <div className="space-y-3 border-t border-slate-200 pt-5">
            <h2 className="text-lg font-bold text-slate-900">
              2. Optional: Check your location for a message
            </h2>
            <p className="text-slate-700">
              Your location is never tracked in the background. If you tap the
              button below, your browser will ask your permission once so you can
              see your coordinates before deciding whether to include them.
            </p>

            <button
              type="button"
              onClick={handleRequestLocation}
              disabled={locationState.status === 'loading'}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 min-h-[52px] px-5 py-3 rounded-xl border-2 border-slate-300 bg-white text-slate-900 font-semibold hover:bg-slate-100 disabled:opacity-60"
            >
              <MapPin className="w-5 h-5 text-[#0f5c5c]" aria-hidden="true" />
              <span>
                {locationState.status === 'loading'
                  ? 'Checking your location...'
                  : 'Check My Current Location (Optional)'}
              </span>
            </button>

            {locationState.status === 'error' && (
              <div
                role="alert"
                className="bg-red-50 border border-red-300 rounded-xl p-4 text-red-900"
              >
                {locationState.errorMessage}
              </div>
            )}

            {locationState.status === 'ready' &&
              locationState.latitude !== undefined &&
              locationState.longitude !== undefined && (
                <div className="bg-slate-50 border border-slate-300 rounded-xl p-4 space-y-3">
                  <p className="font-semibold text-slate-900">
                    Your device reported this location:
                  </p>
                  <p className="text-base text-slate-800 tabular-nums">
                    Latitude: {locationState.latitude.toFixed(5)} · Longitude:{' '}
                    {locationState.longitude.toFixed(5)}
                    {locationState.accuracyMeters !== undefined &&
                      ` (within about ${locationState.accuracyMeters} meters)`}
                  </p>
                  <label className="flex items-start gap-3 cursor-pointer py-1">
                    <input
                      type="checkbox"
                      checked={includeLocationInMessage}
                      onChange={(e) =>
                        setIncludeLocationInMessage(e.target.checked)
                      }
                      className="w-6 h-6 mt-0.5 accent-[#0f5c5c] shrink-0"
                    />
                    <span className="font-semibold text-slate-900">
                      Include these coordinates in my prepared help message
                    </span>
                  </label>
                </div>
              )}
          </div>

          {/* Action Links (Call or Prepare Message) */}
          <div className="space-y-4 border-t border-slate-200 pt-5">
            <h2 className="text-lg font-bold text-slate-900">
              3. Open your phone or messaging app
            </h2>

            <div className="bg-slate-50 border border-slate-300 rounded-xl p-4 space-y-2">
              <p className="text-sm font-semibold text-slate-700">
                Message text that will be prepared:
              </p>
              <p className="text-slate-900">{messageBody}</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              {effectiveSelectedContact && (
                <a
                  href={`tel:${sanitizePhoneForHref(
                    effectiveSelectedContact.phone
                  )}`}
                  className="flex-1 inline-flex items-center justify-center gap-2.5 min-h-[56px] px-5 py-3.5 rounded-xl bg-red-700 text-white font-bold hover:bg-red-800 active:scale-[0.98] transition-all text-center"
                >
                  <Phone className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>Open Phone App to Call {effectiveSelectedContact.name}</span>
                </a>
              )}

              <a
                href={smsHref}
                className="flex-1 inline-flex items-center justify-center gap-2.5 min-h-[56px] px-5 py-3.5 rounded-xl bg-[#0f5c5c] text-white font-bold hover:bg-[#0b4747] active:scale-[0.98] transition-all text-center"
              >
                <MessageSquare
                  className="w-5 h-5 shrink-0"
                  aria-hidden="true"
                />
                <span>
                  {effectiveSelectedContact
                    ? `Prepare Text Message to ${effectiveSelectedContact.name}`
                    : 'Prepare Text Message'}
                </span>
              </a>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
              <p className="text-sm text-slate-700">
                Tapping above opens your phone or SMS app. You still press Call
                or Send inside that app.
              </p>
              <button
                type="button"
                onClick={handleCopyMessage}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-4 py-2 rounded-xl border border-slate-300 bg-white text-slate-900 font-semibold hover:bg-slate-100 shrink-0"
              >
                {copiedMessage ? (
                  <>
                    <Check
                      className="w-5 h-5 text-[#166534]"
                      aria-hidden="true"
                    />
                    <span>Message Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-5 h-5" aria-hidden="true" />
                    <span>Copy Message Text</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Page Header & Prominent SOS Button */}
      <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 space-y-5 shadow-xs">
        <div className="space-y-2">
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
            Quick Help and SOS
          </h1>
          <p className="text-slate-700">
            Call one of your trusted people quickly, or tap the SOS Help button
            to review call and message options.
          </p>
        </div>

        <button
          type="button"
          onClick={openSosConfirmation}
          className="w-full min-h-[68px] px-6 py-4 rounded-2xl bg-red-700 text-white text-xl font-bold hover:bg-red-800 active:scale-[0.99] transition-all flex items-center justify-center gap-3 shadow-sm"
        >
          <ShieldAlert className="w-7 h-7 shrink-0" aria-hidden="true" />
          <span>SOS — Get Help Now</span>
        </button>

        <p className="text-sm text-slate-700">
          For your safety, tapping SOS opens a confirmation screen first so you
          do not call someone by accident. This tool depends on your device,
          browser, permissions, and network connection, and does not replace
          official emergency services.
        </p>
      </section>

      {/* Trusted Contacts Section */}
      <section aria-labelledby="trusted-contacts-heading" className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h2
            id="trusted-contacts-heading"
            className="text-xl sm:text-2xl font-bold text-slate-900"
          >
            Trusted Contacts
          </h2>
          {!showForm && (
            <button
              type="button"
              onClick={startAddContact}
              className="inline-flex items-center justify-center gap-2 min-h-[52px] px-5 py-3 rounded-xl bg-[#0f5c5c] text-white font-semibold hover:bg-[#0b4747] active:scale-[0.98] transition-all"
            >
              <Plus className="w-5 h-5" aria-hidden="true" />
              <span>Add Trusted Contact</span>
            </button>
          )}
        </div>

        {/* Add / Edit Contact Form */}
        {showForm && (
          <form
            onSubmit={handleSaveContact}
            noValidate
            className="bg-white rounded-2xl border-2 border-[#0f5c5c] p-5 sm:p-6 space-y-5 shadow-xs"
          >
            <h3 className="text-xl font-bold text-slate-900">
              {editingId ? 'Edit Trusted Contact' : 'Add a Trusted Contact'}
            </h3>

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

            <div className="space-y-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-semibold text-slate-900 mb-1.5"
                >
                  Full Name (Required)
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  placeholder="For example: Asha Devi"
                  className="w-full min-h-[52px] px-4 py-3 rounded-xl border-2 border-slate-300 bg-white text-slate-900 focus:border-[#0f5c5c]"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="contact-relationship"
                  className="block font-semibold text-slate-900 mb-1.5"
                >
                  Who is this person? (Optional)
                </label>
                <input
                  id="contact-relationship"
                  type="text"
                  value={relationshipInput}
                  onChange={(e) => setRelationshipInput(e.target.value)}
                  placeholder="For example: Daughter, Neighbor, Doctor"
                  className="w-full min-h-[52px] px-4 py-3 rounded-xl border-2 border-slate-300 bg-white text-slate-900 focus:border-[#0f5c5c]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-phone"
                  className="block font-semibold text-slate-900 mb-1.5"
                >
                  Phone Number (Required)
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  value={phoneInput}
                  onChange={(e) => setPhoneInput(e.target.value)}
                  placeholder="For example: 555-0142"
                  className="w-full min-h-[52px] px-4 py-3 rounded-xl border-2 border-slate-300 bg-white text-slate-900 tabular-nums focus:border-[#0f5c5c]"
                  required
                />
              </div>
            </div>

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
                {editingId ? 'Save Changes' : 'Save Contact'}
              </button>
            </div>
          </form>
        )}

        {/* Contacts List or Empty State */}
        {contacts.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-6 text-center space-y-4">
            <div
              className="w-14 h-14 mx-auto rounded-2xl bg-slate-100 text-[#0f5c5c] flex items-center justify-center"
              aria-hidden="true"
            >
              <UserPlus className="w-7 h-7" />
            </div>
            <div className="space-y-1.5 max-w-md mx-auto">
              <h3 className="text-xl font-bold text-slate-900">
                No trusted contacts saved yet
              </h3>
              <p className="text-slate-700">
                Tap "Add Trusted Contact" above to save a family member,
                neighbor, or doctor’s phone number for quick calling.
              </p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {contacts.map((contact) => (
              <article
                key={contact.id}
                className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4 shadow-xs flex flex-col justify-between"
              >
                <div className="space-y-1">
                  <h3 className="text-xl font-bold text-slate-900">
                    {contact.name}
                  </h3>
                  <p className="text-slate-700 tabular-nums">
                    {contact.relationship ? `${contact.relationship} · ` : ''}
                    {contact.phone}
                  </p>
                </div>

                <div className="space-y-2.5">
                  <a
                    href={`tel:${sanitizePhoneForHref(contact.phone)}`}
                    className="w-full inline-flex items-center justify-center gap-2.5 min-h-[52px] px-5 py-3 rounded-xl bg-[#0f5c5c] text-white font-bold hover:bg-[#0b4747] active:scale-[0.98] transition-all"
                  >
                    <Phone className="w-5 h-5 shrink-0" aria-hidden="true" />
                    <span>Call {contact.name}</span>
                  </a>

                  <div className="flex gap-2.5">
                    <button
                      type="button"
                      onClick={() => startEditContact(contact)}
                      className="flex-1 inline-flex items-center justify-center gap-2 min-h-[48px] px-4 py-2 rounded-xl border border-slate-300 bg-slate-50 text-slate-900 font-semibold hover:bg-slate-100"
                    >
                      <Edit3 className="w-4 h-4" aria-hidden="true" />
                      <span>Edit</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setContactToDelete(contact)}
                      className="flex-1 inline-flex items-center justify-center gap-2 min-h-[48px] px-4 py-2 rounded-xl border border-red-300 bg-red-50 text-red-900 font-semibold hover:bg-red-100"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                      <span>Remove</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Bottom Home Return for One-Handed Reach */}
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
        open={contactToDelete !== null}
        title="Remove Trusted Contact?"
        description={
          contactToDelete
            ? `Are you sure you want to remove ${contactToDelete.name} from your trusted contacts?`
            : ''
        }
        confirmLabel="Yes, Remove Contact"
        cancelLabel="Keep Contact"
        tone="danger"
        onConfirm={confirmDeleteContact}
        onCancel={() => setContactToDelete(null)}
      />
    </div>
  );
}

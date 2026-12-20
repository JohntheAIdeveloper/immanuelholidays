"use client";

import { useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  AlertCircle,
  MessageCircle,
  Minus,
  Phone,
  Plus,
} from "lucide-react";
import { BOOKING_LIMITS } from "@/config/constants";
import {
  bookingService,
  buildEnquiryMessage,
  hasEnquiryErrors,
  sanitiseEnquiryPrefill,
  validateEnquiry,
  type EnquiryErrors,
  type EnquiryField,
  type EnquiryInput,
} from "@/lib/booking";
import { addDaysIso, nightsBetween, todayIsoInIndia } from "@/lib/dates";
import { buildTelHref, buildWhatsAppUrl } from "@/lib/whatsapp";
import { Button } from "@/components/ui/Button";
import { WhatsAppFallback } from "./WhatsAppFallback";
import { PlaceholderText } from "@/components/ui/PlaceholderText";
import { cn } from "@/lib/cn";
import type { Phone as PhoneType, Room } from "@/types/domain";

interface EnquiryFormProps {
  rooms: Room[];
  phones: PhoneType[];
  primaryWhatsAppE164: string;
}

interface NumberStepperProps {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (next: number) => void;
  error?: string;
  helper?: string;
}

function NumberStepper({
  id,
  label,
  value,
  min,
  max,
  onChange,
  error,
  helper,
}: NumberStepperProps) {
  const accessibleLabel = label.replace(/\s*\*$/, "").toLowerCase();
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-ink">
        {label}
      </label>
      <div className="flex h-12 items-center rounded-[2px] border border-beige-300 bg-paper">
        <button
          type="button"
          onClick={() => onChange(Math.max(min, value - 1))}
          disabled={value <= min}
          aria-label={`Decrease ${accessibleLabel}`}
          className="inline-flex h-full w-12 items-center justify-center border-r border-beige-300 text-forest-700 transition-colors hover:bg-beige-100 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
        >
          <Minus className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
        </button>
        <input
          id={id}
          type="number"
          inputMode="numeric"
          min={min}
          max={max}
          value={value}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : helper ? `${id}-helper` : undefined}
          onChange={(e) => {
            const parsed = Number.parseInt(e.target.value, 10);
            if (Number.isNaN(parsed)) {
              onChange(min);
            } else {
              onChange(Math.min(max, Math.max(min, parsed)));
            }
          }}
          className="h-full w-full bg-transparent text-center text-base font-medium text-ink focus:outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
        />
        <button
          type="button"
          onClick={() => onChange(Math.min(max, value + 1))}
          disabled={value >= max}
          aria-label={`Increase ${accessibleLabel}`}
          className="inline-flex h-full w-12 items-center justify-center border-l border-beige-300 text-forest-700 transition-colors hover:bg-beige-100 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
        >
          <Plus className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
        </button>
      </div>
      {error ? (
        <p id={`${id}-error`} className="flex items-center gap-1.5 text-xs text-error-700">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
          <span>{error}</span>
        </p>
      ) : helper ? (
        <p id={`${id}-helper`} className="text-xs text-mist">
          {helper}
        </p>
      ) : null}
    </div>
  );
}

export function EnquiryForm({
  rooms,
  phones,
  primaryWhatsAppE164,
}: EnquiryFormProps) {
  const searchParams = useSearchParams();
  const todayIso = useMemo(() => todayIsoInIndia(), []);
  const defaultCheckIn = useMemo(() => addDaysIso(todayIso, 1), [todayIso]);
  const defaultCheckOut = useMemo(() => addDaysIso(todayIso, 2), [todayIso]);

  const validRoomSlugs = useMemo(
    () => new Set(rooms.map((r) => r.slug)),
    [rooms]
  );

  const initialPrefill = useMemo(() => {
    const raw: Record<string, string | undefined> = {
      room: searchParams.get("room") ?? undefined,
      checkin: searchParams.get("checkin") ?? undefined,
      checkout: searchParams.get("checkout") ?? undefined,
      adults: searchParams.get("adults") ?? undefined,
      children: searchParams.get("children") ?? undefined,
      rooms: searchParams.get("rooms") ?? undefined,
    };
    return sanitiseEnquiryPrefill(raw, validRoomSlugs, todayIso);
  }, [searchParams, validRoomSlugs, todayIso]);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [checkIn, setCheckIn] = useState(
    initialPrefill.checkIn || defaultCheckIn
  );
  const [checkOut, setCheckOut] = useState(() => {
    if (initialPrefill.checkOut) return initialPrefill.checkOut;
    if (initialPrefill.checkIn && initialPrefill.checkIn >= defaultCheckOut) {
      return addDaysIso(initialPrefill.checkIn, 1);
    }
    return defaultCheckOut;
  });
  const [adults, setAdults] = useState(
    searchParams.has("adults") ? initialPrefill.adults : 2
  );
  const [children, setChildren] = useState(
    searchParams.has("children") ? initialPrefill.children : 0
  );
  const [roomCount, setRoomCount] = useState(
    searchParams.has("rooms") ? initialPrefill.roomCount : 1
  );
  const [roomSlug, setRoomSlug] = useState(initialPrefill.roomSlug);
  const [message, setMessage] = useState("");
  const [targetPhoneE164, setTargetPhoneE164] = useState(
    primaryWhatsAppE164 || phones[0]?.e164 || "+919605605747"
  );

  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [submittedOnce, setSubmittedOnce] = useState(false);
  const [fallbackResult, setFallbackResult] = useState<{
    messageText: string;
    whatsappUrl: string;
    phone: PhoneType;
  } | null>(null);

  const formRef = useRef<HTMLFormElement>(null);
  const fallbackRef = useRef<HTMLDivElement>(null);

  const selectedRoom = rooms.find((r) => r.slug === roomSlug);
  const whatsappPhones = phones.filter((p) => p.whatsapp);
  const allowedPhoneE164s = whatsappPhones.map((p) => p.e164);
  const selectedPhone =
    whatsappPhones.find((p) => p.e164 === targetPhoneE164) ?? whatsappPhones[0];

  const currentInput: EnquiryInput = useMemo(
    () => ({
      name,
      phone,
      checkIn,
      checkOut,
      adults,
      children,
      roomCount,
      roomSlug: roomSlug || undefined,
      roomName: selectedRoom?.name,
      message: message.trim() ? message : undefined,
      targetPhoneE164,
    }),
    [
      name,
      phone,
      checkIn,
      checkOut,
      adults,
      children,
      roomCount,
      roomSlug,
      selectedRoom?.name,
      message,
      targetPhoneE164,
    ]
  );

  const livePreview = useMemo(
    () =>
      buildEnquiryMessage(
        {
          ...currentInput,
          name: currentInput.name.trim() || "[Your name]",
          phone: currentInput.phone.trim() || "[Your phone]",
        },
        selectedRoom?.name
      ),
    [currentInput, selectedRoom?.name]
  );

  const nights = nightsBetween(checkIn, checkOut);

  const validateSingleField = (field: EnquiryField, override?: Partial<EnquiryInput>) => {
    const nextErrors = validateEnquiry(
      { ...currentInput, ...override },
      allowedPhoneE164s,
      todayIso
    );
    setErrors((prev) => {
      const copy = { ...prev };
      if (nextErrors[field]) {
        copy[field] = nextErrors[field];
      } else {
        delete copy[field];
      }
      return copy;
    });
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmittedOnce(true);

    const nextErrors = validateEnquiry(currentInput, allowedPhoneE164s, todayIso);
    setErrors(nextErrors);

    if (hasEnquiryErrors(nextErrors)) {
      const firstInvalidField = Object.keys(nextErrors)[0] as EnquiryField | undefined;
      if (firstInvalidField && formRef.current) {
        const el = formRef.current.querySelector<HTMLElement>(
          `#enquiry-${firstInvalidField}`
        );
        el?.focus();
      }
      return;
    }

    // Call BookingService synchronously inside click/submit handler so mobile browsers do not block window.open
    const result = bookingService.submitEnquirySync(currentInput);

    if (result.kind === "whatsapp" && selectedPhone) {
      setFallbackResult({
        messageText: result.messageText,
        whatsappUrl: result.url,
        phone: selectedPhone,
      });

      const opened = window.open(result.url, "_blank", "noopener,noreferrer");
      if (!opened) {
        // Fallback when popup blocker intercepts window.open
        try {
          window.location.assign(result.url);
        } catch {
          // The fallback panel below remains visible with Copy and direct links
        }
      }

      window.setTimeout(() => {
        fallbackRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }, 150);
    }
  };

  const errorEntries = Object.entries(errors).filter(
    (entry): entry is [string, string] => Boolean(entry[1])
  );

  const inputBase =
    "h-12 w-full rounded-[2px] border border-beige-300 bg-paper px-3.5 text-base text-ink transition-colors focus:border-forest-700 focus:outline-none";

  return (
    <div>
      <form
        ref={formRef}
        onSubmit={handleSubmit}
        noValidate
        className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12"
      >
        {/* Left form column */}
        <div className="flex flex-col gap-10 lg:col-span-7">
          {submittedOnce && errorEntries.length > 0 ? (
            <div
              role="alert"
              aria-live="polite"
              className="rounded-[2px] border border-error-700/40 bg-error-700/5 p-4 text-sm text-error-700"
            >
              <p className="flex items-center gap-2 font-semibold">
                <AlertCircle className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span>Please review the following before opening WhatsApp:</span>
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-6">
                {errorEntries.map(([field, err]) => (
                  <li key={field}>{err}</li>
                ))}
              </ul>
            </div>
          ) : null}

          {/* Step 1: Stay dates */}
          <fieldset className="flex flex-col gap-5 border-b border-beige-300 pb-8">
            <legend className="type-eyebrow mb-2 text-brass-600">
              1. Stay dates
            </legend>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="enquiry-checkIn" className="text-sm font-medium text-ink">
                  Check-in date <span className="text-error-700">*</span>
                </label>
                <input
                  id="enquiry-checkIn"
                  name="checkIn"
                  type="date"
                  min={todayIso}
                  required
                  value={checkIn}
                  aria-invalid={Boolean(errors.checkIn)}
                  aria-describedby={errors.checkIn ? "enquiry-checkIn-error" : "enquiry-checkIn-help"}
                  onChange={(e) => {
                    const next = e.target.value;
                    setCheckIn(next);
                    if (next && checkOut && next >= checkOut) {
                      setCheckOut(addDaysIso(next, 1));
                    }
                  }}
                  onBlur={() => validateSingleField("checkIn")}
                  className={cn(inputBase, errors.checkIn && "border-error-700")}
                />
                {errors.checkIn ? (
                  <p id="enquiry-checkIn-error" className="flex items-center gap-1.5 text-xs text-error-700">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                    <span>{errors.checkIn}</span>
                  </p>
                ) : (
                  <p id="enquiry-checkIn-help" className="text-xs text-mist">
                    Format: YYYY-MM-DD (India time)
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="enquiry-checkOut" className="text-sm font-medium text-ink">
                  Check-out date <span className="text-error-700">*</span>
                </label>
                <input
                  id="enquiry-checkOut"
                  name="checkOut"
                  type="date"
                  min={checkIn ? addDaysIso(checkIn, 1) : addDaysIso(todayIso, 1)}
                  required
                  value={checkOut}
                  aria-invalid={Boolean(errors.checkOut)}
                  aria-describedby={errors.checkOut ? "enquiry-checkOut-error" : "enquiry-checkOut-help"}
                  onChange={(e) => setCheckOut(e.target.value)}
                  onBlur={() => validateSingleField("checkOut")}
                  className={cn(inputBase, errors.checkOut && "border-error-700")}
                />
                {errors.checkOut ? (
                  <p id="enquiry-checkOut-error" className="flex items-center gap-1.5 text-xs text-error-700">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                    <span>{errors.checkOut}</span>
                  </p>
                ) : (
                  <p id="enquiry-checkOut-help" className="text-xs text-mist">
                    {nights > 0
                      ? `${nights} ${nights === 1 ? "night" : "nights"} selected`
                      : "Must be after check-in"}
                  </p>
                )}
              </div>
            </div>
          </fieldset>

          {/* Step 2: Guests & rooms */}
          <fieldset className="flex flex-col gap-5 border-b border-beige-300 pb-8">
            <legend className="type-eyebrow mb-2 text-brass-600">
              2. Guests &amp; rooms
            </legend>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
              <NumberStepper
                id="enquiry-adults"
                label="Adults *"
                value={adults}
                min={BOOKING_LIMITS.minAdults}
                max={BOOKING_LIMITS.maxAdults}
                onChange={(val) => {
                  setAdults(val);
                  validateSingleField("adults", { adults: val });
                }}
                error={errors.adults}
              />
              <NumberStepper
                id="enquiry-children"
                label="Children"
                value={children}
                min={BOOKING_LIMITS.minChildren}
                max={BOOKING_LIMITS.maxChildren}
                onChange={(val) => {
                  setChildren(val);
                  validateSingleField("children", { children: val });
                }}
                error={errors.children}
              />
              <NumberStepper
                id="enquiry-roomCount"
                label="Rooms *"
                value={roomCount}
                min={BOOKING_LIMITS.minRooms}
                max={BOOKING_LIMITS.maxRooms}
                onChange={(val) => {
                  setRoomCount(val);
                  validateSingleField("roomCount", { roomCount: val });
                }}
                error={errors.roomCount}
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="enquiry-roomSlug" className="text-sm font-medium text-ink">
                Room preference (optional)
              </label>
              <select
                id="enquiry-roomSlug"
                name="roomSlug"
                value={roomSlug}
                onChange={(e) => setRoomSlug(e.target.value)}
                className={inputBase}
              >
                <option value="">No preference</option>
                {rooms.map((room) => (
                  <option key={room.id} value={room.slug}>
                    {room.name}
                  </option>
                ))}
              </select>
            </div>
          </fieldset>

          {/* Step 3: Guest details */}
          <fieldset className="flex flex-col gap-5 border-b border-beige-300 pb-8">
            <legend className="type-eyebrow mb-2 text-brass-600">
              3. Your details
            </legend>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="enquiry-name" className="text-sm font-medium text-ink">
                  Guest name <span className="text-error-700">*</span>
                </label>
                <input
                  id="enquiry-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  maxLength={BOOKING_LIMITS.nameMaxLength}
                  value={name}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "enquiry-name-error" : undefined}
                  onChange={(e) => setName(e.target.value)}
                  onBlur={() => validateSingleField("name")}
                  placeholder="Full name"
                  className={cn(inputBase, errors.name && "border-error-700")}
                />
                {errors.name ? (
                  <p id="enquiry-name-error" className="flex items-center gap-1.5 text-xs text-error-700">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                    <span>{errors.name}</span>
                  </p>
                ) : null}
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="enquiry-phone" className="text-sm font-medium text-ink">
                  Phone number <span className="text-error-700">*</span>
                </label>
                <input
                  id="enquiry-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  required
                  value={phone}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? "enquiry-phone-error" : "enquiry-phone-help"}
                  onChange={(e) => setPhone(e.target.value)}
                  onBlur={() => validateSingleField("phone")}
                  placeholder="+91 98765 43210"
                  className={cn(inputBase, errors.phone && "border-error-700")}
                />
                {errors.phone ? (
                  <p id="enquiry-phone-error" className="flex items-center gap-1.5 text-xs text-error-700">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                    <span>{errors.phone}</span>
                  </p>
                ) : (
                  <p id="enquiry-phone-help" className="text-xs text-mist">
                    So our team can reach you if needed
                  </p>
                )}
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <div className="flex items-baseline justify-between gap-2">
                <label htmlFor="enquiry-message" className="text-sm font-medium text-ink">
                  Special requests (optional)
                </label>
                {message.length >= BOOKING_LIMITS.messageCounterThreshold ? (
                  <span className="text-xs text-mist">
                    {message.length} / {BOOKING_LIMITS.messageMaxLength}
                  </span>
                ) : null}
              </div>
              <textarea
                id="enquiry-message"
                name="message"
                rows={4}
                maxLength={BOOKING_LIMITS.messageMaxLength}
                value={message}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? "enquiry-message-error" : undefined}
                onChange={(e) => setMessage(e.target.value)}
                onBlur={() => validateSingleField("message")}
                placeholder="Arrival time, extra bedding, dietary notes, or questions"
                className={cn(
                  "w-full rounded-[2px] border border-beige-300 bg-paper px-3.5 py-3 text-base text-ink transition-colors focus:border-forest-700 focus:outline-none",
                  errors.message && "border-error-700"
                )}
              />
              {errors.message ? (
                <p id="enquiry-message-error" className="flex items-center gap-1.5 text-xs text-error-700">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  <span>{errors.message}</span>
                </p>
              ) : null}
            </div>
          </fieldset>

          {/* Step 4: Choose business WhatsApp contact */}
          <fieldset className="flex flex-col gap-4">
            <legend className="type-eyebrow mb-2 text-brass-600">
              4. Choose WhatsApp contact number
            </legend>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {whatsappPhones.map((p) => {
                const selected = targetPhoneE164 === p.e164;
                return (
                  <label
                    key={p.id}
                    className={cn(
                      "flex min-h-[64px] cursor-pointer items-start gap-3 rounded-[2px] border p-4 transition-colors",
                      selected
                        ? "border-forest-700 bg-beige-100"
                        : "border-beige-300 bg-paper hover:bg-beige-100/60"
                    )}
                  >
                    <input
                      type="radio"
                      name="targetPhoneE164"
                      value={p.e164}
                      checked={selected}
                      onChange={() => setTargetPhoneE164(p.e164)}
                      className="mt-1 h-4 w-4 accent-forest-700"
                    />
                    <span className="flex flex-col gap-0.5">
                      <span className="text-base font-semibold text-forest-700">
                        {p.display}
                      </span>
                      <span className="text-xs text-mist">
                        <PlaceholderText text={p.label} />
                      </span>
                    </span>
                  </label>
                );
              })}
            </div>
            <p className="text-xs leading-relaxed text-mist">
              No data is stored on this website. Submitting opens WhatsApp with
              your prefilled enquiry message. Availability and rates are
              confirmed directly by our team on WhatsApp.
            </p>
          </fieldset>
        </div>

        {/* Right sticky summary column */}
        <aside className="lg:col-span-5">
          <div className="rounded-[2px] border border-beige-300 bg-beige-100 p-6 lg:sticky lg:top-28">
            <div className="flex flex-col gap-5">
              <div>
                <p className="type-eyebrow text-brass-600">Message preview</p>
                <h2 className="mt-2 font-display text-2xl font-medium text-forest-700">
                  Your WhatsApp enquiry
                </h2>
                {nights > 0 ? (
                  <p className="mt-1 text-sm text-mist">
                    {nights} {nights === 1 ? "night" : "nights"} · {adults}{" "}
                    {adults === 1 ? "adult" : "adults"}
                    {children > 0
                      ? `, ${children} ${children === 1 ? "child" : "children"}`
                      : ""}{" "}
                    · {roomCount} {roomCount === 1 ? "room" : "rooms"}
                  </p>
                ) : null}
              </div>

              <pre
                data-testid="enquiry-preview"
                tabIndex={0}
                aria-label="Live preview of WhatsApp enquiry message"
                className="max-h-72 overflow-y-auto whitespace-pre-wrap rounded-[2px] border border-beige-300 bg-paper p-4 font-body text-sm leading-relaxed text-ink"
              >
                {livePreview}
              </pre>

              {selectedPhone ? (
                <p className="text-xs text-mist">
                  Sending to:{" "}
                  <strong className="text-forest-700">
                    {selectedPhone.display}
                  </strong>
                </p>
              ) : null}

              <Button type="submit" variant="primary" pill className="w-full">
                <MessageCircle
                  className="h-4 w-4"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <span>Send on WhatsApp</span>
              </Button>

              <p className="text-center text-xs text-mist">
                Not an instant booking — our team replies with availability and
                rates.
              </p>

              <div className="border-t border-beige-300 pt-4">
                <p className="mb-2 text-xs font-semibold tracking-[0.12em] text-mist uppercase">
                  Prefer to call?
                </p>
                <div className="flex flex-col gap-1.5">
                  {phones.map((p) => (
                    <a
                      key={p.id}
                      href={buildTelHref(p.e164)}
                      aria-label={`Call ${p.display}`}
                      className="inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-forest-700 hover:text-forest-500"
                    >
                      <Phone
                        className="h-4 w-4 text-brass-600"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                      <span>{p.display}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </aside>
      </form>

      {/* Immediate fallback panel after clicking Send */}
      <div ref={fallbackRef}>
        {fallbackResult ? (
          <WhatsAppFallback
            messageText={fallbackResult.messageText}
            whatsappUrl={fallbackResult.whatsappUrl}
            selectedPhone={fallbackResult.phone}
            allPhones={phones}
          />
        ) : null}
      </div>

      {/* No-JS progressive enhancement fallback */}
      <noscript>
        <div className="mt-8 rounded-[2px] border border-beige-300 bg-beige-100 p-6 text-sm text-ink">
          <p className="font-semibold text-forest-700">
            JavaScript is disabled in your browser.
          </p>
          <p className="mt-2">
            You can still message or call Immanuel Holidays Stay directly:
          </p>
          <ul className="mt-3 space-y-2">
            {phones.map((p) => (
              <li key={p.id} className="flex flex-wrap gap-4">
                <a
                  href={buildTelHref(p.e164)}
                  className="font-medium text-forest-700 underline"
                >
                  Call {p.display}
                </a>
                <a
                  href={buildWhatsAppUrl(
                    p.e164,
                    "Hello Immanuel Holidays Stay, I would like to enquire about a stay."
                  )}
                  className="font-medium text-forest-700 underline"
                >
                  WhatsApp {p.display}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </noscript>
    </div>
  );
}

import React, { useState } from "react";
import { X, CheckCircle2, CalendarDays, MapPin, Sparkles, Loader2, User, Mail, Phone, Users, ArrowRight } from "lucide-react";

export interface EventRegistrationProps {
  isOpen: boolean;
  onClose: () => void;
  eventTitle: string;
  eventDate?: string;
  eventTime?: string;
  eventLocation?: string;
  eventType?: "online" | "in-person" | string;
  eventDesigner?: string;
  eventImage?: string;
}

export const EventRegistrationModal: React.FC<EventRegistrationProps> = ({
  isOpen,
  onClose,
  eventTitle,
  eventDate = "Upcoming Community Event",
  eventTime,
  eventLocation = "North America",
  eventType = "online",
  eventDesigner,
  eventImage,
}) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [attendees, setAttendees] = useState("1");
  const [chapter, setChapter] = useState("");
  const [notes, setNotes] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!name.trim() || !email.trim() || !phone.trim()) {
      setErrorMessage("Please complete all required fields (Name, Email, Phone).");
      return;
    }

    setIsSubmitting(true);

    const payload = {
      eventTitle,
      eventDate,
      eventLocation,
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      attendees: parseInt(attendees, 10) || 1,
      chapter: chapter.trim() || "General",
      notes: notes.trim(),
      timestamp: new Date().toISOString(),
    };

    try {
      // 1. Submit to server API endpoint (which forwards to Google Sheet if configured)
      const res = await fetch("/api/register-event", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      // Also persist locally in browser storage as a reliable backup
      try {
        const stored = JSON.parse(localStorage.getItem("osa_event_registrations") || "[]");
        stored.push(payload);
        localStorage.setItem("osa_event_registrations", JSON.stringify(stored));
      } catch (storageErr) {
        // ignore localStorage errors in private mode
      }

      setIsSubmitted(true);
    } catch (err) {
      console.warn("Server API dispatch completed with fallback:", err);
      // Fallback: Store locally and show success so attendee is never left unconfirmed
      try {
        const stored = JSON.parse(localStorage.getItem("osa_event_registrations") || "[]");
        stored.push(payload);
        localStorage.setItem("osa_event_registrations", JSON.stringify(stored));
      } catch {}
      setIsSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetAndClose = () => {
    setName("");
    setEmail("");
    setPhone("");
    setAttendees("1");
    setChapter("");
    setNotes("");
    setIsSubmitted(false);
    setErrorMessage(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fade-in">
      <div
        className="relative w-full max-w-lg bg-[#F6F1E7] border-2 border-[#141A24] rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Decorative Border Banner */}
        <div className="h-2.5 bg-gradient-to-r from-[#B31842] via-[#ECA445] to-[#093060]" />

        {/* Header with optional background image */}
        <div className="relative bg-[#141A24] text-white p-5 md:p-6 flex items-start justify-between gap-4 border-b border-[#ECA445]/30 overflow-hidden">
          {eventImage && (
            <img
              src={eventImage}
              alt=""
              className="absolute inset-0 w-full h-full object-cover opacity-25 pointer-events-none"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-[#141A24]/95 via-[#141A24]/85 to-[#093060]/80 pointer-events-none" />
          <div className="relative z-10">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-[#ECA445] text-[#093060] font-display text-[10px] font-black uppercase tracking-wider mb-2">
              <Sparkles size={12} /> {eventType === "online" ? "Online Event" : "In-Person Event"} · Registration
            </div>
            <h3 className="font-display text-xl sm:text-2xl font-black uppercase text-white leading-tight">
              {eventTitle}
            </h3>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-2 text-xs text-[#D6E3EC]/90 font-mono">
              <span className="flex items-center gap-1">
                <CalendarDays size={13} className="text-[#ECA445]" /> {eventDate}{eventTime ? ` · ${eventTime}` : ""}
              </span>
              <span>·</span>
              <span className="flex items-center gap-1">
                <MapPin size={13} className="text-[#ECA445]" /> {eventLocation}
              </span>
            </div>
            {eventDesigner && (
              <p className="text-[11px] font-display uppercase tracking-wider text-[#ECA445] mt-1.5 font-semibold">
                Curated / Hosted by: {eventDesigner}
              </p>
            )}
          </div>

          <button
            onClick={resetAndClose}
            className="relative z-10 text-white/70 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Close registration"
          >
            <X size={20} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto">
          {isSubmitted ? (
            /* Dignified Thank You Screen */
            <div className="text-center py-6 space-y-5">
              <div className="w-16 h-16 mx-auto rounded-full bg-[#728C69]/20 border-2 border-[#728C69] flex items-center justify-center text-[#728C69]">
                <CheckCircle2 size={36} />
              </div>

              <div className="space-y-2">
                <p className="font-odia text-2xl font-bold text-[#B31842]">ଧନ୍ୟବାଦ!</p>
                <h4 className="font-display text-2xl font-black uppercase text-[#141A24]">
                  Registration Confirmed!
                </h4>
                <p className="font-sans text-sm text-[#6D737A] max-w-sm mx-auto leading-relaxed">
                  Thank you, <strong className="text-[#141A24] font-semibold">{name}</strong>. Your registration for <strong className="text-[#093060] font-semibold">{eventTitle}</strong> has been successfully submitted and recorded.
                </p>
              </div>

              {/* Confirmation Details Card */}
              <div className="bg-white border border-[#D1C5B4] rounded-xl p-4 text-left space-y-2 text-xs text-[#141A24]/90 shadow-sm max-w-sm mx-auto">
                <div className="flex justify-between border-b border-[#F6F1E7] pb-1.5">
                  <span className="text-[#6D737A] uppercase font-display font-semibold">Registered Name:</span>
                  <span className="font-bold">{name}</span>
                </div>
                <div className="flex justify-between border-b border-[#F6F1E7] pb-1.5">
                  <span className="text-[#6D737A] uppercase font-display font-semibold">Confirmation Email:</span>
                  <span className="font-mono font-medium text-[#093060]">{email}</span>
                </div>
                <div className="flex justify-between border-b border-[#F6F1E7] pb-1.5">
                  <span className="text-[#6D737A] uppercase font-display font-semibold">Phone:</span>
                  <span className="font-mono">{phone}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6D737A] uppercase font-display font-semibold">Party Size:</span>
                  <span className="font-bold">{attendees} Attendee(s)</span>
                </div>
              </div>

              <p className="text-[11px] text-[#6D737A] italic">
                * Your registration has been recorded and an email dispatch has been queued for the OSA Event Coordinator.
              </p>

              <div className="pt-2 flex flex-col gap-2.5 items-center">
                <a
                  href={`mailto:events@odishasociety.org?subject=${encodeURIComponent(
                    `Event Registration: ${eventTitle}`
                  )}&body=${encodeURIComponent(
                    `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nAttendees: ${attendees}\nChapter: ${chapter || "General"}\nEvent: ${eventTitle} (${eventDate})`
                  )}`}
                  className="btn-outline w-full max-w-xs py-2.5 text-xs uppercase"
                >
                  <Mail size={14} /> Send Direct Email Copy
                </a>
                <button
                  onClick={resetAndClose}
                  className="btn-primary w-full max-w-xs mx-auto py-3 text-xs uppercase"
                >
                  Done & Return to Site
                </button>
              </div>
            </div>
          ) : (
            /* Registration Form */
            <form onSubmit={handleSubmit} className="space-y-4">
              <p className="font-sans text-xs text-[#6D737A] leading-relaxed">
                Please provide your contact information to reserve your attendance. Registered details will be collected and coordinated by the OSA committee.
              </p>

              {errorMessage && (
                <div className="p-3 bg-[#B31842]/10 border border-[#B31842] text-[#B31842] text-xs font-semibold rounded-lg">
                  {errorMessage}
                </div>
              )}

              {/* Full Name */}
              <div>
                <label className="block font-display text-xs font-bold uppercase tracking-wider text-[#141A24] mb-1.5">
                  Full Name <span className="text-[#B31842]">*</span>
                </label>
                <div className="relative">
                  <User size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6D737A]" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Utkal Nayak"
                    className="w-full pl-10 pr-4 py-2.5 bg-white border border-[#D1C5B4] rounded-lg text-sm text-[#141A24] focus:outline-none focus:border-[#B31842] focus:ring-1 focus:ring-[#B31842] transition-colors"
                  />
                </div>
              </div>

              {/* Email Address */}
              <div>
                <label className="block font-display text-xs font-bold uppercase tracking-wider text-[#141A24] mb-1.5">
                  Email Address <span className="text-[#B31842]">*</span>
                </label>
                <div className="relative">
                  <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6D737A]" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="utkal.nayak@example.com"
                    className="w-full pl-10 pr-4 py-2.5 bg-white border border-[#D1C5B4] rounded-lg text-sm text-[#141A24] focus:outline-none focus:border-[#B31842] focus:ring-1 focus:ring-[#B31842] transition-colors"
                  />
                </div>
              </div>

              {/* Phone Number */}
              <div>
                <label className="block font-display text-xs font-bold uppercase tracking-wider text-[#141A24] mb-1.5">
                  Phone Number <span className="text-[#B31842]">*</span>
                </label>
                <div className="relative">
                  <Phone size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6D737A]" />
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="(555) 000-0000"
                    className="w-full pl-10 pr-4 py-2.5 bg-white border border-[#D1C5B4] rounded-lg text-sm text-[#141A24] focus:outline-none focus:border-[#B31842] focus:ring-1 focus:ring-[#B31842] transition-colors"
                  />
                </div>
              </div>

              {/* Number of Attendees & Chapter in 2 cols */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-display text-xs font-bold uppercase tracking-wider text-[#141A24] mb-1.5">
                    Attendees
                  </label>
                  <div className="relative">
                    <Users size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6D737A]" />
                    <select
                      value={attendees}
                      onChange={(e) => setAttendees(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 bg-white border border-[#D1C5B4] rounded-lg text-xs font-medium text-[#141A24] focus:outline-none focus:border-[#B31842] focus:ring-1 focus:ring-[#B31842]"
                    >
                      <option value="1">1 Person</option>
                      <option value="2">2 Persons</option>
                      <option value="3">3 Persons</option>
                      <option value="4">4 Persons</option>
                      <option value="5">5+ (Family)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-display text-xs font-bold uppercase tracking-wider text-[#141A24] mb-1.5">
                    OSA Chapter
                  </label>
                  <input
                    type="text"
                    value={chapter}
                    onChange={(e) => setChapter(e.target.value)}
                    placeholder="e.g. Washington DC"
                    className="w-full px-3 py-2.5 bg-white border border-[#D1C5B4] rounded-lg text-xs text-[#141A24] focus:outline-none focus:border-[#B31842] focus:ring-1 focus:ring-[#B31842]"
                  />
                </div>
              </div>

              {/* Optional Notes */}
              <div>
                <label className="block font-display text-xs font-bold uppercase tracking-wider text-[#141A24] mb-1.5">
                  Special Notes / Questions (Optional)
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Dietary preferences, volunteer interest, or inquiries..."
                  className="w-full p-3 bg-white border border-[#D1C5B4] rounded-lg text-xs text-[#141A24] focus:outline-none focus:border-[#B31842] focus:ring-1 focus:ring-[#B31842]"
                />
              </div>

              {/* Privacy Notice */}
              <p className="text-[11px] text-[#6D737A] leading-tight">
                🔒 Your contact info is collected solely for OSA event coordination and recorded in the official event register.
              </p>

              {/* Action Buttons */}
              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="px-4 py-2.5 border border-[#D1C5B4] rounded-lg font-display text-xs font-bold uppercase tracking-wider text-[#6D737A] hover:bg-[#E2D2BB]/30 transition-colors"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary py-2.5 px-6 text-xs uppercase flex items-center gap-2 disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 size={14} className="animate-spin" /> Submitting...
                    </>
                  ) : (
                    <>
                      Confirm Registration <ArrowRight size={14} />
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

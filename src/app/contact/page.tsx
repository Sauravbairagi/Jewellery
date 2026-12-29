// src/app/contact/page.tsx
"use client";

import Link from "next/link";
import { useState } from "react";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import { appointmentsApi, enquiriesApi } from "@/lib/api/services";
import { saveEnquiryToHistory } from "@/components/profile/EnquiriesSection";
import { ApiError } from "@/lib/api/client";
import { useStore } from "@/lib/store";
import type { ApiEnquiry } from "@/lib/api/types";

export default function ContactPage() {
  const { isAuthenticated, profile } = useStore();

  // Enquiry form
  const [name, setName] = useState(profile.fullName);
  const [email, setEmail] = useState(profile.email);
  const [phone, setPhone] = useState(profile.phone);
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [enqBusy, setEnqBusy] = useState(false);
  const [enqResult, setEnqResult] = useState<ApiEnquiry | null>(null);
  const [enqError, setEnqError] = useState("");

  // Track enquiry
  const [trackTicket, setTrackTicket] = useState("");
  const [trackEmail, setTrackEmail] = useState(profile.email);
  const [tracked, setTracked] = useState<ApiEnquiry | null>(null);
  const [trackError, setTrackError] = useState("");

  // Appointment form
  const [apptType, setApptType] = useState<"virtual_consultation" | "in_store">(
    "virtual_consultation"
  );
  const [apptDate, setApptDate] = useState("");
  const [apptSlot, setApptSlot] = useState("11:00 AM - 12:00 PM");
  const [apptLocation, setApptLocation] = useState("Virtual Video Call");
  const [apptNotes, setApptNotes] = useState("");
  const [apptBusy, setApptBusy] = useState(false);
  const [apptMsg, setApptMsg] = useState("");
  const [apptError, setApptError] = useState("");

  const submitEnquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    setEnqBusy(true);
    setEnqError("");
    setEnqResult(null);
    try {
      const res = await enquiriesApi.create({
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim() || undefined,
        subject: subject.trim(),
        message: message.trim(),
      });
      setEnqResult(res.enquiry);
      if (res.enquiry) saveEnquiryToHistory(res.enquiry);
      setSubject("");
      setMessage("");
    } catch (err) {
      setEnqError(err instanceof ApiError ? err.message : "Could not submit enquiry.");
    } finally {
      setEnqBusy(false);
    }
  };

  const handleTrack = async (e: React.FormEvent) => {
    e.preventDefault();
    setTrackError("");
    setTracked(null);
    try {
      const res = await enquiriesApi.track(trackTicket.trim(), trackEmail.trim());
      setTracked(res.enquiry);
      if (res.enquiry) saveEnquiryToHistory(res.enquiry);
    } catch (err) {
      setTrackError(err instanceof ApiError ? err.message : "Ticket not found.");
    }
  };

  const submitAppointment = async (e: React.FormEvent) => {
    e.preventDefault();
    setApptBusy(true);
    setApptMsg("");
    setApptError("");
    try {
      await appointmentsApi.create({
        type: apptType,
        preferredDate: apptDate,
        timeSlot: apptSlot,
        storeLocation: apptLocation,
        notes: apptNotes.trim() || undefined,
      });
      setApptMsg("Appointment booked! View or manage it inside your Profile.");
      setApptNotes("");
    } catch (err) {
      setApptError(
        err instanceof ApiError ? err.message : "Could not book appointment."
      );
    } finally {
      setApptBusy(false);
    }
  };

  return (
    <div className="container-luxury py-12">
      <nav className="mb-6 text-xs text-[#141414]/45">
        <Link href="/" className="hover:text-[#B89758]">Home</Link>
        <span className="mx-2">/</span>
        <span className="text-[#141414]/70">Concierge & Contact</span>
      </nav>

      <header className="mb-10 max-w-xl">
        <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#B89758]">
          Concierge Desk
        </p>
        <h1 className="heading-serif mt-2 text-4xl font-medium sm:text-5xl">
          Enquiries & Appointments
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#141414]/60">
          Reach our jewellery specialists for bespoke bridal styling, hallmark verification,
          or a private virtual consultation.
        </p>
      </header>

      <div className="grid gap-8 lg:grid-cols-2">
        {/* Public Enquiry Form */}
        <section className="rounded-3xl border border-[#141414]/10 bg-white p-6 sm:p-8">
          <h2 className="heading-serif text-2xl font-medium">Send an Enquiry</h2>
          <p className="mt-1 text-xs text-[#141414]/50">
            Open to all guests & members. You will receive a ticket number to track replies.
          </p>

          {enqResult && (
            <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs text-emerald-800">
              Enquiry submitted!{" "}
              {enqResult.ticketNumber && (
                <>
                  Ticket: <strong className="font-semibold">{enqResult.ticketNumber}</strong>
                </>
              )}
            </div>
          )}
          {enqError && (
            <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700">
              {enqError}
            </div>
          )}

          <form onSubmit={submitEnquiry} className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-[#141414]/60">
                Name *
              </label>
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="h-11 w-full rounded-xl border border-[#141414]/15 bg-[#FAF8F5] px-4 text-sm outline-none focus:border-[#B89758]"
              />
            </div>
            <div>
              <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-[#141414]/60">
                Email *
              </label>
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-11 w-full rounded-xl border border-[#141414]/15 bg-[#FAF8F5] px-4 text-sm outline-none focus:border-[#B89758]"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-[#141414]/60">
                Phone (Optional)
              </label>
              <input
                type="tel"
                inputMode="numeric"
                maxLength={10}
                pattern="[0-9]{10}"
                title="Enter a 10-digit mobile number"
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                placeholder="9876543210"
                className="h-11 w-full rounded-xl border border-[#141414]/15 bg-[#FAF8F5] px-4 text-sm outline-none focus:border-[#B89758]"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-[#141414]/60">
                Subject *
              </label>
              <input
                required
                maxLength={200}
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Product enquiry, bridal sizing…"
                className="h-11 w-full rounded-xl border border-[#141414]/15 bg-[#FAF8F5] px-4 text-sm outline-none focus:border-[#B89758]"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-[#141414]/60">
                Message *
              </label>
              <textarea
                required
                rows={3}
                maxLength={2000}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us how we can assist you…"
                className="w-full rounded-xl border border-[#141414]/15 bg-[#FAF8F5] px-4 py-2.5 text-sm outline-none focus:border-[#B89758]"
              />
            </div>
            <div className="sm:col-span-2">
              <Button type="submit" variant="primary" size="md" disabled={enqBusy}>
                {enqBusy ? "Sending…" : "Submit Enquiry"}
              </Button>
            </div>
          </form>

          {/* Track Enquiry */}
          <div className="mt-8 border-t border-[#141414]/10 pt-6">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B89758]">
              Track an Enquiry
            </h3>
            <form onSubmit={handleTrack} className="mt-3 flex flex-col gap-2 sm:flex-row">
              <input
                required
                value={trackTicket}
                onChange={(e) => setTrackTicket(e.target.value)}
                placeholder="Ticket number"
                className="h-10 flex-1 rounded-full border border-[#141414]/15 bg-[#FAF8F5] px-4 text-xs outline-none focus:border-[#B89758]"
              />
              <input
                required
                type="email"
                value={trackEmail}
                onChange={(e) => setTrackEmail(e.target.value)}
                placeholder="Your email"
                className="h-10 flex-1 rounded-full border border-[#141414]/15 bg-[#FAF8F5] px-4 text-xs outline-none focus:border-[#B89758]"
              />
              <Button type="submit" variant="outline" size="sm">
                Track
              </Button>
            </form>
            {trackError && <p className="mt-2 text-xs text-red-600">{trackError}</p>}
            {tracked && (
              <div className="mt-3 rounded-xl bg-[#FAF8F5] p-4 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-[#141414]">{tracked.subject}</span>
                  {tracked.status && <Badge tone="gold">{tracked.status}</Badge>}
                </div>
                <p className="mt-1.5 text-[#141414]/70">{tracked.message}</p>
                {tracked.adminResponse && (
                  <p className="mt-2 border-t border-[#141414]/10 pt-2 text-[#B89758]">
                    Reply: {tracked.adminResponse}
                  </p>
                )}
              </div>
            )}
          </div>
        </section>

        {/* Virtual / Store Appointment Booking */}
        <section className="rounded-3xl border border-[#141414]/10 bg-white p-6 sm:p-8">
          <h2 className="heading-serif text-2xl font-medium">Book an Appointment</h2>
          <p className="mt-1 text-xs text-[#141414]/50">
            Private consultation with an Aurelia specialist (video or boutique).
          </p>

          {!isAuthenticated ? (
            <div className="mt-6 rounded-2xl bg-[#FAF8F5] p-6 text-center">
              <p className="text-sm text-[#141414]/75">
                Please sign in to schedule and manage your appointments.
              </p>
              <Link href="/auth?next=/contact" className="mt-4 inline-block">
                <Button variant="gold" size="sm">
                  Sign In to Book
                </Button>
              </Link>
            </div>
          ) : (
            <form onSubmit={submitAppointment} className="mt-5 space-y-4">
              {apptMsg && (
                <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-medium text-emerald-800">
                  {apptMsg}
                </div>
              )}
              {apptError && (
                <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700">
                  {apptError}
                </div>
              )}
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-[#141414]/60">
                    Consultation Type
                  </label>
                  <select
                    value={apptType}
                    onChange={(e) =>
                      setApptType(e.target.value as "virtual_consultation" | "in_store")
                    }
                    className="h-11 w-full rounded-xl border border-[#141414]/15 bg-[#FAF8F5] px-4 text-sm outline-none focus:border-[#B89758]"
                  >
                    <option value="virtual_consultation">Virtual Consultation</option>
                    <option value="in_store">In-Store Boutique Visit</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-[#141414]/60">
                    Preferred Date *
                  </label>
                  <input
                    required
                    type="date"
                    value={apptDate}
                    onChange={(e) => setApptDate(e.target.value)}
                    className="h-11 w-full rounded-xl border border-[#141414]/15 bg-[#FAF8F5] px-4 text-sm outline-none focus:border-[#B89758]"
                  />
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-[#141414]/60">
                    Time Slot
                  </label>
                  <select
                    value={apptSlot}
                    onChange={(e) => setApptSlot(e.target.value)}
                    className="h-11 w-full rounded-xl border border-[#141414]/15 bg-[#FAF8F5] px-4 text-sm outline-none focus:border-[#B89758]"
                  >
                    <option>10:00 AM - 11:00 AM</option>
                    <option>11:00 AM - 12:00 PM</option>
                    <option>02:00 PM - 03:00 PM</option>
                    <option>04:00 PM - 05:00 PM</option>
                    <option>06:00 PM - 07:00 PM</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-[#141414]/60">
                    Location
                  </label>
                  <input
                    value={apptLocation}
                    onChange={(e) => setApptLocation(e.target.value)}
                    placeholder="Virtual Video Call / Store name"
                    className="h-11 w-full rounded-xl border border-[#141414]/15 bg-[#FAF8F5] px-4 text-sm outline-none focus:border-[#B89758]"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-[#141414]/60">
                  Notes (Optional)
                </label>
                <textarea
                  rows={3}
                  value={apptNotes}
                  onChange={(e) => setApptNotes(e.target.value)}
                  placeholder="Share pieces, metals, or wedding date preferences…"
                  className="w-full rounded-xl border border-[#141414]/15 bg-[#FAF8F5] px-4 py-2.5 text-sm outline-none focus:border-[#B89758]"
                />
              </div>
              <Button type="submit" variant="gold" size="md" disabled={apptBusy}>
                {apptBusy ? "Booking…" : "Book Appointment"}
              </Button>
            </form>
          )}
        </section>
      </div>
    </div>
  );
}

// src/components/profile/EnquiriesSection.tsx
"use client";

import { useCallback, useEffect, useState } from "react";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import { ApiError } from "@/lib/api/client";
import { enquiriesApi } from "@/lib/api/services";
import type { ApiEnquiry } from "@/lib/api/types";
import type { ApiUser } from "@/lib/api/types";
import type { UserProfile } from "@/types/jewellery";

export const ENQUIRIES_STORAGE_KEY = "aurelia.enquiries.v1";

export function saveEnquiryToHistory(entry: ApiEnquiry) {
  if (typeof window === "undefined") return;
  if (!entry.ticketNumber && !entry._id) return;
  try {
    const raw = window.localStorage.getItem(ENQUIRIES_STORAGE_KEY);
    const prev: ApiEnquiry[] = raw ? (JSON.parse(raw) as ApiEnquiry[]) : [];
    const key = entry.ticketNumber || entry._id;
    const next = [
      entry,
      ...prev.filter((item) => (item.ticketNumber || item._id) !== key),
    ].slice(0, 50);
    window.localStorage.setItem(ENQUIRIES_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota or private-mode errors
  }
}

function readEnquiryHistory(): ApiEnquiry[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(ENQUIRIES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as ApiEnquiry[]) : [];
  } catch {
    return [];
  }
}

function writeEnquiryHistory(list: ApiEnquiry[]) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(ENQUIRIES_STORAGE_KEY, JSON.stringify(list.slice(0, 50)));
  } catch {
    // Ignore storage errors
  }
}

function statusTone(status?: string): "gold" | "dark" | "light" {
  const s = (status || "").toLowerCase();
  if (s === "resolved" || s === "closed" || s === "replied") return "gold";
  if (s === "in_progress" || s === "pending") return "dark";
  return "light";
}

function formatDate(iso?: string) {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso.slice(0, 10);
  return d.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export default function EnquiriesSection({
  authUser,
  profile,
}: {
  authUser: ApiUser | null;
  profile: UserProfile;
}) {
  const defaultName = authUser?.name || profile.fullName || "";
  const defaultEmail = authUser?.email || profile.email || "";
  const defaultPhone = authUser?.phone || profile.phone || "";

  // Submit new enquiry form
  const [name, setName] = useState(defaultName);
  const [email, setEmail] = useState(defaultEmail);
  const [phone, setPhone] = useState(defaultPhone);
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitMsg, setSubmitMsg] = useState("");
  const [submitError, setSubmitError] = useState("");

  // Track by ticket form
  const [trackTicket, setTrackTicket] = useState("");
  const [trackEmail, setTrackEmail] = useState(defaultEmail);
  const [tracking, setTracking] = useState(false);
  const [trackError, setTrackError] = useState("");

  // Saved enquiries list
  const [enquiries, setEnquiries] = useState<ApiEnquiry[]>([]);
  const [refreshingKey, setRefreshingKey] = useState<string | null>(null);
  const [refreshingAll, setRefreshingAll] = useState(false);

  const upsertEnquiry = useCallback((entry: ApiEnquiry) => {
    setEnquiries((prev) => {
      const key = entry.ticketNumber || entry._id;
      const next = [
        entry,
        ...prev.filter((item) => (item.ticketNumber || item._id) !== key),
      ];
      writeEnquiryHistory(next);
      return next;
    });
  }, []);

  // Load saved history asynchronously & refresh live statuses from backend
  useEffect(() => {
    let active = true;
    const saved = readEnquiryHistory();
    Promise.resolve().then(() => {
      if (active) setEnquiries(saved);
    });

    const trackable = saved.filter((item) => item.ticketNumber && item.email);
    if (trackable.length === 0) {
      return () => {
        active = false;
      };
    }

    Promise.allSettled(
      trackable.map((item) =>
        enquiriesApi.track(item.ticketNumber!, item.email).then((res) => res.enquiry)
      )
    ).then((results) => {
      if (!active) return;
      const updatedMap = new Map<string, ApiEnquiry>();
      results.forEach((r) => {
        if (r.status === "fulfilled" && r.value?.ticketNumber) {
          updatedMap.set(r.value.ticketNumber, r.value);
        }
      });
      if (updatedMap.size === 0) return;
      const merged = saved.map((item) =>
        item.ticketNumber && updatedMap.has(item.ticketNumber)
          ? { ...item, ...updatedMap.get(item.ticketNumber)! }
          : item
      );
      writeEnquiryHistory(merged);
      setEnquiries(merged);
    });

    return () => {
      active = false;
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitMsg("");
    setSubmitError("");
    try {
      const res = await enquiriesApi.create({
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim() || undefined,
        subject: subject.trim(),
        message: message.trim(),
      });
      const created: ApiEnquiry = res.enquiry || {
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim() || undefined,
        subject: subject.trim(),
        message: message.trim(),
        status: "open",
        createdAt: new Date().toISOString(),
      };
      upsertEnquiry(created);
      setSubmitMsg(
        created.ticketNumber
          ? `Enquiry submitted! Ticket ID: ${created.ticketNumber}`
          : "Enquiry submitted successfully."
      );
      setSubject("");
      setMessage("");
    } catch (err) {
      setSubmitError(err instanceof ApiError ? err.message : "Could not submit enquiry.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleTrack = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackTicket.trim() || !trackEmail.trim()) return;
    setTracking(true);
    setTrackError("");
    setSubmitMsg("");
    try {
      const res = await enquiriesApi.track(trackTicket.trim(), trackEmail.trim());
      if (res.enquiry) {
        upsertEnquiry(res.enquiry);
        setSubmitMsg(`Loaded enquiry ${res.enquiry.ticketNumber || trackTicket.trim()}.`);
        setTrackTicket("");
      } else {
        setTrackError("Enquiry not found for that ticket number and email.");
      }
    } catch (err) {
      setTrackError(
        err instanceof ApiError
          ? err.message
          : "Ticket not found. Please check ticket number and email."
      );
    } finally {
      setTracking(false);
    }
  };

  const refreshOne = async (item: ApiEnquiry) => {
    if (!item.ticketNumber || !item.email) return;
    const key = item.ticketNumber;
    setRefreshingKey(key);
    setTrackError("");
    try {
      const res = await enquiriesApi.track(item.ticketNumber, item.email);
      if (res.enquiry) {
        setEnquiries((prev) => {
          const next = prev.map((e) =>
            e.ticketNumber === item.ticketNumber ? { ...e, ...res.enquiry } : e
          );
          writeEnquiryHistory(next);
          return next;
        });
      }
    } catch (err) {
      setTrackError(
        err instanceof ApiError ? err.message : "Could not refresh enquiry status."
      );
    } finally {
      setRefreshingKey(null);
    }
  };

  const refreshAll = async () => {
    const trackable = enquiries.filter((item) => item.ticketNumber && item.email);
    if (trackable.length === 0) return;
    setRefreshingAll(true);
    setTrackError("");
    try {
      const results = await Promise.allSettled(
        trackable.map((item) =>
          enquiriesApi.track(item.ticketNumber!, item.email).then((res) => res.enquiry)
        )
      );
      const updatedMap = new Map<string, ApiEnquiry>();
      results.forEach((r) => {
        if (r.status === "fulfilled" && r.value?.ticketNumber) {
          updatedMap.set(r.value.ticketNumber, r.value);
        }
      });
      if (updatedMap.size > 0) {
        setEnquiries((prev) => {
          const next = prev.map((item) =>
            item.ticketNumber && updatedMap.has(item.ticketNumber)
              ? { ...item, ...updatedMap.get(item.ticketNumber)! }
              : item
          );
          writeEnquiryHistory(next);
          return next;
        });
      }
    } finally {
      setRefreshingAll(false);
    }
  };

  return (
    <section className="max-w-3xl space-y-6">
      <div>
        <h2 className="heading-serif text-2xl font-medium">Enquiries</h2>
        <p className="mt-1 text-xs text-[#141414]/55">
          Submit a product, customisation, or bridal enquiry and track admin responses here.
        </p>
      </div>

      {submitMsg && (
        <div className="rounded-xl border border-[#B89758]/40 bg-[#B89758]/10 px-4 py-3 text-xs font-medium text-[#141414]">
          {submitMsg}
        </div>
      )}
      {submitError && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700">
          {submitError}
        </div>
      )}

      {/* New Enquiry Form */}
      <form
        onSubmit={handleSubmit}
        className="grid gap-4 rounded-3xl border border-[#141414]/10 bg-white p-6 sm:grid-cols-2"
      >
        <div className="sm:col-span-2">
          <h3 className="text-sm font-semibold text-[#141414]">New Enquiry Request</h3>
        </div>
        <input
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your full name"
          className="h-11 rounded-xl border border-[#141414]/15 bg-[#FAF8F5] px-4 text-sm outline-none focus:border-[#B89758]"
        />
        <input
          required
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email address"
          className="h-11 rounded-xl border border-[#141414]/15 bg-[#FAF8F5] px-4 text-sm outline-none focus:border-[#B89758]"
        />
        <input
          type="tel"
          inputMode="numeric"
          maxLength={10}
          pattern="[0-9]{10}"
          title="Enter a 10-digit mobile number"
          value={phone}
          onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
          placeholder="Phone number (optional)"
          className="h-11 rounded-xl border border-[#141414]/15 bg-[#FAF8F5] px-4 text-sm outline-none focus:border-[#B89758]"
        />
        <input
          required
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="Subject (e.g. Custom bridal necklace)"
          className="h-11 rounded-xl border border-[#141414]/15 bg-[#FAF8F5] px-4 text-sm outline-none focus:border-[#B89758]"
        />
        <textarea
          required
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Write your enquiry details…"
          className="rounded-xl border border-[#141414]/15 bg-[#FAF8F5] px-4 py-2.5 text-sm outline-none focus:border-[#B89758] sm:col-span-2"
        />
        <div className="sm:col-span-2">
          <Button type="submit" variant="primary" size="sm" disabled={submitting}>
            {submitting ? "Submitting…" : "Send Enquiry"}
          </Button>
        </div>
      </form>

      {/* Track Existing Enquiry by Ticket */}
      <form
        onSubmit={handleTrack}
        className="rounded-3xl border border-[#141414]/10 bg-white p-5"
      >
        <h3 className="text-sm font-semibold text-[#141414]">
          Track an Earlier Enquiry
        </h3>
        <p className="mt-0.5 text-xs text-[#141414]/50">
          Have a ticket number from Contact Us or another device? Fetch its latest status.
        </p>
        <div className="mt-3 grid gap-3 sm:grid-cols-[1fr_1fr_auto]">
          <input
            required
            value={trackTicket}
            onChange={(e) => setTrackTicket(e.target.value)}
            placeholder="Ticket number (e.g. ENQ-...)"
            className="h-10 rounded-xl border border-[#141414]/15 bg-[#FAF8F5] px-3.5 text-sm outline-none focus:border-[#B89758]"
          />
          <input
            required
            type="email"
            value={trackEmail}
            onChange={(e) => setTrackEmail(e.target.value)}
            placeholder="Email used for enquiry"
            className="h-10 rounded-xl border border-[#141414]/15 bg-[#FAF8F5] px-3.5 text-sm outline-none focus:border-[#B89758]"
          />
          <Button type="submit" variant="outline" size="sm" disabled={tracking}>
            {tracking ? "Checking…" : "Track"}
          </Button>
        </div>
        {trackError && <p className="mt-2 text-xs text-red-600">{trackError}</p>}
      </form>

      {/* My Enquiries List */}
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-sm font-semibold text-[#141414]">
            Your Enquiries ({enquiries.length})
          </h3>
          {enquiries.some((e) => e.ticketNumber && e.email) && (
            <button
              type="button"
              onClick={() => void refreshAll()}
              disabled={refreshingAll}
              className="text-xs font-medium text-[#B89758] hover:underline disabled:opacity-50"
            >
              {refreshingAll ? "Refreshing…" : "Refresh all"}
            </button>
          )}
        </div>

        {enquiries.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-[#141414]/20 py-10 text-center">
            <p className="text-sm text-[#141414]/55">No enquiries submitted yet.</p>
            <p className="mt-1 text-xs text-[#141414]/40">
              Send a new enquiry above or track an existing ticket number.
            </p>
          </div>
        ) : (
          enquiries.map((enq, idx) => {
            const key = enq.ticketNumber || enq._id || `${enq.email}-${idx}`;
            return (
              <article
                key={key}
                className="rounded-2xl border border-[#141414]/10 bg-white p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h4 className="text-sm font-semibold text-[#141414]">{enq.subject}</h4>
                    <p className="mt-0.5 text-[11px] text-[#141414]/45">
                      {enq.ticketNumber ? `Ticket: ${enq.ticketNumber}` : "Submitted enquiry"}
                      {enq.createdAt ? ` · ${formatDate(enq.createdAt)}` : ""}
                    </p>
                  </div>
                  <Badge tone={statusTone(enq.status)}>
                    {(enq.status || "open").replace("_", " ")}
                  </Badge>
                </div>

                <p className="mt-2.5 text-xs leading-relaxed text-[#141414]/70">
                  {enq.message}
                </p>

                {enq.adminResponse && (
                  <div className="mt-3 rounded-xl border border-[#B89758]/30 bg-[#FAF8F5] px-3.5 py-2.5">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-[#B89758]">
                      Aurelia Response
                    </p>
                    <p className="mt-1 text-xs text-[#141414]/80">{enq.adminResponse}</p>
                  </div>
                )}

                {enq.ticketNumber && enq.email && (
                  <div className="mt-3 flex justify-end border-t border-[#141414]/8 pt-2.5">
                    <button
                      type="button"
                      onClick={() => void refreshOne(enq)}
                      disabled={refreshingKey === enq.ticketNumber}
                      className="text-xs font-medium text-[#B89758] hover:underline disabled:opacity-50"
                    >
                      {refreshingKey === enq.ticketNumber
                        ? "Checking…"
                        : "Refresh status"}
                    </button>
                  </div>
                )}
              </article>
            );
          })
        )}
      </div>
    </section>
  );
}

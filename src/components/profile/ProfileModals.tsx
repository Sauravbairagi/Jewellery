// src/components/profile/ProfileModals.tsx
"use client";

import Modal from "@/components/ui/Modal";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import { formatINR } from "@/lib/formatters";
import type { ApiSupportTicket } from "@/lib/api/types";
import type { Order } from "@/types/jewellery";

export function OrderReasonModal({
  open,
  mode,
  orderId,
  reason,
  busy,
  onReasonChange,
  onClose,
  onSubmit,
}: {
  open: boolean;
  mode: "cancel" | "return" | "exchange";
  orderId: string;
  reason: string;
  busy: boolean;
  onReasonChange: (v: string) => void;
  onClose: () => void;
  onSubmit: (e: React.FormEvent) => void;
}) {
  const titleMap = {
    cancel: "Cancel Order",
    return: "Request Return",
    exchange: "Request Exchange",
  };
  const descMap = {
    cancel: "Tell us why you would like to cancel (optional).",
    return: "Returns are accepted within 15 days of delivery.",
    exchange: "Lifetime exchange available on delivered gold & diamond pieces.",
  };

  return (
    <Modal open={open} onClose={onClose} title={titleMap[mode]}>
      <form onSubmit={onSubmit} className="p-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#B89758]">
          Order {orderId}
        </p>
        <h3 className="heading-serif mt-1 text-2xl font-medium text-[#141414]">
          {titleMap[mode]}
        </h3>
        <p className="mt-1 text-xs text-[#141414]/55">{descMap[mode]}</p>

        <textarea
          required={mode !== "cancel"}
          maxLength={500}
          rows={4}
          value={reason}
          onChange={(e) => onReasonChange(e.target.value)}
          placeholder="Please enter your reason…"
          className="mt-4 w-full rounded-xl border border-[#141414]/15 bg-white px-4 py-3 text-sm outline-none focus:border-[#B89758]"
        />
        <p className="mt-1 text-right text-[10px] text-[#141414]/40">
          {reason.length} / 500
        </p>

        <div className="mt-5 flex justify-end gap-2.5">
          <Button type="button" variant="ghost" size="sm" onClick={onClose}>
            Close
          </Button>
          <Button type="submit" variant="primary" size="sm" disabled={busy}>
            {busy ? "Submitting…" : "Submit Request"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}

export function TrackingModal({
  open,
  order,
  trackingData,
  onClose,
}: {
  open: boolean;
  order: Order | null;
  trackingData: Record<string, unknown> | null;
  onClose: () => void;
}) {
  if (!order) return null;
  const tracking = (trackingData?.tracking as Record<string, unknown>) || trackingData || {};
  const history = Array.isArray(trackingData?.statusHistory)
    ? (trackingData.statusHistory as Array<{ status?: string; note?: string; timestamp?: string }>)
    : Array.isArray(tracking.history)
    ? (tracking.history as Array<{ status?: string; note?: string; timestamp?: string }>)
    : [];

  const carrier = (tracking.carrier as string) || order.carrier;
  const trackingNumber = (tracking.trackingNumber as string) || order.trackingNumber;
  const url = (tracking.url as string) || order.trackingUrl;
  const currentStatus = (trackingData?.status as string) || order.status;

  return (
    <Modal open={open} onClose={onClose} title="Order Tracking">
      <div className="p-6">
        <div className="flex items-start justify-between gap-4 border-b border-[#141414]/10 pb-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#B89758]">
              Shipment Tracking
            </p>
            <h3 className="heading-serif mt-1 text-2xl font-medium text-[#141414]">
              Order {order.id}
            </h3>
          </div>
          <Badge tone="gold">{currentStatus}</Badge>
        </div>

        <dl className="mt-4 grid gap-3 rounded-2xl bg-white p-4 text-xs sm:grid-cols-2">
          <div>
            <dt className="text-[#141414]/45">Courier Partner</dt>
            <dd className="mt-0.5 font-semibold text-[#141414]">
              {carrier || "Insured Aurelia Courier"}
            </dd>
          </div>
          <div>
            <dt className="text-[#141414]/45">Tracking Number</dt>
            <dd className="mt-0.5 font-semibold text-[#141414]">
              {trackingNumber || "Assigned upon dispatch"}
            </dd>
          </div>
        </dl>

        {history.length > 0 ? (
          <ol className="mt-5 space-y-3 border-l-2 border-[#B89758]/35 pl-4">
            {history.map((step, i) => (
              <li key={i} className="relative">
                <span className="absolute -left-[21px] top-1 h-2.5 w-2.5 rounded-full bg-[#B89758]" />
                <p className="text-xs font-semibold capitalize text-[#141414]">
                  {step.status || "Update"}
                </p>
                {step.note && (
                  <p className="text-[11px] text-[#141414]/65">{step.note}</p>
                )}
                {step.timestamp && (
                  <p className="text-[10px] text-[#141414]/40">
                    {new Date(step.timestamp).toLocaleString("en-IN")}
                  </p>
                )}
              </li>
            ))}
          </ol>
        ) : (
          <p className="mt-5 text-xs text-[#141414]/55">
            Live courier scan updates will appear here once dispatched.
          </p>
        )}

        <div className="mt-6 flex items-center justify-end gap-3">
          {url && (
            <a href={url} target="_blank" rel="noreferrer">
              <Button variant="gold" size="sm">
                Open Courier Link →
              </Button>
            </a>
          )}
          <Button variant="outline" size="sm" onClick={onClose}>
            Close
          </Button>
        </div>
      </div>
    </Modal>
  );
}

export function InvoiceModal({
  open,
  order,
  invoiceData,
  onClose,
}: {
  open: boolean;
  order: Order | null;
  invoiceData: Record<string, unknown> | null;
  onClose: () => void;
}) {
  if (!order) return null;
  const invNumber = (invoiceData?.invoiceNumber as string) || `INV-${order.id}`;
  const issuedAt = (invoiceData?.issuedAt as string) || order.placedAt;
  const gstVal = (invoiceData?.gst as number) ?? Math.round((order.total * 3) / 103);

  return (
    <Modal open={open} onClose={onClose} title="Tax Invoice">
      <div className="p-6">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#141414]/15 pb-4">
          <div>
            <p className="heading-serif text-2xl font-semibold tracking-[0.12em] text-[#141414]">
              AURELIA
            </p>
            <p className="text-[11px] text-[#141414]/55">
              Aurelia Jewels Pvt. Ltd. · GSTIN 27AAACA1234A1Z5
            </p>
          </div>
          <div className="text-right text-xs">
            <p className="font-semibold text-[#141414]">{invNumber}</p>
            <p className="text-[#141414]/50">
              {new Date(issuedAt).toLocaleDateString("en-IN", {
                day: "numeric",
                month: "short",
                year: "numeric",
              })}
            </p>
          </div>
        </div>

        <div className="mt-4 rounded-xl bg-white p-3.5 text-xs">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-[#B89758]">
            Bill & Ship To
          </p>
          <p className="mt-1 text-[#141414]/80">{order.shippingAddress}</p>
        </div>

        <table className="mt-4 w-full text-left text-xs">
          <thead>
            <tr className="border-b border-[#141414]/10 text-[10px] uppercase tracking-wider text-[#141414]/50">
              <th className="py-2 pr-2">Item</th>
              <th className="py-2 pr-2 text-center">Qty</th>
              <th className="py-2 text-right">Amount</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#141414]/6">
            {order.items.map((item) => (
              <tr key={item.variantId}>
                <td className="py-2.5 pr-2">
                  <p className="font-medium text-[#141414]">{item.name}</p>
                  {item.variantLabel && (
                    <p className="text-[10px] text-[#141414]/50">{item.variantLabel}</p>
                  )}
                </td>
                <td className="py-2.5 pr-2 text-center">{item.quantity}</td>
                <td className="py-2.5 text-right font-medium">
                  {formatINR(item.unitPrice * item.quantity)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <dl className="mt-4 space-y-1.5 border-t border-[#141414]/10 pt-3 text-xs">
          <div className="flex justify-between">
            <dt className="text-[#141414]/55">Subtotal</dt>
            <dd>{formatINR(order.subtotal)}</dd>
          </div>
          {order.discount > 0 && (
            <div className="flex justify-between text-[#B89758]">
              <dt>Discount</dt>
              <dd>−{formatINR(order.discount)}</dd>
            </div>
          )}
          <div className="flex justify-between">
            <dt className="text-[#141414]/55">GST (3% included)</dt>
            <dd>{formatINR(gstVal)}</dd>
          </div>
          <div className="flex justify-between border-t border-[#141414]/10 pt-2 text-sm font-semibold">
            <dt>Grand Total</dt>
            <dd className="text-[#B89758]">{formatINR(order.total)}</dd>
          </div>
        </dl>

        <div className="mt-6 flex justify-end gap-2.5 print:hidden">
          <Button variant="gold" size="sm" onClick={() => window.print()}>
            Print / Save PDF
          </Button>
          <Button variant="outline" size="sm" onClick={onClose}>
            Close
          </Button>
        </div>
      </div>
    </Modal>
  );
}

export function SupportTicketModal({
  open,
  ticket,
  onClose,
}: {
  open: boolean;
  ticket: ApiSupportTicket | null;
  onClose: () => void;
}) {
  if (!ticket) return null;
  return (
    <Modal open={open} onClose={onClose} title="Support Ticket">
      <div className="p-6">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#141414]/10 pb-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#B89758]">
              {ticket.ticketNumber || `Ticket ${ticket._id.slice(-6)}`}
            </p>
            <h3 className="heading-serif mt-1 text-2xl font-medium text-[#141414]">
              {ticket.subject}
            </h3>
          </div>
          <div className="flex items-center gap-2">
            {ticket.priority && <Badge tone="light">{ticket.priority}</Badge>}
            <Badge tone="gold">{ticket.status || "open"}</Badge>
          </div>
        </div>

        <div className="mt-4 space-y-3 text-xs">
          <div className="flex flex-wrap gap-4 text-[#141414]/55">
            {ticket.category && (
              <span>
                Category:{" "}
                <strong className="capitalize text-[#141414]">
                  {ticket.category.replace("_", " ")}
                </strong>
              </span>
            )}
            {ticket.orderId && (
              <span>
                Order ID: <strong className="text-[#141414]">{ticket.orderId}</strong>
              </span>
            )}
            {ticket.createdAt && (
              <span>
                Created:{" "}
                <strong className="text-[#141414]">
                  {new Date(ticket.createdAt).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </strong>
              </span>
            )}
          </div>

          <div className="rounded-xl bg-white p-4">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-[#141414]/45">
              Description
            </p>
            <p className="mt-1.5 leading-relaxed text-[#141414]/80">
              {ticket.description}
            </p>
          </div>

          {ticket.adminNote && (
            <div className="rounded-xl border border-[#B89758]/30 bg-[#f7f2e8] p-4">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-[#B89758]">
                Concierge Response
              </p>
              <p className="mt-1.5 leading-relaxed text-[#141414]/85">
                {ticket.adminNote}
              </p>
            </div>
          )}
        </div>

        <div className="mt-6 flex justify-end">
          <Button variant="outline" size="sm" onClick={onClose}>
            Close
          </Button>
        </div>
      </div>
    </Modal>
  );
}

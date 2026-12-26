// src/components/product/ProductReviews.tsx
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Button from "@/components/ui/Button";
import { reviewsApi } from "@/lib/api/services";
import { ApiError } from "@/lib/api/client";
import type { ApiReview } from "@/lib/api/types";
import { isMongoId, useStore } from "@/lib/store";

export default function ProductReviews({
  productId,
  initialRating,
  initialCount,
}: {
  productId: string;
  initialRating: number;
  initialCount: number;
}) {
  const { isAuthenticated, authUser, orders } = useStore();
  const [reviews, setReviews] = useState<ApiReview[]>([]);
  const [loading, setLoading] = useState(false);
  const [rating, setRating] = useState(5);
  const [title, setTitle] = useState("");
  const [comment, setComment] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);

  const canQueryBackend = isMongoId(productId);
  const hasDeliveredPurchase = orders.some(
    (o) =>
      o.status === "Delivered" &&
      o.items.some((item) => item.productId === productId)
  );
  const displayCount = reviews.length || initialCount;
  const displayRating =
    reviews.length > 0
      ? Number(
          (
            reviews.reduce((sum, r) => sum + (Number(r.rating) || 0), 0) /
            reviews.length
          ).toFixed(1)
        )
      : initialRating;

  useEffect(() => {
    if (!canQueryBackend) return;
    let active = true;
    Promise.resolve().then(() => {
      if (active) setLoading(true);
    });
    reviewsApi
      .listByProduct(productId, { page: 1, limit: 10 })
      .then((res) => {
        if (active) setReviews(res.reviews || []);
      })
      .catch(() => {
        // Backend offline — keep clean fallback
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [productId, canQueryBackend]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim()) return;
    if (!editingId && !hasDeliveredPurchase) {
      setError("Only verified buyers who have received this piece can post a review.");
      return;
    }
    setBusy(true);
    setError("");
    setNotice("");
    try {
      if (editingId) {
        const res = await reviewsApi.update(editingId, {
          rating,
          title: title.trim() || undefined,
          comment: comment.trim(),
        });
        setReviews((prev) =>
          prev.map((r) => (r._id === editingId ? res.review : r))
        );
        setNotice("Review updated.");
        setEditingId(null);
      } else {
        const res = await reviewsApi.create({
          productId,
          rating,
          title: title.trim() || undefined,
          comment: comment.trim(),
        });
        setReviews((prev) => [res.review, ...prev]);
        setNotice("Thank you for sharing your review.");
      }
      setTitle("");
      setComment("");
      setRating(5);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Could not save review.");
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await reviewsApi.remove(id);
      setReviews((prev) => prev.filter((r) => r._id !== id));
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Could not delete review.");
    }
  };

  return (
    <section className="mt-16 border-t border-[#141414]/10 pt-12" aria-label="Customer reviews">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#B89758]">
            Verified Voices
          </p>
          <h2 className="heading-serif mt-1.5 text-3xl font-medium">
            Customer Reviews
          </h2>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <span className="text-lg text-[#B89758]">★</span>
          <span className="font-semibold text-[#141414]">{displayRating}</span>
          <span className="text-[#141414]/45">
            ({displayCount} {displayCount === 1 ? "review" : "reviews"})
          </span>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Write a review */}
        <div className="rounded-2xl border border-[#141414]/10 bg-white p-6 lg:col-span-5">
          <h3 className="heading-serif text-xl font-medium">
            {editingId ? "Edit Your Review" : "Write a Review"}
          </h3>

          {!isAuthenticated ? (
            <div className="mt-4 rounded-xl bg-[#FAF8F5] p-5 text-center">
              <p className="text-xs text-[#141414]/65">
                Sign in with your verified Aurelia account to share a review.
              </p>
              <Link href="/auth" className="mt-3 inline-block">
                <Button variant="outline" size="sm">
                  Sign In
                </Button>
              </Link>
            </div>
          ) : !canQueryBackend ? (
            <p className="mt-3 text-xs text-[#141414]/55">
              Live review submission activates automatically once backend products are synced.
            </p>
          ) : !hasDeliveredPurchase && !editingId ? (
            <div className="mt-4 rounded-xl border border-[#141414]/10 bg-[#FAF8F5] p-5 text-center">
              <p className="text-xs leading-relaxed text-[#141414]/70">
                Only verified buyers who have purchased and received this piece can submit a review.
              </p>
              <Link href="/profile?tab=orders" className="mt-3 inline-block">
                <Button variant="outline" size="sm">
                  View My Orders
                </Button>
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
              {error && (
                <p className="rounded-xl bg-red-50 px-3 py-2 text-xs text-red-700">{error}</p>
              )}
              {notice && (
                <p className="rounded-xl bg-emerald-50 px-3 py-2 text-xs text-emerald-800">
                  {notice}
                </p>
              )}
              <div>
                <span className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-[#141414]/55">
                  Rating
                </span>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      aria-label={`Rate ${star} stars`}
                      className={`text-xl ${
                        star <= rating ? "text-[#B89758]" : "text-[#141414]/20"
                      }`}
                    >
                      ★
                    </button>
                  ))}
                </div>
              </div>
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Review headline (optional)"
                className="h-10 w-full rounded-xl border border-[#141414]/15 bg-[#FAF8F5] px-3.5 text-sm outline-none focus:border-[#B89758]"
              />
              <textarea
                required
                rows={3}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Share craftsmanship, comfort, and styling feedback…"
                className="w-full rounded-xl border border-[#141414]/15 bg-[#FAF8F5] px-3.5 py-2.5 text-sm outline-none focus:border-[#B89758]"
              />
              <div className="flex gap-2">
                <Button type="submit" variant="primary" size="sm" disabled={busy}>
                  {busy ? "Saving…" : editingId ? "Update" : "Post Review"}
                </Button>
                {editingId && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setEditingId(null);
                      setTitle("");
                      setComment("");
                    }}
                  >
                    Cancel
                  </Button>
                )}
              </div>
            </form>
          )}
        </div>

        {/* Review list */}
        <div className="space-y-4 lg:col-span-7">
          {loading ? (
            <p className="text-sm text-[#141414]/50">Loading reviews…</p>
          ) : reviews.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#141414]/15 bg-white/60 p-8 text-center">
              <p className="text-sm text-[#141414]/60">
                {canQueryBackend
                  ? "No customer reviews yet. Be the first to review this piece."
                  : "Reviews load live from the backend once connected."}
              </p>
            </div>
          ) : (
            reviews.map((r) => {
              const authorObj = typeof r.user === "object" ? r.user : null;
              const authorName = authorObj?.name || "Verified Customer";
              const isOwner = Boolean(
                authUser && authorObj?._id && authorObj._id === authUser._id
              );
              return (
                <article
                  key={r._id}
                  className="rounded-2xl border border-[#141414]/10 bg-white p-5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs tracking-wider text-[#B89758]">
                        {"★".repeat(r.rating)}
                        <span className="text-[#141414]/15">
                          {"★".repeat(Math.max(0, 5 - r.rating))}
                        </span>
                      </p>
                      {r.title && (
                        <h4 className="mt-1 text-sm font-semibold text-[#141414]">
                          {r.title}
                        </h4>
                      )}
                    </div>
                    {isOwner && (
                      <div className="flex gap-2 text-xs">
                        <button
                          type="button"
                          onClick={() => {
                            setEditingId(r._id);
                            setRating(r.rating);
                            setTitle(r.title || "");
                            setComment(r.comment);
                          }}
                          className="text-[#B89758] underline"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => void handleDelete(r._id)}
                          className="text-red-600 underline"
                        >
                          Delete
                        </button>
                      </div>
                    )}
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#141414]/75">
                    {r.comment}
                  </p>
                  <p className="mt-3 text-[11px] text-[#141414]/45">
                    {authorName}
                    {r.createdAt
                      ? ` · ${new Date(r.createdAt).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}`
                      : ""}
                  </p>
                </article>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
}

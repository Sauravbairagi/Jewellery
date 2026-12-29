// src/app/auth/page.tsx
"use client";

import Link from "next/link";
import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Button from "@/components/ui/Button";
import { useStore } from "@/lib/store";
import { authApi } from "@/lib/api/services";
import { ApiError, setAccessToken } from "@/lib/api/client";

type AuthMode = "login" | "register" | "forgot" | "reset";

function formatExpiry(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleString(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

function AuthContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get("next") || "/profile";
  const initialMode = (searchParams.get("mode") as AuthMode | null) || "login";

  const { login, register, isAuthenticated, authUser, logout } = useStore();

  const [mode, setMode] = useState<AuthMode>(
    ["login", "register", "forgot", "reset"].includes(initialMode)
      ? initialMode
      : "login"
  );
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [resetToken, setResetToken] = useState(searchParams.get("token") || "");
  const [resetExpiresAt, setResetExpiresAt] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Array<{ field: string; message: string }>>([]);
  const [notice, setNotice] = useState("");

  const resetMessages = () => {
    setError("");
    setFieldErrors([]);
    setNotice("");
  };

  const switchMode = (nextMode: AuthMode) => {
    resetMessages();
    if (nextMode !== "reset") {
      setResetExpiresAt(null);
      setConfirmPassword("");
    }
    if (nextMode === "login") {
      setResetToken("");
    }
    setMode(nextMode);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    resetMessages();
    setBusy(true);

    try {
      if (mode === "login") {
        await login(email.trim(), password);
        router.push(redirectTo);
      } else if (mode === "register") {
        await register({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim() || undefined,
          password,
        });
        router.push(redirectTo);
      } else if (mode === "forgot") {
        const data = await authApi.forgotPassword(email.trim());
        if (data?.resetToken) {
          setResetToken(data.resetToken);
          setResetExpiresAt(data.expiresAt || null);
          setPassword("");
          setConfirmPassword("");
          setMode("reset");
          setNotice(
            "Choose a new password below to complete your password reset."
          );
        } else {
          setResetExpiresAt(null);
          setNotice(
            "If an account exists for that email, password reset instructions have been sent."
          );
        }
      } else if (mode === "reset") {
        if (!resetToken.trim()) {
          setError("Reset session is missing or expired. Please request a new reset link.");
          return;
        }
        if (password !== confirmPassword) {
          setError("Passwords do not match.");
          return;
        }
        await authApi.resetPassword({ token: resetToken.trim(), password });
        // Backend invalidates old refresh tokens on reset; clear any stale local token.
        setAccessToken(null);
        setNotice(
          "Password reset successful. Previous sessions have been invalidated — please sign in with your new password."
        );
        setMode("login");
        setPassword("");
        setConfirmPassword("");
        setResetToken("");
        setResetExpiresAt(null);
      }
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message);
        setFieldErrors(err.errors || []);
      } else {
        setError("Something went wrong. Please try again.");
      }
    } finally {
      setBusy(false);
    }
  };

  if (isAuthenticated && authUser) {
    return (
      <div className="container-luxury py-16">
        <div className="mx-auto max-w-md rounded-3xl border border-[#141414]/10 bg-white p-8 text-center shadow-sm">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#B89758]">
            Signed In
          </p>
          <h1 className="heading-serif mt-2 text-3xl font-medium">
            Welcome, {authUser.name}
          </h1>
          <p className="mt-1 text-sm text-[#141414]/55">{authUser.email}</p>
          <div className="mt-7 flex flex-col gap-3">
            <Link href="/profile">
              <Button fullWidth variant="primary" size="md">
                Go to My Profile
              </Button>
            </Link>
            <Button
              fullWidth
              variant="outline"
              size="md"
              onClick={() => void logout(false)}
            >
              Sign Out
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container-luxury py-12 md:py-16">
      <div className="mx-auto max-w-md rounded-3xl border border-[#141414]/10 bg-white p-6 shadow-sm sm:p-8">
        <div className="text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#B89758]">
            Aurelia Privé
          </p>
          <h1 className="heading-serif mt-2 text-4xl font-medium text-[#141414]">
            {mode === "login"
              ? "Sign In"
              : mode === "register"
              ? "Create Account"
              : mode === "forgot"
              ? "Reset Password"
              : "Set New Password"}
          </h1>
          <p className="mt-2 text-xs text-[#141414]/55">
            {mode === "login"
              ? "Access your saved bag, wishlist, orders and appointments."
              : mode === "register"
              ? "Join Aurelia for seamless checkout, order tracking and concierge care."
              : mode === "forgot"
              ? "Enter your registered email to receive reset instructions."
              : "Choose a new strong password for your account."}
          </p>
        </div>

        {(mode === "login" || mode === "register") && (
          <div className="mt-6 grid grid-cols-2 rounded-full border border-[#141414]/10 bg-[#FAF8F5] p-1">
            {(["login", "register"] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => {
                  resetMessages();
                  setMode(m);
                }}
                className={`rounded-full py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                  mode === m
                    ? "bg-[#141414] text-[#FAF8F5]"
                    : "text-[#141414]/60 hover:text-[#141414]"
                }`}
              >
                {m === "login" ? "Sign In" : "Register"}
              </button>
            ))}
          </div>
        )}

        {error && (
          <div className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700">
            <p className="font-medium">{error}</p>
            {fieldErrors.length > 0 && (
              <ul className="mt-1.5 list-disc space-y-0.5 pl-4">
                {fieldErrors.map((fe) => (
                  <li key={`${fe.field}-${fe.message}`}>
                    {fe.field}: {fe.message}
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        {notice && (
          <div className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-medium text-emerald-800">
            <p>{notice}</p>
            {mode === "reset" && resetExpiresAt && (
              <p className="mt-1 font-normal text-emerald-700">
                Expires: {formatExpiry(resetExpiresAt)}
              </p>
            )}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {mode === "register" && (
            <>
              <div>
                <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-[#141414]/60">
                  Full Name *
                </label>
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Aurelia Customer"
                  className="h-11 w-full rounded-xl border border-[#141414]/15 bg-[#FAF8F5] px-4 text-sm outline-none focus:border-[#B89758]"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-[#141414]/60">
                  Phone Number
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
            </>
          )}

          {mode !== "reset" && (
            <div>
              <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-[#141414]/60">
                Email Address *
              </label>
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="customer@example.com"
                className="h-11 w-full rounded-xl border border-[#141414]/15 bg-[#FAF8F5] px-4 text-sm outline-none focus:border-[#B89758]"
              />
            </div>
          )}

          {mode !== "forgot" && (
            <div>
              <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-[#141414]/60">
                {mode === "reset" ? "New Password *" : "Password *"}
              </label>
              <input
                required
                type="password"
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="h-11 w-full rounded-xl border border-[#141414]/15 bg-[#FAF8F5] px-4 text-sm outline-none focus:border-[#B89758]"
              />
            </div>
          )}

          {mode === "reset" && (
            <div>
              <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-[#141414]/60">
                Confirm New Password *
              </label>
              <input
                required
                type="password"
                minLength={6}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter new password"
                className="h-11 w-full rounded-xl border border-[#141414]/15 bg-[#FAF8F5] px-4 text-sm outline-none focus:border-[#B89758]"
              />
            </div>
          )}

          {mode === "login" && (
            <div className="text-right">
              <button
                type="button"
                onClick={() => switchMode("forgot")}
                className="text-xs font-medium text-[#B89758] hover:underline"
              >
                Forgot password?
              </button>
            </div>
          )}

          <Button type="submit" fullWidth variant="primary" size="lg" disabled={busy}>
            {busy
              ? "Please wait…"
              : mode === "login"
              ? "Sign In"
              : mode === "register"
              ? "Create Account"
              : mode === "forgot"
              ? "Send Reset Link"
              : "Update Password"}
          </Button>
        </form>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-4 border-t border-[#141414]/8 pt-4 text-xs text-[#141414]/55">
          {mode === "forgot" && (
            <button
              type="button"
              onClick={() => switchMode("login")}
              className="hover:text-[#141414]"
            >
              Back to Sign In
            </button>
          )}
          {mode === "reset" && (
            <>
              <button
                type="button"
                onClick={() => switchMode("forgot")}
                className="text-[#B89758] hover:underline"
              >
                Request a new link
              </button>
              <button
                type="button"
                onClick={() => switchMode("login")}
                className="hover:text-[#141414]"
              >
                Back to Sign In
              </button>
            </>
          )}
          {(mode === "login" || mode === "register") && (
            <Link href="/" className="hover:text-[#B89758]">
              Continue browsing as guest →
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

export default function AuthPage() {
  return (
    <Suspense
      fallback={
        <div className="container-luxury py-16 text-center text-sm text-[#141414]/50">
          Loading…
        </div>
      }
    >
      <AuthContent />
    </Suspense>
  );
}

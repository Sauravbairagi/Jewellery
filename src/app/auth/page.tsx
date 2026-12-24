// src/app/auth/page.tsx
"use client";

import Link from "next/link";
import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Button from "@/components/ui/Button";
import { useStore } from "@/lib/store";
import { authApi } from "@/lib/api/services";
import { ApiError } from "@/lib/api/client";

type AuthMode = "login" | "register" | "forgot" | "reset";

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
  const [resetToken, setResetToken] = useState(searchParams.get("token") || "");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Array<{ field: string; message: string }>>([]);
  const [notice, setNotice] = useState("");

  const resetMessages = () => {
    setError("");
    setFieldErrors([]);
    setNotice("");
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
        await authApi.forgotPassword(email.trim());
        setNotice(
          "If an account exists for that email, password reset instructions have been sent."
        );
      } else if (mode === "reset") {
        await authApi.resetPassword({ token: resetToken.trim(), password });
        setNotice("Password reset successful. You can now sign in with your new password.");
        setMode("login");
        setPassword("");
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
              : "Paste your reset token and choose a new strong password."}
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
            {notice}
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
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+919876543210"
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

          {mode === "reset" && (
            <div>
              <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-[#141414]/60">
                Reset Token *
              </label>
              <input
                required
                value={resetToken}
                onChange={(e) => setResetToken(e.target.value)}
                placeholder="Paste token from email"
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

          {mode === "login" && (
            <div className="text-right">
              <button
                type="button"
                onClick={() => {
                  resetMessages();
                  setMode("forgot");
                }}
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
            <>
              <button
                type="button"
                onClick={() => {
                  resetMessages();
                  setMode("reset");
                }}
                className="text-[#B89758] hover:underline"
              >
                Have a reset token?
              </button>
              <button
                type="button"
                onClick={() => {
                  resetMessages();
                  setMode("login");
                }}
                className="hover:text-[#141414]"
              >
                Back to Sign In
              </button>
            </>
          )}
          {mode === "reset" && (
            <button
              type="button"
              onClick={() => {
                resetMessages();
                setMode("login");
              }}
              className="hover:text-[#141414]"
            >
              Back to Sign In
            </button>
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

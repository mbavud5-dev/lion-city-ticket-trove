import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";

import { A } from "@/components/site/common";
import { useSiteAuth } from "@/hooks/use-site-auth";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/login")({
  validateSearch: (search: Record<string, unknown>): { redirect?: string } => {
    const target = search["redirect"];
    return typeof target === "string" && target.startsWith("/") && !target.startsWith("//")
      ? { redirect: target }
      : {};
  },
  head: () => ({
    meta: [
      { title: "Sign In/Register | Ticketmaster SG" },
      { name: "description", content: "Sign in to your Ticketmaster SG account or create a new one." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: LoginPage,
});

type Mode = "signin" | "register" | "forgot";

function friendly(message: string): string {
  if (/invalid login credentials/i.test(message)) return "The email or password is not correct.";
  if (/email not confirmed/i.test(message)) return "Please confirm your email first. We sent you a link when you registered.";
  if (/password/i.test(message) && /(weak|short|least|pwned|leaked|known)/i.test(message)) {
    return "Please choose a stronger password: at least 8 characters and not one that is commonly used.";
  }
  if (/rate limit|too many/i.test(message)) return "Too many attempts. Please wait a moment and try again.";
  return message;
}

function LoginPage() {
  const { redirect } = Route.useSearch();
  const router = useRouter();
  const auth = useSiteAuth();
  const [mode, setMode] = useState<Mode>("signin");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    if (auth.user) router.history.replace(redirect ?? "/");
  }, [auth.user, redirect, router]);

  const switchMode = (next: Mode) => {
    setMode(next);
    setError("");
    setNotice("");
  };

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setError("");
    setNotice("");
    setBusy(true);
    try {
      if (mode === "signin") {
        const { error: failure } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
        if (failure) setError(friendly(failure.message));
        else router.history.push(redirect ?? "/");
      } else if (mode === "register") {
        const { data, error: failure } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            emailRedirectTo: window.location.origin,
            data: { first_name: firstName.trim(), last_name: lastName.trim() },
          },
        });
        if (failure) setError(friendly(failure.message));
        else if (data.user && data.user.identities?.length === 0) {
          setError("An account with this email already exists. Please sign in.");
        } else if (data.session) router.history.push(redirect ?? "/");
        else {
          setNotice("Thank you for registering. Check your email and click the link we sent to confirm your account, then sign in.");
          setMode("signin");
          setPassword("");
        }
      } else {
        const { error: failure } = await supabase.auth.resetPasswordForEmail(email.trim(), {
          redirectTo: `${window.location.origin}/reset-password`,
        });
        if (failure) setError(friendly(failure.message));
        else setNotice("If that email has an account, we have sent a link to reset the password.");
      }
    } finally {
      setBusy(false);
    }
  };

  const title = mode === "signin" ? "Sign In" : mode === "register" ? "Register" : "Reset your password";

  return (
    <section className="mainContent clearfix">
      <div className="container" id="content">
        <div className="row justify-content-center mgt-32 mgb-16">
          <div className="col-lg-5 col-md-7 col-sm-10 col-12">
            <div className="bg-white border p-4">
              {mode !== "forgot" ? (
                <ul className="nav nav-pills mb-3" role="tablist">
                  <li className="nav-item" role="presentation">
                    <a
                      href="#signin"
                      role="tab"
                      aria-selected={mode === "signin"}
                      className={mode === "signin" ? "active" : ""}
                      onClick={(e) => {
                        e.preventDefault();
                        switchMode("signin");
                      }}
                    >
                      Sign In
                    </a>
                  </li>
                  <li className="nav-item" role="presentation">
                    <a
                      href="#register"
                      role="tab"
                      aria-selected={mode === "register"}
                      className={mode === "register" ? "active" : ""}
                      onClick={(e) => {
                        e.preventDefault();
                        switchMode("register");
                      }}
                    >
                      Register
                    </a>
                  </li>
                </ul>
              ) : null}
              <h1 className="h4 text-bold mb-3">{title}</h1>
              {redirect ? (
                <p className="text-small text-med-light">Please sign in to see this page.</p>
              ) : null}
              {notice ? (
                <div className="alert alert-info" role="status">
                  {notice}
                </div>
              ) : null}
              {error ? (
                <div className="alert alert-danger" role="alert">
                  {error}
                </div>
              ) : null}
              <form onSubmit={submit} noValidate={false}>
                {mode === "register" ? (
                  <div className="row">
                    <div className="col-sm-6 mb-3">
                      <label htmlFor="firstName" className="form-label">
                        First name
                      </label>
                      <input
                        id="firstName"
                        className="form-control"
                        autoComplete="given-name"
                        required
                        maxLength={100}
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                      />
                    </div>
                    <div className="col-sm-6 mb-3">
                      <label htmlFor="lastName" className="form-label">
                        Last name
                      </label>
                      <input
                        id="lastName"
                        className="form-control"
                        autoComplete="family-name"
                        required
                        maxLength={100}
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                      />
                    </div>
                  </div>
                ) : null}
                <div className="mb-3">
                  <label htmlFor="email" className="form-label">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    className="form-control"
                    autoComplete="email"
                    required
                    maxLength={255}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                {mode !== "forgot" ? (
                  <div className="mb-3">
                    <label htmlFor="password" className="form-label">
                      Password
                    </label>
                    <input
                      id="password"
                      type="password"
                      className="form-control"
                      autoComplete={mode === "signin" ? "current-password" : "new-password"}
                      required
                      minLength={mode === "register" ? 8 : undefined}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                    {mode === "register" ? (
                      <div className="form-text text-small">At least 8 characters.</div>
                    ) : null}
                  </div>
                ) : null}
                <button type="submit" className="btn btn-primary w-100 text-bold m-0" disabled={busy}>
                  {busy
                    ? "Please wait…"
                    : mode === "signin"
                      ? "Sign In"
                      : mode === "register"
                        ? "Create account"
                        : "Send reset link"}
                </button>
              </form>
              <div className="mt-3 text-center text-small">
                {mode === "signin" ? (
                  <a
                    href="#forgot"
                    onClick={(e) => {
                      e.preventDefault();
                      switchMode("forgot");
                    }}
                  >
                    Forgot your password?
                  </a>
                ) : null}
                {mode === "forgot" ? (
                  <a
                    href="#signin"
                    onClick={(e) => {
                      e.preventDefault();
                      switchMode("signin");
                    }}
                  >
                    Back to Sign In
                  </a>
                ) : null}
                {mode === "register" ? (
                  <p className="mb-0">
                    By registering you agree to our <A href="/terms-of-use">terms of use</A> and{" "}
                    <A href="/purchase">purchase policy</A>.
                  </p>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

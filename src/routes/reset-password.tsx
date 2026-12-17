import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";

import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/reset-password")({
  head: () => ({
    meta: [
      { title: "Reset password | Ticketmaster SG" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: ResetPasswordPage,
});

function ResetPasswordPage() {
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    // The reset link signs the customer in for this one task and says so in the address.
    if (window.location.hash.includes("type=recovery")) setReady(true);
    const { data } = supabase.auth.onAuthStateChange((event) => {
      if (event === "PASSWORD_RECOVERY") setReady(true);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setError("");
    setBusy(true);
    const { error: failure } = await supabase.auth.updateUser({ password });
    setBusy(false);
    if (failure) setError(failure.message);
    else setDone(true);
  };

  return (
    <section className="mainContent clearfix">
      <div className="container" id="content">
        <div className="row justify-content-center mgt-32 mgb-16">
          <div className="col-lg-5 col-md-7 col-sm-10 col-12">
            <div className="bg-white border p-4">
              <h1 className="h4 text-bold mb-3">Choose a new password</h1>
              {done ? (
                <>
                  <div className="alert alert-info" role="status">
                    Your password has been changed.
                  </div>
                  <button type="button" className="btn btn-primary" onClick={() => router.history.push("/")}>
                    Go to the home page
                  </button>
                </>
              ) : !ready ? (
                <div className="alert alert-info">
                  This page opens from the link in the reset email. Request a new link from the Sign In page.
                </div>
              ) : (
                <form onSubmit={submit}>
                  {error ? (
                    <div className="alert alert-danger" role="alert">
                      {error}
                    </div>
                  ) : null}
                  <div className="mb-3">
                    <label htmlFor="newPassword" className="form-label">
                      New password
                    </label>
                    <input
                      id="newPassword"
                      type="password"
                      className="form-control"
                      autoComplete="new-password"
                      minLength={8}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                  </div>
                  <button type="submit" className="btn btn-primary w-100 text-bold m-0" disabled={busy}>
                    {busy ? "Please wait…" : "Save password"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import type { User } from "@supabase/supabase-js";
import { useEffect, useState } from "react";

import { supabase } from "@/integrations/supabase/client";

type SiteAuth = { ready: boolean; user: User | null; name: string; firstName: string; isAdmin: boolean };

const SIGNED_OUT: SiteAuth = { ready: false, user: null, name: "", firstName: "", isAdmin: false };

/** Session and profile name for the header. Reads only on the client, after mount. */
export function useSiteAuth(): SiteAuth {
  const [state, setState] = useState<SiteAuth>(SIGNED_OUT);

  useEffect(() => {
    let active = true;
    const load = async (user: User | null) => {
      if (!user) {
        if (active) setState({ ready: true, user: null, name: "", firstName: "", isAdmin: false });
        return;
      }
      const { data } = await supabase
        .from("profiles")
        .select("first_name, last_name")
        .eq("id", user.id)
        .maybeSingle();
      const { data: roles } = await supabase.from("user_roles").select("role").eq("user_id", user.id);
      const isAdmin = (roles ?? []).some((r) => r.role === "admin");
      const first = data?.first_name?.trim() ?? "";
      const name = [first, data?.last_name?.trim() ?? ""].filter(Boolean).join(" ") || user.email || "";
      if (active) setState({ ready: true, user, name, firstName: first, isAdmin });
    };
    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      // Defer: calling the backend inside this callback can deadlock the auth client.
      setTimeout(() => void load(session?.user ?? null), 0);
    });
    void supabase.auth.getSession().then(({ data }) => load(data.session?.user ?? null));
    return () => {
      active = false;
      sub.subscription.unsubscribe();
    };
  }, []);

  return state;
}

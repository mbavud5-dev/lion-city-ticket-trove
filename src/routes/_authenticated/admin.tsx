import { Outlet, createFileRoute, redirect } from "@tanstack/react-router";

import { fetchIsAdmin } from "@/lib/admin-orders";

// Admin screens: only administrators get in. The database enforces the same rule on every read and write.
export const Route = createFileRoute("/_authenticated/admin")({
  beforeLoad: async () => {
    if (!(await fetchIsAdmin())) throw redirect({ to: "/" });
  },
  head: () => ({ meta: [{ title: "Admin | Ticketmaster SG" }, { name: "robots", content: "noindex" }] }),
  component: () => <Outlet />,
});

<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Imported site
- The imported site's own stylesheets and fonts live in public/site-assets and are linked from the route's head(), not bundled through src/styles.css: they are global Bootstrap-era CSS that must not leak into other routes. public/site-assets/css/local-fixes.css holds overrides where a site class name collides with a Tailwind utility.
- Image URLs in src/lib/site-data.ts are relative (/__l5e/assets-v1/...), so they keep working when the project is renamed or served from another domain; an absolute lovable.app address broke when the old project name stopped resolving. Event images are re-encoded as WebP at their display size (a 1150x500 banner is about 100 KB, not 1 MB); keep new images small the same way. The banner carousel uses <picture> so phones download only the mobile image.
- Customer orders live in public.orders and public.order_tickets (read-only for customers via RLS; rows are written by the ticketing backend, never from the browser). The My Orders pages are under src/routes/_authenticated/account.orders.*; their styles are public/site-assets/css/orders.css.
- Admin access uses public.user_roles + has_role(); admin screens are src/routes/_authenticated/admin.*. Admins may write only orders with is_test = true (enforced by RLS); real orders stay read-only.

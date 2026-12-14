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

## Application structure

- Keep shared navigation and footer in the root route, and content in separate TanStack leaf routes, so every destination has a direct URL.
- Keep planned feature definitions in a shared browser-safe module, so the home page and feature page preserve the same five-feature scope.
- Keep login and registration in a shared prototype component; validate only public preset demo accounts and never create real accounts or imply production authentication.
- Keep demo sessions ephemeral and scoped to each router, with role checks in destination beforeLoad guards; refresh requires a new demo login and no backend or browser persistence is needed.
- Keep the admin demo destination limited to role confirmation and logout until its dashboard is requested; the student parent route renders its own sidebar layout and Outlet.
- Keep student prototype records in one React provider scoped to the student layout; navigation shares changes, while leaving the workspace, logout, or refresh resets them without external storage.
- Keep complaint anonymity presentation in a shared identity helper; student-facing views mask anonymous identities while the owning student's record explains warden visibility.
- Define visual colors and reusable presentation styles in src/styles.css using semantic tokens to keep the interface consistent.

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
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project architecture
- Keep particle target generation and morph calculations in a separate feature module; the R3F scene only renders those targets, so scroll transformations remain independently testable.
- Render the 3D home route without SSR and lazy-load its scene; browser canvas sampling must not run on the server.
- Keep salon content in a dedicated data module and clearly mark missing supplied content instead of inventing reviews, opening hours or experience figures.
- Light, elegant palette (ivory / cream / anthracite / champagne gold). Fonts come from @fontsource (self-hosted), never Google Fonts.
- Update shader uniforms through the material ref (R3F may copy the `uniforms` prop).
- Static Netlify build: `npm run build:netlify` (STATIC_BUILD=1 → prerender of every page + `scripts/make-static.mjs` → `netlify-dist/`). Pages are written as `name.html` (not `name/index.html`) so Netlify does not redirect `/servizi` to `/servizi/`, which would break hydration. The default `npm run build` stays the Lovable build.
- Netlify injects an HTML comment + newline into `<head>`; an inline script in `__root.tsx` removes them before React hydrates (otherwise error #418). Do not hide the Netlify badge: it is part of the free plan.
- Site-wide data lives in `src/lib/salon.ts`; missing client data is `null` and its section is not rendered (production rule: never invent).
- `scripts/check-site.mjs <URL>` is the Playwright suite (all pages, 390×844 and 1440×900).

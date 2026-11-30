import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <main className="notfound">
      <div className="code">404</div>
      <h1 style={{ fontSize: 40 }}>
        Pagina <span className="gold-italic">non trovata</span>
      </h1>
      <p style={{ color: "var(--muted-foreground)", maxWidth: 380, lineHeight: 1.7 }}>
        La pagina che cerchi non esiste o è stata spostata.
      </p>
      <Link to="/" className="pill">
        Torna alla home
      </Link>
    </main>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <main className="notfound">
      <h1 style={{ fontSize: 40 }}>La pagina non si è caricata</h1>
      <p style={{ color: "var(--muted-foreground)", maxWidth: 380, lineHeight: 1.7 }}>
        Qualcosa è andato storto. Riprova tra un attimo o torna alla home.
      </p>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center" }}>
        <button
          className="pill"
          onClick={() => {
            router.invalidate();
            reset();
          }}
        >
          Riprova
        </button>
        <a href="/" className="pill-outline">
          Torna alla home
        </a>
      </div>
    </main>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    // Each content route, / included, sets its own title, description and preview image.
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
      // DEMO: il sito non deve finire su Google. Da togliere nella versione da vendere.
      { name: "robots", content: "noindex, nofollow" },
      { name: "theme-color", content: "#FAF7F2" },
      { title: "Riflessi · Parrucchiere a Carignano" },
      { name: "author", content: "Riflessi" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
      { rel: "icon", href: "/favicon-32.png", type: "image/png", sizes: "32x32" },
      { rel: "icon", href: "/favicon.ico", sizes: "any" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="it">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
    </QueryClientProvider>
  );
}

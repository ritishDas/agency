import { lazy, Suspense } from "react";
import {
  HeadContent,
  Link,
  Scripts,
  createRootRouteWithContext,
} from "@tanstack/react-router";
import type { QueryClient } from "@tanstack/react-query";
import appCss from "../styles.css?url";
import faviconUrl from "../assets/logo2Inv.png?url";
import { SITE_INFO } from "#/data/site";

interface MyRouterContext {
  queryClient: QueryClient;
}

const DevtoolsPanel = import.meta.env.DEV
  ? lazy(async () => {
      const [{ TanStackDevtools }, { TanStackRouterDevtoolsPanel }, queryMod] =
        await Promise.all([
          import("@tanstack/react-devtools"),
          import("@tanstack/react-router-devtools"),
          import("../integrations/tanstack-query/devtools"),
        ]);
      const TanStackQueryDevtools = queryMod.default;
      return {
        default: () => (
          <TanStackDevtools
            config={{ position: "bottom-right" }}
            plugins={[
              {
                name: "Tanstack Router",
                render: <TanStackRouterDevtoolsPanel />,
              },
              TanStackQueryDevtools,
            ]}
          />
        ),
      };
    })
  : null;

const THEME_INIT_SCRIPT = `(function(){try{var stored=window.localStorage.getItem('theme');var mode=(stored==='light'||stored==='dark'||stored==='auto')?stored:'auto';var prefersDark=window.matchMedia('(prefers-color-scheme: dark)').matches;var resolved=mode==='auto'?(prefersDark?'dark':'light'):mode;var root=document.documentElement;root.classList.remove('light','dark');root.classList.add(resolved);if(mode==='auto'){root.removeAttribute('data-theme')}else{root.setAttribute('data-theme',mode)}root.style.colorScheme=resolved;}catch(e){}})();`;

export const Route = createRootRouteWithContext<MyRouterContext>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: `${SITE_INFO.brandName} — ${SITE_INFO.tagline}` },
      {
        name: "description",
        content: SITE_INFO.description,
      },
      {
        property: "og:title",
        content: `${SITE_INFO.brandName} — ${SITE_INFO.tagline}`,
      },
      {
        property: "og:description",
        content: SITE_INFO.description,
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "theme-color", content: "#df2626" },
    ],
    links: [
      { rel: "icon", type: "image/png", href: faviconUrl },
      { rel: "stylesheet", href: appCss },
    ],
  }),
  notFoundComponent: NotFoundPage,
  shellComponent: RootDocument,
});

function NotFoundPage() {
  return (
    <main className="min-h-screen flex items-center justify-center px-4">
      <div className="relative border border-border bg-card/90 p-8 sm:p-10 max-w-md w-full text-center">
        <div
          aria-hidden="true"
          className="w-2.5 h-2.5 border-l-2 border-t-2 border-accent absolute top-2 left-2 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="w-2.5 h-2.5 border-r-2 border-b-2 border-accent absolute bottom-2 right-2 pointer-events-none"
        />
        <span className="font-mono text-xs tracking-widest uppercase text-accent">
          404 // NOT FOUND
        </span>
        <h1 className="mt-3 text-4xl head text-foreground">PAGE NOT FOUND</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          The page you requested does not exist or has been moved.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center justify-center px-5 py-2.5 text-xs font-mono font-semibold uppercase tracking-wider bg-primary text-primary-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
        >
          Return Home
        </Link>
      </div>
    </main>
  );
}

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <HeadContent />
      </head>
      <body className="font-sans antialiased [overflow-wrap:anywhere] selection:bg-[rgba(79,184,178,0.24)]">
        {children}
        {DevtoolsPanel && (
          <Suspense fallback={null}>
            <DevtoolsPanel />
          </Suspense>
        )}
        <Scripts />
      </body>
    </html>
  );
}

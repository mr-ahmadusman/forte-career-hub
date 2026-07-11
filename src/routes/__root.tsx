import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet, Link, createRootRouteWithContext, useRouter, useRouterState, HeadContent, Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import { Toaster } from "sonner";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { AuthProvider } from "../context/AuthContext";
import { SmoothScroll } from "../components/SmoothScroll";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-azure-soft px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-7xl font-bold text-[#003152]">404</h1>
        <h2 className="mt-3 text-xl font-semibold text-[#003152]">Page not found</h2>
        <p className="mt-2 text-sm text-slate-600">
          The page you're looking for doesn't exist or has moved.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex rounded-lg bg-[#003152] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0a4a73]"
        >
          Go home
        </Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);
  return (
    <div className="flex min-h-screen items-center justify-center bg-azure-soft px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold text-[#003152]">Something went wrong</h1>
        <p className="mt-2 text-sm text-slate-600">Try refreshing or head home.</p>
        <div className="mt-6 flex justify-center gap-2">
          <button
            onClick={() => { router.invalidate(); reset(); }}
            className="rounded-lg bg-[#003152] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0a4a73]"
          >
            Try again
          </button>
          <Link to="/" className="rounded-lg border border-[#003152] px-4 py-2 text-sm font-semibold text-[#003152]">
            Home
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Ascend.ai — AI Career Assistant Platform" },
      { name: "description", content: "AI-powered resume analysis, resume builder, mock interviews, cover letters, and skill gap insights — your career copilot." },
      { property: "og:title", content: "Ascend.ai — AI Career Assistant Platform" },
      { property: "og:description", content: "From resume to offer, powered by AI." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500&display=swap" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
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
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isDashboard =
    pathname.startsWith("/dashboard") ||
    pathname.startsWith("/admin") ||
    ["/resume-analyzer", "/resume-builder", "/mock-interview", "/cover-letter", "/skill-gap", "/profile"].some(
      (p) => pathname.startsWith(p),
    );
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        {!isDashboard && <SmoothScroll />}
        <Outlet />
        <Toaster position="top-right" richColors closeButton />
      </AuthProvider>
    </QueryClientProvider>
  );
}

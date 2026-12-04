import { createRouter } from "@tanstack/react-router";

import { ErrorFallback } from "@/components/ErrorBoundary";
import { Loading } from "@/components/Loading";

import { routeTree } from "./routeTree.gen";

export const router = createRouter({
  routeTree,
  defaultPreload: "intent",
  scrollRestoration: true,
  defaultPendingComponent: Loading,
  defaultErrorComponent: ErrorFallback,
  defaultOnCatch: (error, info) => {
    console.error("Unhandled render error", error, info.componentStack);
  },
});

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

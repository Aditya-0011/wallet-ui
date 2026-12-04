import { createFileRoute } from "@tanstack/react-router";

import { RootLayout } from "@/layouts/Root";

export const Route = createFileRoute("/_app")({
  validateSearch: (search: Record<string, unknown>): { auth?: unknown } =>
    search.auth === undefined ? {} : { auth: search.auth },
  component: RootLayout,
});

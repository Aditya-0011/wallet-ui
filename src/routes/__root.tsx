import { createRootRoute } from "@tanstack/react-router";

import { ShellLayout } from "@/layouts/Shell";
import NotFound from "@/pages/NotFound";

export const Route = createRootRoute({
  component: ShellLayout,
  notFoundComponent: NotFound,
});

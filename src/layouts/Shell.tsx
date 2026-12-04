import { Suspense, lazy } from "react";
import { Outlet } from "@tanstack/react-router";

const RouterDevtools = import.meta.env.DEV
  ? lazy(() =>
      import("@tanstack/react-router-devtools").then((module) => ({
        default: module.TanStackRouterDevtools,
      })),
    )
  : null;

export function ShellLayout() {
  return (
    <>
      <Outlet />
      {RouterDevtools && (
        <Suspense>
          <RouterDevtools />
        </Suspense>
      )}
    </>
  );
}

import { Outlet } from "@tanstack/react-router";

export function AuthLayout() {
  return (
    <main className="min-h-svh">
      <Outlet />
    </main>
  );
}

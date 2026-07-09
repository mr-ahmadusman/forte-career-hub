import { createFileRoute, Outlet } from "@tanstack/react-router";
import { UserSidebar } from "../components/layout/UserSidebar";
import { ProtectedRoute } from "./ProtectedRoute";

export const Route = createFileRoute("/_user")({
  component: UserLayout,
});

function UserLayout() {
  return (
    <ProtectedRoute role="user">
      <div className="flex min-h-screen bg-azure-soft">
        <UserSidebar />
        <main className="flex-1 overflow-x-hidden">
          <div className="mx-auto max-w-7xl px-4 py-6 pt-16 sm:px-6 lg:px-8 lg:pt-6">
            <Outlet />
          </div>
        </main>
      </div>
    </ProtectedRoute>
  );
}

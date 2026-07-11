import { createFileRoute, Outlet } from "@tanstack/react-router";
import { AdminSidebar } from "../components/layout/AdminSidebar";
import { PageTransition } from "../components/PageTransition";
import { ProtectedRoute } from "./ProtectedRoute";

export const Route = createFileRoute("/_admin")({
  component: AdminLayout,
});

function AdminLayout() {
  return (
    <ProtectedRoute role="admin">
      <div className="admin-theme flex min-h-screen bg-[#07191E] text-[#E6FDF6]">
        <AdminSidebar />
        <main className="flex-1 overflow-x-hidden">
          <div className="mx-auto max-w-7xl px-4 py-6 pt-16 sm:px-6 lg:px-8 lg:pt-6">
          <PageTransition>
            <Outlet />
          </PageTransition>
        </div>
        </main>
      </div>
    </ProtectedRoute>
  );
}

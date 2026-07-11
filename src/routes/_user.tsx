import { createFileRoute, Outlet } from "@tanstack/react-router";
import { UserSidebar } from "../components/layout/UserSidebar";
import { PageTransition } from "../components/PageTransition";
import { ProtectedRoute } from "./ProtectedRoute";

export const Route = createFileRoute("/_user")({
  component: UserLayout,
});

function UserLayout() {
  return (
    <ProtectedRoute role="user">
      <div className="relative flex min-h-screen overflow-hidden bg-gradient-to-br from-[#f5f9fc] via-white to-[#eaf4fb]">
        {/* decorative background blobs */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-[#ADDFF1] opacity-40 blur-3xl" />
          <div className="absolute right-[-10rem] top-1/3 h-[28rem] w-[28rem] rounded-full bg-[#003152] opacity-[0.08] blur-3xl" />
          <div className="absolute bottom-[-8rem] left-1/3 h-80 w-80 rounded-full bg-[#8fcbe8] opacity-30 blur-3xl" />
        </div>
        <UserSidebar />
        <main className="relative flex-1 overflow-x-hidden">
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

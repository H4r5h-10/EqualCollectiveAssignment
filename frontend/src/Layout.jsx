import { Outlet } from "react-router-dom";
import AppSidebar from "@/components/AppSidebar";
import { Toaster } from "sonner";

export default function Layout() {
  return (
    <div className="flex h-screen w-full ml-32">
      <AppSidebar />
      <main className="flex-1 p-6 overflow-auto">
        <Outlet />
        <Toaster />
      </main>
    </div>
  );
}

import type React from "react";
import Sidebar from "@/components/Sidebar";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <SidebarProvider>
      <div className="flex h-screen w-full">
        <Sidebar />
        <SidebarInset className="flex-1 overflow-y-auto bg-background">
          <header className="sticky top-0 lg:hidden z-10 flex h-10  items-center gap-4 border-b text-white text-2xl px-4 sm:px-6">
            <SidebarTrigger className="lg:hidden">
              <span className="sr-only">Toggle sidebar</span>
            </SidebarTrigger>
          </header>
          <main className="flex-1 overflow-y-auto">{children}</main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
};

export default Layout;

"use client";

import AppFooter from "./AppFooter";
import AppHeader from "./AppHeader";
import AppSidebar from "./AppSidebar";
import { usePathname } from "next/navigation";

export default function RoleShell({ children }) {
  const pathname = usePathname();
  const isSuperAdmin = pathname?.startsWith("/super-admin");

  if (isSuperAdmin) {
    return (
      <div className="main-wrapper">
        <AppHeader />
        <AppSidebar />
        <div className="page-wrapper">
          <div className="content">{children}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="platform-shell">
      <AppSidebar />
      <div className="platform-shell__main">
        <AppHeader />
        <main className="platform-content">{children}</main>
        <AppFooter />
      </div>
    </div>
  );
}

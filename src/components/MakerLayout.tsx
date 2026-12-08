import { useState } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import Header from "./Header";
import Sidebar from "./Sidebar";

type MakerScreen =
  | "dashboard"
  | "customer-creation"
  | "customer-details";

export default function MakerLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const screen: MakerScreen = location.pathname.startsWith("/customers/create")
    ? "customer-creation"
    : location.pathname.startsWith("/customers/customer-details")
      ? "customer-details"
      : "dashboard";

  const handleLogout = () => {
    localStorage.removeItem("maker-token");
    localStorage.removeItem("maker-user");
    navigate("/login", { replace: true });
  };

  return (
    <div
      className="flex h-screen flex-col overflow-hidden"
      style={{ background: "#F8FAFC" }}
    >
      {/* Full-width top header */}
      <Header
        screen={screen}
        onLogout={handleLogout}
        onToggleSidebar={() => setSidebarOpen((open) => !open)}
      />

      {/* Sidebar and page content sit below the full-width header */}
      <div className="flex min-h-0 flex-1 overflow-hidden">
        <Sidebar
          active={screen}
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        <main
          className="min-w-0 flex-1 overflow-y-auto p-4 sm:p-6"
          style={{ background: "#F8FAFC" }}
        >
          <Outlet />
        </main>
      </div>
    </div>
  );
}

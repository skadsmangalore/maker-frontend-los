
import { useState } from "react";
import {
  ChevronDown,
  LogOut,
  Menu,
  Landmark,
} from "lucide-react";

type MakerScreen =
  | "dashboard"
  | "customer-creation"
  | "customer-details";

const TITLES: Record<MakerScreen, { title: string; sub: string }> = {
  dashboard: {
    title: "Dashboard",
    sub: "Maker workspace and application overview",
  },
  "customer-creation": {
    title: "Customer Creation",
    sub: "Register new individual and organisation customers",
  },
  "customer-details": {
    title: "Customer Details",
    sub: "Search, profiles, and customer information",
  },
};

interface HeaderProps {
  screen: MakerScreen;
  currentUser?: {
    id: string;
    name: string;
    email: string;
    role: string;
    branchName?: string;
  };
  onLogout?: () => void;
  onToggleSidebar?: () => void;
}

export default function Header({
  screen,
  currentUser,
  onLogout,
  onToggleSidebar,
}: HeaderProps) {
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const page = TITLES[screen];

  const now = new Date().toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  function handleLogoutClick() {
    setUserMenuOpen(false);

    if (onLogout) {
      const confirmed = window.confirm(
        "Are you sure you want to log out?"
      );

      if (confirmed) {
        console.log("AUDIT: MAKER_USER_LOGOUT", {
          userId: currentUser?.id,
          email: currentUser?.email,
          timestamp: new Date().toISOString(),
        });

        onLogout();
      }
    }
  }

  return (
    <header
      className="flex items-center justify-between px-4 py-1 relative"
      style={{
        borderBottom: "1px solid #E2E8F0",
        background: "#FFFFFF",
      }}
    >
      {/* Left: Hamburger and Page Title */}
      <div className="flex items-center gap-3 min-w-0">

        <button
          type="button"
          onClick={onToggleSidebar}
          className="lg:hidden flex items-center justify-center flex-shrink-0 hover:bg-blue-50 transition-all"
          style={{
            width: 30,
            height: 30,
            borderRadius: 6,
            border: "1px solid #DBEAFE",
            color: "#2563EB",
          }}
          aria-label="Open menu"
        >
          <Menu size={16} />
        </button>

        <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-[#2563EB] text-white shadow-sm">
            <Landmark size={17} />
          </div>
          <span className="hidden text-sm font-semibold text-slate-800 sm:inline">
            Loan Origination System <span className="text-blue-600">(LOS)</span>
          </span>
        </div>
        <span aria-hidden="true" className="hidden h-8 w-px bg-slate-200 sm:block" />
        <div className="min-w-0">
          <h1
            className="text-sm font-semibold truncate"
            style={{
              color: "#1E293B",
              fontFamily: "Segoe UI, sans-serif",
            }}
          >
            {page.title}
          </h1>

          <p
            className="text-[11px] mt-0.5 truncate hidden sm:block"
            style={{ color: "#64748B" }}
          >
            {page.sub}
          </p>
        </div>
      </div>

      {/* Right: Date, Notification and User Profile */}
      <div className="flex items-center gap-2 sm:gap-4">

        {/* Notification Button */}
        {/* <button
          type="button"
          className="hidden sm:flex h-8 w-8 items-center justify-center rounded-md transition-all hover:bg-blue-50"
          style={{
            background: "#FFFFFF",
            border: "1px solid #E2E8F0",
            color: "#475569",
          }}
          title="Notifications"
          aria-label="Notifications"
        >
          🔔
        </button> */}
<div>
        {/* User Menu */}
        <div className="relative">

          <button
            type="button"
            onClick={() => setUserMenuOpen(!userMenuOpen)}
            className="flex items-center gap-2 rounded px-3 py-1.5 text-[11px] transition-all hover:bg-blue-50"
            style={{
              background: userMenuOpen ? "#EFF6FF" : "#FFFFFF",
              border: "1px solid #E2E8F0",
              color: "#1E293B",
            }}
            title={currentUser ? `${currentUser.name} (${currentUser.role})` : "Maker User"}
          >
            {/* User Initial */}
            <div
              className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold"
              style={{
                background: "#2563EB",
                color: "#FFFFFF",
              }}
            >
              {currentUser?.name?.charAt(0) ?? "M"}
            </div>

            <span className="hidden sm:inline">
              {currentUser?.name ?? "Maker User"}
            </span>

            <ChevronDown size={14} style={{ color: "#64748B" }} />
          </button>

          {/* Dropdown Panel */}
          {userMenuOpen && (
            <div
              className="absolute top-full right-0 mt-1 w-56 rounded-md z-50"
              style={{
                background: "#FFFFFF",
                border: "1px solid #E2E8F0",
                boxShadow: "0 4px 16px rgba(0, 0, 0, 0.12)",
              }}
            >
              {/* User Information */}
              <div
                className="px-4 py-3"
                style={{
                  borderBottom: "1px solid #E2E8F0",
                }}
              >
                <div
                  className="text-[11px] font-semibold"
                  style={{ color: "#1E293B" }}
                >
                  {currentUser?.name ?? "Maker User"}
                </div>

                <div
                  className="mt-1 text-xs"
                  style={{ color: "#64748B" }}
                >
                  {currentUser?.email ?? "maker@bank.com"}
                </div>

                <div
                  className="mt-1 text-xs"
                  style={{ color: "#475569" }}
                >
                  Role: {currentUser?.role ?? "MAKER"}
                </div>

                {currentUser?.branchName && (
                  <div
                    className="mt-1 text-xs"
                    style={{ color: "#475569" }}
                  >
                    Branch: {currentUser.branchName}
                  </div>
                )}
              </div>

            </div>
          )}
        </div>
      </div>
                    <div className="p-2">
                <button
                  type="button"
                  onClick={handleLogoutClick}
                  className="w-full flex items-center justify-center gap-3 px-4 py-2 text-sm text-white font-semibold bg-red-500 border border-red-200 rounded-lg transition-all duration-200 font-medium cursor-pointer"
                  title="Sign out of Maker Portal"
                >
                  <LogOut size={14} />
                  <span>Logout</span>
                </button>
              </div>
              </div>

      {/* Click Outside to Close Dropdown */}
      {userMenuOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setUserMenuOpen(false)}
        />
      )}
    </header>
  );
}





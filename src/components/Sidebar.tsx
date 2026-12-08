
import { useEffect, useState } from "react";
import {
  LayoutDashboard,
  Users,
  UserPlus,
  IdCard,
  ChevronDown,
  ChevronRight,
  Landmark,
  X,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

type MakerScreen =
  | "dashboard"
  | "customer-creation"
  | "customer-details";

interface SidebarProps {
  active: MakerScreen;
  isOpen?: boolean;
  onClose?: () => void;
}

const CUSTOMER_MANAGEMENT_SCREENS: MakerScreen[] = [
  "customer-creation",
  "customer-details",
];

const SCREEN_PATHS: Record<MakerScreen, string> = {
  dashboard: "/dashboard",
  "customer-creation": "/customers/create",
  "customer-details": "/customers/customer-details",
};

const customerManagementGroup = {
  label: "Customer Management",
  icon: Users,
  children: [
    {
      id: "customer-creation" as MakerScreen,
      label: "Customer Creation",
      icon: UserPlus,
    },
    {
      id: "customer-details" as MakerScreen,
      label: "Customer Details",
      icon: IdCard,
    },
  ],
};

export default function Sidebar({
  active,
  isOpen = false,
  onClose,
}: SidebarProps) {
  const navigate = useNavigate();

  const isInCustomerManagement =
    CUSTOMER_MANAGEMENT_SCREENS.includes(active);

  const [customerGroupOpen, setCustomerGroupOpen] = useState(
    isInCustomerManagement
  );

  useEffect(() => {
    if (isInCustomerManagement) {
      setCustomerGroupOpen(true);
    }
  }, [isInCustomerManagement]);

  function handleNavigate(screen: MakerScreen) {
    navigate(SCREEN_PATHS[screen]);
    onClose?.();
  }

  const activeStyle = {
    background: "#DBEAFE",
    color: "#1D4ED8",
  };

  const inactiveStyle = {
    background: "transparent",
    color: "var(--text-secondary)",
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-30 lg:hidden"
          style={{ background: "rgba(0,0,0,0.5)" }}
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-[260px] transform transition-transform duration-200 ease-in-out lg:static lg:z-auto lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        style={{
          background: "var(--surface)",
          borderRight: "1px solid var(--border)",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Keep a compact close control on mobile after moving branding to the header */}
        <div className="flex h-[60px] items-center justify-end border-b px-3 lg:hidden" style={{ borderColor: "var(--border)" }}>
          <button
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-md hover:bg-blue-50"
            style={{ color: "var(--text-secondary)" }}
            aria-label="Close menu"
          >
            <X size={18} />
          </button>
        </div>
        {/* Navigation */}
        <div
          className="flex-1 overflow-y-auto"
          style={{ padding: "16px 12px" }}
        >
          <div className="flex flex-col gap-1 text-sm">

            {/* Dashboard */}
            <button
              onClick={() => handleNavigate("dashboard")}
              className="flex items-center gap-3 w-full text-left"
              style={{
                padding: "8px 12px",
                borderRadius: 6,
                ...(active === "dashboard"
                  ? activeStyle
                  : inactiveStyle),
                transition: "all 0.15s ease",
              }}
            >
              <LayoutDashboard size={16} />
              <span className="font-medium">
                Dashboard
              </span>
            </button>

            {/* Customer Management */}
            <div>
              <button
                onClick={() =>
                  setCustomerGroupOpen((previous) => !previous)
                }
                className="flex items-center gap-3 w-full text-left"
                style={{
                  padding: "8px 12px",
                  borderRadius: 6,
                  ...(isInCustomerManagement
                    ? activeStyle
                    : inactiveStyle),
                  transition: "all 0.15s ease",
                }}
              >
                <Users size={16} />

                <span className="font-medium flex-1">
                  Customer Management
                </span>

                {customerGroupOpen ? (
                  <ChevronDown size={14} />
                ) : (
                  <ChevronRight size={14} />
                )}
              </button>

              {customerGroupOpen && (
                <div
                  className="flex flex-col gap-0.5 mt-1"
                  style={{ paddingLeft: 14 }}
                >
                  {customerManagementGroup.children.map((child) => {
                    const isActive = active === child.id;
                    const ChildIcon = child.icon;

                    return (
                      <button
                        key={child.id}
                        onClick={() => handleNavigate(child.id)}
                        className="flex items-center gap-3 w-full text-left"
                        style={{
                          padding: "7px 12px",
                          borderRadius: 6,
                          ...(isActive
                            ? activeStyle
                            : inactiveStyle),
                          borderLeft: "1px solid var(--border)",
                          transition: "all 0.15s ease",
                        }}
                      >
                        <ChildIcon size={14} />

                        <span className="font-medium text-sm">
                          {child.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

          </div>
        </div>
      </aside>
    </>
  );
}


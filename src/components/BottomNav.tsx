import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  ClipboardList,
  Calendar,
  User,
  Building2,
  Users, // Added for Super Admin's 'Users' link
} from "lucide-react";

import { cn } from "@/lib/utils";
import { useAuth } from "@/contexts/AuthContext"; // Import useAuth

export function BottomNav() {
  const { user } = useAuth(); // Get the current user from AuthContext

  let navItems = [];

  if (user?.role === "super_admin") {
    navItems = [
      { label: "Home", icon: LayoutDashboard, to: "/" },
      { label: "Departments", icon: Building2, to: "/departments" },
      { label: "Users", icon: Users, to: "/users" }, // New 'Users' link for Super Admin
      { label: "Profile", icon: User, to: "/profile" },
    ];
  } else if (
    user?.role === "hod" ||
    user?.role === "class_head" ||
    user?.role === "teacher"
  ) {
    navItems = [
      { label: "Home", icon: LayoutDashboard, to: "/" },
      { label: "Departments", icon: Building2, to: "/departments" },
      { label: "Timetable", icon: Calendar, to: "/timetable" },
      { label: "Profile", icon: User, to: "/profile" },
    ];
  } else if (user?.role === "student") {
    navItems = [
      { label: "Home", icon: LayoutDashboard, to: "/" },
      { label: "Attendance", icon: ClipboardList, to: "/attendance" },
      { label: "Timetable", icon: Calendar, to: "/timetable" },
      { label: "Profile", icon: User, to: "/profile" },
    ];
  } else {
    // Default or logged out state, perhaps just Home and Profile or nothing
    navItems = [
      { label: "Home", icon: LayoutDashboard, to: "/" },
      { label: "Profile", icon: User, to: "/profile" },
    ];
  }

  return (
    <nav className="fixed inset-x-0 bottom-3 z-50 flex justify-center px-3 md:hidden">
      <div className="w-full max-w-md">
        <div className="flex items-center justify-between rounded-2xl border border-border/40 bg-card/95 p-2 shadow-2xl backdrop-blur-md">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                cn(
                  "flex flex-1 flex-col items-center justify-center gap-1 rounded-xl py-2 text-[10px] font-semibold transition-all duration-200",
                  isActive
                    ? "bg-primary text-primary-foreground shadow-md"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )
              }
            >
              {({ isActive }) => (
                <>
                  <item.icon
                    className={cn(
                      "h-5 w-5 transition-all duration-200",
                      isActive && "scale-110",
                    )}
                    strokeWidth={isActive ? 2.5 : 1.8}
                  />

                  <span className="leading-none tracking-wide">
                    {item.label}
                  </span>
                </>
              )}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
}

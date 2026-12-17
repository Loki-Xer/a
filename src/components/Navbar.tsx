import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useTheme } from "next-themes";
import { GraduationCap, Sun, Moon, Monitor } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";

const getNavItems = (role?: string) => {
  if (role === "super_admin") {
    return [
      { label: "Home", to: "/", end: true },
      { label: "Departments", to: "/departments" },
      { label: "Users", to: "/users" },
    ];
  }
  if (role === "hod" || role === "class_head" || role === "teacher") {
    return [
      { label: "Home", to: "/", end: true },
      { label: "Departments", to: "/departments" },
      { label: "Timetable", to: "/timetable" },
      { label: "Classes", to: "/classes" },
    ];
  }
  if (role === "student") {
    return [
      { label: "Home", to: "/", end: true },
      { label: "Timetable", to: "/timetable" },
    ];
  }
  return [{ label: "Home", to: "/", end: true }];
};

const nextTheme = (current: string | undefined) => {
  if (current === "system") return "light";
  if (current === "light") return "dark";
  return "system";
};

export function Navbar() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const navItems = getNavItems(user?.role);

  const ThemeIcon =
    !mounted
      ? Monitor
      : theme === "light"
        ? Sun
        : theme === "dark"
          ? Moon
          : Monitor;

  return (
    <nav className="border-b bg-card/95 backdrop-blur-sm sticky top-0 z-50 shadow-sm">
      <div className="flex items-center justify-between px-4 sm:px-6 h-14">
        {/* Brand */}
        <Link
          to="/"
          className="flex items-center gap-2 font-bold text-xl text-primary shrink-0"
        >
          <GraduationCap className="h-6 w-6" />
          <span>AttendPro</span>
        </Link>
        <div className="hidden md:flex items-center gap-1 ml-8">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                cn(
                  "px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-150",
                  isActive
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted",
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        {/* Right Side: Theme Toggle + User */}
        <div className="flex items-center gap-2 ml-auto">
          {/* Theme Toggle */}
          <Button
            variant="ghost"
            size="icon"
            className="h-9 w-9 rounded-xl text-muted-foreground hover:text-foreground"
            onClick={() => setTheme(nextTheme(theme))}
            title={`Current theme: ${theme ?? "system"}. Click to cycle.`}
          >
            <ThemeIcon className="h-4 w-4" />
          </Button>

          {/* User Avatar + Name */}
          <div
            className="flex items-center gap-3 cursor-pointer hover:opacity-80 transition-opacity pl-1"
            onClick={() => navigate("/profile")}
          >
            <div className="text-right hidden sm:block">
              <p className="text-sm font-medium leading-none text-foreground">
                {user?.name || "User"}
              </p>
              <p className="text-xs text-muted-foreground capitalize">
                {user?.role?.replace("_", " ")}
              </p>
            </div>
            <div className="h-9 w-9 rounded-full bg-muted overflow-hidden border-2 border-border ring-2 ring-primary/10 shrink-0">
              <img
                src="https://github.com/Loki-Xer.png"
                alt={user?.name}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}

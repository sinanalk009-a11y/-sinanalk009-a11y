import { useLocation } from "wouter";
import { Home, BookOpen, FileText, Flame, User } from "lucide-react";

const TABS = [
  { path: "/", icon: Home, label: "Home" },
  { path: "/study", icon: BookOpen, label: "Study" },
  { path: "/papers", icon: FileText, label: "Papers" },
  { path: "/pyq", icon: Flame, label: "PYQ" },
  { path: "/me", icon: User, label: "Me" },
];

export default function BottomNav() {
  const [location, setLocation] = useLocation();
  return (
    <nav
      className="fixed bottom-0 inset-x-0 z-30 flex justify-around items-center px-2 py-2 safe-bottom"
      style={{ background: "var(--surface)", borderTop: "1px solid var(--border)", backdropFilter: "blur(20px)" }}
    >
      {TABS.map(({ path, icon: Icon, label }) => {
        const active = location === path || (path !== "/" && location.startsWith(path));
        return (
          <button
            key={path}
            onClick={() => setLocation(path)}
            className="flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl transition-all min-w-[52px]"
            style={{ color: active ? "var(--accent)" : "var(--text-muted)" }}
          >
            <Icon className="w-5 h-5" />
            <span className="text-[10px] font-medium">{label}</span>
            {active && (
              <div className="w-1 h-1 rounded-full mt-0.5" style={{ background: "var(--accent)" }} />
            )}
          </button>
        );
      })}
    </nav>
  );
}

import React from "react";
import {
  LayoutDashboard,
  GitFork,
  Bot,
  UserCheck,
  Activity,
  BarChart3,
  Settings,
  Sparkles,
  Building2,
  ChevronRight,
} from "lucide-react";
import { NavigationTab } from "../types";

interface SidebarProps {
  activeTab: NavigationTab;
  setActiveTab: (tab: NavigationTab) => void;
  pendingApprovalsCount: number;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
  pendingApprovalsCount,
}) => {
  const navItems = [
    {
      id: "dashboard",
      label: "Dashboard",
      icon: LayoutDashboard,
      activeColor: "bg-gradient-to-r from-white/15 via-white/10 to-transparent text-white border-t border-white/20 border-l border-white/15 shadow-xl backdrop-blur-xl",
      activeBar: "from-cyan-400 to-blue-500 shadow-cyan-400/50",
      iconColor: "text-cyan-300",
    },
    {
      id: "workflows",
      label: "Workflows",
      icon: GitFork,
      badge: "4",
      activeColor: "bg-gradient-to-r from-white/15 via-white/10 to-transparent text-white border-t border-white/20 border-l border-white/15 shadow-xl backdrop-blur-xl",
      activeBar: "from-cyan-400 to-blue-500 shadow-cyan-400/50",
      iconColor: "text-cyan-300",
    },
    {
      id: "agents",
      label: "Helping Partner",
      icon: Bot,
      badge: "5 Online",
      badgeColor: "bg-purple-500/15 text-purple-300 border-purple-500/30 shadow-sm",
      activeColor: "bg-gradient-to-r from-white/15 via-white/10 to-transparent text-white border-t border-white/20 border-l border-white/15 shadow-xl backdrop-blur-xl",
      activeBar: "from-purple-400 to-indigo-500 shadow-purple-400/50",
      iconColor: "text-purple-300",
    },
    {
      id: "approvals",
      label: "Approvals",
      icon: UserCheck,
      badge: pendingApprovalsCount > 0 ? `${pendingApprovalsCount}` : undefined,
      badgeColor: "bg-amber-500/20 text-amber-300 border-amber-500/40 shadow-sm animate-pulse",
      activeColor: "bg-gradient-to-r from-white/15 via-white/10 to-transparent text-white border-t border-white/20 border-l border-white/15 shadow-xl backdrop-blur-xl",
      activeBar: "from-amber-400 to-orange-500 shadow-amber-400/50",
      iconColor: "text-amber-300",
    },
    {
      id: "activity",
      label: "Activity Logs",
      icon: Activity,
      activeColor: "bg-gradient-to-r from-white/15 via-white/10 to-transparent text-white border-t border-white/20 border-l border-white/15 shadow-xl backdrop-blur-xl",
      activeBar: "from-emerald-400 to-teal-500 shadow-emerald-400/50",
      iconColor: "text-emerald-300",
    },
    {
      id: "analytics",
      label: "Analytics",
      icon: BarChart3,
      activeColor: "bg-gradient-to-r from-white/15 via-white/10 to-transparent text-white border-t border-white/20 border-l border-white/15 shadow-xl backdrop-blur-xl",
      activeBar: "from-blue-400 to-indigo-500 shadow-blue-400/50",
      iconColor: "text-blue-300",
    },
    {
      id: "settings",
      label: "Settings",
      icon: Settings,
      activeColor: "bg-gradient-to-r from-white/15 via-white/10 to-transparent text-white border-t border-white/20 border-l border-white/15 shadow-xl backdrop-blur-xl",
      activeBar: "from-slate-300 to-slate-100 shadow-white/30",
      iconColor: "text-slate-200",
    },
  ];

  return (
    <aside className="w-64 bg-black/60 border-r border-white/10 flex flex-col justify-between h-screen sticky top-0 backdrop-blur-3xl z-30 select-none shadow-2xl">
      {/* Brand & Logo */}
      <div>
        <div className="p-6 border-b border-white/10 flex items-center justify-between">
          <div
            className="flex items-center gap-3 cursor-pointer group"
            onClick={() => setActiveTab("dashboard")}
          >
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-white/20 via-white/10 to-transparent p-[1px] shadow-xl border border-white/20 group-hover:scale-105 transition-all">
              <div className="w-full h-full bg-black/80 rounded-[15px] flex items-center justify-center backdrop-blur-md">
                <Sparkles className="w-5 h-5 text-cyan-300 group-hover:rotate-12 transition-transform" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-lg text-white tracking-tight">
                  Flow<span className="text-cyan-400">Pilot</span>
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-full bg-white/10 text-white border border-white/20 shadow-sm">
                  AI
                </span>
              </div>
              <p className="text-[11px] text-slate-400">Autonomous Workflows</p>
            </div>
          </div>
        </div>

        {/* Workspace Selector */}
        <div className="px-4 py-3 border-b border-white/10">
          <div className="p-2.5 rounded-2xl bg-black/40 border border-white/10 hover:border-white/25 flex items-center justify-between text-xs cursor-pointer transition-all hover:bg-white/5 backdrop-blur-xl">
            <div className="flex items-center gap-2.5 overflow-hidden">
              <div className="p-1.5 rounded-xl bg-white/10 border border-white/15 text-cyan-300 shrink-0 shadow-inner">
                <Building2 className="w-3.5 h-3.5" />
              </div>
              <div className="truncate">
                <p className="font-semibold text-slate-100 truncate">Acme Corp</p>
                <p className="text-[10px] text-slate-400 truncate">Enterprise Plan</p>
              </div>
            </div>
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0 shadow-sm shadow-emerald-400" />
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="p-3 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                id={`nav-${item.id}`}
                onClick={() => setActiveTab(item.id as NavigationTab)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-sm font-medium transition-all duration-200 relative cursor-pointer ${
                  isActive
                    ? `${item.activeColor} font-bold`
                    : "text-slate-400 hover:text-white hover:bg-white/5"
                }`}
              >
                {isActive && (
                  <span
                    className={`absolute left-0 top-2 bottom-2 w-1 bg-gradient-to-b ${item.activeBar} rounded-r-full shadow-lg`}
                  />
                )}
                <div className="flex items-center gap-3">
                  <Icon
                    className={`w-4 h-4 transition-colors ${
                      isActive ? item.iconColor : "text-slate-400 group-hover:text-slate-200"
                    }`}
                  />
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span
                    className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${
                      item.badgeColor ||
                      "bg-white/10 text-slate-200 border-white/15 shadow-sm"
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* User Profile */}
      <div className="p-4 border-t border-white/10">
        <div className="flex items-center justify-between p-2.5 rounded-2xl bg-black/40 border border-white/10 hover:border-white/20 transition-all backdrop-blur-xl">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center text-white font-bold text-xs shadow-md">
                AR
              </div>
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-black shadow-sm" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-100">Aarush Roy</p>
              <p className="text-[10px] text-slate-400">Head of Operations</p>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-slate-500" />
        </div>
      </div>
    </aside>
  );
};

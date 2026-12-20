import React from "react";
import {
  LayoutDashboard,
  Bot,
  GraduationCap,
  FileText,
  BookmarkCheck,
  CreditCard,
  Wallet,
  Library,
  Home,
  Bus,
  Briefcase,
  Users,
  Banknote,
  CalendarDays,
  FolderLock,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
} from "lucide-react";
import { UserRole } from "../types";

interface SidebarProps {
  collapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  activeRole: UserRole;
}

export const Sidebar: React.FC<SidebarProps> = ({
  collapsed,
  setCollapsed,
  activeTab,
  setActiveTab,
  activeRole,
}) => {
  const menuGroups = [
    {
      title: "Core Services",
      items: [
        { id: "dashboard", label: "General Dashboard", icon: LayoutDashboard },
        { id: "ai-suite", label: "AI Intelligence Suite", icon: Bot },
      ],
    },
    {
      title: "Academic Modules",
      items: [
        { id: "exams", label: "Exams & Schedules", icon: GraduationCap },
        { id: "results", label: "Results & Certificates", icon: FileText },
        { id: "assessments", label: "Internal Assessment", icon: BookmarkCheck },
      ],
    },
    {
      title: "Financials & Wallets",
      items: [
        { id: "fees", label: "Fees & Invoices", icon: CreditCard },
        { id: "wallet", label: "Student Wallet", icon: Wallet },
      ],
    },
    {
      title: "Campus Facilities",
      items: [
        { id: "library", label: "Library ERP", icon: Library },
        { id: "hostel", label: "Hostel Control", icon: Home },
        { id: "transport", label: "Transport & Routing", icon: Bus },
      ],
    },
    {
      title: "Operations & HR",
      items: [
        { id: "placement", label: "Placement Cell", icon: Briefcase },
        { id: "hr", label: "HR Directories", icon: Users },
        { id: "payroll", label: "Payroll & Slips", icon: Banknote },
        { id: "leave", label: "Leave Requests", icon: CalendarDays },
        { id: "docs", label: "Document Locker", icon: FolderLock },
      ],
    },
  ];

  return (
    <aside
      className={`bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 transition-all duration-300 flex flex-col z-40 text-slate-700 dark:text-slate-300 fixed md:static inset-y-0 left-0 ${
        collapsed
          ? "w-0 -translate-x-full md:w-20 md:translate-x-0 overflow-hidden"
          : "w-64 translate-x-0"
      }`}
    >
      {/* College Logo / Header */}
      <div
        className={`h-16 flex items-center border-b border-slate-200 dark:border-slate-800 transition-all duration-300 ${
          collapsed
            ? "justify-center gap-2 px-2"
            : "justify-between px-4"
        }`}
      >
        <div className={`flex items-center overflow-hidden ${collapsed ? "justify-center" : "gap-3 min-w-0"}`}>
          <div
            className={`bg-indigo-600 rounded-lg flex items-center justify-center text-white font-extrabold flex-shrink-0 shadow-md transition-all duration-200 ${
              collapsed ? "w-9 h-9 text-lg" : "w-10 h-10 text-xl"
            }`}
          >
            Σ
          </div>
          {!collapsed && (
            <div className="flex flex-col min-w-0">
              <span className="font-extrabold text-slate-900 dark:text-white leading-tight uppercase tracking-wide text-sm truncate">
                Vidyalaya
              </span>
              <span className="text-3xs text-indigo-600 dark:text-indigo-400 font-bold uppercase tracking-wider truncate">
                AI ERP Enterprise
              </span>
            </div>
          )}
        </div>
        <button
          onClick={() => setCollapsed(!collapsed)}
          className={`p-1.5 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 dark:text-slate-500 hover:text-slate-800 dark:hover:text-white cursor-pointer flex-shrink-0 transition-colors flex items-center justify-center ${
            collapsed ? "bg-slate-100/80 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300" : ""
          }`}
          aria-label={collapsed ? "Expand Sidebar" : "Collapse Sidebar"}
          title={collapsed ? "Expand Sidebar" : "Collapse Sidebar"}
        >
          {collapsed ? (
            <ChevronRight className="h-4 w-4 flex-shrink-0" />
          ) : (
            <ChevronLeft className="h-4 w-4 flex-shrink-0" />
          )}
        </button>
      </div>

      {/* Role Badge */}
      <div className="p-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/40">
        <div className="flex items-center gap-2.5 overflow-hidden">
          <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-indigo-600 dark:text-indigo-400 font-extrabold text-sm flex-shrink-0">
            {activeRole.charAt(0)}
          </div>
          {!collapsed && (
            <div className="flex flex-col min-w-0">
              <span className="text-3xs text-slate-400 dark:text-slate-500 font-bold uppercase tracking-widest">
                Active Persona
              </span>
              <span className="text-xs font-bold text-slate-800 dark:text-slate-100 truncate flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
                {activeRole}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Navigation List */}
      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
        {menuGroups.map((group, gIdx) => (
          <div key={gIdx} className="space-y-1">
            {!collapsed && (
              <h3 className="px-3 text-3xs font-extrabold text-slate-400 dark:text-slate-500 uppercase tracking-widest">
                {group.title}
              </h3>
            )}
            <ul className="space-y-1">
              {group.items.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <li key={item.id}>
                    <button
                      onClick={() => setActiveTab(item.id)}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                        isActive
                          ? "bg-indigo-50 dark:bg-indigo-600/10 text-indigo-600 dark:text-indigo-400 border-l-4 border-indigo-500"
                          : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-150 hover:bg-slate-50 dark:hover:bg-slate-800/50"
                      }`}
                    >
                      <Icon className="h-4 w-4 flex-shrink-0" />
                      {!collapsed && <span className="truncate">{item.label}</span>}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>

      {/* Footer Branding */}
      <div className="p-4 border-t border-slate-200 dark:border-slate-800 text-center bg-slate-50/50 dark:bg-slate-950/20">
        {!collapsed ? (
          <p className="text-3xs text-slate-400 dark:text-slate-500 font-semibold uppercase tracking-widest">
            © 2026 Vidyalaya Inc.<br />Enterprise v4.1.2-GA
          </p>
        ) : (
          <span className="text-slate-400 dark:text-slate-500 text-xs font-extrabold">Σ</span>
        )}
      </div>
    </aside>
  );
};

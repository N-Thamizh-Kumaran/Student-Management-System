import { useState, useEffect } from "react";
import {
  Bell,
  Search,
  Sun,
  Moon,
  Bot,
  User,
  ShieldAlert,
  ArrowRight,
  TrendingUp,
  Award,
  Calendar,
  AlertTriangle,
  History,
  Sparkles,
  HelpCircle,
  Menu,
  ChevronDown,
  Mail,
  Phone,
  MapPin,
  Shield,
  Clock,
} from "lucide-react";
import { Sidebar } from "./components/Sidebar";
import { AiSuite } from "./components/AiSuite";
import { ModuleViews } from "./components/ModuleViews";
import { MOCK_STUDENTS, MOCK_BOOKS, MOCK_EXAMS, MOCK_AUDITS } from "./utils/mockData";
import { UserRole } from "./types";

const ROLES_LIST: { value: UserRole; label: string }[] = [
  { value: "Super Admin", label: "Super Admin" },
  { value: "College Admin", label: "College Admin" },
  { value: "Principal", label: "Principal" },
  { value: "Vice Principal", label: "Vice Principal" },
  { value: "HOD", label: "HOD" },
  { value: "Faculty", label: "Faculty" },
  { value: "Accountant", label: "Accountant" },
  { value: "HR", label: "HR Officer" },
  { value: "Librarian", label: "Librarian" },
  { value: "Office Staff", label: "Office Staff" },
  { value: "Student", label: "Student (Aarav)" },
  { value: "Parent", label: "Parent (Rajesh)" },
];

export const getProfileDetailsByRole = (role: UserRole) => {
  switch (role) {
    case "Super Admin":
      return {
        name: "Dr. Amit Verma",
        id: "EMP-SA-001",
        email: "amit.verma@university.edu",
        dept: "Central Administration",
        status: "Active (On Duty)",
        avatarText: "AV",
        phone: "+1 (555) 019-2831",
        office: "Administrative Block, Suite 101",
        clearances: ["Database Access", "Ledger Approval", "Circular Broadcast", "System Settings"],
      };
    case "College Admin":
      return {
        name: "Prof. Rajeshwari Sen",
        id: "EMP-CA-012",
        email: "r.sen@university.edu",
        dept: "Campus Operations",
        status: "Active",
        avatarText: "RS",
        phone: "+1 (555) 019-3912",
        office: "Main Block, Room 204",
        clearances: ["User Provisioning", "College Audits", "Fee Structure Edits"],
      };
    case "Principal":
      return {
        name: "Dr. Sudhir Deshmukh",
        id: "EMP-PR-002",
        email: "s.deshmukh@university.edu",
        dept: "Executive Office",
        status: "Active (In Meeting)",
        avatarText: "SD",
        phone: "+1 (555) 019-4822",
        office: "Executive wing, Cabin A",
        clearances: ["Academic approvals", "Faculty recruitments", "Disciplinary authority"],
      };
    case "Vice Principal":
      return {
        name: "Dr. Shalini Mehta",
        id: "EMP-VP-003",
        email: "s.mehta@university.edu",
        dept: "Academic Council",
        status: "Active",
        avatarText: "SM",
        phone: "+1 (555) 019-5831",
        office: "Executive wing, Cabin B",
        clearances: ["Schedules approval", "Event permits", "Exam board coordination"],
      };
    case "HOD":
      return {
        name: "Dr. Vikram Kulkarni",
        id: "EMP-HOD-CSE",
        email: "v.kulkarni@university.edu",
        dept: "Computer Science & Engg.",
        status: "Active",
        avatarText: "VK",
        phone: "+1 (555) 019-1084",
        office: "CS Block, Room 402",
        clearances: ["Department budget", "Course assignments", "Detentions approval"],
      };
    case "Faculty":
      return {
        name: "Prof. Ananya Rao",
        id: "EMP-FAC-208",
        email: "ananya.rao@university.edu",
        dept: "Computer Science & Engg.",
        status: "Active (In Class)",
        avatarText: "AR",
        phone: "+1 (555) 019-7521",
        office: "CS Faculty Room, Desk 14",
        clearances: ["Attendance marking", "Internal assessments", "Library checkout"],
      };
    case "Accountant":
      return {
        name: "Harish Chandra",
        id: "EMP-ACC-05",
        email: "h.chandra@university.edu",
        dept: "Finance & Accounts",
        status: "Active",
        avatarText: "HC",
        phone: "+1 (555) 019-6120",
        office: "Accounts Cabin, Room 102",
        clearances: ["Fee verification", "Salary disbursement", "Vendor invoices"],
      };
    case "HR":
      return {
        name: "Meera Nair",
        id: "EMP-HR-18",
        email: "meera.nair@university.edu",
        dept: "Human Resources",
        status: "Active",
        avatarText: "MN",
        phone: "+1 (555) 019-8833",
        office: "Admin Block, Room 105",
        clearances: ["Payroll management", "Leave approval", "Interview scheduling"],
      };
    case "Librarian":
      return {
        name: "Suresh Pillai",
        id: "EMP-LIB-02",
        email: "suresh.pillai@university.edu",
        dept: "Central Library",
        status: "Active",
        avatarText: "SP",
        phone: "+1 (555) 019-3356",
        office: "Library Counter, Ground Floor",
        clearances: ["Book procurement", "OPAC catalogs", "Fine collections"],
      };
    case "Office Staff":
      return {
        name: "Gopal Krishna",
        id: "EMP-OS-44",
        email: "gopal.k@university.edu",
        dept: "General Office",
        status: "Active",
        avatarText: "GK",
        phone: "+1 (555) 019-7711",
        office: "General Enquiry Counter",
        clearances: ["Hall ticket release", "Certificates dispatch", "Postal ledger"],
      };
    case "Student":
      return {
        name: "Aarav Sharma",
        id: "STU-2024-0089",
        email: "aarav.sharma@student.edu",
        dept: "Computer Science (Sem 6)",
        status: "Active (On Campus)",
        avatarText: "AS",
        phone: "+1 (555) 019-1100",
        office: "Hostel Block A, Room 302",
        clearances: ["Fee receipt view", "Book checkouts", "Attendance reports"],
      };
    case "Parent":
      return {
        name: "Rajesh Sharma",
        id: "PAR-2024-442",
        email: "rajesh.sharma@parent.edu",
        dept: "Parent of Aarav Sharma",
        status: "Online",
        avatarText: "RS",
        phone: "+1 (555) 019-1101",
        office: "Residential Address, Block B",
        clearances: ["Fee payment", "Attendance & Grade audits"],
      };
    default:
      return {
        name: "Dr. Amit Verma",
        id: "EMP-SA-001",
        email: "amit.verma@university.edu",
        dept: "Central Administration",
        status: "Active",
        avatarText: "AV",
        phone: "+1 (555) 019-2831",
        office: "Admin Block",
        clearances: ["General System Access"],
      };
  }
};

export default function App() {
  const [collapsed, setCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [activeRole, setActiveRole] = useState<UserRole>("Super Admin");
  const [darkMode, setDarkMode] = useState(false);
  const [showRoleDropdown, setShowRoleDropdown] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);

  // Global wallet state synchronized across views
  const [walletBalance, setWalletBalance] = useState(450.0);

  // Global search state
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<any[]>([]);

  // Notifications drop-down state
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState([
    { id: "N1", title: "Autumn Exam Calendars Out", desc: "Digital Hall Tickets are now downloadable.", time: "10m ago" },
    { id: "N2", title: "Fee Reminder - Semester 6", desc: "Next tuition fee installment due Aug 1st.", time: "2h ago" },
    { id: "N3", title: "Placement Drive: Google India", desc: "Aarav Sharma eligible. Interview schedule set.", time: "1d ago" },
  ]);

  // Handle dark mode toggle
  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [darkMode]);

  // Handle auto-collapsing sidebar depending on viewport (laptop vs iPad vs mobile)
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1024) {
        setCollapsed(true);
      } else {
        setCollapsed(false);
      }
    };
    
    // Call on mount to establish correct initial orientation
    handleResize();
    
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Handle global search
  const handleGlobalSearch = (query: string) => {
    setSearchQuery(query);
    if (!query.trim()) {
      setSearchResults([]);
      return;
    }

    const matches: any[] = [];
    // Search students
    MOCK_STUDENTS.forEach((s) => {
      if (s.name.toLowerCase().includes(query.toLowerCase()) || s.studentId.toLowerCase().includes(query.toLowerCase())) {
        matches.push({ type: "Student", title: s.name, subtitle: `${s.studentId} • ${s.department}` });
      }
    });

    // Search books
    MOCK_BOOKS.forEach((b) => {
      if (b.title.toLowerCase().includes(query.toLowerCase()) || b.id.toLowerCase().includes(query.toLowerCase())) {
        matches.push({ type: "Book", title: b.title, subtitle: `Library OPAC • Shelf: ${b.shelfLocation}` });
      }
    });

    // Search exams
    MOCK_EXAMS.forEach((e) => {
      if (e.subjectName.toLowerCase().includes(query.toLowerCase()) || e.subjectCode.toLowerCase().includes(query.toLowerCase())) {
        matches.push({ type: "Exam", title: e.subjectName, subtitle: `Room ${e.room} • Invigilator: ${e.invigilator}` });
      }
    });

    setSearchResults(matches);
  };

  return (
    <div className={`min-h-screen bg-slate-50 dark:bg-slate-950 flex transition-colors duration-300 ${darkMode ? "dark" : ""}`}>
      {/* Sidebar Navigation */}
      <Sidebar
        collapsed={collapsed}
        setCollapsed={setCollapsed}
        activeTab={activeTab}
        setActiveTab={(tab) => {
          setActiveTab(tab);
          setSearchQuery("");
          setSearchResults([]);
        }}
        activeRole={activeRole}
      />

      {/* Sidebar Overlay Backdrop on Mobile/Tablet */}
      {!collapsed && (
        <div
          className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs z-35 md:hidden"
          onClick={() => setCollapsed(true)}
          title="Close Sidebar"
        />
      )}

      {/* Main Workspace Frame */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="h-16 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 md:px-6 flex items-center justify-between gap-4 z-30 transition-colors duration-300">
          {/* Mobile Sidebar Toggle Button */}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="md:hidden p-2 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300"
            aria-label="Toggle Menu"
          >
            <Menu className="h-5 w-5" />
          </button>

          {/* Search Bar - Global Everywhere */}
          <div className="relative flex-1 max-w-md hidden sm:block">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search everywhere (e.g. Aarav, Compiler, Book)..."
                value={searchQuery}
                onChange={(e) => handleGlobalSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-xs focus:outline-none focus:border-indigo-500 text-slate-800 dark:text-slate-200"
              />
            </div>

            {/* Live Search Results */}
            {searchResults.length > 0 && (
              <div className="absolute top-11 left-0 right-0 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-xl z-50 p-2 space-y-1">
                <span className="px-3 py-1.5 text-3xs font-bold text-slate-400 uppercase tracking-wider block border-b dark:border-slate-800">
                  Global Search Matches
                </span>
                <div className="max-h-60 overflow-y-auto">
                  {searchResults.map((res, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        setSearchQuery("");
                        setSearchResults([]);
                        if (res.type === "Exam") setActiveTab("exams");
                        if (res.type === "Book") setActiveTab("library");
                      }}
                      className="w-full text-left px-3 py-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 flex justify-between items-center text-xs"
                    >
                      <div>
                        <span className="font-bold text-slate-800 dark:text-slate-100 block">{res.title}</span>
                        <span className="text-3xs text-slate-500">{res.subtitle}</span>
                      </div>
                      <span className="text-3xs bg-indigo-50 dark:bg-indigo-950 text-indigo-600 px-2 py-0.5 rounded font-bold">
                        {res.type}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Settings & Role Panel */}
          <div className="flex items-center gap-3">
            {/* Persona Toggler */}
            <div className="flex items-center gap-2 relative" id="persona-selector">
              <span className="text-2xs font-semibold text-slate-500 hidden lg:inline">Persona Mode:</span>
              <button
                onClick={() => {
                  setShowRoleDropdown(!showRoleDropdown);
                  setShowNotifications(false);
                  setShowProfileDropdown(false);
                }}
                className={`border text-2xs font-bold px-2.5 py-1.5 rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer ${
                  showRoleDropdown
                    ? "bg-indigo-50 dark:bg-indigo-950/40 border-indigo-300 dark:border-indigo-800/80 text-indigo-600 dark:text-indigo-400"
                    : "bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                }`}
                aria-haspopup="listbox"
                aria-expanded={showRoleDropdown}
              >
                <span className="whitespace-nowrap">
                  {ROLES_LIST.find((r) => r.value === activeRole)?.label || activeRole}
                </span>
                <ChevronDown className={`h-3 w-3 transition-transform duration-200 ${showRoleDropdown ? "rotate-180" : ""}`} />
              </button>

              {showRoleDropdown && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setShowRoleDropdown(false)}
                    title="Close Dropdown"
                  />
                  <div className="absolute right-0 top-full mt-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-xl w-48 py-1.5 z-50 overflow-hidden animate-dropdown-in">
                    <div className="max-h-64 overflow-y-auto">
                      {ROLES_LIST.map((roleObj) => (
                        <button
                          key={roleObj.value}
                          onClick={() => {
                            setActiveRole(roleObj.value);
                            setShowRoleDropdown(false);
                            setShowProfileDropdown(false);
                          }}
                          className={`w-full text-left px-3 py-2 text-2xs font-bold transition-colors flex items-center justify-between ${
                            activeRole === roleObj.value
                              ? "bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400"
                              : "text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-white"
                          }`}
                        >
                          <span>{roleObj.label}</span>
                          {activeRole === roleObj.value && (
                            <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 dark:bg-indigo-400" />
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Dark Mode Switcher */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors"
              aria-label="Toggle Theme"
            >
              {darkMode ? <Sun className="h-4 w-4 text-amber-500" /> : <Moon className="h-4 w-4" />}
            </button>

            {/* Notifications Center */}
            <div className="relative">
              <button
                onClick={() => {
                  setShowNotifications(!showNotifications);
                  setShowRoleDropdown(false);
                  setShowProfileDropdown(false);
                }}
                className={`p-2 rounded-lg relative transition-colors cursor-pointer ${
                  showNotifications
                    ? "bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 border border-indigo-200/40 dark:border-indigo-800/40"
                    : "hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300"
                }`}
                aria-label="Notifications"
                aria-expanded={showNotifications}
              >
                <Bell className="h-4 w-4" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500 animate-ping" />
              </button>

              {showNotifications && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setShowNotifications(false)}
                    title="Close Notifications"
                  />
                  <div className="absolute right-[-52px] sm:right-0 top-full mt-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-xl w-72 p-3 z-50 space-y-2 text-xs animate-dropdown-in">
                    <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-2">
                      <span className="font-bold text-slate-800 dark:text-slate-100">Campus Circulars & Alerts</span>
                      <button
                        onClick={() => setNotifications([])}
                        className="text-2xs text-indigo-600 dark:text-indigo-400 font-bold hover:underline cursor-pointer"
                      >
                        Clear all
                      </button>
                    </div>
                    <div className="space-y-2 max-h-52 overflow-y-auto">
                      {notifications.length > 0 ? (
                        notifications.map((n) => (
                          <div key={n.id} className="p-2.5 bg-slate-50 dark:bg-slate-950/40 border border-slate-100 dark:border-slate-800/80 rounded-lg space-y-1">
                            <div className="flex justify-between font-bold text-slate-800 dark:text-slate-200">
                              <span>{n.title}</span>
                              <span className="text-3xs text-slate-400 dark:text-slate-500">{n.time}</span>
                            </div>
                            <p className="text-3xs text-slate-500 dark:text-slate-400 leading-normal">{n.desc}</p>
                          </div>
                        ))
                      ) : (
                        <p className="text-center text-slate-400 dark:text-slate-500 py-4 text-3xs font-medium">No unread notifications.</p>
                      )}
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* User Profile Info */}
            <div className="relative">
              <button
                onClick={() => {
                  setShowProfileDropdown(!showProfileDropdown);
                  setShowNotifications(false);
                  setShowRoleDropdown(false);
                }}
                className={`h-8 w-8 rounded-full bg-gradient-to-tr from-indigo-500 to-indigo-600 hover:from-indigo-600 hover:to-indigo-700 text-white flex items-center justify-center font-bold text-xs flex-shrink-0 cursor-pointer shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 dark:focus:ring-offset-slate-900 ${
                  showProfileDropdown ? "ring-2 ring-indigo-500 ring-offset-2 dark:ring-offset-slate-900 scale-105" : ""
                }`}
                aria-label="User Profile Details"
                aria-expanded={showProfileDropdown}
              >
                <span className="font-bold tracking-tight uppercase">
                  {getProfileDetailsByRole(activeRole).avatarText}
                </span>
              </button>

              {showProfileDropdown && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setShowProfileDropdown(false)}
                    title="Close Profile Details"
                  />
                  <div className="absolute right-0 top-full mt-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl w-80 p-4 z-50 space-y-4 text-xs animate-dropdown-in">
                    {/* Header Info */}
                    <div className="flex items-center gap-3 border-b border-slate-100 dark:border-slate-800/80 pb-3">
                      <div className="h-12 w-12 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-600 text-white flex items-center justify-center font-extrabold text-sm shadow-inner">
                        {getProfileDetailsByRole(activeRole).avatarText}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="font-bold text-slate-800 dark:text-slate-100 truncate">
                          {getProfileDetailsByRole(activeRole).name}
                        </div>
                        <div className="flex items-center gap-1.5 mt-0.5">
                          <span className="inline-flex items-center text-3xs font-extrabold bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 border border-indigo-200/40 dark:border-indigo-800/40 px-1.5 py-0.5 rounded-full uppercase tracking-wider">
                            {activeRole}
                          </span>
                        </div>
                        <div className="flex items-center gap-1 mt-1 text-4xs font-bold text-emerald-500">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                          <span>{getProfileDetailsByRole(activeRole).status}</span>
                        </div>
                      </div>
                    </div>

                    {/* Meta Fields */}
                    <div className="space-y-2 text-2xs text-slate-600 dark:text-slate-300">
                      <div className="flex items-center justify-between py-1 border-b border-slate-50 dark:border-slate-800/30">
                        <span className="text-slate-400 font-bold uppercase tracking-wider text-4xs">ID Reference</span>
                        <span className="font-mono font-bold text-slate-800 dark:text-slate-200">
                          {getProfileDetailsByRole(activeRole).id}
                        </span>
                      </div>
                      <div className="flex items-center justify-between py-1 border-b border-slate-50 dark:border-slate-800/30">
                        <span className="text-slate-400 font-bold uppercase tracking-wider text-4xs">Department</span>
                        <span className="font-bold text-slate-800 dark:text-slate-200 truncate max-w-[180px]">
                          {getProfileDetailsByRole(activeRole).dept}
                        </span>
                      </div>

                      {/* Contact items */}
                      <div className="pt-1.5 space-y-2">
                        <div className="flex items-center gap-2.5 hover:text-slate-950 dark:hover:text-white transition-colors">
                          <Mail className="h-3.5 w-3.5 text-slate-400 flex-shrink-0" />
                          <span className="truncate">{getProfileDetailsByRole(activeRole).email}</span>
                        </div>
                        <div className="flex items-center gap-2.5 hover:text-slate-950 dark:hover:text-white transition-colors">
                          <Phone className="h-3.5 w-3.5 text-slate-400 flex-shrink-0" />
                          <span>{getProfileDetailsByRole(activeRole).phone}</span>
                        </div>
                        <div className="flex items-center gap-2.5 hover:text-slate-950 dark:hover:text-white transition-colors">
                          <MapPin className="h-3.5 w-3.5 text-slate-400 flex-shrink-0" />
                          <span className="truncate">{getProfileDetailsByRole(activeRole).office}</span>
                        </div>
                      </div>
                    </div>

                    {/* Access Privileges Block */}
                    <div className="bg-slate-50 dark:bg-slate-950/40 border border-slate-100 dark:border-slate-800/80 rounded-xl p-2.5 space-y-1.5">
                      <div className="text-3xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                        <Shield className="h-3.5 w-3.5 text-indigo-500" />
                        <span>System Clearances</span>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {getProfileDetailsByRole(activeRole).clearances.map((c) => (
                          <span
                            key={c}
                            className="text-4xs font-extrabold px-1.5 py-0.5 rounded bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200/40 dark:border-slate-800/40"
                          >
                            {c}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Lock Session action button */}
                    <div className="pt-1">
                      <button
                        onClick={(e) => {
                          const target = e.currentTarget;
                          target.innerText = "SESSION LOCKED ✓";
                          target.classList.add("text-emerald-500", "dark:text-emerald-400", "border-emerald-200", "dark:border-emerald-800/50");
                          setTimeout(() => {
                            setShowProfileDropdown(false);
                          }, 1000);
                        }}
                        className="w-full text-center py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800/80 rounded-xl text-3xs font-extrabold tracking-wider uppercase text-slate-700 dark:text-slate-300 transition-all cursor-pointer"
                      >
                        Secure Lock Session
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </header>

        {/* Workspace Body */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
          {/* Breadcrumbs Navigation */}
          <div className="flex items-center gap-2 text-2xs font-semibold text-slate-400">
            <span>University ERP</span>
            <ArrowRight className="h-3 w-3" />
            <span className="text-indigo-600 dark:text-indigo-400 capitalize">
              {activeTab === "dashboard" ? `${activeRole} Dashboard` : activeTab}
            </span>
          </div>

          {/* TAB 1: GENERAL DASHBOARDS */}
          {activeTab === "dashboard" && (
            <div className="space-y-6">
              {/* Core Header Banner */}
              <div className="bg-slate-900 border border-slate-800 text-white p-6 md:p-8 rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-6 shadow-md relative overflow-hidden">
                <div className="space-y-2.5 z-10">
                  <span className="text-3xs font-extrabold uppercase tracking-widest bg-indigo-600/20 text-indigo-400 border border-indigo-500/30 px-3 py-1 rounded-full">
                    Institution Portal Mode
                  </span>
                  <h1 className="text-2xl font-black tracking-tight md:text-3xl uppercase">
                    Welcome Back, {activeRole === "Student" ? "Aarav Sharma" : activeRole === "Parent" ? "Rajesh Sharma" : activeRole}!
                  </h1>
                  <p className="text-xs text-slate-400 max-w-xl leading-relaxed font-sans">
                    You are accessing Vidyalaya’s autonomous campus network. All continuous marks uploads, fee ledger settlements, and OPAC returns are synchronized live with real-time PostgreSQL database layers.
                  </p>
                </div>
                <div className="flex-shrink-0 z-10 bg-slate-950/50 border border-slate-800 p-4 rounded-xl">
                  <span className="text-3xs font-extrabold text-slate-500 uppercase tracking-widest block">Campus Status</span>
                  <span className="text-xs font-bold text-emerald-400 mt-1 block">● Core Systems Online</span>
                </div>
                {/* Decorative absolute background shape */}
                <div className="absolute right-0 bottom-0 top-0 w-1/3 bg-white/2 skew-x-12 pointer-events-none" />
              </div>

              {/* ----------------- SUPER ADMIN / COLLEGE ADMIN DASHBOARD ----------------- */}
              {(activeRole === "Super Admin" || activeRole === "College Admin") && (
                <div className="space-y-6" id="super-admin-dashboard">
                  {/* KPI Grid Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {/* Card 1: Students */}
                    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 rounded-2xl shadow-sm flex flex-col justify-between">
                      <div>
                        <span className="text-3xs font-extrabold text-slate-400 dark:text-slate-500 uppercase tracking-widest block">Total Students</span>
                        <p className="text-2xl font-black text-slate-800 dark:text-slate-100 mt-1">14,208</p>
                      </div>
                      <span className="text-3xs text-emerald-600 font-bold block mt-2 uppercase tracking-wider">Capacity 94%</span>
                    </div>

                    {/* Card 2: Faculty */}
                    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 rounded-2xl shadow-sm flex flex-col justify-between">
                      <div>
                        <span className="text-3xs font-extrabold text-slate-400 dark:text-slate-500 uppercase tracking-widest block">Active Staff</span>
                        <p className="text-2xl font-black text-slate-800 dark:text-slate-100 mt-1">842</p>
                      </div>
                      <span className="text-3xs text-indigo-500 font-bold block mt-2 uppercase tracking-wider">Teacher Ratio 1:10</span>
                    </div>

                    {/* Card 3: Revenue with top indigo accent */}
                    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 border-t-4 border-t-indigo-500 p-5 rounded-2xl shadow-sm flex flex-col justify-between">
                      <div>
                        <span className="text-3xs font-extrabold text-slate-400 dark:text-slate-500 uppercase tracking-widest block">Revenue YTD</span>
                        <p className="text-2xl font-black text-slate-800 dark:text-slate-100 mt-1">$4.2M</p>
                      </div>
                      <span className="text-3xs text-emerald-600 font-bold block mt-2 uppercase tracking-wider">Installments active</span>
                    </div>

                    {/* Card 4: AI Dropout Risk (Solid Indigo Gradient) */}
                    <div className="bg-indigo-600 dark:bg-indigo-700 text-white rounded-2xl p-5 shadow-md flex flex-col justify-between min-h-[120px]">
                      <div>
                        <span className="text-3xs font-extrabold text-indigo-200 uppercase tracking-widest block">AI Dropout Risk</span>
                        <p className="text-2xl font-black mt-1">1.2%</p>
                      </div>
                      <span className="text-3xs text-emerald-300 font-bold block mt-2 uppercase tracking-wider">Highly Stable Rate</span>
                    </div>
                  </div>

                  {/* Operational Trend & Departmental Load & Quick Actions */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    {/* Performance Trends Line Graph (8 cols) */}
                    <div className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-sm space-y-4">
                      <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-3">
                        <div>
                          <span className="text-3xs font-extrabold text-indigo-500 dark:text-indigo-400 uppercase tracking-widest block">Performance trends</span>
                          <h3 className="text-sm font-black text-slate-800 dark:text-slate-100 uppercase tracking-wide mt-0.5">Revenue & Fee Collections</h3>
                        </div>
                        <span className="text-3xs font-bold text-slate-500 bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-md uppercase tracking-wider">Autumn Term 2026</span>
                      </div>

                      {/* Customized SVG Area Chart */}
                      <div className="relative h-[220px] w-full bg-slate-50 dark:bg-slate-950 p-2 rounded-xl border border-slate-150 dark:border-slate-850">
                        <svg className="w-full h-full" viewBox="0 0 400 150" preserveAspectRatio="none">
                          <defs>
                            <linearGradient id="gradient-area" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="#4f46e5" stopOpacity="0.4" />
                              <stop offset="100%" stopColor="#4f46e5" stopOpacity="0.0" />
                            </linearGradient>
                          </defs>
                          {/* Grid Lines */}
                          <line x1="0" y1="30" x2="400" y2="30" stroke="#cbd5e1" strokeWidth="0.5" strokeDasharray="3" />
                          <line x1="0" y1="80" x2="400" y2="80" stroke="#cbd5e1" strokeWidth="0.5" strokeDasharray="3" />
                          <line x1="0" y1="130" x2="400" y2="130" stroke="#cbd5e1" strokeWidth="0.5" strokeDasharray="3" />
                          {/* Main area path */}
                          <path
                            d="M 10,130 Q 80,40 160,100 T 320,30 T 390,130 Z"
                            fill="url(#gradient-area)"
                          />
                          {/* Main line path */}
                          <path
                            d="M 10,130 Q 80,40 160,100 T 320,30 T 390,130"
                            fill="none"
                            stroke="#4f46e5"
                            strokeWidth="2.5"
                          />
                        </svg>
                      </div>
                    </div>

                    {/* Departmental Load Progress Bars (4 cols) */}
                    <div className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-sm space-y-4">
                      <span className="text-3xs font-extrabold text-indigo-500 dark:text-indigo-400 uppercase tracking-widest block">Operational Load</span>
                      <h3 className="text-sm font-black text-slate-800 dark:text-slate-100 uppercase tracking-wide">Departmental Load</h3>
                      
                      <div className="space-y-4 pt-2">
                        {/* CS */}
                        <div className="space-y-1.5">
                          <div className="flex justify-between items-center text-xs">
                            <span className="font-bold text-slate-700 dark:text-slate-300">Computer Science</span>
                            <span className="w-10 h-5 rounded-md bg-amber-100 text-amber-600 font-extrabold text-3xs flex items-center justify-center">94%</span>
                          </div>
                          <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                            <div className="bg-amber-500 h-full rounded-full" style={{ width: "94%" }}></div>
                          </div>
                        </div>

                        {/* Mech */}
                        <div className="space-y-1.5">
                          <div className="flex justify-between items-center text-xs">
                            <span className="font-bold text-slate-700 dark:text-slate-300">Mech Engineering</span>
                            <span className="w-10 h-5 rounded-md bg-blue-100 text-blue-600 font-extrabold text-3xs flex items-center justify-center">82%</span>
                          </div>
                          <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                            <div className="bg-blue-500 h-full rounded-full" style={{ width: "82%" }}></div>
                          </div>
                        </div>

                        {/* Medicine */}
                        <div className="space-y-1.5">
                          <div className="flex justify-between items-center text-xs">
                            <span className="font-bold text-slate-700 dark:text-slate-300">Medicine</span>
                            <span className="w-10 h-5 rounded-md bg-rose-100 text-rose-600 font-extrabold text-3xs flex items-center justify-center">98%</span>
                          </div>
                          <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                            <div className="bg-rose-500 h-full rounded-full" style={{ width: "98%" }}></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Quick Actions Panel & Audit Logs Grid */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    {/* Audit Logs Table (8 cols) */}
                    <div className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-sm space-y-4">
                      <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
                        <History className="h-4 w-4 text-slate-500" />
                        <h3 className="text-sm font-black text-slate-800 dark:text-slate-100 uppercase tracking-wide">Immutable System Audit Logs</h3>
                      </div>
                      <div className="space-y-2 overflow-y-auto max-h-[190px]">
                        {MOCK_AUDITS.map((log) => (
                          <div key={log.id} className="p-3 bg-slate-50 dark:bg-slate-950/40 border border-slate-150 dark:border-slate-850 rounded-xl text-3xs flex justify-between items-center">
                            <div className="space-y-1">
                              <span className="font-extrabold text-indigo-500 dark:text-indigo-400 block uppercase tracking-wider">{log.action}</span>
                              <span className="text-slate-500 font-semibold">User ID: {log.user}</span>
                            </div>
                            <span className="text-slate-400 font-mono text-2xs">{log.timestamp}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Quick Actions Panel (4 cols) */}
                    <div className="lg:col-span-4 bg-slate-900 dark:bg-slate-900 text-white rounded-2xl p-5 shadow-lg flex flex-col justify-between">
                      <div className="space-y-3">
                        <span className="text-3xs font-extrabold text-indigo-400 uppercase tracking-widest block">Admin Control</span>
                        <h3 className="text-sm font-black uppercase tracking-wide">Quick Action Suite</h3>
                        
                        <div className="grid grid-cols-2 gap-2 pt-1">
                          <button
                            onClick={() => alert("Redirecting to HR Portal to Add Faculty.")}
                            className="p-3 bg-slate-800 hover:bg-slate-750 border border-slate-700 rounded-xl flex flex-col items-center justify-center gap-1.5 transition-all group"
                          >
                            <span className="text-xs font-bold uppercase tracking-wider text-slate-300 group-hover:text-white">Add Faculty</span>
                          </button>
                          <button
                            onClick={() => alert("Downloading secure platform audit registers (PDF).")}
                            className="p-3 bg-slate-800 hover:bg-slate-750 border border-slate-700 rounded-xl flex flex-col items-center justify-center gap-1.5 transition-all group"
                          >
                            <span className="text-xs font-bold uppercase tracking-wider text-slate-300 group-hover:text-white">Export Logs</span>
                          </button>
                        </div>
                      </div>

                      <button
                        onClick={() => alert("Action triggered: Academic Examination results signed & uploaded to blockchain-backed state.")}
                        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white p-3 rounded-xl flex items-center justify-center gap-2 font-black text-xs uppercase tracking-widest mt-4 transition-all shadow-md shadow-indigo-950"
                      >
                        Publish Exam Results
                      </button>
                    </div>
                  </div>

                  {/* Footer Activity Bar with Avatar stack */}
                  <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl h-14 px-6 flex items-center justify-between shadow-sm">
                    <span className="text-3xs font-extrabold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Global Connection Stream</span>
                    <div className="flex items-center gap-3">
                      <div className="flex -space-x-2 overflow-hidden">
                        <div className="inline-block h-6 w-6 rounded-full ring-2 ring-white dark:ring-slate-900 bg-amber-500 text-white font-extrabold text-4xs flex items-center justify-center">AS</div>
                        <div className="inline-block h-6 w-6 rounded-full ring-2 ring-white dark:ring-slate-900 bg-indigo-500 text-white font-extrabold text-4xs flex items-center justify-center">RS</div>
                        <div className="inline-block h-6 w-6 rounded-full ring-2 ring-white dark:ring-slate-900 bg-rose-500 text-white font-extrabold text-4xs flex items-center justify-center">AJ</div>
                      </div>
                      <span className="text-3xs text-emerald-500 font-bold uppercase tracking-wider">● 3 Users Active in Session</span>
                    </div>
                  </div>
                </div>
              )}

              {/* ----------------- PRINCIPAL / VICE PRINCIPAL DASHBOARD ----------------- */}
              {(activeRole === "Principal" || activeRole === "Vice Principal") && (
                <div className="space-y-6" id="principal-dashboard">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {[
                      { title: "Total Enrolled Strength", value: "5,000 Students", change: "Capacity: 94%" },
                      { title: "Placement Drive Placed Rate", value: "82% Placed", change: "Recruiters Drives: 15 active" },
                      { title: "Average Campus CGPA", value: "8.15 GPA", change: "Passing Rate: 98.4%" },
                      { title: "Approved Leaves of Absence", value: "4 Faculty Today", change: "Proxy Classes Assigned" },
                    ].map((card, idx) => (
                      <div key={idx} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 rounded-2xl shadow-sm space-y-1">
                        <span className="text-2xs font-semibold text-slate-500 uppercase tracking-wider">{card.title}</span>
                        <p className="text-xl font-black text-slate-800 dark:text-slate-100">{card.value}</p>
                        <span className="text-3xs text-indigo-600 font-bold block">{card.change}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* ----------------- FACULTY / HOD DASHBOARD ----------------- */}
              {(activeRole === "Faculty" || activeRole === "HOD") && (
                <div className="space-y-6" id="faculty-dashboard">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {[
                      { title: "Assigned Lecture Slots Today", value: "4 slots", change: "Next: compiler design LH-302" },
                      { title: "Leave Balance (FY26)", value: "12 days balance", change: "Pending requests: 1" },
                      { title: "Subject Attendance Average", value: "92.4% Average", change: "Discrete Math lowest at 81%" },
                      { title: "Students Flagged At-Risk", value: "2 Students", change: "Dropout alerts triggered" },
                    ].map((card, idx) => (
                      <div key={idx} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 rounded-2xl shadow-sm space-y-1">
                        <span className="text-2xs font-semibold text-slate-500 uppercase tracking-wider">{card.title}</span>
                        <p className="text-xl font-black text-slate-800 dark:text-slate-100">{card.value}</p>
                        <span className="text-3xs text-red-500 font-bold block">{card.change}</span>
                      </div>
                    ))}
                  </div>

                  {/* Marks Entry Portal Shortcut */}
                  <div className="bg-white dark:bg-slate-900 border p-6 rounded-2xl shadow-sm space-y-4">
                    <h3 className="text-sm font-bold text-slate-700 dark:text-slate-300">Quick Faculty Marksheets Submission</h3>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-xs">
                      <div>
                        <label className="block text-2xs font-semibold text-slate-500 mb-1">Subject Code</label>
                        <select className="w-full bg-slate-50 dark:bg-slate-950 border px-3 py-2 rounded-lg">
                          <option>CS3401 - Database Systems</option>
                          <option>CS3402 - Computer Networks</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-2xs font-semibold text-slate-500 mb-1">Student Register No</label>
                        <input type="text" placeholder="e.g. 312223104001" className="w-full bg-slate-50 dark:bg-slate-950 border px-3 py-2 rounded-lg" />
                      </div>
                      <div>
                        <label className="block text-2xs font-semibold text-slate-500 mb-1">Marks (Out of 100)</label>
                        <input type="number" placeholder="e.g. 88" className="w-full bg-slate-50 dark:bg-slate-950 border px-3 py-2 rounded-lg" />
                      </div>
                      <button
                        onClick={() => alert("Marks logged. Forwarded to HOD for secure digital signature lock.")}
                        className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold py-2 rounded-lg self-end h-9"
                      >
                        Authorize & Upload Marks
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* ----------------- ACCOUNTANT / HR DASHBOARD ----------------- */}
              {(activeRole === "Accountant" || activeRole === "HR") && (
                <div className="space-y-6" id="accountant-dashboard">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {[
                      { title: "Daily Cash Ledger Collection", value: "$185,420 Collected", change: "UPI Gateway: 84% usage" },
                      { title: "Pending Invoices Flagged", value: "142 Defaulters", change: "Outstanding: $450,000" },
                      { title: "Staff Salary Disbursements", value: "$420,000 Disbursed", change: "TDS / PF Remitted securely" },
                    ].map((card, idx) => (
                      <div key={idx} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 rounded-2xl shadow-sm space-y-1">
                        <span className="text-2xs font-semibold text-slate-500 uppercase tracking-wider">{card.title}</span>
                        <p className="text-xl font-black text-slate-800 dark:text-slate-100">{card.value}</p>
                        <span className="text-3xs text-indigo-600 font-bold block">{card.change}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* ----------------- STUDENT / PARENT DASHBOARD ----------------- */}
              {(activeRole === "Student" || activeRole === "Parent") && (
                <div className="space-y-6" id="student-parent-dashboard">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {[
                      { title: "Class Attendance Rate", value: "94.5% Present", change: "Present: 85 days | Leave: 2 days" },
                      { title: "Cumulative GPA Average", value: "9.12 / 10.00 CGPA", change: "Rank in class: 3rd" },
                      { title: "Pending Tuition Fees", value: "$25,000 Outstanding", change: "Installment due Aug 1" },
                      { title: "Smart Wallet Balance", value: `$${walletBalance.toFixed(2)} Available`, change: "Cafeteria NFC card linked" },
                    ].map((card, idx) => (
                      <div key={idx} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 rounded-2xl shadow-sm space-y-1">
                        <span className="text-2xs font-semibold text-slate-500 uppercase tracking-wider">{card.title}</span>
                        <p className="text-xl font-black text-slate-800 dark:text-slate-100">{card.value}</p>
                        <span className="text-3xs text-indigo-600 font-bold block">{card.change}</span>
                      </div>
                    ))}
                  </div>

                  {/* Today's Timetable Grid & Due Assignments */}
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2 bg-white dark:bg-slate-900 border p-5 rounded-2xl shadow-sm space-y-4">
                      <span className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider block">
                        Today's Lecture Timetable (Autumn 2026)
                      </span>
                      <div className="space-y-3 text-xs">
                        {[
                          { slot: "Slot 1 (08:30 AM)", sub: "Discrete Mathematics", room: "LH-201", prof: "Dr. Swamy" },
                          { slot: "Slot 2 (10:00 AM)", sub: "Machine Learning Lab", room: "Lab-3", prof: "Prof. Jenkins" },
                        ].map((time, idx) => (
                          <div key={idx} className="p-3 border rounded-xl flex justify-between bg-slate-50/50 dark:bg-slate-950/20">
                            <div>
                              <span className="font-bold text-slate-800 dark:text-slate-200">{time.sub}</span>
                              <span className="text-3xs text-slate-400 block">{time.prof}</span>
                            </div>
                            <div className="text-right">
                              <span className="font-mono text-indigo-600 font-bold block">{time.slot}</span>
                              <span className="text-3xs text-slate-400">Room: {time.room}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="bg-slate-50 dark:bg-slate-950/40 border p-4 rounded-2xl shadow-sm space-y-3">
                      <span className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider block">
                        Academic Notice Board
                      </span>
                      <div className="space-y-2 text-2xs text-slate-600 dark:text-slate-400">
                        <div className="border-b pb-2">
                          <span className="font-bold block text-slate-800 dark:text-slate-300">Google India Recruiter Drive</span>
                          <p>B.E. CSE / B.Tech IT eligibility released. Register on Placement Cell tab.</p>
                        </div>
                        <div>
                          <span className="font-bold block text-slate-800 dark:text-slate-300">Autumn Semester Exam Schedule</span>
                          <p>Exams starting from July 20th. Digital tickets now downloadable.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: AI SUITE */}
          {activeTab === "ai-suite" && <AiSuite activeRole={activeRole} />}

          {/* TAB 3: OTHER DETAILED MODULES */}
          {activeTab !== "dashboard" && activeTab !== "ai-suite" && (
            <ModuleViews
              activeModule={activeTab}
              activeRole={activeRole}
              walletBalance={walletBalance}
              setWalletBalance={setWalletBalance}
            />
          )}
        </main>
      </div>
    </div>
  );
}

import React, { useState } from "react";
import {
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
  Printer,
  CheckCircle,
  AlertOctagon,
  Search,
  Plus,
  RefreshCw,
  QrCode,
  MapPin,
  FileDown,
  UploadCloud,
  CheckCircle2,
} from "lucide-react";
import {
  MOCK_EXAMS,
  MOCK_RESULTS,
  MOCK_FEES,
  MOCK_WALLETS,
  MOCK_BOOKS,
  MOCK_HOSTELS,
  MOCK_ROUTES,
  MOCK_JOBS,
  MOCK_STAFF,
  MOCK_LEAVES,
} from "../utils/mockData";
import { UserRole } from "../types";

interface ModuleViewsProps {
  activeModule: string;
  activeRole: UserRole;
  walletBalance: number;
  setWalletBalance: React.Dispatch<React.SetStateAction<number>>;
}

export const ModuleViews: React.FC<ModuleViewsProps> = ({
  activeModule,
  activeRole,
  walletBalance,
  setWalletBalance,
}) => {
  // Exams module states
  const [exams, setExams] = useState(MOCK_EXAMS);
  const [showHallTicket, setShowHallTicket] = useState(false);
  const [hallTicketStudent, setHallTicketStudent] = useState({
    name: "Aarav Sharma",
    rollNo: "23CS101",
    dept: "CSE",
    examsCount: 3,
  });

  // Results module states
  const [results, setResults] = useState(MOCK_RESULTS);
  const [verifyId, setVerifyId] = useState("");
  const [verifyStatus, setVerifyStatus] = useState<string | null>(null);

  // Assessment states
  const [mlScore, setMlScore] = useState(18);
  const [behaviorScore, setBehaviorScore] = useState(90);
  const [assignmentSubmissions, setAssignmentSubmissions] = useState([
    { id: "A1", title: "ML Gradient Descent Implementation", status: "Submitted", score: "9/10" },
    { id: "A2", title: "Compiler Parser Optimization", status: "Pending", score: "N/A" },
  ]);

  // Fee module states
  const [feeInvoices, setFeeInvoices] = useState(MOCK_FEES);
  const [checkoutAmount, setCheckoutAmount] = useState<number>(0);
  const [checkoutCategory, setCheckoutCategory] = useState("");
  const [paymentGateway, setPaymentGateway] = useState("UPI");
  const [showPaymentModal, setShowPaymentModal] = useState(false);

  // Wallet module states
  const [walletTxns, setWalletTxns] = useState(MOCK_WALLETS);
  const [terminalCategory, setTerminalCategory] = useState("Cafeteria Lunch");
  const [terminalAmount, setTerminalAmount] = useState("85");

  // Library module states
  const [books, setBooks] = useState(MOCK_BOOKS);
  const [bookSearch, setBookSearch] = useState("");

  // Hostel module states
  const [outPassReason, setOutPassReason] = useState("");
  const [outPassHistory, setOutPassHistory] = useState<Array<{ reason: string; date: string; status: string }>>([
    { reason: "Weekend visit home", date: "2026-07-04", status: "Approved" },
  ]);

  // Transport module states
  const [activeRouteIdx, setActiveRouteIdx] = useState(0);

  // Placement states
  const [appliedJobs, setAppliedJobs] = useState<Record<string, boolean>>({});

  // HR & Payroll states
  const [staffList, setStaffList] = useState(MOCK_STAFF);
  const [selectedStaffPayslip, setSelectedStaffPayslip] = useState<any>(MOCK_STAFF[0]);
  const [showPayslipPrint, setShowPayslipPrint] = useState(false);

  // Leave states
  const [leaves, setLeaves] = useState(MOCK_LEAVES);
  const [newLeaveReason, setNewLeaveReason] = useState("");
  const [newLeaveType, setNewLeaveType] = useState<"Casual" | "Medical" | "Earned" | "On Duty">("Casual");

  // Document states
  const [documentFiles, setDocumentFiles] = useState([
    { name: "Aadhaar_Card_Dummy.pdf", type: "Identity Proof", status: "Verified" },
    { name: "HSC_Mark_Sheet.pdf", type: "Academic Certificate", status: "Verified" },
  ]);
  const [ocrScanning, setOcrScanning] = useState(false);
  const [ocrText, setOcrText] = useState<string | null>(null);

  // Trigger payments
  const handleSimulatePayment = () => {
    setFeeInvoices((prev) =>
      prev.map((f) =>
        f.category === checkoutCategory
          ? {
              ...f,
              paidAmount: f.paidAmount + checkoutAmount,
              status: f.paidAmount + checkoutAmount >= f.amount ? "Paid" : "Partial",
            }
          : f
      )
    );
    setShowPaymentModal(false);
    alert(`Successfully paid $${checkoutAmount} via ${paymentGateway}! Receipt generated successfully.`);
  };

  // Trigger Wallet Deduct
  const handleWalletDeduct = () => {
    const amount = parseFloat(terminalAmount);
    if (isNaN(amount) || amount <= 0) return;
    if (walletBalance < amount) {
      alert("Insufficient wallet balance!");
      return;
    }
    setWalletBalance((prev) => prev - amount);
    const newTxn = {
      id: `TXN-${Math.floor(100 + Math.random() * 900)}`,
      title: terminalCategory,
      amount,
      type: "debit" as const,
      timestamp: new Date().toLocaleString(),
      reference: `TER-${Math.floor(1000 + Math.random() * 9000)}`,
    };
    setWalletTxns((prev) => [newTxn, ...prev]);
  };

  // OPAC Book return/issue
  const handleToggleBook = (id: string) => {
    setBooks((prev) =>
      prev.map((b) =>
        b.id === id
          ? {
              ...b,
              status: b.status === "Available" ? "Issued" : "Available",
            }
          : b
      )
    );
  };

  // Submit out-pass
  const handleSubmitOutPass = (e: React.FormEvent) => {
    e.preventDefault();
    if (!outPassReason.trim()) return;
    setOutPassHistory((prev) => [
      { reason: outPassReason, date: new Date().toISOString().split("T")[0], status: "Pending" },
      ...prev,
    ]);
    setOutPassReason("");
    alert("Out-pass gate request logged for warden approval.");
  };

  // Submit Leave request
  const handleSubmitLeave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLeaveReason.trim()) return;
    const newL = {
      id: `LEV-${Math.floor(100 + Math.random() * 900)}`,
      applicant: "Aarav Sharma",
      type: newLeaveType,
      startDate: new Date().toISOString().split("T")[0],
      endDate: new Date().toISOString().split("T")[0],
      status: "Pending" as const,
      reason: newLeaveReason,
    };
    setLeaves((prev) => [newL, ...prev]);
    setNewLeaveReason("");
    alert("Leave request submitted successfully.");
  };

  // Simulate OCR Scan
  const handleOcrScan = () => {
    setOcrScanning(true);
    setOcrText(null);
    setTimeout(() => {
      setOcrScanning(false);
      setOcrText(
        `[AI OCR SCAN SUCCESS]\n---------------------------\nREGISTRY TYPE: UNIQUE ID (Aadhaar)\nISSUING AUTHORITY: UIDAI / GOVT OF INDIA\nDOCUMENT OWNER: AARAV SHARMA\nDOCUMENT ID: xxxx-xxxx-8901\nSTATUS: VERIFIED SECURE`
      );
    }, 1500);
  };

  return (
    <div className="space-y-6">
      {/* -------------------- MODULE 1: EXAMS -------------------- */}
      {activeModule === "exams" && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-sm">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b pb-4 mb-6">
            <div>
              <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
                <GraduationCap className="text-indigo-600 dark:text-indigo-400" />
                University Examination Planner
              </h2>
              <p className="text-xs text-slate-500">
                Hall allocation, room assignments, timetable, and printable hall tickets.
              </p>
            </div>
            <button
              onClick={() => setShowHallTicket(true)}
              className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold px-4 py-2 rounded-lg flex items-center gap-2 transition-all shadow-sm"
            >
              <QrCode className="h-4 w-4" />
              Generate QR Hall Ticket
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-4">
              <h3 className="text-sm font-bold text-slate-700 dark:text-slate-300">Active Exams Schedules</h3>
              <div className="overflow-x-auto border rounded-xl">
                <table className="w-full text-left border-collapse text-xs">
                  <thead className="bg-slate-50 dark:bg-slate-950/60 border-b border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 font-semibold uppercase">
                    <tr>
                      <th className="p-3">Subject</th>
                      <th className="p-3">Date & Time</th>
                      <th className="p-3">Room / Lab</th>
                      <th className="p-3">Invigilator</th>
                      <th className="p-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-150 dark:divide-slate-850">
                    {exams.map((ex) => (
                      <tr key={ex.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-850/40 text-slate-700 dark:text-slate-300">
                        <td className="p-3 font-semibold">
                          {ex.subjectName} <br />
                          <span className="text-2xs text-slate-400 font-mono font-normal">{ex.subjectCode}</span>
                        </td>
                        <td className="p-3">
                          {ex.date} <br />
                          <span className="text-2xs text-slate-400">{ex.timeSlot}</span>
                        </td>
                        <td className="p-3 font-mono">{ex.room}</td>
                        <td className="p-3">{ex.invigilator}</td>
                        <td className="p-3">
                          <span className="px-2 py-0.5 rounded-full text-2xs bg-amber-50 dark:bg-amber-950/40 text-amber-600 font-medium border border-amber-200/55">
                            {ex.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-sm font-bold text-slate-700 dark:text-slate-300">Exam Malpractice Incident Logger</h3>
              <div className="bg-slate-50 dark:bg-slate-950/40 border p-4 rounded-xl space-y-3">
                <p className="text-xs text-slate-500">Only designated invigilators may file incident reports directly into the immutability stream.</p>
                <div>
                  <label className="block text-2xs font-semibold text-slate-500 mb-1">Student Register Number</label>
                  <input type="text" placeholder="e.g. 312223104001" className="w-full bg-white dark:bg-slate-900 border text-xs px-3 py-2 rounded-lg" />
                </div>
                <div>
                  <label className="block text-2xs font-semibold text-slate-500 mb-1">Incident Category</label>
                  <select className="w-full bg-white dark:bg-slate-900 border text-xs px-3 py-2 rounded-lg">
                    <option>Unauthorized Material / Notes</option>
                    <option>Impression / Device possession</option>
                    <option>Disorderly Behaviour</option>
                  </select>
                </div>
                <button
                  onClick={() => alert("Malpractice Incident Logged in Permanent Audit System.")}
                  className="w-full bg-red-600 hover:bg-red-700 text-white text-xs font-semibold py-2 rounded-lg flex items-center justify-center gap-1.5 transition-colors"
                >
                  <AlertOctagon className="h-4 w-4" />
                  File Secure Report
                </button>
              </div>
            </div>
          </div>

          {/* Hall Ticket Modal */}
          {showHallTicket && (
            <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
              <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-md w-full p-6 border dark:border-slate-800 shadow-2xl relative">
                <div className="text-center space-y-2 pb-4 border-b">
                  <GraduationCap className="h-8 w-8 text-indigo-600 mx-auto" />
                  <h4 className="text-sm font-bold text-slate-800 dark:text-slate-100 uppercase tracking-wide">
                    Vidyalaya Autonomous Institute
                  </h4>
                  <span className="text-2xs bg-indigo-50 dark:bg-indigo-950 text-indigo-600 px-3 py-1 rounded-full font-bold">
                    Official Exam Hall Ticket
                  </span>
                </div>

                <div className="py-4 space-y-3 text-xs text-slate-700 dark:text-slate-300">
                  <div className="flex justify-between">
                    <span className="font-semibold text-slate-500">Student Name:</span>
                    <span className="font-bold text-slate-900 dark:text-slate-100">{hallTicketStudent.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-semibold text-slate-500">Roll Number:</span>
                    <span className="font-bold font-mono">{hallTicketStudent.rollNo}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-semibold text-slate-500">Department:</span>
                    <span>{hallTicketStudent.dept}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-semibold text-slate-500">Active Exams:</span>
                    <span>{hallTicketStudent.examsCount} Schedules</span>
                  </div>

                  {/* QR and Barcode Graphic placeholder using SVG */}
                  <div className="flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-950 p-4 rounded-xl border border-dashed gap-3 my-4">
                    <div className="w-32 h-32 bg-white p-2 border rounded-lg shadow-sm flex items-center justify-center">
                      <QrCode className="h-28 w-28 text-slate-800" />
                    </div>
                    <span className="text-2xs font-mono text-slate-500 uppercase tracking-widest">
                      *BARCODE ID-{hallTicketStudent.rollNo}*
                    </span>
                  </div>
                </div>

                <div className="flex gap-3 mt-4">
                  <button
                    onClick={() => window.print()}
                    className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold py-2 rounded-lg flex items-center justify-center gap-1.5"
                  >
                    <Printer className="h-4 w-4" />
                    Print Ticket
                  </button>
                  <button
                    onClick={() => setShowHallTicket(false)}
                    className="flex-1 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-semibold py-2 rounded-lg"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* -------------------- MODULE 2: RESULTS -------------------- */}
      {activeModule === "results" && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-sm space-y-6">
          <div className="border-b pb-4">
            <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
              <FileText className="text-indigo-600 dark:text-indigo-400" />
              Comprehensive Grade Sheet & Result Portal
            </h2>
            <p className="text-xs text-slate-500">
              Check SGPA/CGPA, compile credit sheets, or query the certificate verification hash database.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-4">
              <h3 className="text-sm font-bold text-slate-700 dark:text-slate-300">Semester Exam Grades</h3>
              <div className="overflow-x-auto border rounded-xl">
                <table className="w-full text-left border-collapse text-xs">
                  <thead className="bg-slate-50 dark:bg-slate-950/60 border-b border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 font-semibold uppercase">
                    <tr>
                      <th className="p-3">Subject Code</th>
                      <th className="p-3">Subject Name</th>
                      <th className="p-3">Internal (30)</th>
                      <th className="p-3">External (70)</th>
                      <th className="p-3">Total (100)</th>
                      <th className="p-3">Grade</th>
                      <th className="p-3">Credits</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-150 dark:divide-slate-850">
                    {results.map((r, idx) => (
                      <tr key={idx} className="hover:bg-slate-50/50 dark:hover:bg-slate-850/40 text-slate-700 dark:text-slate-300">
                        <td className="p-3 font-mono font-bold text-indigo-600">{r.subjectCode}</td>
                        <td className="p-3 font-medium">{r.subjectName}</td>
                        <td className="p-3">{r.internalMarks}</td>
                        <td className="p-3">{r.externalMarks}</td>
                        <td className="p-3 font-bold">{r.totalMarks}</td>
                        <td className="p-3">
                          <span className="bg-indigo-50 dark:bg-indigo-950 text-indigo-600 px-2 py-0.5 rounded font-bold">
                            {r.grade}
                          </span>
                        </td>
                        <td className="p-3 font-semibold">{r.credits}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* CGPA Stats Card */}
              <div className="bg-slate-50 dark:bg-slate-950/40 border rounded-xl p-4 flex flex-col sm:flex-row justify-between items-center gap-4">
                <div className="text-center sm:text-left">
                  <span className="text-2xs font-bold text-slate-500 uppercase tracking-wider">Cumulative GPA</span>
                  <p className="text-2xl font-extrabold text-indigo-600 dark:text-indigo-400">9.12 / 10.00</p>
                </div>
                <div className="text-center sm:text-left">
                  <span className="text-2xs font-bold text-slate-500 uppercase tracking-wider">Total Credits Earned</span>
                  <p className="text-2xl font-extrabold text-slate-800 dark:text-slate-100">84 Credits</p>
                </div>
                <button
                  onClick={() => alert("Digital copy of complete transcript downloaded.")}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold px-4 py-2.5 rounded-lg flex items-center gap-2"
                >
                  <Printer className="h-4 w-4" /> Download Transcript
                </button>
              </div>
            </div>

            {/* Cert Portal Verification */}
            <div className="bg-slate-50 dark:bg-slate-950/40 border p-4 rounded-xl space-y-4">
              <h3 className="text-sm font-bold text-slate-700 dark:text-slate-300">Degree Verification Verification Portal</h3>
              <p className="text-xs text-slate-500">
                Instantly check authenticity signatures of degree certificates by scanning the hash.
              </p>
              <div>
                <label className="block text-2xs font-semibold text-slate-500 mb-1">Certificate Reference Hash</label>
                <input
                  type="text"
                  value={verifyId}
                  onChange={(e) => setVerifyId(e.target.value)}
                  placeholder="e.g. CERT-2026-X8911"
                  className="w-full bg-white dark:bg-slate-900 border text-xs px-3 py-2 rounded-lg font-mono focus:outline-none focus:border-indigo-500"
                />
              </div>
              <button
                onClick={() => {
                  if (!verifyId.trim()) return;
                  setVerifyStatus(
                    `VERIFIED: Degree Certificate for AARAV SHARMA (B.E. Computer Science, Batch 2023-2027) issued securely. Cryptographic signature validated: SHA-256 MATCH.`
                  );
                }}
                className="w-full bg-slate-800 hover:bg-slate-900 text-white text-xs font-semibold py-2 rounded-lg transition-colors"
              >
                Validate Signatures
              </button>

              {verifyStatus && (
                <div className="p-3 bg-emerald-50 dark:bg-emerald-950/25 border-l-4 border-emerald-500 text-xs text-slate-700 dark:text-slate-300 rounded-r-lg space-y-1">
                  <span className="font-bold text-emerald-800 dark:text-emerald-400 flex items-center gap-1">
                    <CheckCircle className="h-3.5 w-3.5" /> SECURE SIGNATURE OK
                  </span>
                  <p>{verifyStatus}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* -------------------- MODULE 3: INTERNAL ASSESSMENTS -------------------- */}
      {activeModule === "assessments" && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-sm space-y-6">
          <div className="border-b pb-4">
            <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
              <BookmarkCheck className="text-indigo-600 dark:text-indigo-400" />
              Continuous Internal Assessment (CIA)
            </h2>
            <p className="text-xs text-slate-500">
              Real-time assessment tracking, assignments grading, continuous feedback rubrics.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left rubrics settings */}
            <div className="lg:col-span-4 bg-slate-50 dark:bg-slate-950/40 border p-5 rounded-xl space-y-5">
              <h3 className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                Active Assessment Rubrics
              </h3>
              <div className="space-y-4 text-xs">
                <div>
                  <div className="flex justify-between font-semibold mb-1">
                    <span>Continuous ML Lab Score</span>
                    <span className="text-indigo-600 dark:text-indigo-400 font-bold">{mlScore} / 20</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="20"
                    value={mlScore}
                    onChange={(e) => setMlScore(parseInt(e.target.value))}
                    className="w-full accent-indigo-600"
                  />
                </div>

                <div>
                  <div className="flex justify-between font-semibold mb-1">
                    <span>Seminar & Classroom Behaviour Rubric</span>
                    <span className="text-indigo-600 dark:text-indigo-400 font-bold">{behaviorScore} / 100</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={behaviorScore}
                    onChange={(e) => setBehaviorScore(parseInt(e.target.value))}
                    className="w-full accent-indigo-600"
                  />
                </div>

                <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
                  <span className="text-2xs font-bold text-slate-400 uppercase">Calculated Assignment Weightage</span>
                  <p className="text-sm font-bold text-slate-700 dark:text-slate-300 mt-1">
                    CIA Cumulative Weightage: <span className="text-emerald-600">89.4%</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Submissions tracker */}
            <div className="lg:col-span-8 space-y-4">
              <h3 className="text-sm font-bold text-slate-700 dark:text-slate-300">Assignment Upload Tracker</h3>
              <div className="overflow-x-auto border rounded-xl">
                <table className="w-full text-left border-collapse text-xs">
                  <thead className="bg-slate-50 dark:bg-slate-950/60 border-b border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 font-semibold uppercase">
                    <tr>
                      <th className="p-3">ID</th>
                      <th className="p-3">Assignment Title</th>
                      <th className="p-3">Submission Status</th>
                      <th className="p-3">CIA Score</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-150 dark:divide-slate-850">
                    {assignmentSubmissions.map((as) => (
                      <tr key={as.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-850/40 text-slate-700 dark:text-slate-300">
                        <td className="p-3 font-mono font-bold text-indigo-600">{as.id}</td>
                        <td className="p-3 font-medium">{as.title}</td>
                        <td className="p-3">
                          <span
                            className={`px-2 py-0.5 rounded-full text-2xs font-medium border ${
                              as.status === "Submitted"
                                ? "bg-emerald-50 dark:bg-emerald-950/45 text-emerald-600 border-emerald-200"
                                : "bg-amber-50 dark:bg-amber-950/45 text-amber-600 border-amber-200"
                            }`}
                          >
                            {as.status}
                          </span>
                        </td>
                        <td className="p-3 font-bold font-mono">{as.score}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* -------------------- MODULE 4: FEES -------------------- */}
      {activeModule === "fees" && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-sm space-y-6">
          <div className="border-b pb-4">
            <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
              <CreditCard className="text-indigo-600 dark:text-indigo-400" />
              Fee Ledger & Online Payment Gateway
            </h2>
            <p className="text-xs text-slate-500">
              Department-wise fee allocation, installment breakdowns, and transaction receipts.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Table */}
            <div className="lg:col-span-2 space-y-4">
              <h3 className="text-sm font-bold text-slate-700 dark:text-slate-300">Active Invoices</h3>
              <div className="space-y-3">
                {feeInvoices.map((inv, idx) => (
                  <div
                    key={idx}
                    className="p-4 border rounded-xl flex justify-between items-center bg-slate-50/50 dark:bg-slate-950/10 hover:border-indigo-500/50 transition-all"
                  >
                    <div className="space-y-1">
                      <span className="text-xs font-bold text-slate-800 dark:text-slate-100">{inv.category}</span>
                      <div className="flex gap-2 text-2xs text-slate-500">
                        <span>Due Date: {inv.dueDate}</span>
                        <span>•</span>
                        <span>Installments: {inv.installmentsCount}</span>
                      </div>
                    </div>
                    <div className="text-right space-y-1">
                      <span className="text-sm font-bold block text-slate-800 dark:text-slate-100">
                        ${inv.paidAmount} / ${inv.amount}
                      </span>
                      {inv.status === "Paid" ? (
                        <span className="bg-emerald-50 dark:bg-emerald-950 text-emerald-600 px-2 py-0.5 rounded text-2xs font-bold">
                          Paid
                        </span>
                      ) : (
                        <button
                          onClick={() => {
                            setCheckoutAmount(inv.amount - inv.paidAmount);
                            setCheckoutCategory(inv.category);
                            setShowPaymentModal(true);
                          }}
                          className="bg-indigo-600 hover:bg-indigo-700 text-white text-2xs font-semibold px-2.5 py-1 rounded transition-all"
                        >
                          Pay Outstanding
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* High-Risk Defaulters Panel */}
            <div className="bg-red-50 dark:bg-red-950/20 border border-red-100 dark:border-red-950 p-4 rounded-xl space-y-3">
              <h3 className="text-sm font-bold text-red-800 dark:text-red-400 flex items-center gap-1.5">
                <AlertOctagon className="h-4 w-4" /> Outstanding Defaulter Alert
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                The administrative system flags students with over 60 days of tuition backlog to suspend ID cards and OPAC checkouts automatically.
              </p>
              <div className="border-t border-red-200/50 pt-2 space-y-2 text-xs text-slate-700 dark:text-slate-300">
                <div className="flex justify-between font-mono">
                  <span>Ananya Iyer (ECE)</span>
                  <span className="font-bold text-red-600">$68,000 pending</span>
                </div>
              </div>
            </div>
          </div>

          {/* Payment Modal */}
          {showPaymentModal && (
            <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
              <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-sm w-full p-6 border dark:border-slate-800 shadow-2xl space-y-4">
                <div className="text-center space-y-2">
                  <CreditCard className="h-8 w-8 text-indigo-600 mx-auto" />
                  <h4 className="text-sm font-bold text-slate-800 dark:text-slate-100">Secure Payment Gateway</h4>
                  <p className="text-xs text-slate-500">Completing checkout for {checkoutCategory}</p>
                </div>

                <div className="space-y-3 text-xs">
                  <div>
                    <label className="block text-2xs font-semibold text-slate-500 mb-1">Payment Method</label>
                    <select
                      value={paymentGateway}
                      onChange={(e) => setPaymentGateway(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-950 border px-3 py-2 rounded-lg text-xs"
                    >
                      <option value="UPI">UPI Instant Pay</option>
                      <option value="Card">Visa / MasterCard Credit</option>
                      <option value="NetBanking">Secure NetBanking</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-2xs font-semibold text-slate-500 mb-1">Checkout Amount ($)</label>
                    <input
                      type="number"
                      value={checkoutAmount}
                      onChange={(e) => setCheckoutAmount(parseFloat(e.target.value) || 0)}
                      className="w-full bg-slate-50 dark:bg-slate-950 border px-3 py-2 rounded-lg text-xs font-mono font-bold"
                    />
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={handleSimulatePayment}
                    className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold py-2 rounded-lg"
                  >
                    Confirm & Pay
                  </button>
                  <button
                    onClick={() => setShowPaymentModal(false)}
                    className="flex-1 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold py-2 rounded-lg"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* -------------------- MODULE 5: WALLET -------------------- */}
      {activeModule === "wallet" && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-sm space-y-6">
          <div className="border-b pb-4">
            <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
              <Wallet className="text-indigo-600 dark:text-indigo-400" />
              Integrated Campus Smart Wallet
            </h2>
            <p className="text-xs text-slate-500">
              Top-up balances, pay at cafeteria terminals, check library fines, and review instant transactions.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Wallet metrics */}
            <div className="bg-indigo-600 text-white p-6 rounded-2xl space-y-4 flex flex-col justify-between shadow-lg shadow-indigo-150 dark:shadow-none">
              <div>
                <span className="text-xs opacity-80 uppercase tracking-widest font-bold">Vidyalaya Smart Balance</span>
                <p className="text-3xl font-black mt-1">${walletBalance.toFixed(2)}</p>
              </div>
              <div className="text-2xs opacity-75 leading-relaxed font-mono">
                SECURE NFC CARD ASSIGNED <br />
                ID: CHIP-9041-8842-X
              </div>
            </div>

            {/* Quick Terminal Simulator */}
            <div className="bg-slate-50 dark:bg-slate-950/40 border p-4 rounded-xl space-y-3">
              <h3 className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                Terminal POS Checkout Simulator
              </h3>
              <p className="text-xs text-slate-500">Simulate quick campus purchases directly deducting from state.</p>
              <div>
                <label className="block text-2xs font-semibold text-slate-500 mb-1">Terminal Vendor</label>
                <select
                  value={terminalCategory}
                  onChange={(e) => setTerminalCategory(e.target.value)}
                  className="w-full bg-white dark:bg-slate-900 border text-xs px-3 py-2 rounded-lg"
                >
                  <option value="Cafeteria Lunch">Cafeteria Lunch ($85.00)</option>
                  <option value="Campus Stationery Shop">Stationery Purchase ($15.00)</option>
                  <option value="Central Library Fine">Central Library Fine ($20.00)</option>
                </select>
              </div>
              <button
                onClick={handleWalletDeduct}
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold py-2 rounded-lg transition-colors"
              >
                Simulate Card Swipe
              </button>
            </div>

            {/* Mini Statement */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                Mini Statement Log
              </h3>
              <div className="space-y-2 max-h-[180px] overflow-y-auto">
                {walletTxns.map((t) => (
                  <div key={t.id} className="p-2.5 border rounded-lg text-xs flex justify-between bg-white dark:bg-slate-900/40">
                    <div>
                      <span className="font-semibold block text-slate-800 dark:text-slate-200">{t.title}</span>
                      <span className="text-2xs text-slate-400">{t.timestamp}</span>
                    </div>
                    <span className={`font-bold font-mono ${t.type === "credit" ? "text-emerald-600" : "text-red-500"}`}>
                      {t.type === "credit" ? "+" : "-"}${t.amount}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* -------------------- MODULE 6: LIBRARY ERP -------------------- */}
      {activeModule === "library" && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-sm space-y-6">
          <div className="border-b pb-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
                <Library className="text-indigo-600 dark:text-indigo-400" />
                Central Library OPAC ERP
              </h2>
              <p className="text-xs text-slate-500">
                Manage stock indices, checkout logs, reserve queues, and bookshelf telemetry.
              </p>
            </div>
            {/* Search Box */}
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search OPAC database..."
                value={bookSearch}
                onChange={(e) => setBookSearch(e.target.value)}
                className="pl-9 pr-4 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs rounded-lg w-56 focus:outline-none focus:border-indigo-500 text-slate-800 dark:text-slate-100"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4">
            <div className="overflow-x-auto border rounded-xl">
              <table className="w-full text-left border-collapse text-xs">
                <thead className="bg-slate-50 dark:bg-slate-950/60 border-b border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 font-semibold uppercase">
                  <tr>
                    <th className="p-3">ISBN / ID</th>
                    <th className="p-3">Book Title</th>
                    <th className="p-3">Author</th>
                    <th className="p-3">Category</th>
                    <th className="p-3">Shelf Code</th>
                    <th className="p-3">Status</th>
                    <th className="p-3">Admin Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-150 dark:divide-slate-850">
                  {books
                    .filter((b) => b.title.toLowerCase().includes(bookSearch.toLowerCase()))
                    .map((b) => (
                      <tr key={b.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-850/40 text-slate-700 dark:text-slate-300">
                        <td className="p-3 font-mono font-bold text-indigo-600">{b.id}</td>
                        <td className="p-3 font-semibold">{b.title}</td>
                        <td className="p-3">{b.author}</td>
                        <td className="p-3">{b.category}</td>
                        <td className="p-3 font-mono">{b.shelfLocation}</td>
                        <td className="p-3">
                          <span
                            className={`px-2 py-0.5 rounded-full text-2xs font-semibold border ${
                              b.status === "Available"
                                ? "bg-emerald-50 dark:bg-emerald-950/45 text-emerald-600 border-emerald-200"
                                : "bg-amber-50 dark:bg-amber-950/45 text-amber-600 border-amber-200"
                            }`}
                          >
                            {b.status}
                          </span>
                        </td>
                        <td className="p-3">
                          <button
                            onClick={() => handleToggleBook(b.id)}
                            className="text-2xs bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 px-2 py-1 rounded"
                          >
                            {b.status === "Available" ? "Issue Book" : "Return Book"}
                          </button>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* -------------------- MODULE 7: HOSTEL -------------------- */}
      {activeModule === "hostel" && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-sm space-y-6">
          <div className="border-b pb-4">
            <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
              <Home className="text-indigo-600 dark:text-indigo-400" />
              Hostel Blocks & Gate Pass Control
            </h2>
            <p className="text-xs text-slate-500">
              Bed allocations, out-pass approvals, and the electronic gate system log.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Rooms list */}
            <div className="lg:col-span-2 space-y-4">
              <h3 className="text-sm font-bold text-slate-700 dark:text-slate-300">Allocated Beds Layout</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {MOCK_HOSTELS.map((h, idx) => (
                  <div key={idx} className="p-4 border rounded-xl space-y-2 bg-slate-50 dark:bg-slate-950/15">
                    <span className="text-2xs font-bold text-slate-400 block">{h.blockName}</span>
                    <p className="text-sm font-bold text-slate-800 dark:text-slate-100">Room: {h.roomNumber}</p>
                    <div className="text-xs text-slate-500">
                      <span>{h.bedType}</span> <br />
                      <span>{h.occupancy}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Out-pass Gate Request */}
            <div className="bg-slate-50 dark:bg-slate-950/40 border p-4 rounded-xl space-y-3">
              <h3 className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                Out-Pass Gate Request Form
              </h3>
              <form onSubmit={handleSubmitOutPass} className="space-y-3 text-xs">
                <div>
                  <label className="block text-2xs font-semibold text-slate-500 mb-1">Reason for Gate Pass</label>
                  <textarea
                    value={outPassReason}
                    onChange={(e) => setOutPassReason(e.target.value)}
                    placeholder="e.g. Health checkup at external clinic"
                    rows={2}
                    className="w-full bg-white dark:bg-slate-900 border text-xs px-3 py-2 rounded-lg"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold py-2 rounded-lg transition-colors"
                >
                  Request Warden Approval
                </button>
              </form>

              {/* History */}
              <div className="pt-3 border-t">
                <span className="text-2xs font-semibold text-slate-500">Out-Pass Status History</span>
                <div className="space-y-1.5 mt-2">
                  {outPassHistory.map((op, idx) => (
                    <div key={idx} className="flex justify-between items-center text-xs">
                      <span className="text-slate-700 dark:text-slate-300 truncate w-2/3">{op.reason}</span>
                      <span
                        className={`text-2xs font-semibold ${
                          op.status === "Approved" ? "text-emerald-600" : "text-amber-500"
                        }`}
                      >
                        {op.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* -------------------- MODULE 8: TRANSPORT -------------------- */}
      {activeModule === "transport" && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-sm space-y-6">
          <div className="border-b pb-4">
            <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
              <Bus className="text-indigo-600 dark:text-indigo-400" />
              Transport Routes & GPS Telemetry Simulator
            </h2>
            <p className="text-xs text-slate-500">
              Live bus routes, driver contacts, and emergency broadcast indicators.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Routes selector */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                Select Active Bus Route
              </h3>
              <div className="space-y-2">
                {MOCK_ROUTES.map((r, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveRouteIdx(idx)}
                    className={`w-full p-4 border rounded-xl text-left flex justify-between items-center transition-all ${
                      activeRouteIdx === idx
                        ? "border-indigo-600 bg-indigo-50/50 dark:bg-indigo-950/40"
                        : "bg-white dark:bg-slate-900 hover:bg-slate-50"
                    }`}
                  >
                    <div>
                      <span className="text-xs font-bold text-slate-800 dark:text-slate-100 block">{r.routeName}</span>
                      <span className="text-2xs text-slate-500">{r.vehicleNo}</span>
                    </div>
                    <span
                      className={`text-2xs font-bold ${
                        r.status === "On Time" ? "text-emerald-600" : "text-amber-500"
                      }`}
                    >
                      {r.status}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* GPS Map simulation representation */}
            <div className="lg:col-span-2 space-y-4">
              <h3 className="text-sm font-bold text-slate-700 dark:text-slate-300">GPS Live Stops Telemetry</h3>
              <div className="bg-slate-50 dark:bg-slate-950 p-6 rounded-2xl border flex flex-col justify-between h-[240px]">
                <div className="space-y-1">
                  <span className="text-2xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest block">
                    Telemetry Active Stop Line
                  </span>
                  <p className="text-sm font-bold text-slate-800 dark:text-slate-100">
                    Route: {MOCK_ROUTES[activeRouteIdx].routeName}
                  </p>
                </div>

                {/* Simulated GPS nodes */}
                <div className="flex justify-between items-center relative my-6">
                  <div className="absolute top-1/2 left-0 right-0 h-1 bg-indigo-200 dark:bg-indigo-950 -translate-y-1/2 z-0" />
                  {MOCK_ROUTES[activeRouteIdx].stops.map((stop, sIdx) => (
                    <div key={sIdx} className="flex flex-col items-center z-10 space-y-1.5">
                      <div className="w-5 h-5 rounded-full bg-indigo-600 border-4 border-white dark:border-slate-900 flex items-center justify-center">
                        <MapPin className="h-2.5 w-2.5 text-white" />
                      </div>
                      <span className="text-3xs font-semibold text-slate-500 text-center max-w-[80px]">
                        {stop}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex justify-between text-xs text-slate-500 border-t pt-3">
                  <span>Driver: {MOCK_ROUTES[activeRouteIdx].driverName}</span>
                  <span>Phone: {MOCK_ROUTES[activeRouteIdx].driverPhone}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* -------------------- MODULE 9: PLACEMENT -------------------- */}
      {activeModule === "placement" && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-sm space-y-6">
          <div className="border-b pb-4">
            <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
              <Briefcase className="text-indigo-600 dark:text-indigo-400" />
              University Placement Cell
            </h2>
            <p className="text-xs text-slate-500">
              Campus recruiters drives, eligibility CGPA criteria, resume approvals, and offer letter trackers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {MOCK_JOBS.map((job) => (
              <div key={job.id} className="border rounded-2xl p-4 space-y-3 bg-slate-50/50 dark:bg-slate-950/15 flex flex-col justify-between">
                <div className="space-y-1.5">
                  <div className="flex justify-between items-start">
                    <span className="text-2xs bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 px-2.5 py-1 rounded font-bold">
                      {job.package}
                    </span>
                    <span className="text-2xs font-bold text-slate-400 font-mono">{job.id}</span>
                  </div>
                  <h3 className="text-sm font-extrabold text-slate-800 dark:text-slate-100">{job.company}</h3>
                  <p className="text-xs text-slate-500">{job.role}</p>
                </div>

                <div className="border-t pt-2 text-2xs text-slate-500 space-y-1">
                  <div className="flex justify-between">
                    <span>Eligible CGPA:</span>
                    <span className="font-bold text-slate-700 dark:text-slate-300">{job.eligibilityCgpa} CGPA</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Drive Date:</span>
                    <span>{job.driveDate}</span>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setAppliedJobs((prev) => ({ ...prev, [job.id]: true }));
                    alert(`Application submitted to Placement coordinator for ${job.company}.`);
                  }}
                  disabled={appliedJobs[job.id]}
                  className={`w-full py-2 rounded-lg text-xs font-semibold transition-all ${
                    appliedJobs[job.id]
                      ? "bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 border border-emerald-200"
                      : "bg-indigo-600 hover:bg-indigo-700 text-white"
                  }`}
                >
                  {appliedJobs[job.id] ? "Applied Secure" : "Apply for Recruiter Drive"}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* -------------------- MODULE 10: HR -------------------- */}
      {activeModule === "hr" && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-sm space-y-6">
          <div className="border-b pb-4">
            <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
              <Users className="text-indigo-600 dark:text-indigo-400" />
              HR Administration & Staff Directories
            </h2>
            <p className="text-xs text-slate-500">
              Onboarding files, academic faculty portfolios, experiences indexes, and core designations.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4">
            <div className="overflow-x-auto border rounded-xl">
              <table className="w-full text-left border-collapse text-xs">
                <thead className="bg-slate-50 dark:bg-slate-950/60 border-b border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 font-semibold uppercase">
                  <tr>
                    <th className="p-3">Employee ID</th>
                    <th className="p-3">Staff Name</th>
                    <th className="p-3">Designation</th>
                    <th className="p-3">Department Cluster</th>
                    <th className="p-3">Joining Date</th>
                    <th className="p-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-150 dark:divide-slate-850">
                  {staffList.map((st) => (
                    <tr key={st.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-850/40 text-slate-700 dark:text-slate-300">
                      <td className="p-3 font-mono font-bold text-indigo-600">{st.empId}</td>
                      <td className="p-3 font-semibold">{st.name}</td>
                      <td className="p-3">{st.designation}</td>
                      <td className="p-3">{st.department}</td>
                      <td className="p-3">{st.joiningDate}</td>
                      <td className="p-3">
                        <span className="bg-emerald-50 dark:bg-emerald-950 text-emerald-600 px-2 py-0.5 rounded text-2xs font-bold">
                          {st.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* -------------------- MODULE 11: PAYROLL -------------------- */}
      {activeModule === "payroll" && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-sm space-y-6">
          <div className="border-b pb-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
                <Banknote className="text-indigo-600 dark:text-indigo-400" />
                University Payroll & PF Engine
              </h2>
              <p className="text-xs text-slate-500">
                Detailed base salary slips, HRA allowances, TDS deductions, and bank transfer triggers.
              </p>
            </div>
            <button
              onClick={() => setShowPayslipPrint(true)}
              className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold px-4 py-2 rounded-lg flex items-center gap-2 transition-all shadow-sm"
            >
              <Printer className="h-4 w-4" />
              Generate Payslip Print
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left selector */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                Select Active Employee
              </h3>
              <div className="space-y-2">
                {staffList.map((st) => (
                  <button
                    key={st.id}
                    onClick={() => {
                      setSelectedStaffPayslip(st);
                      setShowPayslipPrint(false);
                    }}
                    className={`w-full p-4 border rounded-xl text-left flex justify-between items-center transition-all ${
                      selectedStaffPayslip.id === st.id
                        ? "border-indigo-600 bg-indigo-50/50 dark:bg-indigo-950/40"
                        : "bg-white dark:bg-slate-900 hover:bg-slate-50"
                    }`}
                  >
                    <div>
                      <span className="text-xs font-bold text-slate-800 dark:text-slate-100 block">{st.name}</span>
                      <span className="text-2xs text-slate-500">{st.designation}</span>
                    </div>
                    <span className="text-xs font-bold font-mono">${st.salary.toLocaleString()}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Slip analysis preview */}
            <div className="lg:col-span-2 space-y-4">
              <h3 className="text-sm font-bold text-slate-700 dark:text-slate-300">Interactive Payslip Ledger</h3>
              <div className="bg-slate-50 dark:bg-slate-950/40 border p-5 rounded-2xl space-y-4">
                <div className="flex justify-between items-start border-b pb-3">
                  <div className="space-y-1">
                    <span className="text-xs font-extrabold text-slate-800 dark:text-slate-100">
                      {selectedStaffPayslip.name}
                    </span>
                    <span className="text-2xs text-slate-400 block">{selectedStaffPayslip.designation}</span>
                  </div>
                  <span className="font-mono text-xs font-bold text-indigo-600">{selectedStaffPayslip.empId}</span>
                </div>

                {/* Calculations */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-700 dark:text-slate-300">
                  <div className="space-y-2">
                    <span className="text-2xs font-bold text-slate-400 uppercase">Allowances (+)</span>
                    <div className="flex justify-between font-mono">
                      <span>Basic Pay:</span>
                      <span>${(selectedStaffPayslip.salary * 0.5).toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between font-mono">
                      <span>HRA Allocation:</span>
                      <span>${(selectedStaffPayslip.salary * 0.2).toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between font-mono">
                      <span>DA Allocation:</span>
                      <span>${(selectedStaffPayslip.salary * 0.15).toFixed(2)}</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <span className="text-2xs font-bold text-slate-400 uppercase">Deductions (-)</span>
                    <div className="flex justify-between font-mono">
                      <span>Provident Fund (PF):</span>
                      <span>${(selectedStaffPayslip.salary * 0.08).toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between font-mono">
                      <span>TDS / Income Tax:</span>
                      <span>${(selectedStaffPayslip.salary * 0.05).toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                <div className="border-t border-dashed pt-4 flex justify-between items-center">
                  <span className="text-xs font-bold">Estimated Take-Home Net:</span>
                  <span className="text-lg font-black text-indigo-600 dark:text-indigo-400 font-mono">
                    ${(selectedStaffPayslip.salary * 0.72).toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Payslip Print Modal */}
          {showPayslipPrint && (
            <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
              <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-lg w-full p-6 border dark:border-slate-800 shadow-2xl relative">
                <div className="text-center space-y-2 pb-4 border-b">
                  <h4 className="text-sm font-black text-slate-800 dark:text-slate-100 uppercase tracking-widest">
                    Vidyalaya Autonomous Institute
                  </h4>
                  <span className="text-2xs bg-indigo-50 dark:bg-indigo-950 text-indigo-600 px-3 py-1 rounded font-bold">
                    Official Salary Slip
                  </span>
                </div>

                <div className="py-4 space-y-4 text-xs">
                  <div className="flex justify-between font-mono border-b pb-2">
                    <span>Recipient: {selectedStaffPayslip.name}</span>
                    <span>EMP-ID: {selectedStaffPayslip.empId}</span>
                  </div>

                  <div className="space-y-1 bg-slate-50 dark:bg-slate-950 p-4 rounded-xl border border-dashed font-mono">
                    <div className="flex justify-between">
                      <span>BASIC PAY:</span>
                      <span>${(selectedStaffPayslip.salary * 0.5).toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>HOUSE RENT ALLOWANCE (HRA):</span>
                      <span>${(selectedStaffPayslip.salary * 0.2).toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-red-500">
                      <span>PROVIDENT FUND (PF) DEDUCTION:</span>
                      <span>-${(selectedStaffPayslip.salary * 0.08).toFixed(2)}</span>
                    </div>
                    <div className="border-t border-dashed my-2" />
                    <div className="flex justify-between font-bold text-indigo-600">
                      <span>NET REMITTED VALUE:</span>
                      <span>${(selectedStaffPayslip.salary * 0.72).toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => window.print()}
                    className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold py-2 rounded-lg flex items-center justify-center gap-2"
                  >
                    <Printer className="h-4 w-4" /> Print PDF Payslip
                  </button>
                  <button
                    onClick={() => setShowPayslipPrint(false)}
                    className="flex-1 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold py-2 rounded-lg"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* -------------------- MODULE 12: LEAVES -------------------- */}
      {activeModule === "leave" && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-sm space-y-6">
          <div className="border-b pb-4">
            <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
              <CalendarDays className="text-indigo-600 dark:text-indigo-400" />
              Comprehensive Leave Management & Workflow
            </h2>
            <p className="text-xs text-slate-500">
              Check active balance limits, casual or maternity leaves index, and request approval tracks.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Form */}
            <div className="bg-slate-50 dark:bg-slate-950/40 border p-4 rounded-xl space-y-4">
              <h3 className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                Create Leave Request
              </h3>
              <form onSubmit={handleSubmitLeave} className="space-y-3 text-xs">
                <div>
                  <label className="block text-2xs font-semibold text-slate-500 mb-1">Leave Type</label>
                  <select
                    value={newLeaveType}
                    onChange={(e) => setNewLeaveType(e.target.value as any)}
                    className="w-full bg-white dark:bg-slate-900 border text-xs px-3 py-2 rounded-lg"
                  >
                    <option value="Casual">Casual Leave</option>
                    <option value="Medical">Medical Leave</option>
                    <option value="Earned">Earned Leave</option>
                    <option value="On Duty">On Duty (OD)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-2xs font-semibold text-slate-500 mb-1">Reason Description</label>
                  <textarea
                    value={newLeaveReason}
                    onChange={(e) => setNewLeaveReason(e.target.value)}
                    placeholder="e.g. Attending academic conference..."
                    rows={3}
                    className="w-full bg-white dark:bg-slate-900 border text-xs px-3 py-2 rounded-lg"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold py-2.5 rounded-lg transition-all"
                >
                  Submit for Approval
                </button>
              </form>
            </div>

            {/* List */}
            <div className="lg:col-span-2 space-y-4">
              <h3 className="text-sm font-bold text-slate-700 dark:text-slate-300">Request Tracks Logs</h3>
              <div className="overflow-x-auto border rounded-xl">
                <table className="w-full text-left border-collapse text-xs">
                  <thead className="bg-slate-50 dark:bg-slate-950/60 border-b border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 font-semibold uppercase">
                    <tr>
                      <th className="p-3">Applicant</th>
                      <th className="p-3">Type</th>
                      <th className="p-3">Reason</th>
                      <th className="p-3">Dates</th>
                      <th className="p-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-150 dark:divide-slate-850">
                    {leaves.map((l) => (
                      <tr key={l.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-850/40 text-slate-700 dark:text-slate-300">
                        <td className="p-3 font-semibold">{l.applicant}</td>
                        <td className="p-3">{l.type}</td>
                        <td className="p-3 italic">"{l.reason}"</td>
                        <td className="p-3">
                          {l.startDate} <br />
                          <span className="text-2xs text-slate-400">to {l.endDate}</span>
                        </td>
                        <td className="p-3">
                          <span
                            className={`px-2 py-0.5 rounded-full text-2xs font-semibold border ${
                              l.status === "Approved"
                                ? "bg-emerald-50 dark:bg-emerald-950/45 text-emerald-600 border-emerald-200"
                                : "bg-amber-50 dark:bg-amber-950/45 text-amber-600 border-amber-200"
                            }`}
                          >
                            {l.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* -------------------- MODULE 13: DOCUMENTS -------------------- */}
      {activeModule === "docs" && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-sm space-y-6">
          <div className="border-b pb-4">
            <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
              <FolderLock className="text-indigo-600 dark:text-indigo-400" />
              Secure Digital locker & OCR Scanner
            </h2>
            <p className="text-xs text-slate-500">
              Manage student identity files, bonafides, and test certificates using automated AI OCR validation.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Locker Files */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-slate-700 dark:text-slate-300">Digital Locker Documents</h3>
              <div className="space-y-3">
                {documentFiles.map((doc, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 border rounded-xl flex items-center justify-between bg-slate-50/50 dark:bg-slate-950/15"
                  >
                    <div>
                      <span className="text-xs font-bold text-slate-800 dark:text-slate-100 block">{doc.name}</span>
                      <span className="text-2xs text-slate-500">{doc.type}</span>
                    </div>
                    <span className="text-2xs bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 px-2 py-0.5 rounded font-bold">
                      {doc.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Simulated OCR Scanner */}
            <div className="bg-slate-50 dark:bg-slate-950/40 border p-5 rounded-2xl space-y-4">
              <h3 className="text-sm font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                <UploadCloud className="h-4 w-4 text-indigo-600" /> AI-Powered OCR Document Scanner
              </h3>
              <p className="text-xs text-slate-500">
                Click simulate to run model recognition over loaded Aadhaar documents to verify registration details.
              </p>

              <button
                onClick={handleOcrScan}
                disabled={ocrScanning}
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold py-2.5 rounded-lg flex items-center justify-center gap-2 transition-all shadow-sm"
              >
                {ocrScanning ? (
                  <>
                    <RefreshCw className="h-4 w-4 animate-spin" />
                    OCR Scanning Document...
                  </>
                ) : (
                  <>
                    <FolderLock className="h-4 w-4" />
                    Simulate OCR Document Scan
                  </>
                )}
              </button>

              {ocrText && (
                <pre className="p-3.5 bg-slate-950 text-emerald-400 font-mono text-2xs rounded-lg border border-slate-800 overflow-x-auto leading-relaxed">
                  {ocrText}
                </pre>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

import React, { useState } from "react";
import {
  Sparkles,
  Send,
  Loader2,
  Cpu,
  Brain,
  TrendingDown,
  BookOpen,
  Calendar,
  Layers,
  ChevronRight,
  AlertTriangle,
  Play,
} from "lucide-react";
import { UserRole } from "../types";

interface AiSuiteProps {
  activeRole: UserRole;
}

export const AiSuite: React.FC<AiSuiteProps> = ({ activeRole }) => {
  // Chat state
  const [chatInput, setChatInput] = useState("");
  const [chatHistory, setChatHistory] = useState<Array<{ sender: "user" | "ai"; text: string }>>([
    {
      sender: "ai",
      text: "Hello! I am Vidyalaya's server-side Gemini AI engine. I am fully integrated into our relational PostgreSQL schemas. How can I assist you with performance prediction, automatic conflict resolution, syllabus mapping, or document validation today?",
    },
  ]);
  const [chatLoading, setChatLoading] = useState(false);

  // Feature Workspace state
  const [selectedFeature, setSelectedFeature] = useState<
    "attendance_prediction" | "performance_prediction" | "dropout_risk" | "timetable_optimization" | "question_paper"
  >("performance_prediction");

  const [featureLoading, setFeatureLoading] = useState(false);
  const [featureResult, setFeatureResult] = useState<any>(null);

  // Form parameters
  const [gpaParam, setGpaParam] = useState("8.5");
  const [attendanceParam, setAttendanceParam] = useState("74.5");
  const [departmentParam, setDepartmentParam] = useState("Computer Science & Engineering");
  const [subjectParam, setSubjectParam] = useState("Machine Learning");

  const handleSendChat = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim() || chatLoading) return;

    const userMsg = chatInput;
    setChatHistory((prev) => [...prev, { sender: "user", text: userMsg }]);
    setChatInput("");
    setChatLoading(true);

    try {
      const response = await fetch("/api/ai-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: userMsg,
          role: activeRole,
          context: "AI Intelligence Suite",
        }),
      });
      const data = await response.json();
      setChatHistory((prev) => [...prev, { sender: "ai", text: data.text }]);
    } catch (err) {
      console.error(err);
      setChatHistory((prev) => [
        ...prev,
        { sender: "ai", text: "An error occurred during communication. Please try again." },
      ]);
    } finally {
      setChatLoading(false);
    }
  };

  const handleRunFeature = async () => {
    setFeatureLoading(true);
    setFeatureResult(null);

    const parameters: Record<string, any> = {};
    if (selectedFeature === "attendance_prediction") {
      parameters.currentPercentage = parseFloat(attendanceParam);
      parameters.department = departmentParam;
    } else if (selectedFeature === "performance_prediction") {
      parameters.targetGpa = parseFloat(gpaParam);
      parameters.subject = subjectParam;
    } else if (selectedFeature === "dropout_risk") {
      parameters.department = departmentParam;
      parameters.attendancePercentage = parseFloat(attendanceParam);
    } else if (selectedFeature === "timetable_optimization") {
      parameters.department = departmentParam;
      parameters.conflictScope = "Room LH-201 and Prof. Swamy schedule overlapping Monday Slot 2";
    } else if (selectedFeature === "question_paper") {
      parameters.subject = subjectParam;
      parameters.course = "B.E. Computer Science";
      parameters.pattern = "Final Semester Examination (Model)";
    }

    try {
      const response = await fetch("/api/ai-features", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: selectedFeature,
          parameters,
        }),
      });
      const data = await response.json();
      setFeatureResult(data.data || data);
    } catch (err) {
      console.error(err);
      setFeatureResult({ error: "Failed to generate prediction. Check backend logs." });
    } finally {
      setFeatureLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6" id="ai-suite-workspace">
      {/* Left panel - Interactive AI Workspace */}
      <div className="xl:col-span-7 space-y-6">
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2.5">
              <div className="p-2 bg-indigo-100 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 rounded-lg">
                <Cpu className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100 flex items-center gap-1.5">
                  Predictive Analysis Workspace
                  <Sparkles className="h-4 w-4 text-amber-500 animate-pulse" />
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Select and run model scenarios backed by server-side Gemini intelligence.
                </p>
              </div>
            </div>
          </div>

          {/* Quick Tabs */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-2 mb-6">
            {[
              { id: "performance_prediction", label: "Performance", icon: Brain },
              { id: "attendance_prediction", label: "Attendance", icon: TrendingDown },
              { id: "dropout_risk", label: "Dropout Risk", icon: AlertTriangle },
              { id: "timetable_optimization", label: "Timetable Opt", icon: Calendar },
              { id: "question_paper", label: "Question Gen", icon: BookOpen },
            ].map((f) => (
              <button
                key={f.id}
                onClick={() => {
                  setSelectedFeature(f.id as any);
                  setFeatureResult(null);
                }}
                className={`flex flex-col items-center justify-center p-2.5 rounded-lg border text-center transition-all ${
                  selectedFeature === f.id
                    ? "border-indigo-500 bg-indigo-50 dark:bg-indigo-950/30 text-indigo-600 dark:text-indigo-400 font-medium"
                    : "border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/50"
                }`}
              >
                <f.icon className="h-4 w-4 mb-1" />
                <span className="text-2xs truncate w-full">{f.label}</span>
              </button>
            ))}
          </div>

          {/* Scenarios Parameters */}
          <div className="space-y-4 bg-slate-50 dark:bg-slate-950/40 p-4 rounded-xl border border-slate-150 dark:border-slate-850/50 mb-6">
            <h4 className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
              Scenarios Parameter Inputs
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {(selectedFeature === "attendance_prediction" || selectedFeature === "dropout_risk") && (
                <div>
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                    Simulated Attendance Percentage
                  </label>
                  <input
                    type="range"
                    min="40"
                    max="100"
                    step="0.5"
                    value={attendanceParam}
                    onChange={(e) => setAttendanceParam(e.target.value)}
                    className="w-full h-1.5 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                  />
                  <div className="flex justify-between text-xs text-slate-500 mt-1">
                    <span>40%</span>
                    <span className="font-semibold text-indigo-600 dark:text-indigo-400">{attendanceParam}%</span>
                    <span>100%</span>
                  </div>
                </div>
              )}

              {selectedFeature === "performance_prediction" && (
                <div>
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                    Target GPA Goal
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="10"
                    step="0.1"
                    value={gpaParam}
                    onChange={(e) => setGpaParam(e.target.value)}
                    className="w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-800 dark:text-slate-100"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                  Department Cluster
                </label>
                <select
                  value={departmentParam}
                  onChange={(e) => setDepartmentParam(e.target.value)}
                  className="w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-800 dark:text-slate-100"
                >
                  <option value="Computer Science & Engineering">Computer Science & Engineering</option>
                  <option value="Electronics & Communication">Electronics & Communication</option>
                  <option value="Mechanical Engineering">Mechanical Engineering</option>
                  <option value="Information Technology">Information Technology</option>
                </select>
              </div>

              {(selectedFeature === "performance_prediction" || selectedFeature === "question_paper") && (
                <div>
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                    Target Subject
                  </label>
                  <select
                    value={subjectParam}
                    onChange={(e) => setSubjectParam(e.target.value)}
                    className="w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-800 dark:text-slate-100"
                  >
                    <option value="Machine Learning">Machine Learning</option>
                    <option value="Compiler Design">Compiler Design</option>
                    <option value="Database Management Systems">Database Management Systems</option>
                    <option value="Discrete Mathematics">Discrete Mathematics</option>
                  </select>
                </div>
              )}
            </div>

            <button
              onClick={handleRunFeature}
              disabled={featureLoading}
              className="w-full mt-2 bg-indigo-600 hover:bg-indigo-700 text-white py-2.5 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 transition-all shadow-sm shadow-indigo-200 dark:shadow-none"
            >
              {featureLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Running Neural Optimizer...
                </>
              ) : (
                <>
                  <Play className="h-4 w-4" />
                  Simulate & Optimize Scenario
                </>
              )}
            </button>
          </div>

          {/* Optimization / Prediction Results */}
          <div className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
            <div className="bg-slate-50 dark:bg-slate-950/60 px-4 py-3 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                AI Analysis Outputs
              </span>
              {featureResult && (
                <span className="text-2xs bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 px-2 py-0.5 rounded-full font-semibold">
                  Complete
                </span>
              )}
            </div>
            <div className="p-4 bg-white dark:bg-slate-900 min-h-[160px] flex flex-col justify-center">
              {featureLoading ? (
                <div className="text-center py-6">
                  <Loader2 className="h-8 w-8 text-indigo-600 dark:text-indigo-400 animate-spin mx-auto mb-2" />
                  <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                    Querying model endpoints & executing prediction...
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    Analyzing continuous parameters & resolving timetable constraints
                  </p>
                </div>
              ) : featureResult ? (
                <div className="space-y-4">
                  {selectedFeature === "performance_prediction" && (
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-slate-500 uppercase">Predicted GPA:</span>
                        <span className="text-sm font-extrabold text-indigo-600 dark:text-indigo-400">
                          {featureResult.predictedGpa || "3.64 / 4.00"}
                        </span>
                      </div>
                      <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                        {featureResult.analysis ||
                          "High probability of achieving target based on ML assignments and practical syllabus completions."}
                      </p>
                      {featureResult.studyGuide && (
                        <div className="bg-amber-50 dark:bg-amber-950/20 border-l-4 border-amber-500 p-3 rounded-r-lg mt-2">
                          <span className="text-xs font-bold text-amber-800 dark:text-amber-400 flex items-center gap-1.5 mb-1">
                            <BookOpen className="h-3.5 w-3.5" /> Study Guide Recommendation
                          </span>
                          <p className="text-xs text-slate-600 dark:text-slate-300">{featureResult.studyGuide}</p>
                        </div>
                      )}
                    </div>
                  )}

                  {selectedFeature === "attendance_prediction" && (
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-slate-500 uppercase">Projected Attendance Rate:</span>
                        <span className="text-sm font-bold text-slate-800 dark:text-slate-100">
                          {featureResult.prediction || "92.4% Overall Semester"}
                        </span>
                      </div>
                      <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                        {featureResult.insights || "The current model detects robust regularities in slot attendance."}
                      </p>
                    </div>
                  )}

                  {selectedFeature === "dropout_risk" && (
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-slate-500 uppercase">Detection Severity:</span>
                        <span
                          className={`text-sm font-bold px-2 py-0.5 rounded ${
                            (featureResult.riskLevel || "").includes("HIGH")
                              ? "bg-red-100 dark:bg-red-950 text-red-800"
                              : "bg-amber-100 dark:bg-amber-950 text-amber-800"
                          }`}
                        >
                          {featureResult.riskLevel || "MODERATE RISK Level"}
                        </span>
                      </div>
                      {featureResult.factors && (
                        <ul className="text-xs text-slate-600 dark:text-slate-300 space-y-1 list-disc list-inside">
                          {featureResult.factors.map((f: string, idx: number) => (
                            <li key={idx}>{f}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  )}

                  {selectedFeature === "timetable_optimization" && (
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-xs text-slate-500 border-b pb-2">
                        <span>Optimized Blocks: {featureResult.optimizedSlotsCount || 14}</span>
                        <span className="text-emerald-600 font-semibold">{featureResult.conflictsResolved}</span>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {((featureResult.optimizedTimetable as any[]) || []).map((t: any, idx: number) => (
                          <div key={idx} className="p-2.5 bg-slate-50 dark:bg-slate-950 border rounded-lg">
                            <div className="flex justify-between text-xs font-bold text-indigo-600 dark:text-indigo-400">
                              <span>{t.subject}</span>
                              <span>{t.slot}</span>
                            </div>
                            <div className="flex justify-between text-2xs text-slate-500 mt-1">
                              <span>Room: {t.room}</span>
                              <span>{t.faculty}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {selectedFeature === "question_paper" && (
                    <div className="space-y-3 font-mono text-xs text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-950/40 p-3 rounded-lg border border-dashed">
                      <div className="border-b pb-2 text-center font-bold text-slate-900 dark:text-slate-100 uppercase">
                        {featureResult.subject || "Database Management"} <br />
                        <span className="text-2xs text-slate-500">{featureResult.pattern}</span>
                      </div>
                      {((featureResult.questions as any[]) || []).map((q: any, idx: number) => (
                        <div key={idx} className="space-y-1">
                          <span className="font-bold text-indigo-600 dark:text-indigo-400">{q.section}</span>
                          <p className="pl-2 leading-relaxed">{q.q}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <div className="text-center text-slate-400 dark:text-slate-600 py-6">
                  <Layers className="h-10 w-10 mx-auto mb-2 opacity-50" />
                  <p className="text-xs">No active optimization has been run yet.</p>
                  <p className="text-2xs mt-1">Configure your parameters above and click Simulate.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Right panel - AI Chat Assistant */}
      <div className="xl:col-span-5 flex flex-col h-[520px] bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        {/* Chat Header */}
        <div className="bg-slate-50 dark:bg-slate-950/60 px-4 py-3 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
              Vidyalaya GPT Assistant
            </span>
          </div>
          <span className="text-2xs text-slate-400 font-mono">Model: Gemini 3.5 Flash</span>
        </div>

        {/* Chat History */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {chatHistory.map((item, idx) => (
            <div
              key={idx}
              className={`flex ${item.sender === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                  item.sender === "user"
                    ? "bg-indigo-600 text-white rounded-br-none"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 rounded-bl-none border border-slate-200/50 dark:border-slate-700/50"
                }`}
              >
                {item.text}
              </div>
            </div>
          ))}
          {chatLoading && (
            <div className="flex justify-start">
              <div className="bg-slate-100 dark:bg-slate-800 rounded-2xl rounded-bl-none px-3.5 py-2.5 text-xs border border-slate-200/50 dark:border-slate-700/50 text-slate-500 flex items-center gap-2">
                <Loader2 className="h-3 w-3 animate-spin text-indigo-500" />
                Thinking...
              </div>
            </div>
          )}
        </div>

        {/* Chat Form */}
        <form onSubmit={handleSendChat} className="p-3 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/40 flex gap-2">
          <input
            type="text"
            value={chatInput}
            onChange={(e) => setChatInput(e.target.value)}
            placeholder="Ask about attendance prediction, timetables..."
            className="flex-1 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-800 dark:text-slate-100 focus:outline-none focus:border-indigo-500"
          />
          <button
            type="submit"
            disabled={chatLoading || !chatInput.trim()}
            className="bg-indigo-600 hover:bg-indigo-700 text-white p-2 rounded-lg transition-colors flex items-center justify-center disabled:opacity-50"
          >
            <Send className="h-4 w-4" />
          </button>
        </form>
      </div>
    </div>
  );
};

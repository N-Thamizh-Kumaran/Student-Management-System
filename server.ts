import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy initialization of GoogleGenAI to prevent crash if key is missing on startup
let aiClient: GoogleGenAI | null = null;
function getGeminiAI(): GoogleGenAI | null {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("GEMINI_API_KEY is missing. AI features will fall back to simulated responses.");
      return null;
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// API Routes
app.get("/api/health", (req, res) => {
  res.json({ status: "healthy", timestamp: new Date().toISOString() });
});

// AI Chatbot & Intelligent Assistant Endpoint
app.post("/api/ai-chat", async (req, res) => {
  try {
    const { message, role, context } = req.body;
    const ai = getGeminiAI();

    if (!ai) {
      // Fallback to simulated responsive AI when no key is set
      return res.json({
        text: `[SIMULATED ASSISTANT] Thank you for your question. As GEMINI_API_KEY is not configured in this preview, I am providing a simulated response. You asked about: "${message}". In a production environment, this ERP system queries the full PostgreSQL schemas to run predictive models. Let me know if you would like me to show you the dummy records or generate an offline report.`,
      });
    }

    const systemPrompt = `You are the core intelligence engine of a premium, enterprise-grade College ERP and Student Management System.
The system supports multiple roles (Super Admin, Dean, Faculty, Student, Parent, Finance Officer, Placement Officer, Librarian, Hostel Warden, Transport Manager).
The current user role is: "${role || "General Student"}".
Context of current view/screen: "${context || "General Dashboard"}".

Help the user manage the university ERP. Provide precise, actionable advice, query interpretation, smart reports, timetable optimization tips, or performance analytics. Keep the tone professional, objective, and authoritative. Respond with clean markdown.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: message,
      config: {
        systemInstruction: systemPrompt,
        temperature: 0.7,
      },
    });

    res.json({ text: response.text || "No response generated." });
  } catch (error: any) {
    console.error("Gemini AI Chat Error:", error);
    res.status(500).json({ error: error.message || "An error occurred with the AI model." });
  }
});

// Specialized ERP AI Analytics Engine
app.post("/api/ai-features", async (req, res) => {
  try {
    const { action, parameters } = req.body;
    const ai = getGeminiAI();

    if (!ai) {
      // High-fidelity mock responses based on action for graceful offline performance
      const mockResponses: Record<string, any> = {
        attendance_prediction: {
          prediction: "Risk Level: LOW (92.4% projected rate)",
          insights: "Based on historical multi-semester check-ins, the student shows strong Tuesday/Thursday morning slot attendance. Recommend proactive notification trigger if attendance in Slot 1 drops below 75%.",
          recommendations: ["Automate SMS notification to parent for upcoming critical lab sessions.", "Assign Class Coordinator to check morning slot arrivals."]
        },
        performance_prediction: {
          predictedGpa: "3.64 / 4.00 (Projected)",
          analysis: "Strong continuous assessment marks in Machine Learning and Software Architecture. Grade risk in Discrete Mathematics (currently 68%).",
          studyGuide: "Recommended resource: 'Discrete Structures & Graph Theory' from central library. Suggested 4 hours of revision before Internal Assessment 3."
        },
        dropout_risk: {
          riskLevel: "MODERATE RISK detected in Department of Civil Engineering (Batch 2024)",
          factors: ["Core syllabus engagement metrics are down by 14%", "Fee installment payment pending for Semester 4", "Library activity dormant for 45 days"],
          actionPlan: ["Principal intervention requested", "Offer standard scholarship or installment division option", "Schedule peer mentoring circle"]
        },
        timetable_optimization: {
          optimizedSlotsCount: 14,
          conflictsResolved: "3 room overlaps & 1 faculty double-booking resolved.",
          optimizedTimetable: [
            { day: "Monday", slot: "Slot 1", subject: "Discrete Mathematics", room: "LH-201", faculty: "Dr. Arvind Swamy" },
            { day: "Monday", slot: "Slot 2", subject: "Machine Learning Lab", room: "Lab-3", faculty: "Prof. Sarah Jenkins" }
          ]
        },
        question_paper: {
          subject: parameters?.subject || "Database Management Systems",
          pattern: "University standard (Part A: 10x2 marks, Part B: 5x13 marks, Part C: 1x15 marks)",
          questions: [
            { section: "Part A (Short Answer)", q: "Explain the difference between physical and logical data independence." },
            { section: "Part B (Detailed Evaluation)", q: "Discuss the recovery algorithms based on deferred database modification and immediate database modification with concrete logging examples." }
          ]
        }
      };

      const fallback = mockResponses[action] || { status: "Feature simulated" };
      return res.json({ isSimulated: true, data: fallback });
    }

    let prompt = "";
    let systemInstruction = "You are a senior academic director and AI consultant inside the College ERP platform. Output structured results matching the task.";

    switch (action) {
      case "attendance_prediction":
        prompt = `Perform an AI Attendance Analysis and prediction.
Parameters: ${JSON.stringify(parameters)}.
Predict semester attendance trend, dropout risk level associated with current attendance rates, and suggest proactive actions.`;
        break;
      case "performance_prediction":
        prompt = `Generate Student Performance Prediction and GPA forecasting.
Parameters: ${JSON.stringify(parameters)}.
Predict SGPA/CGPA outcomes, analyze weakness areas, and output study recommendations.`;
        break;
      case "dropout_risk":
        prompt = `Conduct Dropout Risk Analysis.
Parameters: ${JSON.stringify(parameters)}.
Highlight risk factors (financial defaults, continuous attendance gaps, assessment failures) and prescribe mitigation workflows.`;
        break;
      case "timetable_optimization":
        prompt = `Solve college timetable slot conflicts.
Parameters: ${JSON.stringify(parameters)}.
Optimize class slots, room allocation, and faculty constraints. Resolve double-bookings.`;
        break;
      case "question_paper":
        prompt = `Generate a rigorous, university-level exam question paper.
Subject: ${parameters?.subject || "Advanced Computer Networks"}
Course/Syllabus: ${parameters?.course || "B.Tech Computer Science"}
Pattern: ${parameters?.pattern || "Internal Test 1"}
Create distinct sections (Part A conceptual, Part B analytical/design, Part C case study) with complete marks allocation.`;
        break;
      default:
        prompt = `Analyze ERP parameters: ${JSON.stringify(parameters)} for action: ${action}`;
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction,
        temperature: 0.2,
        responseMimeType: "application/json",
      },
    });

    const resultText = response.text || "{}";
    try {
      const parsed = JSON.parse(resultText);
      res.json({ isSimulated: false, data: parsed });
    } catch {
      // If output isn't strict JSON, return it as a structured payload
      res.json({ isSimulated: false, rawText: resultText });
    }
  } catch (error: any) {
    console.error("AI Features Error:", error);
    res.status(500).json({ error: error.message || "An error occurred with the AI analysis engine." });
  }
});

// Vite Middleware for development asset serving & client-side routing
async function initViteMiddleware() {
  if (process.env.NODE_ENV !== "production") {
    console.log("Setting up Vite Development Middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Serving production static assets...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Enterprise College ERP server running on http://localhost:${PORT}`);
  });
}

initViteMiddleware().catch((err) => {
  console.error("Failed to initialize server:", err);
});

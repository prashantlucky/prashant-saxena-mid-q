import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "5mb" }));

// Helper to get GoogleGenAI client safely
function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

// Robust helper to generate content with model fallback & retries
async function generateContentWithRetry(
  ai: GoogleGenAI,
  prompt: string,
  responseMimeType?: string
): Promise<string> {
  const modelsToTry = ["gemini-3.6-flash", "gemini-2.5-flash"];
  let lastError: any = null;

  for (const model of modelsToTry) {
    try {
      const config: any = {};
      if (responseMimeType) {
        config.responseMimeType = responseMimeType;
      }
      const response = await ai.models.generateContent({
        model,
        contents: prompt,
        config: Object.keys(config).length > 0 ? config : undefined,
      });
      if (response && response.text) {
        return response.text;
      }
    } catch (err: any) {
      console.warn(`Gemini model ${model} failed, trying fallback if available. Error:`, err?.message || err);
      lastError = err;
      // Brief delay before attempting next model
      await new Promise((resolve) => setTimeout(resolve, 300));
    }
  }

  throw lastError || new Error("All Gemini models failed");
}

// -------------------------------------------------------------
// AI API Endpoints
// -------------------------------------------------------------

// 1. Analyze Job Eligibility & Preparation Strategy
app.post("/api/ai/job-insight", async (req, res) => {
  const { jobTitle, organization, sector, qualification, salary, candidateProfile } = req.body;

  const fallbackData = {
    matchAnalysis: `Candidate profile aligns well with ${organization || 'recruitment'} standards for ${jobTitle || 'this post'}. Focus on computer-based test syllabus including Quantitative Aptitude, Logical Reasoning, and official previous year question papers.`,
    keyRequirements: ["Quantitative Aptitude & Reasoning", "General Awareness & Current Affairs", "Domain Knowledge", "Exam Speed & Accuracy"],
    prepRoadmap: ["Phase 1: Syllabus Coverage & Core Concepts", "Phase 2: Solve 20+ Previous Year Papers", "Phase 3: Timed Speed Mock Tests", "Phase 4: Document Verification Preparation"],
    proTips: ["Analyze previous 5-year cutoff trends", "Maintain accuracy above 85% in screening rounds"]
  };

  try {
    const ai = getGeminiClient();
    if (!ai) {
      return res.json({ success: true, data: fallbackData });
    }

    const prompt = `You are Careermid.com's Lead Career Coach in India. 
Analyze candidate fit and provide a structured preparation strategy for this job posting:
- Job Title: ${jobTitle}
- Organization: ${organization}
- Sector: ${sector}
- Target Qualification: ${qualification}
- Salary Range: ${salary}
- Candidate Profile / Query: ${candidateProfile || "General applicant seeking guidance"}

Return a concise response with JSON structure containing:
1. "matchAnalysis": (2-3 sentences explaining eligibility and competition level in India)
2. "keyRequirements": array of strings (top 4 required skills/qualifications)
3. "prepRoadmap": array of strings (4 actionable study phases)
4. "proTips": array of strings (3 expert tips for selection in SSC/UPSC/Bank/Tech drive)`;

    let resultText: string;
    try {
      resultText = await generateContentWithRetry(ai, prompt, "application/json");
    } catch (modelErr) {
      console.warn("Gemini model calls failed for job-insight, using structured fallback response.");
      return res.json({ success: true, data: fallbackData });
    }

    let data = fallbackData;
    try {
      data = JSON.parse(resultText);
    } catch (jsonErr) {
      console.warn("Failed to parse Gemini response as JSON, using fallback data.");
    }

    res.json({
      success: true,
      data
    });
  } catch (error: any) {
    console.error("Error in /api/ai/job-insight:", error);
    res.json({ success: true, data: fallbackData });
  }
});

// 2. Skill Gap Assessment for Career Planning
app.post("/api/ai/skill-gap", async (req, res) => {
  const { targetRole, currentEducation, currentSkills, experienceLevel } = req.body;

  const fallbackData = {
    matchScore: 72,
    strengths: Array.isArray(currentSkills) && currentSkills.length > 0 ? currentSkills : ["Foundational Domain Knowledge"],
    missingSkills: ["Advanced Problem Solving", "Cloud Deployment & DevOps Basics", "Industry Certifications"],
    estimatedTimeMonths: "3 to 6 Months",
    actionPlan: [
      "Phase 1: Master core concepts required for " + (targetRole || "target role"),
      "Phase 2: Build 2 portfolio projects or solve 10+ mock question papers",
      "Phase 3: Practice mock technical & interview rounds",
      "Phase 4: Apply for active campus and off-campus drives"
    ],
    recommendedCertifications: ["AWS Certified Cloud Practitioner", "Google Cloud Digital Leader", "Oracle Java / Meta Developer Certs"]
  };

  try {
    const ai = getGeminiClient();
    if (!ai) {
      return res.json({ success: true, data: fallbackData });
    }

    const prompt = `You are Careermid AI Skill Advisor for Indian students & job seekers.
Conduct a skill gap analysis for a student:
- Target Role: ${targetRole}
- Current Education: ${currentEducation}
- Current Skills: ${Array.isArray(currentSkills) ? currentSkills.join(", ") : currentSkills}
- Experience: ${experienceLevel}

Return JSON with:
1. "matchScore": number (0 to 100)
2. "strengths": array of strings
3. "missingSkills": array of strings
4. "estimatedTimeMonths": string (e.g. "4-6 Months")
5. "actionPlan": array of 4 sequential steps
6. "recommendedCertifications": array of 3 top recommended Indian/Global certifications or free courses`;

    let resultText: string;
    try {
      resultText = await generateContentWithRetry(ai, prompt, "application/json");
    } catch (modelErr) {
      console.warn("Gemini model calls failed for skill-gap, using fallback response.");
      return res.json({ success: true, data: fallbackData });
    }

    let data = fallbackData;
    try {
      data = JSON.parse(resultText);
    } catch (e) {
      console.warn("Failed to parse skill gap response JSON, using fallback data.");
    }

    res.json({ success: true, data });
  } catch (error: any) {
    console.error("Error in /api/ai/skill-gap:", error);
    res.json({ success: true, data: fallbackData });
  }
});

// 3. AI General Career Assistant (Interactive Q&A)
app.post("/api/ai/career-advice", async (req, res) => {
  const { userQuery, context } = req.body;

  const fallbackReply = `Careermid AI Advisor: Regarding your query "${userQuery || 'career guidance'}", we recommend reviewing official recruitment notifications on Careermid.com, analyzing previous year question paper trends, and taking free mock tests. For eligibility or reservation specifics, always cross-check the official portal document before applying.`;

  try {
    const ai = getGeminiClient();
    if (!ai) {
      return res.json({ success: true, reply: fallbackReply });
    }

    const prompt = `You are Careermid.com's AI Career & Exam Advisor for Indian Government Jobs (UPSC, SSC, RRB, Banking, Defence, State PSCs), Top Private Companies (TCS, Infosys, Tech Giants), and Higher Education (IITs, IIMs, Central Universities).
User Query: "${userQuery}"
Context: ${context || "General candidate guidance"}

Provide an authoritative, highly encouraging, and accurate answer with bullet points if helpful. Keep response concise, friendly, and actionable for Indian students & job aspirants.`;

    let resultText: string;
    try {
      resultText = await generateContentWithRetry(ai, prompt);
    } catch (modelErr) {
      console.warn("Gemini model calls failed for career-advice, using fallback reply.");
      return res.json({ success: true, reply: fallbackReply });
    }

    res.json({
      success: true,
      reply: resultText
    });
  } catch (error: any) {
    console.error("Error in /api/ai/career-advice:", error);
    res.json({ success: true, reply: fallbackReply });
  }
});

// 4. Personalized AI Career Planning & Pathway Generator
app.post("/api/ai/career-plan", async (req, res) => {
  const { currentStage, stream, ambition, timeline, targetSector, strengths } = req.body;

  const fallbackPlan = {
    planTitle: `Career Pathway: From ${stream || 'Current Stream'} to ${ambition || 'Target Goal'}`,
    summary: `A structured ${timeline || '12-Month'} strategic blueprint designed for Indian students transitioning into ${ambition || 'their dream domain'}. Focused on high-yield exam preparation, technical certifications, and milestone tracking.`,
    eligibilityCheck: {
      isEligible: true,
      criteria: "Bachelor's degree or final year student; age between 18-32 years depending on category quotas.",
      topExams: ["SSC CGL / UPSC CSE", "Campus Placement Technical Drives", "State PSC / Banking PO"]
    },
    salaryTrajectory: {
      entryLevel: "₹4.5 - ₹8.0 LPA",
      midLevel: "₹12.0 - ₹20.0 LPA",
      seniorLevel: "₹28.0 - ₹45.0+ LPA"
    },
    milestones: [
      {
        phase: "Phase 1 (Months 1-3): Foundation & Core Concepts",
        focus: "Master fundamentals, complete standard syllabus, and build core problem-solving routine.",
        deliverables: ["Complete standard reference books or fundamental video lectures", "Daily 1-hour practice on speed math / logical aptitude / coding syntax"],
        keyToolsOrExams: ["NCERTs / Core Textbooks", "Careermid Free PYQ Bank"]
      },
      {
        phase: "Phase 2 (Months 4-6): Skill Building & Practice",
        focus: "Intensive problem solving, previous 10-year question analysis, and project/case study development.",
        deliverables: ["Solve 50+ topic-wise mock tests", "Build 2 portfolio capstones or complete 1 comprehensive test series"],
        keyToolsOrExams: ["Sectional Mock Tests", "GitHub / Lab Projects"]
      },
      {
        phase: "Phase 3 (Months 7-9): Mock Tests & Speed Optimization",
        focus: "Simulated exam conditions, accuracy improvement, and time management strategies.",
        deliverables: ["Full-length timed mock exams twice a week", "Analyze error log and revise weak areas"],
        keyToolsOrExams: ["All-India Test Series", "Speed Booster Quizzes"]
      },
      {
        phase: "Phase 4 (Months 10-12): Final Exam / Job Drives & Interview Mastery",
        focus: "Appear for target recruitment drives, campus placements, or tier-1 competitive examinations.",
        deliverables: ["Submit verified application forms", "Prepare for Technical + HR / Personality Interview round"],
        keyToolsOrExams: ["Official Application Portal", "Mock Interviews"]
      }
    ],
    recommendedCourses: [
      "Careermid Free YouTube Masterclasses & Marathon Series",
      "Official NCERT and Standard Reference Modules",
      "W3Schools Free Interactive Coding & Logic Track"
    ],
    dailyRoutineAdvice: "Morning 2 Hours: High-focus analytical study & theory | Afternoon 1.5 Hours: Question practice & notes revision | Evening 1 Hour: Mock test & news analysis."
  };

  try {
    const ai = getGeminiClient();
    if (!ai) {
      return res.json({ success: true, data: fallbackPlan });
    }

    const prompt = `You are Careermid.com's Senior Career Strategist & Career Planning AI for Indian students and professionals.
Create an in-depth, personalized, step-by-step career plan for this profile:
- Current Academic/Career Stage: ${currentStage || 'College Student'}
- Academic Stream / Background: ${stream || 'Science / Engineering / Commerce / Arts'}
- Target Ambition / Role: ${ambition || 'Civil Services / Software Engineer / Banking PO / Doctor'}
- Target Sector: ${targetSector || 'Govt Central / Private Tech / Banking / PSU'}
- Planned Timeline: ${timeline || '12-18 Months'}
- Self-Identified Strengths: ${strengths || 'Hardworking, Analytical, Good communication'}

Return a structured JSON object with EXACT keys:
1. "planTitle": string
2. "summary": string (2-3 sentences overview)
3. "eligibilityCheck": object with {"isEligible": boolean, "criteria": string, "topExams": array of strings}
4. "salaryTrajectory": object with {"entryLevel": string, "midLevel": string, "seniorLevel": string}
5. "milestones": array of 4 objects, each containing:
   - "phase": string (e.g. "Phase 1 (Months 1-3): Foundation & Core Concepts")
   - "focus": string
   - "deliverables": array of strings (2-3 actionable bullets)
   - "keyToolsOrExams": array of strings
6. "recommendedCourses": array of 3-4 strings (mention free resources, certifications, or specific books)
7. "dailyRoutineAdvice": string (actionable daily time management blueprint)`;

    let resultText: string;
    try {
      resultText = await generateContentWithRetry(ai, prompt, "application/json");
    } catch (modelErr) {
      console.warn("Gemini model calls failed for career-plan, using fallback plan.");
      return res.json({ success: true, data: fallbackPlan });
    }

    let data = fallbackPlan;
    try {
      data = JSON.parse(resultText);
    } catch (e) {
      console.warn("Failed to parse career-plan response JSON, using fallback plan.");
    }

    res.json({ success: true, data });
  } catch (error: any) {
    console.error("Error in /api/ai/career-plan:", error);
    res.json({ success: true, data: fallbackPlan });
  }
});

// -------------------------------------------------------------
// Server & Vite Middleware Configuration
// -------------------------------------------------------------
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Careermid Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();

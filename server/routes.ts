import type { Express } from "express";
import { createServer, type Server } from "http";
import multer from "multer";
import { storage } from "./storage";
import { analyzeResume } from "./services/openai";
import { extractTextFromPDF, validatePDFFile } from "./services/pdfParser";
import { insertAnalysisSchema } from "@shared/schema";
import { z } from "zod";

// Configure multer for file uploads
const upload = multer({
  dest: 'uploads/',
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype === 'application/pdf') {
      cb(null, true);
    } else {
      cb(new Error('Only PDF files are allowed'));
    }
  },
});

const analyzeRequestSchema = z.object({
  jobDescription: z.string().min(1, "Job description is required"),
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Upload and analyze resume
  app.post("/api/analyze", upload.single('resume'), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ message: "No resume file uploaded" });
      }

      if (!validatePDFFile(req.file)) {
        return res.status(400).json({ message: "Invalid PDF file" });
      }

      const { jobDescription } = analyzeRequestSchema.parse(req.body);

      // Extract text from PDF
      let resumeText: string;
      try {
        resumeText = await extractTextFromPDF(req.file.path);
      } catch (error) {
        return res.status(400).json({ 
          message: "Failed to extract text from PDF. Please ensure the PDF contains readable text." 
        });
      }

      if (resumeText.length < 50) {
        return res.status(400).json({ 
          message: "Resume appears to be empty or contains insufficient text for analysis." 
        });
      }

      // Analyze with OpenAI
      const analysisResult = await analyzeResume(resumeText, jobDescription);

      // Store analysis
      const analysis = await storage.createAnalysis({
        resumeText,
        jobDescription,
        fileName: req.file.originalname || 'resume.pdf',
        ...analysisResult,
      });

      res.json(analysis);
    } catch (error) {
      console.error("Analysis error:", error);
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          message: "Invalid request data", 
          errors: error.errors 
        });
      }
      
      res.status(500).json({ 
        message: error instanceof Error ? error.message : "Failed to analyze resume"
      });
    }
  });

  // Get analysis by ID
  app.get("/api/analysis/:id", async (req, res) => {
    try {
      const analysis = await storage.getAnalysis(req.params.id);
      if (!analysis) {
        return res.status(404).json({ message: "Analysis not found" });
      }
      res.json(analysis);
    } catch (error) {
      res.status(500).json({ 
        message: error instanceof Error ? error.message : "Failed to retrieve analysis"
      });
    }
  });

  // Get all analyses
  app.get("/api/analyses", async (req, res) => {
    try {
      const analyses = await storage.getAllAnalyses();
      res.json(analyses);
    } catch (error) {
      res.status(500).json({ 
        message: error instanceof Error ? error.message : "Failed to retrieve analyses"
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}

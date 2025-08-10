import { sql } from "drizzle-orm";
import { pgTable, text, varchar, jsonb, timestamp, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const analyses = pgTable("analyses", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  resumeText: text("resume_text").notNull(),
  jobDescription: text("job_description").notNull(),
  fileName: text("file_name").notNull(),
  overallScore: integer("overall_score").notNull(),
  skillsScore: integer("skills_score").notNull(),
  experienceScore: integer("experience_score").notNull(),
  educationScore: integer("education_score").notNull(),
  keywordsScore: integer("keywords_score").notNull(),
  gapAnalysis: jsonb("gap_analysis").notNull(),
  employmentHistory: jsonb("employment_history").notNull(),
  summary: text("summary").notNull(),
  recommendations: jsonb("recommendations").notNull(),
  skillsBreakdown: jsonb("skills_breakdown").notNull(),
  createdAt: timestamp("created_at").notNull().default(sql`now()`),
});

export const insertAnalysisSchema = createInsertSchema(analyses).omit({
  id: true,
  createdAt: true,
});

export type InsertAnalysis = z.infer<typeof insertAnalysisSchema>;
export type Analysis = typeof analyses.$inferSelect;

// Types for analysis components
export const gapAnalysisItemSchema = z.object({
  type: z.enum(["missing", "partial", "strong"]),
  title: z.string(),
  description: z.string(),
});

export const employmentItemSchema = z.object({
  title: z.string(),
  company: z.string(),
  skills: z.array(z.string()),
  startDate: z.string(),
  endDate: z.string(),
});

export const recommendationSchema = z.object({
  type: z.enum(["proceed", "caution", "suggestion"]),
  title: z.string(),
  description: z.string(),
});

export const skillBreakdownSchema = z.object({
  technical: z.number(),
  experience: z.number(),
  education: z.number(),
  culture: z.number(),
  technicalSkills: z.array(z.object({
    name: z.string(),
    score: z.number(),
    status: z.enum(["strong", "partial", "missing"]),
  })),
});

export type GapAnalysisItem = z.infer<typeof gapAnalysisItemSchema>;
export type EmploymentItem = z.infer<typeof employmentItemSchema>;
export type Recommendation = z.infer<typeof recommendationSchema>;
export type SkillBreakdown = z.infer<typeof skillBreakdownSchema>;

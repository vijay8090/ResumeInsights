import OpenAI from "openai";

// the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
const openai = new OpenAI({ 
  apiKey: process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY_ENV_VAR || "default_key" 
});

export interface AnalysisResult {
  overallScore: number;
  skillsScore: number;
  experienceScore: number;
  educationScore: number;
  keywordsScore: number;
  gapAnalysis: Array<{
    type: "missing" | "partial" | "strong";
    title: string;
    description: string;
  }>;
  employmentHistory: Array<{
    title: string;
    company: string;
    skills: string[];
    startDate: string;
    endDate: string;
  }>;
  summary: string;
  recommendations: Array<{
    type: "proceed" | "caution" | "suggestion";
    title: string;
    description: string;
  }>;
  skillsBreakdown: {
    technical: number;
    experience: number;
    education: number;
    culture: number;
    technicalSkills: Array<{
      name: string;
      score: number;
      status: "strong" | "partial" | "missing";
    }>;
  };
}

export async function analyzeResume(
  resumeText: string,
  jobDescription: string
): Promise<AnalysisResult> {
  try {
    const prompt = `
You are an expert HR analyst and recruiter. Analyze the following resume against the job description and provide a comprehensive analysis.

RESUME:
${resumeText}

JOB DESCRIPTION:
${jobDescription}

Provide a detailed analysis in JSON format with the following structure:
{
  "overallScore": number (0-100),
  "skillsScore": number (0-100),
  "experienceScore": number (0-100),
  "educationScore": number (0-100),
  "keywordsScore": number (0-100),
  "gapAnalysis": [
    {
      "type": "missing" | "partial" | "strong",
      "title": "Gap title",
      "description": "Detailed description and recommendations"
    }
  ],
  "employmentHistory": [
    {
      "title": "Job title",
      "company": "Company name",
      "skills": ["skill1", "skill2"],
      "startDate": "YYYY",
      "endDate": "YYYY or Present"
    }
  ],
  "summary": "Professional AI-generated summary of the candidate's fit",
  "recommendations": [
    {
      "type": "proceed" | "caution" | "suggestion",
      "title": "Recommendation title",
      "description": "Detailed recommendation"
    }
  ],
  "skillsBreakdown": {
    "technical": number (0-100),
    "experience": number (0-100),
    "education": number (0-100),
    "culture": number (0-100),
    "technicalSkills": [
      {
        "name": "Skill name",
        "score": number (0-100),
        "status": "strong" | "partial" | "missing"
      }
    ]
  }
}

Focus on:
1. Technical skills alignment with job requirements
2. Experience relevance and progression
3. Education and certifications match
4. Cultural fit indicators from career choices
5. Specific gaps and improvement areas
6. Actionable recommendations for hiring decisions
7. Extract complete employment timeline with accurate dates
8. Identify key technical skills and rate them
`;

    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "system",
          content: "You are an expert HR analyst. Provide detailed, accurate analysis in valid JSON format only."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      response_format: { type: "json_object" },
      temperature: 0.3,
    });

    const result = JSON.parse(response.choices[0].message.content || "{}");
    
    // Validate and ensure all required fields are present
    return {
      overallScore: result.overallScore || 0,
      skillsScore: result.skillsScore || 0,
      experienceScore: result.experienceScore || 0,
      educationScore: result.educationScore || 0,
      keywordsScore: result.keywordsScore || 0,
      gapAnalysis: result.gapAnalysis || [],
      employmentHistory: result.employmentHistory || [],
      summary: result.summary || "Analysis summary unavailable",
      recommendations: result.recommendations || [],
      skillsBreakdown: result.skillsBreakdown || {
        technical: 0,
        experience: 0,
        education: 0,
        culture: 0,
        technicalSkills: []
      }
    };
  } catch (error) {
    throw new Error(`Failed to analyze resume: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { SkillsRadar } from "./charts/skills-radar";
import { EmploymentTimeline } from "./charts/employment-timeline";
import { FileDown, CheckCircle, AlertTriangle, Lightbulb } from "lucide-react";
import { type Analysis, type GapAnalysisItem, type EmploymentItem, type Recommendation, type SkillBreakdown } from "@shared/schema";

interface AnalysisResultsProps {
  analysis: Analysis;
  onExportPDF: () => void;
}

export function AnalysisResults({ analysis, onExportPDF }: AnalysisResultsProps) {
  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-700";
    if (score >= 60) return "text-yellow-700";
    return "text-red-700";
  };

  const getScoreBgColor = (score: number) => {
    if (score >= 80) return "bg-green-50";
    if (score >= 60) return "bg-yellow-50";
    return "bg-red-50";
  };

  const getProgressColor = (score: number) => {
    if (score >= 80) return "bg-green-600";
    if (score >= 60) return "bg-yellow-600";
    return "bg-red-600";
  };

  const getRecommendationIcon = (type: string) => {
    switch (type) {
      case "proceed":
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case "caution":
        return <AlertTriangle className="h-4 w-4 text-yellow-600" />;
      default:
        return <Lightbulb className="h-4 w-4 text-blue-600" />;
    }
  };

  const getRecommendationBg = (type: string) => {
    switch (type) {
      case "proceed":
        return "bg-green-100";
      case "caution":
        return "bg-yellow-100";
      default:
        return "bg-blue-100";
    }
  };

  const getGapIcon = (type: string) => {
    switch (type) {
      case "strong":
        return "bg-green-500";
      case "partial":
        return "bg-yellow-500";
      default:
        return "bg-red-500";
    }
  };

  const getSkillStatus = (status: string) => {
    switch (status) {
      case "strong":
        return "bg-green-100 text-green-800";
      case "partial":
        return "bg-yellow-100 text-yellow-800";
      default:
        return "bg-red-100 text-red-800";
    }
  };

  // Type assertions for JSON data from database
  const skillsBreakdown = analysis.skillsBreakdown as SkillBreakdown;
  const gapAnalysis = analysis.gapAnalysis as GapAnalysisItem[];
  const employmentHistory = analysis.employmentHistory as EmploymentItem[];
  const recommendations = analysis.recommendations as Recommendation[];

  // Prepare data for skills radar chart
  const skillsChartData = {
    requiredSkills: skillsBreakdown.technicalSkills.map(skill => ({
      name: skill.name,
      score: 85 // Mock required score
    })),
    candidateSkills: skillsBreakdown.technicalSkills.map(skill => ({
      name: skill.name,
      score: skill.score
    }))
  };

  return (
    <div className="space-y-8">
      {/* Overall Score Section */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-xl">Analysis Results</CardTitle>
            <Button onClick={onExportPDF} className="bg-accent hover:bg-green-600">
              <FileDown className="mr-2 h-4 w-4" />
              Export PDF
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Overall Score Circle */}
            <div className="text-center">
              <div className="relative inline-flex items-center justify-center">
                <svg className="w-24 h-24 transform -rotate-90">
                  <circle cx="48" cy="48" r="40" stroke="#e5e7eb" strokeWidth="8" fill="none"/>
                  <circle 
                    cx="48" 
                    cy="48" 
                    r="40" 
                    stroke="hsl(159.7826, 100%, 36.0784%)" 
                    strokeWidth="8" 
                    fill="none"
                    strokeDasharray="251.2" 
                    strokeDashoffset={251.2 - (analysis.overallScore / 100) * 251.2}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-2xl font-bold text-gray-900">{analysis.overallScore}</span>
                </div>
              </div>
              <p className="text-sm font-medium text-gray-900 mt-2">Overall Score</p>
              <p className="text-xs text-gray-500">
                {analysis.overallScore >= 80 ? "Excellent Match" :
                 analysis.overallScore >= 60 ? "Good Match" : "Needs Improvement"}
              </p>
            </div>

            {/* Key Metrics */}
            <div className="col-span-2 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className={`${getScoreBgColor(analysis.skillsScore)} rounded-lg p-4`}>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-blue-900">Skills Match</span>
                    <span className={`text-lg font-bold ${getScoreColor(analysis.skillsScore)}`}>
                      {analysis.skillsScore}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                    <div 
                      className={`h-2 rounded-full ${getProgressColor(analysis.skillsScore)}`}
                      style={{ width: `${analysis.skillsScore}%` }}
                    />
                  </div>
                </div>
                <div className={`${getScoreBgColor(analysis.experienceScore)} rounded-lg p-4`}>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-green-900">Experience</span>
                    <span className={`text-lg font-bold ${getScoreColor(analysis.experienceScore)}`}>
                      {analysis.experienceScore}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                    <div 
                      className={`h-2 rounded-full ${getProgressColor(analysis.experienceScore)}`}
                      style={{ width: `${analysis.experienceScore}%` }}
                    />
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className={`${getScoreBgColor(analysis.educationScore)} rounded-lg p-4`}>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-purple-900">Education</span>
                    <span className={`text-lg font-bold ${getScoreColor(analysis.educationScore)}`}>
                      {analysis.educationScore}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                    <div 
                      className={`h-2 rounded-full ${getProgressColor(analysis.educationScore)}`}
                      style={{ width: `${analysis.educationScore}%` }}
                    />
                  </div>
                </div>
                <div className={`${getScoreBgColor(analysis.keywordsScore)} rounded-lg p-4`}>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-orange-900">Keywords</span>
                    <span className={`text-lg font-bold ${getScoreColor(analysis.keywordsScore)}`}>
                      {analysis.keywordsScore}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                    <div 
                      className={`h-2 rounded-full ${getProgressColor(analysis.keywordsScore)}`}
                      style={{ width: `${analysis.keywordsScore}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Focus Areas Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Skills Radar Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Skills Analysis</CardTitle>
          </CardHeader>
          <CardContent>
            <SkillsRadar {...skillsChartData} />
          </CardContent>
        </Card>

        {/* Gap Analysis */}
        <Card>
          <CardHeader>
            <CardTitle>Gap Analysis</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {gapAnalysis.map((gap, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className={`flex-shrink-0 w-2 h-2 ${getGapIcon(gap.type)} rounded-full mt-2`} />
                  <div>
                    <p className="text-sm font-medium text-gray-900">{gap.title}</p>
                    <p className="text-xs text-gray-500">{gap.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Employment Timeline */}
      <Card>
        <CardHeader>
          <CardTitle>Employment Timeline</CardTitle>
        </CardHeader>
        <CardContent>
          <EmploymentTimeline employmentHistory={employmentHistory} />
        </CardContent>
      </Card>

      {/* Summary and Recommendations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* AI Generated Summary */}
        <Card>
          <CardHeader>
            <CardTitle>AI Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="prose prose-sm text-gray-600">
              <p>{analysis.summary}</p>
            </div>
          </CardContent>
        </Card>

        {/* Recommendations */}
        <Card>
          <CardHeader>
            <CardTitle>Recommendations</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recommendations.map((rec, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className={`flex-shrink-0 w-6 h-6 ${getRecommendationBg(rec.type)} rounded-full flex items-center justify-center`}>
                    {getRecommendationIcon(rec.type)}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">{rec.title}</p>
                    <p className="text-xs text-gray-500">{rec.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Score Breakdown */}
      <Card>
        <CardHeader>
          <CardTitle>Detailed Score Breakdown</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {/* Technical Skills */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-900">Technical Skills</span>
                <span className="text-sm font-bold text-blue-600">
                  {skillsBreakdown.technical}/100
                </span>
              </div>
              <Progress value={skillsBreakdown.technical} className="h-2" />
              <div className="mt-2 flex flex-wrap gap-2">
                {skillsBreakdown.technicalSkills.map((skill, index) => (
                  <Badge 
                    key={index} 
                    variant="outline" 
                    className={getSkillStatus(skill.status)}
                  >
                    {skill.name}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Experience Relevance */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-900">Experience Relevance</span>
                <span className="text-sm font-bold text-green-600">
                  {skillsBreakdown.experience}/100
                </span>
              </div>
              <Progress value={skillsBreakdown.experience} className="h-2" />
            </div>

            {/* Education Match */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-900">Education Match</span>
                <span className="text-sm font-bold text-purple-600">
                  {skillsBreakdown.education}/100
                </span>
              </div>
              <Progress value={skillsBreakdown.education} className="h-2" />
            </div>

            {/* Cultural Fit */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-900">Cultural Fit Indicators</span>
                <span className="text-sm font-bold text-orange-600">
                  {skillsBreakdown.culture}/100
                </span>
              </div>
              <Progress value={skillsBreakdown.culture} className="h-2" />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

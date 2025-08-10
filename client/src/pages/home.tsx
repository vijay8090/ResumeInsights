import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { FileText, Settings, User } from "lucide-react";
import { UploadSection } from "@/components/upload-section";
import { AnalysisResults } from "@/components/analysis-results";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { exportAnalysisToPDF } from "@/utils/pdfExport";
import { type Analysis } from "@shared/schema";

export default function Home() {
  const [analysis, setAnalysis] = useState<Analysis | null>(null);
  const { toast } = useToast();

  const analyzeMutation = useMutation({
    mutationFn: async ({ file, jobDescription }: { file: File; jobDescription: string }) => {
      const formData = new FormData();
      formData.append('resume', file);
      formData.append('jobDescription', jobDescription);

      const response = await apiRequest('POST', '/api/analyze', formData);
      return response.json();
    },
    onSuccess: (data: Analysis) => {
      setAnalysis(data);
      toast({
        title: "Analysis Complete",
        description: "Resume has been successfully analyzed against the job description.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Analysis Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleAnalyze = (file: File, jobDescription: string) => {
    analyzeMutation.mutate({ file, jobDescription });
  };

  const handleExportPDF = async () => {
    if (!analysis) return;
    
    try {
      await exportAnalysisToPDF(analysis);
      toast({
        title: "Export Successful",
        description: "Analysis report has been downloaded as PDF.",
      });
    } catch (error) {
      toast({
        title: "Export Failed",
        description: "Failed to generate PDF report. Please try again.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <div className="flex-shrink-0">
                <FileText className="h-8 w-8 text-primary" />
              </div>
              <h1 className="text-xl font-semibold text-gray-900">Resume Analyzer</h1>
            </div>
            <div className="flex items-center space-x-4">
              <button className="text-gray-500 hover:text-gray-700 transition-colors">
                <Settings className="h-5 w-5" />
              </button>
              <button className="text-gray-500 hover:text-gray-700 transition-colors">
                <User className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <UploadSection 
          onAnalyze={handleAnalyze} 
          isAnalyzing={analyzeMutation.isPending}
        />

        {/* Loading State */}
        {analyzeMutation.isPending && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-xl p-8 max-w-sm w-full mx-4">
              <div className="text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Analyzing Resume</h3>
                <p className="text-sm text-gray-500">AI is processing the resume against job requirements...</p>
              </div>
            </div>
          </div>
        )}

        {/* Analysis Results */}
        {analysis && (
          <div className="mt-8">
            <AnalysisResults 
              analysis={analysis} 
              onExportPDF={handleExportPDF}
            />
          </div>
        )}
      </main>
    </div>
  );
}

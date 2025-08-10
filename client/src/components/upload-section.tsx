import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { FileUpload } from "@/components/ui/file-upload";
import { Brain } from "lucide-react";

interface UploadSectionProps {
  onAnalyze: (file: File, jobDescription: string) => void;
  isAnalyzing: boolean;
}

export function UploadSection({ onAnalyze, isAnalyzing }: UploadSectionProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [jobDescription, setJobDescription] = useState("");

  const handleAnalyze = () => {
    if (selectedFile && jobDescription.trim()) {
      onAnalyze(selectedFile, jobDescription);
    }
  };

  const isValid = selectedFile && jobDescription.trim().length > 0;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Resume Upload Card */}
      <div className="lg:col-span-2">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Upload Resume</CardTitle>
              <span className="text-sm text-gray-500">PDF format only</span>
            </div>
          </CardHeader>
          <CardContent>
            <FileUpload
              onFileSelect={setSelectedFile}
              selectedFile={selectedFile}
              onFileRemove={() => setSelectedFile(null)}
              disabled={isAnalyzing}
            />
          </CardContent>
        </Card>
      </div>

      {/* Job Description Input */}
      <div>
        <Card>
          <CardHeader>
            <CardTitle>Job Description</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Textarea
              className="h-40 resize-none"
              placeholder="Paste the job description here..."
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              disabled={isAnalyzing}
            />
            <Button
              className="w-full"
              onClick={handleAnalyze}
              disabled={!isValid || isAnalyzing}
            >
              <Brain className="mr-2 h-4 w-4" />
              {isAnalyzing ? "Analyzing..." : "Analyze Resume"}
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

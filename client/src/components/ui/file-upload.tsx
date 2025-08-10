import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { Upload, FileText, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface FileUploadProps {
  onFileSelect: (file: File) => void;
  selectedFile?: File | null;
  onFileRemove: () => void;
  disabled?: boolean;
}

export function FileUpload({ onFileSelect, selectedFile, onFileRemove, disabled }: FileUploadProps) {
  const [error, setError] = useState<string>("");

  const onDrop = useCallback((acceptedFiles: File[], rejectedFiles: any[]) => {
    setError("");
    
    if (rejectedFiles.length > 0) {
      const rejection = rejectedFiles[0];
      if (rejection.errors[0]?.code === 'file-invalid-type') {
        setError("Please upload a PDF file only");
      } else if (rejection.errors[0]?.code === 'file-too-large') {
        setError("File size must be less than 10MB");
      } else {
        setError("Invalid file");
      }
      return;
    }

    if (acceptedFiles.length > 0) {
      onFileSelect(acceptedFiles[0]);
    }
  }, [onFileSelect]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf']
    },
    maxSize: 10 * 1024 * 1024, // 10MB
    multiple: false,
    disabled
  });

  if (selectedFile) {
    return (
      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border">
        <div className="flex items-center space-x-3">
          <FileText className="h-5 w-5 text-red-500" />
          <span className="text-sm font-medium text-gray-900">{selectedFile.name}</span>
          <span className="text-xs text-gray-500">
            ({(selectedFile.size / 1024 / 1024).toFixed(1)} MB)
          </span>
        </div>
        <button
          onClick={onFileRemove}
          disabled={disabled}
          className="text-gray-400 hover:text-gray-600 disabled:opacity-50"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <div
        {...getRootProps()}
        className={cn(
          "border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors",
          isDragActive ? "border-primary bg-blue-50" : "border-gray-300 hover:border-primary",
          disabled && "opacity-50 cursor-not-allowed"
        )}
      >
        <input {...getInputProps()} />
        <div className="space-y-4">
          <Upload className="mx-auto h-12 w-12 text-gray-400" />
          <div>
            <p className="text-lg font-medium text-gray-900">
              {isDragActive ? "Drop your PDF here" : "Drop your PDF resume here"}
            </p>
            <p className="text-sm text-gray-500 mt-1">or click to browse files</p>
          </div>
          <button
            type="button"
            disabled={disabled}
            className="inline-flex items-center px-4 py-2 border border-primary text-primary rounded-lg hover:bg-primary hover:text-white transition-colors disabled:opacity-50"
          >
            <Upload className="mr-2 h-4 w-4" />
            Choose File
          </button>
        </div>
      </div>
      {error && (
        <p className="text-sm text-red-600">{error}</p>
      )}
    </div>
  );
}

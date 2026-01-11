"use client";

import { useState, useCallback } from "react";
import { Upload, FileText, AlertCircle, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";

interface CsvUploadProps {
  sessionId: string;
}

export default function CsvUpload({ sessionId }: CsvUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setIsDragging(true);
    } else if (e.type === "dragleave") {
      setIsDragging(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    setError(null);

    const files = e.dataTransfer.files;
    if (files && files[0]) {
      if (files[0].name.endsWith(".csv")) {
        setFile(files[0]);
      } else {
        setError("Please upload a CSV file");
      }
    }
  }, []);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    setError(null);
    const files = e.target.files;
    if (files && files[0]) {
      if (files[0].name.endsWith(".csv")) {
        setFile(files[0]);
      } else {
        setError("Please upload a CSV file");
      }
    }
  };

  const handleUpload = async () => {
    if (!file) return;

    setIsUploading(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const parseResponse = await fetch("/api/parse-csv", {
        method: "POST",
        body: formData,
      });

      const parseData = await parseResponse.json();

      if (!parseResponse.ok) {
        setError(parseData.error || "Failed to parse CSV");
        setIsUploading(false);
        return;
      }

      const reportResponse = await fetch("/api/generate-report", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          orders: parseData.orders,
          sessionId,
        }),
      });

      const reportData = await reportResponse.json();

      if (!reportResponse.ok) {
        setError(reportData.error || "Failed to generate report");
        setIsUploading(false);
        return;
      }

      router.push(`/report/${reportData.reportId}`);
    } catch (err) {
      console.error("Upload error:", err);
      setError("Something went wrong. Please try again.");
      setIsUploading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 mb-6">
        <h2 className="text-2xl font-bold text-white mb-4">How to get your Amazon order history</h2>
        <ol className="list-decimal list-inside space-y-2 text-gray-300">
          <li>Go to <a href="https://www.amazon.com/gp/b2b/reports" target="_blank" rel="noopener noreferrer" className="text-purple-400 hover:text-purple-300 underline">Amazon Order Reports</a></li>
          <li>Click "Request Report" and select "Items" report type</li>
          <li>Wait for email (usually a few minutes)</li>
          <li>Download the CSV file</li>
          <li>Upload it below</li>
        </ol>
      </div>

      <div
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        className={`relative border-4 border-dashed rounded-2xl p-12 text-center transition-all ${
          isDragging
            ? "border-purple-400 bg-purple-500/20"
            : "border-gray-600 bg-white/5"
        }`}
      >
        <input
          type="file"
          accept=".csv"
          onChange={handleFileSelect}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          disabled={isUploading}
        />

        {file ? (
          <div className="space-y-4">
            <FileText className="w-16 h-16 text-green-400 mx-auto" />
            <p className="text-xl text-white font-semibold">{file.name}</p>
            <p className="text-gray-400">{(file.size / 1024).toFixed(2)} KB</p>
            <button
              onClick={handleUpload}
              disabled={isUploading}
              className="bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold px-8 py-4 rounded-full hover:from-purple-600 hover:to-pink-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center gap-2"
            >
              {isUploading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Processing...
                </>
              ) : (
                "Generate My Report"
              )}
            </button>
            {!isUploading && (
              <button
                onClick={() => setFile(null)}
                className="block mx-auto text-gray-400 hover:text-gray-300 mt-4"
              >
                Choose different file
              </button>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            <Upload className="w-16 h-16 text-gray-400 mx-auto" />
            <p className="text-xl text-white">
              Drag and drop your Amazon order history CSV
            </p>
            <p className="text-gray-400">or click to browse</p>
          </div>
        )}
      </div>

      {error && (
        <div className="mt-6 bg-red-500/20 border-2 border-red-500 rounded-xl p-4 flex items-start gap-3">
          <AlertCircle className="w-6 h-6 text-red-400 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-red-400 font-semibold">Error</p>
            <p className="text-red-300">{error}</p>
          </div>
        </div>
      )}
    </div>
  );
}

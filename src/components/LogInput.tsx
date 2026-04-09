import React, { useState } from "react";
import { Upload, Play, FileText, AlertCircle } from "lucide-react";
import { cn } from "../lib/utils";

interface LogInputProps {
  onAnalyze: (logs: string) => void;
  isLoading: boolean;
}

const SAMPLE_LOGS = `
[2024-03-20 10:00:01] INFO: Starting pipeline build #452
[2024-03-20 10:00:05] INFO: Stage: Checkout
[2024-03-20 10:00:15] INFO: Checkout completed in 10s
[2024-03-20 10:00:16] INFO: Stage: Install Dependencies
[2024-03-20 10:02:45] WARN: Dependency resolution taking longer than expected...
[2024-03-20 10:05:30] INFO: Install Dependencies completed in 314s
[2024-03-20 10:05:31] INFO: Stage: Lint
[2024-03-20 10:06:10] INFO: Lint completed in 39s
[2024-03-20 10:06:11] INFO: Stage: Unit Tests
[2024-03-20 10:15:45] INFO: Running 1240 tests...
[2024-03-20 10:22:10] INFO: Unit Tests completed in 959s
[2024-03-20 10:22:11] INFO: Stage: Build
[2024-03-20 10:28:30] INFO: Docker build completed in 379s
[2024-03-20 10:28:31] INFO: Stage: Security Scan
[2024-03-20 10:35:15] INFO: Security Scan completed in 404s
[2024-03-20 10:35:16] INFO: Pipeline Success
`;

export function LogInput({ onAnalyze, isLoading }: LogInputProps) {
  const [logs, setLogs] = useState("");
  const [error, setError] = useState("");

  const handleAnalyze = () => {
    if (!logs.trim()) {
      setError("Please provide some logs to analyze.");
      return;
    }
    setError("");
    onAnalyze(logs);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const content = event.target?.result as string;
        setLogs(content);
      };
      reader.readAsText(file);
    }
  };

  return (
    <div className="space-y-6">
      <div className="relative">
        <textarea
          value={logs}
          onChange={(e) => setLogs(e.target.value)}
          placeholder="Paste your CI/CD pipeline logs here..."
          className="w-full h-64 p-4 bg-zinc-900 border border-zinc-800 rounded-xl text-zinc-300 font-mono text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all resize-none"
        />
        <div className="absolute bottom-4 right-4 flex gap-2">
          <button
            onClick={() => setLogs(SAMPLE_LOGS)}
            className="px-3 py-1.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-zinc-200 text-xs rounded-lg transition-colors flex items-center gap-2"
          >
            <FileText size={14} />
            Load Sample
          </button>
        </div>
      </div>

      {error && (
        <div className="flex items-center gap-2 text-red-400 text-sm bg-red-400/10 p-3 rounded-lg border border-red-400/20">
          <AlertCircle size={16} />
          {error}
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-4">
        <label className="flex-1">
          <div className="flex items-center justify-center gap-2 px-4 py-3 bg-zinc-900 border border-zinc-800 border-dashed rounded-xl cursor-pointer hover:bg-zinc-800 transition-colors group">
            <Upload size={20} className="text-zinc-500 group-hover:text-zinc-300" />
            <span className="text-zinc-500 group-hover:text-zinc-300 font-medium">Upload Log File</span>
            <input type="file" className="hidden" onChange={handleFileUpload} accept=".log,.txt" />
          </div>
        </label>

        <button
          onClick={handleAnalyze}
          disabled={isLoading}
          className={cn(
            "px-8 py-3 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl transition-all flex items-center justify-center gap-2 min-w-[160px]",
            isLoading && "opacity-50 cursor-not-allowed"
          )}
        >
          {isLoading ? (
            <>
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Analyzing...
            </>
          ) : (
            <>
              <Play size={20} />
              Analyze Logs
            </>
          )}
        </button>
      </div>
    </div>
  );
}

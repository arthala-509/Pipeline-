import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, LineChart, Line } from "recharts";
import { AlertTriangle, Lightbulb, TrendingUp, Clock, Zap, Shield } from "lucide-react";
import { OptimizationResult } from "../services/gemini";
import { cn } from "../lib/utils";

interface DashboardProps {
  result: OptimizationResult;
}

export function Dashboard({ result }: DashboardProps) {
  const severityColors = {
    low: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    medium: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
    high: "bg-red-500/10 text-red-400 border-red-500/20",
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-6 bg-zinc-900 border border-zinc-800 rounded-2xl">
          <div className="flex items-center gap-4 mb-2">
            <div className="p-2 bg-blue-500/10 rounded-lg text-blue-500">
              <TrendingUp size={24} />
            </div>
            <span className="text-zinc-400 font-medium">Est. Improvement</span>
          </div>
          <div className="text-3xl font-bold text-white">{result.estimatedImprovement}</div>
        </div>
        <div className="p-6 bg-zinc-900 border border-zinc-800 rounded-2xl">
          <div className="flex items-center gap-4 mb-2">
            <div className="p-2 bg-yellow-500/10 rounded-lg text-yellow-500">
              <AlertTriangle size={24} />
            </div>
            <span className="text-zinc-400 font-medium">Issues Detected</span>
          </div>
          <div className="text-3xl font-bold text-white">{result.issues.length}</div>
        </div>
        <div className="p-6 bg-zinc-900 border border-zinc-800 rounded-2xl">
          <div className="flex items-center gap-4 mb-2">
            <div className="p-2 bg-green-500/10 rounded-lg text-green-500">
              <Lightbulb size={24} />
            </div>
            <span className="text-zinc-400 font-medium">Optimizations</span>
          </div>
          <div className="text-3xl font-bold text-white">{result.suggestions.length}</div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="p-6 bg-zinc-900 border border-zinc-800 rounded-2xl">
          <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
            <Clock size={20} className="text-blue-500" />
            Stage Durations (Seconds)
          </h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={result.performanceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                <XAxis 
                  dataKey="stage" 
                  stroke="#71717a" 
                  fontSize={12} 
                  tickLine={false} 
                  axisLine={false}
                />
                <YAxis 
                  stroke="#71717a" 
                  fontSize={12} 
                  tickLine={false} 
                  axisLine={false}
                  tickFormatter={(value) => `${value}s`}
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: "#18181b", borderColor: "#27272a", borderRadius: "12px" }}
                  itemStyle={{ color: "#fff" }}
                />
                <Bar dataKey="duration" radius={[4, 4, 0, 0]}>
                  {result.performanceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.duration > 300 ? "#ef4444" : "#3b82f6"} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="p-6 bg-zinc-900 border border-zinc-800 rounded-2xl">
          <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
            <Zap size={20} className="text-yellow-500" />
            Resource Usage (%)
          </h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={result.performanceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                <XAxis 
                  dataKey="stage" 
                  stroke="#71717a" 
                  fontSize={12} 
                  tickLine={false} 
                  axisLine={false}
                />
                <YAxis 
                  stroke="#71717a" 
                  fontSize={12} 
                  tickLine={false} 
                  axisLine={false}
                  tickFormatter={(value) => `${value}%`}
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: "#18181b", borderColor: "#27272a", borderRadius: "12px" }}
                  itemStyle={{ color: "#fff" }}
                />
                <Line 
                  type="monotone" 
                  dataKey="resourceUsage" 
                  stroke="#eab308" 
                  strokeWidth={2} 
                  dot={{ fill: "#eab308", r: 4 }}
                  activeDot={{ r: 6, strokeWidth: 0 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Issues and Suggestions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            <AlertTriangle size={24} className="text-red-500" />
            Bottlenecks Identified
          </h3>
          <div className="space-y-3">
            {result.issues.map((issue, i) => (
              <div key={i} className="p-4 bg-zinc-900 border border-zinc-800 rounded-xl">
                <div className="flex justify-between items-start mb-2">
                  <span className="font-semibold text-white">{issue.stage}</span>
                  <span className={cn("px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded border", severityColors[issue.severity])}>
                    {issue.severity}
                  </span>
                </div>
                <p className="text-zinc-400 text-sm leading-relaxed">{issue.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            <Shield size={24} className="text-green-500" />
            Recommended Actions
          </h3>
          <div className="space-y-3">
            {result.suggestions.map((suggestion, i) => (
              <div key={i} className="p-4 bg-zinc-900 border border-zinc-800 rounded-xl">
                <div className="flex justify-between items-start mb-2">
                  <span className="font-semibold text-white">{suggestion.title}</span>
                  <span className="text-green-400 text-xs font-medium">{suggestion.impact} Impact</span>
                </div>
                <p className="text-zinc-400 text-sm leading-relaxed">{suggestion.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Summary Card */}
      <div className="p-8 bg-gradient-to-br from-blue-600/20 to-purple-600/20 border border-blue-500/20 rounded-3xl">
        <h3 className="text-2xl font-bold text-white mb-4">Executive Summary</h3>
        <p className="text-zinc-300 leading-relaxed text-lg">
          {result.summary}
        </p>
      </div>
    </div>
  );
}

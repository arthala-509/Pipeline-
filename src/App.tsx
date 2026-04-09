import { useState } from "react";
import { Terminal, Cpu, Zap, BarChart3, Github, Info, ChevronRight } from "lucide-react";
import { LogInput } from "./components/LogInput";
import { Dashboard } from "./components/Dashboard";
import { analyzeLogs, OptimizationResult } from "./services/gemini";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<OptimizationResult | null>(null);

  const handleAnalyze = async (logs: string) => {
    setIsLoading(true);
    try {
      const analysis = await analyzeLogs(logs);
      setResult(analysis);
      // Scroll to results
      setTimeout(() => {
        document.getElementById("results")?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } catch (error) {
      console.error("Analysis failed:", error);
      alert("Failed to analyze logs. Please check your API key and try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-zinc-100 font-sans selection:bg-blue-500/30">
      {/* Navigation */}
      <nav className="border-b border-zinc-800 bg-black/50 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-2">
              <div className="p-1.5 bg-blue-600 rounded-lg">
                <Terminal size={20} className="text-white" />
              </div>
              <span className="font-bold text-xl tracking-tight">Pipeline<span className="text-blue-500">Opt</span></span>
            </div>
            <div className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-400">
              <a href="#features" className="hover:text-white transition-colors">Features</a>
              <a href="#how-it-works" className="hover:text-white transition-colors">How it Works</a>
              <a href="https://github.com" target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-white transition-colors">
                <Github size={18} />
                GitHub
              </a>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-24">
        {/* Hero Section */}
        <section className="text-center space-y-8 py-12">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-widest"
          >
            <Zap size={14} />
            AI-Powered Optimization
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl md:text-7xl font-extrabold tracking-tighter leading-tight"
          >
            Optimize Your CI/CD <br />
            <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
              With Machine Intelligence
            </span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="max-w-2xl mx-auto text-zinc-400 text-lg md:text-xl leading-relaxed"
          >
            Stop guessing why your builds are slow. Paste your pipeline logs and let our AI 
            identify bottlenecks, suggest optimizations, and improve your developer velocity.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="pt-8"
          >
            <div className="max-w-4xl mx-auto p-1 bg-gradient-to-r from-zinc-800 via-zinc-700 to-zinc-800 rounded-2xl shadow-2xl">
              <div className="bg-zinc-950 rounded-xl p-6 md:p-8">
                <LogInput onAnalyze={handleAnalyze} isLoading={isLoading} />
              </div>
            </div>
          </motion.div>
        </section>

        {/* Results Section */}
        <AnimatePresence>
          {result && (
            <section id="results" className="scroll-mt-24">
              <Dashboard result={result} />
            </section>
          )}
        </AnimatePresence>

        {/* Features Section */}
        <section id="features" className="py-12 space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-3xl font-bold">Intelligent Analysis Features</h2>
            <p className="text-zinc-400">Everything you need to speed up your delivery pipeline.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Cpu className="text-blue-500" />,
                title: "Resource Profiling",
                desc: "Detect high CPU and memory usage during build stages that cause throttling."
              },
              {
                icon: <Zap className="text-yellow-500" />,
                title: "Bottleneck Detection",
                desc: "Identify the exact stages where your pipeline spends the most time unnecessarily."
              },
              {
                icon: <BarChart3 className="text-purple-500" />,
                title: "Visual Insights",
                desc: "Interactive charts and timelines to help you visualize pipeline performance over time."
              }
            ].map((feature, i) => (
              <div key={i} className="p-8 bg-zinc-900/50 border border-zinc-800 rounded-2xl hover:border-zinc-700 transition-colors group">
                <div className="mb-4 p-3 bg-zinc-950 rounded-xl w-fit group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-zinc-400 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* How it Works */}
        <section id="how-it-works" className="py-12">
          <div className="bg-zinc-900/30 border border-zinc-800 rounded-3xl p-8 md:p-12 flex flex-col md:flex-row gap-12 items-center">
            <div className="flex-1 space-y-6">
              <div className="flex items-center gap-2 text-blue-500 font-bold uppercase tracking-widest text-sm">
                <Info size={16} />
                How AI Improves CI/CD
              </div>
              <h2 className="text-4xl font-bold leading-tight">Beyond Rule-Based <br />Optimization</h2>
              <p className="text-zinc-400 text-lg leading-relaxed">
                Traditional tools use static thresholds. Our AI understands the context of your logs, 
                recognizing patterns in dependency resolution, flaky tests, and container build layers 
                that standard tools miss.
              </p>
              <ul className="space-y-4">
                {[
                  "Context-aware dependency analysis",
                  "Predictive bottleneck identification",
                  "Automated caching strategy suggestions",
                  "Infrastructure right-sizing recommendations"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-zinc-300">
                    <div className="p-1 bg-blue-500/20 rounded-full">
                      <ChevronRight size={14} className="text-blue-500" />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex-1 w-full max-w-md">
              <div className="aspect-square bg-gradient-to-br from-blue-600 to-purple-600 rounded-3xl p-8 flex items-center justify-center shadow-2xl shadow-blue-500/20 relative overflow-hidden group">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
                <Terminal size={120} className="text-white relative z-10 group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-white/10 blur-3xl rounded-full"></div>
                <div className="absolute -top-4 -left-4 w-32 h-32 bg-blue-400/20 blur-3xl rounded-full"></div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-800 py-12">
        <div className="max-w-7xl mx-auto px-4 text-center space-y-4">
          <div className="flex items-center justify-center gap-2 opacity-50">
            <Terminal size={16} />
            <span className="font-bold">PipelineOpt</span>
          </div>
          <p className="text-zinc-500 text-sm">
            © 2024 CI/CD Pipeline Optimizer. Powered by Gemini AI.
          </p>
        </div>
      </footer>
    </div>
  );
}

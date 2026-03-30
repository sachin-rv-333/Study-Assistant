import { useState } from "react";
import { Upload, Wand2, FileText, AlertCircle } from "lucide-react";
import { motion } from "framer-motion";

export default function InputPanel({ onGenerate, isGenerating }) {
  const [text, setText] = useState(() => localStorage.getItem("lastInput") || "");
  const [error, setError] = useState("");

  const handleGenerate = () => {
    if (text.trim().length < 50) {
      setError("Please enter at least 50 characters to get a meaningful output.");
      return;
    }
    setError("");
    localStorage.setItem("lastInput", text);
    onGenerate(text);
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type !== "text/plain") {
      setError("Only .txt files are supported for now.");
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      setText(event.target.result);
      setError("");
    };
    reader.readAsText(file);
  };

  return (
    <div className="glass rounded-2xl p-6 sm:p-8 flex flex-col h-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm relative overflow-hidden">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <FileText className="text-indigo-500" />
          Your Study Material
        </h2>
        <div className="relative">
          <input 
            type="file" 
            id="file-upload" 
            className="hidden" 
            accept=".txt" 
            onChange={handleFileUpload} 
          />
          <label 
            htmlFor="file-upload" 
            className="cursor-pointer inline-flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 px-3 py-1.5 rounded-lg"
          >
            <Upload size={16} />
            Upload .txt
          </label>
        </div>
      </div>

      <textarea
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          if (error) setError("");
        }}
        placeholder="Paste your lecture notes, textbook chapters, or any study material here..."
        className="w-full flex-grow p-4 mb-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none outline-none transition-all text-slate-700 dark:text-slate-300 min-h-[300px]"
      />

      {error && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-2 text-red-500 text-sm mb-4 bg-red-50 dark:bg-red-500/10 p-3 rounded-lg border border-red-200 dark:border-red-500/20"
        >
          <AlertCircle size={16} />
          {error}
        </motion.div>
      )}

      <button
        onClick={handleGenerate}
        disabled={isGenerating || text.trim().length === 0}
        className="w-full relative overflow-hidden group py-3.5 px-6 rounded-xl font-semibold text-white transition-all bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 focus:ring-2 focus:ring-offset-2 focus:ring-indigo-600 disabled:opacity-70 disabled:cursor-not-allowed shadow-md hover:shadow-lg disabled:hover:shadow-md"
      >
        <span className="relative z-10 flex items-center justify-center gap-2">
          {isGenerating ? (
            <>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              >
                <Upload size={20} className="opacity-0" /> 
                <div className="absolute inset-0 border-2 border-white/30 border-t-white rounded-full w-5 h-5 mx-auto" />
              </motion.div>
              Generating Insights...
            </>
          ) : (
            <>
              <Wand2 size={20} />
              Generate Summary & Quiz
            </>
          )}
        </span>
      </button>
    </div>
  );
}

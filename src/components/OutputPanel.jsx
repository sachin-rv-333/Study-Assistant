import { useState, useRef } from "react";
import { Copy, Download, CheckCircle2, Circle, LayoutList, ListChecks, HelpCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import html2pdf from "html2pdf.js";

export default function OutputPanel({ results }) {
  const [activeTab, setActiveTab] = useState("summary");
  const [copied, setCopied] = useState(false);
  const [userAnswers, setUserAnswers] = useState({});
  const [score, setScore] = useState(null);
  const contentRef = useRef();

  if (!results) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-slate-400 dark:text-slate-500 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-2xl min-h-[400px]">
        <HelpCircle size={48} className="mb-4 opacity-50" />
        <p className="font-medium text-lg text-slate-500 dark:text-slate-400">No generated insights yet.</p>
        <p className="text-sm">Paste some text and click generate.</p>
      </div>
    );
  }

  const handleCopy = () => {
    let textToCopy = "";
    if (activeTab === "summary") textToCopy = results.summary;
    if (activeTab === "keypoints") textToCopy = results.keyPoints.join("\n• ");
    
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const element = contentRef.current;
    const opt = {
      margin: 10,
      filename: `study_nexus_${activeTab}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };
    html2pdf().set(opt).from(element).save();
  };

  const handleQuizSubmit = () => {
    let correct = 0;
    results.quiz.forEach((q) => {
      if (userAnswers[q.id] === q.answer) correct++;
    });
    setScore(correct);
  };

  const tabs = [
    { id: "summary", label: "Summary", icon: <LayoutList size={18} /> },
    { id: "keypoints", label: "Key Points", icon: <ListChecks size={18} /> },
    { id: "quiz", label: "Quiz", icon: <HelpCircle size={18} /> },
  ];

  return (
    <div className="glass rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col h-full overflow-hidden">
      <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 px-4 pt-4 bg-slate-50/50 dark:bg-slate-950/50">
        <div className="flex space-x-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === tab.id
                  ? "border-indigo-500 text-indigo-600 dark:text-indigo-400"
                  : "border-transparent text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>
        
        {activeTab !== "quiz" && (
          <div className="flex gap-2 pb-2">
            <button onClick={handleCopy} className="p-2 text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 rounded-lg transition-colors" title="Copy text">
              {copied ? <CheckCircle2 size={18} className="text-green-500" /> : <Copy size={18} />}
            </button>
            <button onClick={handleDownload} className="p-2 text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 rounded-lg transition-colors" title="Download PDF">
              <Download size={18} />
            </button>
          </div>
        )}
      </div>

      <div className="p-6 sm:p-8 flex-grow overflow-y-auto" ref={contentRef}>
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {activeTab === "summary" && (
              <div className="prose dark:prose-invert max-w-none">
                <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-lg">
                  {results.summary}
                </p>
              </div>
            )}

            {activeTab === "keypoints" && (
              <ul className="space-y-4">
                {results.keyPoints.map((point, i) => (
                  <motion.li 
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    key={i} 
                    className="flex items-start gap-3 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800"
                  >
                    <div className="p-1 rounded-full bg-indigo-100 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400 mt-0.5">
                      <CheckCircle2 size={16} />
                    </div>
                    <span className="text-slate-700 dark:text-slate-300 leading-relaxed">{point}</span>
                  </motion.li>
                ))}
              </ul>
            )}

            {activeTab === "quiz" && (
              <div className="space-y-8">
                {score !== null && (
                  <div className={`p-4 rounded-xl text-center font-bold text-lg border ${score === results.quiz.length ? 'bg-green-50 border-green-200 text-green-700 dark:bg-green-500/10 dark:text-green-400 dark:border-green-500/20' : 'bg-indigo-50 border-indigo-200 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-400 dark:border-indigo-500/20'}`}>
                    You scored {score} out of {results.quiz.length}!
                  </div>
                )}
                
                <div className="space-y-6">
                  {results.quiz.map((q, idx) => (
                    <div key={q.id} className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/30 border border-slate-100 dark:border-slate-800">
                      <h3 className="font-semibold text-lg text-slate-800 dark:text-slate-200 mb-4">
                        {idx + 1}. {q.question}
                      </h3>
                      <div className="space-y-3">
                        {q.options.map((opt, optIdx) => {
                          const isSelected = userAnswers[q.id] === optIdx;
                          return (
                            <button
                              key={optIdx}
                              onClick={() => setUserAnswers({ ...userAnswers, [q.id]: optIdx })}
                              disabled={score !== null}
                              className={`w-full text-left flex items-center gap-3 p-3.5 rounded-xl border transition-all ${
                                isSelected 
                                  ? 'bg-indigo-50 border-indigo-500 text-indigo-700 dark:bg-indigo-500/10 dark:border-indigo-500 dark:text-indigo-300' 
                                  : 'bg-white border-slate-200 text-slate-600 hover:border-indigo-300 dark:bg-slate-900 dark:border-slate-700 dark:text-slate-400 dark:hover:border-indigo-500/50'
                              } ${
                                score !== null && optIdx === q.answer ? '!bg-green-50 !border-green-500 !text-green-700 dark:!bg-green-500/10 dark:!text-green-400' : ''
                              } ${
                                score !== null && isSelected && optIdx !== q.answer ? '!bg-red-50 !border-red-500 !text-red-700 dark:!bg-red-500/10 dark:!text-red-400' : ''
                              }`}
                            >
                              {isSelected ? <CheckCircle2 size={18} className={score !== null ? (optIdx === q.answer ? "text-green-500" : "text-red-500") : "text-indigo-500"} /> : <Circle size={18} className="text-slate-400" />}
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>

                {score === null ? (
                  <button
                    onClick={handleQuizSubmit}
                    disabled={Object.keys(userAnswers).length !== results.quiz.length}
                    className="w-full py-3.5 rounded-xl font-bold bg-indigo-600 text-white hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
                  >
                    Submit Answers
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      setScore(null);
                      setUserAnswers({});
                    }}
                    className="w-full py-3.5 rounded-xl font-bold bg-slate-200 text-slate-800 hover:bg-slate-300 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 transition-colors"
                  >
                    Retake Quiz
                  </button>
                )}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

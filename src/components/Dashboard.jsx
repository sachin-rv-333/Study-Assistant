import { useState, useEffect } from "react";
import InputPanel from "./InputPanel";
import OutputPanel from "./OutputPanel";
import { generateMockInsights } from "../utils/mockAi";

export default function Dashboard() {
  const [results, setResults] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    const savedResults = localStorage.getItem("lastResults");
    if (savedResults) {
      try {
        setResults(JSON.parse(savedResults));
      } catch (e) {
        console.error("Failed to parse saved results");
      }
    }
  }, []);

  const handleGenerate = async (text) => {
    setIsGenerating(true);
    try {
      const data = await generateMockInsights(text);
      setResults(data);
      localStorage.setItem("lastResults", JSON.stringify(data));
    } catch (error) {
      console.error(error);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <section id="dashboard" className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 scroll-mt-24">
      <div className="h-[600px] lg:h-[700px]">
        <InputPanel onGenerate={handleGenerate} isGenerating={isGenerating} />
      </div>
      <div className="h-[600px] lg:h-[700px]">
        <OutputPanel results={results} />
      </div>
    </section>
  );
}

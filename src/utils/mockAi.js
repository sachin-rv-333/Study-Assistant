export const generateMockInsights = async (text) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const summary = `Here is a concise summary of your text: It covers several important topics and ideas, primarily focusing on ${
        text.split(' ')[0] || 'the core subject'
      }. The main takeaway is that understanding these concepts is crucial for mastering the material.`;

      const keyPoints = [
        "The introductory concepts map out the foundation of the topic.",
        "There's a significant emphasis on practical application and methodology.",
        "Critical analysis of the subject reveals underlying patterns.",
        "The conclusion ties back to the initial hypothesis, confirming its validity."
      ];

      const quiz = [
        {
          id: 1,
          question: "What is the primary focus of the text?",
          options: ["The introduction", "Practical methodology", "Historical context", "Irrelevant details"],
          answer: 1
        },
        {
          id: 2,
          question: "According to the summary, what is crucial for mastering the material?",
          options: ["Memorization", "Understanding the core concepts", "Skipping ahead", "Reading slowly"],
          answer: 1
        },
        {
          id: 3,
          question: "What does the critical analysis reveal?",
          options: ["Nothing important", "Underlying patterns", "Mathematical equations", "Author's bias"],
          answer: 1
        }
      ];

      resolve({ summary, keyPoints, quiz });
    }, 2500); // 2.5s delay to simulate API call
  });
};

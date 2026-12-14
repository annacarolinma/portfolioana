export const ideationGoals = {
  goals: [
    {
      title: "Business goals",
      content: (
        <ul className="list-disc pl-4 space-y-2">
          <li>Increase long-term user engagement through clarity and ease of use.</li>
          <li>Reduce churn by removing complexity from financial tracking.</li>
          <li>Build brand credibility around emotional-aware financial guidance.</li>
        </ul>
      ),
    },
    {
      title: "User goals",
      content: (
        <ul className="list-disc pl-4 space-y-2">
          <li>Understand where their money goes each month.</li>
          <li>Feel in control of their finances without guilt or anxiety.</li>
          <li>Make confident spending decisions.</li>
          <li>Develop healthier financial habits over time.</li>
        </ul>
      ),
    },
    {
      title: "Design goals",
      content: (
        <>
          <p className="text-justify">
            Orbs is designed as a <span className="text-[#B794FF] font-bold">
            calm, intuitive, and non-judgmental financial experience
            </span>, helping young adults visualize their spending, reflect on habits, 
            and make better decisions without pressure. The interface prioritizes 
            simplicity, emotional clarity, and gentle guidance over complex financial jargon.
          </p>
        </>
      ),
    },
  ],
} as const;

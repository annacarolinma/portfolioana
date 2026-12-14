
import singuporbsflow from "../../assets/images/singuporbsflow.webp";
import expensestrackingorbs from "../../assets/images/expensestrackingorbs.webp";


export const ideationData = {
  Ideationtext: (
    <>
      Based on research insights, we explored solutions to help young adults gain clarity 
      and confidence in managing their personal finances. Orbs was designed as an intelligent 
      financial planner that combines expense tracking, goal setting, and AI-powered guidance. 
      By transforming financial data into clear insights and personalized recommendations, 
      the platform encourages healthier financial habits and long-term engagement.
    </>
  ),

  projectGoals: (
    <>
      User research revealed that young adults often feel overwhelmed and anxious about 
      managing money due to low financial literacy and lack of clear guidance. They need 
      simple, accessible tools that provide visibility over their finances, actionable 
      insights, and non-judgmental support to help them make informed decisions.
    </>
  ),

  userFlows: [
    {
      title: "Onboarding & Login",
      image: singuporbsflow,
    },
    {
      title: "Expense Tracking & Insights",
      image: expensestrackingorbs,
    },
  ],

} as const;

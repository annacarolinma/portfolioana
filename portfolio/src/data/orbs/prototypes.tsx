import Group1 from "../../assets/images/orbs/browser-1.png";
import Group2 from "../../assets/images/orbs/browser-2.png";
import Group3 from "../../assets/images/orbs/browser-3.png";
import Group6 from "../../assets/images/orbs/browser-4.png";
import Group7 from "../../assets/images/orbs/browser-5.png";
import Group9 from "../../assets/images/orbs/browser-6.png";
import Group10 from "../../assets/images/orbs/browser-7.png";
import Group11 from "../../assets/images/orbs/browser-8.png";
import Group12 from "../../assets/images/orbs/browser-9.png";
import Group8 from "../../assets/images/orbs/signup.png"

import orbsvideo from "../../assets/images/orbsvideo.webm";

import type { DesignSolutionItem } from "../../components/projects/prototypes";

export const prototypesData = {
  Prototypetext: (
    <>
       Based on research insights, Orbs helps young adults gain clarity and confidence in managing 
      their personal finances through an intelligent and accessible financial planning experience. 
      The platform combines expense tracking, goal setting, and AI-powered insights to help users 
      understand their spending behavior, identify patterns, and make more informed financial decisions.
    </>
  ),

  HighFidelity: (
    <>
     The high-fidelity prototypes showcase Orbs’ complete visual identity, interactive flows, 
      and data-driven dashboards. Each screen is designed to present financial information in a 
      clear and approachable way, reducing cognitive load while encouraging continuous engagement.
    </>
  ),

  images: [
    Group8,
    Group1,
    Group2,
    Group3,
    Group6,
    Group7,
    Group9,
    Group10,
    Group11,
    Group12
  ],

  demoVideo: orbsvideo,

  designSolutions: [
    {
      title: "Home Dashboard",
      description: (
        <>
          Home: Centralizes the user’s financial overview by combining interactive dashboards 
          with expense and goal tracking. Users can register daily expenses, set spending and 
          savings goals, and quickly visualize their monthly financial status. 
          Clear data hierarchy and visual summaries help users understand where their money 
          is going and make confident decisions.
        </>
      ),
    },
    {
      title: "Calculator & AI Insights",
      description: (
        <>
          Calculator: Automatically calculates monthly expenses, income tax estimates, and 
          spending distribution across categories, highlighting where the highest expenses occur. 
          An integrated AI agent analyzes this data and provides personalized tips, such as 
          identifying areas where users can reduce costs and optimize their financial habits.
        </>
      ),
    },
  ],
} satisfies {
  Prototypetext: React.ReactNode;
  HighFidelity: React.ReactNode;
  images: readonly string[];
  demoVideo?: string;
  designSolutions: readonly DesignSolutionItem[];
};


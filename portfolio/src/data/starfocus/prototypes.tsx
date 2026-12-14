import Group1 from "../../assets/images/starfocus/Group1.webp";
import Group2 from "../../assets/images/starfocus/Group2.webp";
import Group3 from "../../assets/images/starfocus/Group3.webp";
import Group6 from "../../assets/images/starfocus/Group6.webp";
import Group7 from "../../assets/images/starfocus/Group7.webp";
import Group9 from "../../assets/images/starfocus/Group9.webp";
import Group10 from "../../assets/images/starfocus/Group10.webp";
import Group11 from "../../assets/images/starfocus/Group11.webp";
import Group12 from "../../assets/images/starfocus/Group12.webp";
import Group13 from "../../assets/images/starfocus/Group13.webp";
import Group14 from "../../assets/images/starfocus/Group14.webp";
import Group15 from "../../assets/images/starfocus/Group15.webp";

import demo from "../../assets/images/starfocus/video/starfocus-demo.mp4";

import type { DesignSolutionItem } from "../../components/projects/prototypes";
export const prototypesData = {
  Prototypetext: (
    <>
      Based on research insights, StarFocusApp helps children with ADHD stay focused and motivated 
      through gamified task management. Completing daily tasks unlocks rewards like story chapters 
      and mini-games, advancing a playful monster character. The app offers visual and auditory cues, 
      real-time guidance, and interactive feedback, allowing personalized experiences that adapt to each 
      child’s progress while promoting learning, habit formation, and engagement through fun, gamified interactions.
    </>
  ),

  HighFidelity: (
    <>
      The high-fidelity prototypes showcase the full visual design, interactive flows, and animations of StarFocusApp. 
      Each screen is designed to guide children intuitively through the app while keeping them engaged and motivated.
    </>
  ),

  images: [
    Group1,
    Group2,
    Group3,
    Group6,
    Group7,
    Group9,
    Group10,
    Group11,
    Group12,
    Group13,
    Group14,
    Group15
  ],

  demoVideo: demo,

  designSolutions: [
    {
      title: "Tasks and child’s progress",
      description: (
        <>
          Home: Provides an overview of the child’s tasks for the day, progress, 
          and upcoming rewards. The layout highlights important actions and uses clear visual cues for motivation.
        </>
      ),
    },
    {
      title: "Reward Map",
      description: (
        <>
          Story: Unlockable story chapters and mini-games appear here. Children interact with 
          their monster character, helping it overcome challenges caused by the villain through engaging mini-games.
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


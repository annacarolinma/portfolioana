
import loginFlow from "../../assets/images/loginandhomestar.webp";
import taskFlow from "../../assets/images/taskflowmanagement.webp";


export const ideationData = {
  Ideationtext: (
    <>
      Based on research insights, we generated creative solutions to help children with 
      ADHD stay focused and motivated. The app features a gamified task system, where 
      completing tasks unlocks story chapters, mini-games, and character skins. Visual and
       auditory cues, real-time guidance, and interactive feedback make task completion 
       engaging and rewarding, supporting learning, habit formation, and motivation.
    </>
  ),

  projectGoals: (
    <>
      User research revealed that children with ADHD often struggle to stay focused, organized, and motivated. 
      They respond better to visual cues, clear guidance, and reward-based feedback that make completing tasks feel fun and achievable.
    </>
  ),

  userFlows: [
    {
      title: "Login",
      image: loginFlow,
    },
    {
      title: "Task Management",
      image: taskFlow,
    },
  ],

} as const;

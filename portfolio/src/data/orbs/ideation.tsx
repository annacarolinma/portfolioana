
import loginFlow from "../../assets/images/loginandhomestar.png";
import taskFlow from "../../assets/images/taskflowmanagement.png";
import lowfidelity from "../../assets/images/lowfidelity.png";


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

  prototypeLow: [
    {
      title: "Features",
      image: lowfidelity,
      text: (
        <>
          "The low-fidelity prototypes allowed us to test and refine the
          app’s layout and structure before adding visual design elements. 
          By using simple wireframes, we focused on the user flow, hierarchy of information, 
          and placement of key elements such as task lists, reward screens, and navigation menus.",

          Feedback from early testing helped us reorganize screens, 
          simplify interactions, and prioritize important content, ensuring a clear and intuitive experience for children before moving to higher-fidelity designs."
        </>
      )
    },
  ]
  

} as const;

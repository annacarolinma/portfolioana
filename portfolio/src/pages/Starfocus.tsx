// import Underconstructionpana from "../assets/images/Underconstructionpana.png";

import ProjectCover from "../components/projects/cover";
import { FaFigma, FaJava } from "react-icons/fa";
import { SiAdobeillustrator, SiKotlin } from "react-icons/si";
import loginandhomestar from "../assets/images/loginandhomestar.png"

export default function StarfocusPage() {
  const tools = [
    { name: "Figma", icon: <FaFigma size={32} /> },
    { name: "Adobe Illustrator", icon: <SiAdobeillustrator size={32} /> },
    { name: "Kotlin", icon: <SiKotlin size={32} /> },
    { name: "Java", icon: <FaJava size={32} /> },
  ];

  return (
    <div className="bg-purple-500 w-full h-full items-center flex flex-col justify-center pt-10">

        <ProjectCover
            title="Starfocus"
            subtitle="study case:"
            tools={tools}
            categories={["Academic", "UI/UX design", "Mobile", "Android Studio"]}
            description={
                <>
                A gamified mobile app designed to <em>help children with ADHD</em> stay
                organized and focused through interactive tasks and rewards.
                Developed as a university project combining UI/UX design and full-stack
                development.
                </>
            }
            role="UI/UX Designer and Front-End & Back-End Developer."
            images={[loginandhomestar]}
            overviewTitle="Project overview"
            overviewText={
                <>
                This app was developed as an academic project to address a real need
                for a specific target audience: <em>children with ADHD</em>. It was
                designed to help them stay organized in an engaging and dynamic way.
                Rather than being just another task manager, the app transforms daily
                activities into a fun and rewarding experience through a gamified
                system.
                </>
            }
        />

    </div>

  );
}


// export default function StarfocusPage() {
//     return (
//         <div className="p-4 w-full h-full items-center flex flex-col justify-center">
//             <h1 className="text-3xl font-bold">Starfocus</h1>
//             <img 
//                 src={Underconstructionpana} 
//                 alt="Under construction" 
//                 className="h-1/2 w-1/2 object-cover rounded-lg"
//             />
//             <p className="text-2xl">Under construction.</p>
//         </div>
//     );
// }
import { HiArrowUpRight } from "react-icons/hi2";


const skills = [
  "Figma",
  "Photoshop",
  "Java",
  "PHP",
  "Illustrator",
  "Node",
  "React",
];

export default function Skills() {
  return (
    <div className="w-full h-full pl-10 pr-10 flex flex-col justify-start items-start" >
      <div className="w-full h-fullflex flex-col justify-start items-start sm:flex-col">
        <div className="flex flex-col justify-center items-start hello-animate pt-2 pb-6 sm:pb-4">
          <h1 className=" text-xl sm:text-3xl md:text-7xl font-spacemono text-[#2B2B2B]" >Skills</h1>
        </div>
        <div className="h-full w-full flex flex-row justify-start items-center hello-animate">
          <div className="flex flex-start gap-4 flex-wrap">
            {skills.map((skill) => (
              <div
                key={skill}
                className="flex items-start gap-2 px-3 py-2 border-2 text-sm sm:text-lg border-black rounded-full font-medium hover:bg-black hover:text-white transition"
              >
                <HiArrowUpRight className="text-lg sm:text-xl" />
                <span >{skill}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

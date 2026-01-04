import { HiArrowUpRight } from "react-icons/hi2";

type Tool = {
  name: string;
  icon: React.ReactNode;
};

type ProjectCoverProps = {
  title: string;
  subtitle?: string;
  tools: Tool[];
  categories: string[]; // Exemplo: ["Academic", "UI/UX Design", "Mobile"]
  description: React.ReactNode; 
  role: string;
  images: string[]; 
};


export default function ProjectCover({
  title,
  subtitle,
  tools,
  categories,
  description,
  role,
  images
}: ProjectCoverProps) {
  return (
    <div className="w-full h-full project-cover">
        {/* Breadcrumb */}
        <p className="breadcrumb">Portfolio &gt; {title}</p>
        {/* Main content */}
        <main className="p-6 sm:p-16 bg-gray-200 flex flex-col sm:flex-col md:flex-row gap-8 w-full h-full">
            {/* Left column */}
            <section className="flex flex-col w-full md:w-1/2 h-full p-6 sm:p-16 order-2 md:order-1">
                <h2 className="text-lg md:text-2xl mb-4 flex flex-col">
                    {subtitle && <span>{subtitle} </span>}
                    <h1 className="text-5xl lg:text-8xl">{title}</h1>
                </h2>

                {/* Tools */}
                <div className="tools flex flex-col mb-4 pt-8">
                    <h2 className="text-2xl pb-2 font-bold">Tools:</h2>
                    <div className="flex flex-row gap-4">
                        {tools.map((tool) => (
                            <div
                                key={tool.name}
                                className="tool-icon bg-[#D2D2D2] w-12 h-12 sm:w-14 sm:h-14 lg:w-18 lg:h-18 rounded p-2 shadow flex items-center justify-center"
                                title={tool.name}
                            >
                                {tool.icon}
                            </div>
                        ))}
                    </div>
                
                </div>

                {/* Categories */}
                <div className="categories flex flex-wrap gap-4 mb-2 w-90 pt-2">
                    {categories.map((cat) => (
                        <span
                        key={cat}
                        className="category px-4 py-1 border-2 border-black font-medium hover:bg-black hover:text-white transition rounded-full text-sm cursor-default flex items-center gap-1"
                        >
                        <HiArrowUpRight className="text-lg sm:text-xl" />
                        {cat}
                        </span>
                    ))}
                </div>
                {/* Description */}
                <div className="description flex flex-col w-full text-sm pt-8 mb-4 gap-4">
                    <h2 className="text-xl sm:text-2xl font-bold">Description:</h2>
                    <p>{description}</p>
                    
                </div>

                {/* Role */}
                <div className="role font-mono text-sm gap-4 pt-8">
                    <h2 className="text-2xl font-bold">My role:</h2> 
                    <p>{role}</p>
                </div>
            </section>

            {/* Right column - Images */}
            <section className="
                images 
                w-full md:w-1/2 
                flex gap-6 justify-center md:items-center
                order-1 md:order-2
                ">
                {images.map((src, index) => (
                    <img
                    key={index}
                    src={src}
                    alt={`${title} screenshot ${index + 1}`}
                    className="md:w-5/6 lg:w-4/5 sm:h-64 md:h-64 lg:h-auto h-64"
                    />
                ))}
            </section>
        </main>
    </div>
  );
}

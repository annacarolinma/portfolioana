import { HiArrowUpRight } from "react-icons/hi2";

type Tool = {
  name: string;
  icon: React.ReactNode; // Pode ser um ícone SVG ou componente React
};

type ProjectCoverProps = {
  title: string;
  subtitle?: string;
  tools: Tool[];
  categories: string[]; // Exemplo: ["Academic", "UI/UX Design", "Mobile"]
  description: React.ReactNode; // Permite textos com formatação (negrito, itálico, links)
  role: string;
  images: string[]; // URLs ou imports das imagens
  overviewTitle: string;
  overviewText: React.ReactNode;
};


export default function ProjectCover({
  title,
  subtitle,
  tools,
  categories,
  description,
  role,
  images,
  overviewTitle,
  overviewText,
}: ProjectCoverProps) {
  return (
    <div className="w-full h-full project-cover">
        {/* Breadcrumb */}
        <p className="breadcrumb">Portfolio &gt; {title}</p>
        {/* Main content */}
        <main className="p-16 bg-gray-200 flex flex-col md:flex-row gap-8 w-full h-full">
            {/* Left column */}
            <section className="flex flex-col w-1/2 h-full">
                <h2 className="text-2xl mb-4 flex flex-col">
                    {subtitle && <span>{subtitle} </span>}
                    <h1 className="text-8xl">{title}</h1>
                </h2>

                {/* Tools */}
                <div className="tools flex flex-col mb-4 pt-8">
                    <h2 className="text-2xl pb-2 font-bold">Tools:</h2>
                    <div className="flex flex-row gap-4">
                        {tools.map((tool) => (
                            <div
                                key={tool.name}
                                className="tool-icon bg-[#D2D2D2] w-18 h-18 rounded p-2 shadow flex items-center justify-center"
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
                        className="category px-4 py-1 border-2 border-black rounded-full font-medium hover:bg-black hover:text-white transition rounded-full text-sm cursor-default flex items-center gap-1"
                        >
                        <HiArrowUpRight className="text-lg sm:text-xl" />
                        {cat}
                        </span>
                    ))}
                </div>
                {/* Description */}
                <div className="description flex flex-col w-full text-sm pt-8 mb-4 gap-4">
                    <h2 className="text-2xl font-bold">Description:</h2>
                    <p>{description}</p>
                    
                </div>

                {/* Role */}
                <div className="role font-mono text-sm gap-4 pt-8">
                    <h2 className="text-2xl font-bold">My role:</h2> 
                    <p>{role}</p>
                </div>
            </section>

            {/* Right column - Images */}
            <section className="images w-1/2 flex gap-6 justify-center">
                {images.map((src, index) => (
                    <img
                    key={index}
                    src={src}
                    alt={`${title} screenshot ${index + 1}`}
                    className="w-3/4 h-auto"
                    />
                ))}
            </section>
        </main>

        {/* Footer - Overview */}
        <footer className="overview p-8 bg-gray-900 text-white">
            <h3 className="text-xl font-bold mb-4">{overviewTitle}</h3>
            <p className="text-sm">{overviewText}</p>
        </footer>
    </div>
  );
}

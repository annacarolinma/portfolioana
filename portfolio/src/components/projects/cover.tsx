import { HiArrowUpRight } from "react-icons/hi2";

type ProjectCoverProps = {
  title: string;
  subtitle?: string;
  categories: string[];
  description: React.ReactNode; 
  images: string[]; 
};


export default function ProjectCover({
  title,
  subtitle,
  categories,
  description,
  images
}: ProjectCoverProps) {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center project-cover pt-8">
        {images[0] && (
            <img
                src={images[0]}
                alt={`${title} cover`}
                className="w-89 md:w-1/2 lg:w-1/2 mb-2"
            />
        )}

        {/* Main content */}
        <main className="p-6 pt-2 flex flex-col sm:flex-col md:flex-row gap-8 items-center justify-center w-full h-full">
            {/* Left column */}
            <section className="flex flex-col w-full h-full p-6 items-center justify-center ">
                <h2 className="text-lg md:text-2xl mb-4 flex flex-col items-center justify-center ">
                    {subtitle && <span>{subtitle} </span>}
                    <h1 className="text-5xl lg:text-8xl">{title}</h1>
                </h2>
                {/* Categories */}
                <div className="categories flex flex-row flex-wrap items-center justify-center gap-4 mb-2 w-full lg:w-1/2 pt-2">
                    {categories.map((cat) => (
                        <span
                        key={cat}
                        className="category px-4 py-1 border-2 border-white font-medium hover:bg-white hover:text-black transition rounded-full text-sm cursor-default flex items-center gap-1"
                        >
                        <HiArrowUpRight className="text-lg sm:text-xl" />
                        {cat}
                        </span>
                    ))}
                </div>
                {/* Description */}
                <div className="description flex flex-col w-full md:w-3/5 text-center items-center justify-center text-sm pt-8 gap-2 ">
                    <p>{description}</p>
                    <p className="font-bold mt-6">GitHub repository</p>
                    <a
                        href="https://github.com/PI4-T1/StarFocus"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline hover:text-[#d842ec] text-[#D211EC] transition text-sm"
                        >
                        View the project code on GitHub
                    </a>

                </div>

            </section>
        </main>
    </div>
  );
}

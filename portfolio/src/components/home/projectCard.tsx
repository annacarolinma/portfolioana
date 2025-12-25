import { Link } from "react-router-dom";


interface ProjectCardProps {
  image: string;
  title: string;
  description: string;
  link?: string; 
}

const ProjectCard = ({ image, title, description, link }: ProjectCardProps) => {
  const cardContent = (
    <div
      className="
        bg-white rounded-2xl shadow-md overflow-hidden
        w-64 sm:w-80
        h-80
        flex flex-col justify-center items-center
        transition-all duration-200 ease-out cursor-pointer
        hover:scale-105
        active:scale-90
      "
    >
    
      <div className="w-full h-64 flex justify-center items-center overflow-hidden">
        <img
          src={image}
          alt={title}
          className="h-full object-cover"
        />
      </div>

     
      <div className="h-32 p-4 text-center flex flex-col justify-center items-center">
        <h2 className="text-lg font-semibold text-gray-800 truncate">
          {title}
        </h2>

        <p className="text-gray-500 text-sm mt-2 text-center line-clamp-3">
          {description}
        </p>
      </div>
    </div>
  );

  if (link) {
    return <Link to={link}>{cardContent}</Link>;
  }

  return cardContent;
};

export default ProjectCard;

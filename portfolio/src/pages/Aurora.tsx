import Lottie from "lottie-react";
import webDevAnimation from "../assets/images/programmingwebsitepurple.json";
import DecryptedText from "../components/animations/decrypted-text";
import { Link } from "react-router-dom";
import { useEffect } from "react";

export default function AuroraPage() {
  useEffect(() => {
        window.scrollTo({
          top: 0,
          behavior: "auto", 
        });
  }, []);
  
  return (
    <div className="w-full h-screen flex flex-row items-center justify-center gap-4 p-4">
      
      <div className="flex flex-col items-start justify-center">
        <DecryptedText
          text="Crafting something special."
          className="md:text-4xl font-poppins text-white"
        />
            <div className="mt-6 flex flex-row gap-6 pt-4 text-xs sm:text-sm md:text-base lg:text-lg">
                {/* Get in touch */}
               <Link
                    to="/"
                    className="
                        px-2 py-4 md:px-4 md:py-2 text-center flex justify-center items-center
                        text-xs sm:text-xs md:text-sm lg:text-base
                        font-spacemono
                        text-[#D9D9D9]
                        bg-transparent
                        border border-[#3D6AFF]
                        rounded-md
                        transition-all duration-300
                        font-bold
                        hover:text-[#3D6AFF]
                        hover:-translate-y-0.5
                    "
                    >
                    Back to Home
                </Link>

            </div>
        </div>

     
        <div className="w-2/5"> 
            <Lottie animationData={webDevAnimation} loop autoplay /> 
        </div>

    </div>
  );
}


import ScrollReveal from "../animations/scrollReveal";

type ConclusionProps = {
  Conclusiotext: React.ReactNode;
  
};

export default function Conclusion({
  Conclusiotext,
 
}: ConclusionProps) {
  return (
    <>
      {/* TOP OVERVIEW */}
      <ScrollReveal>
        <div className="w-full text-white px-4 py-6 mb-8">

          {/* TITLE + TEXT */}
          <div className="w-full flex flex-col items-center justify-center gap-4">
            <h2 className="text-2xl flex items-center justify-center sm:text-4xl font-bold w-full">
              4. Conclusion
            </h2>
            
              <p className="text-sm sm:text-base sm:text-justify items-center justify-center p-8 w-full sm:w-3/4">
                {Conclusiotext}
              </p>
           
          </div>
        </div>
      </ScrollReveal>
      
    </>
  );
}




type PrototypesProps = {
  Prototypetext: React.ReactNode;
  HighFidelity: React.ReactNode;
  
};

export default function Prototypes({
  Prototypetext,
  HighFidelity,
 
}: PrototypesProps) {
  return (
    <>
      {/* TOP OVERVIEW */}
      <div className="w-full text-white px-4 py-6 mb-8">

        {/* TITLE + TEXT */}
        <div className="w-full flex flex-col items-center justify-center gap-4">
          <h2 className="text-2xl flex items-center justify-center sm:text-4xl font-bold w-full">
            3. Prototypes
          </h2>

          <p className="text-sm sm:text-base text-justify items-center justify-center p-8 w-full sm:w-3/4">
            {Prototypetext}
          </p>
        </div>

        <div className="flex flex-col w-full p-8 gap-6 mt-2 sm:w-full items-center justify-center">
            {/* Project goals */}
            <div className="w-full flex flex-col lg:w-5/6 max-w-7xl">

                <h4 className="text-md sm:text-lg text-white font-bold">
                    Design System
                </h4>

                <div className="mt-8">
                    <h4 className="text-md sm:text-lg text-white font-bold">
                        High-fidelity
                    </h4>
                    <p className="text-sm sm:text-base text-justify items-center justify-center pt-6 w-full ">
                        {HighFidelity}
                    </p>
                </div>

                <div className="mt-8">
                    <h4 className="text-md sm:text-lg text-white font-bold">
                        Design solution
                    </h4>
                    <div className="w-full bg-amber-200 h-full flex flex-row">
          
                    </div>
                </div>

            </div>


        </div>
      </div>
    </>
  );
}

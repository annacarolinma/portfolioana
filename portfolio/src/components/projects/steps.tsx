interface StepsProps {
  currentStep?: number;
  onStepChange?: (step: number) => void;
}

export default function Steps({ currentStep = 1, onStepChange }: StepsProps) {
  const steps = [
    { id: 1, label: "Research" },
    { id: 2, label: "Ideation" },
    { id: 3, label: "Prototypes" },
    { id: 4, label: "Conclusion" },
  ];

  return (
    <section className="w-full h-full">
        <div className="w-full bg-gray-900 text-white px-4 py-12 sm:px-16 sm:py-16">
            <div className="pl-4 pr-4 pt-2 pb-2 w-full flex flex-col sm:flex-row gap-10 md:gap-26">

                {/* Title */}
                <div className="flex flex-row gap-2 items-start pl-4 sm:pl-1">
                    <h2 className="text-3xl sm:text-4xl font-bold w-full sm:w-32">
                    My design process
                    </h2>
                </div>

                {/* Steps */}
                <div className="flex flex-colitems-center justify-center w-full mt-6 sm:gap-4 lg:pl-24">
                    {steps.map((step, index) => (
                    <div
                        key={step.id}
                        className="flex items-start w-full cursor-pointer lg:text-2xl"
                        onClick={() => onStepChange?.(step.id)}
                    >
                        {/* Circle + label */}
                        <div className="flex flex-col items-center">
                        <div
                            className={`w-6 h-6 lg:w-16 lg:h-16 rounded-full flex items-center justify-center font-bold transition
                            ${
                                step.id <= currentStep
                                ? "bg-white text-gray-900"
                                : "bg-gray-700 text-gray-400"
                            }
                            `}
                        >
                            {step.id}
                        </div>

                        <span className="mt-2 text-xs sm:text-sm lg:text-xl text-gray-300">
                            {step.label}
                        </span>
                        </div>

                        {/* Line */}
                        {index < steps.length - 1 && (
                        <div
                            className={`flex-1 h-[4px] mt-4 w-full
                                ${
                                step.id < currentStep
                                    ? "bg-white"
                                    : "bg-gray-700"
                                }
                            `}
                            />
                        )}
                    </div>
                    ))}
                </div>
            </div>
        </div>
    </section>
  );
}

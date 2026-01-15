import { useState } from "react";
import ScrollReveal from "../animations/scrollReveal";

interface StepsProps {
  currentStep?: number;
  onStepChange?: (step: number) => void;
}

export default function Steps({ currentStep = 1, onStepChange }: StepsProps) {
  const [activeStep, setActiveStep] = useState(currentStep);

  const steps = [
    { id: 1, label: "Research" },
    { id: 2, label: "Ideation" },
    { id: 3, label: "Prototypes" },
    { id: 4, label: "Conclusion" },
  ];

  const handleClick = (stepId: number) => {
    setActiveStep(stepId);        // atualiza o estado local
    onStepChange?.(stepId);       // avisa a página, se necessário
  };

  return (
    <section className="w-full flex justify-center mt-8 mb-16">
      <div className="w-full text-white flex justify-center pt-8">
        <ScrollReveal delay={200}>
          <div className="w-full flex flex-col items-center gap-8">
            <h2 className="text-2xl sm:text-4xl font-bold text-center">
              My design process
            </h2>

            <div className="flex flex-col items-center">
              <div className="flex items-center justify-center">
                {steps.map((step, index) => (
                  <div
                    key={step.id}
                    className="flex items-center cursor-pointer"
                    onClick={() => handleClick(step.id)}
                  >
                    {/* Circle */}
                    <div
                      className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center font-bold transition
                        ${
                          step.id === activeStep
                            ? "bg-white text-gray-900"     // só o clicado fica branco
                            : "bg-gray-700 text-gray-400"
                        }
                      `}
                    >
                      {step.id}
                    </div>

                    {/* Line */}
                    {index < steps.length - 1 && (
                      <div
                        className={`h-[2px] w-10 sm:w-14 mx-2
                          ${
                            step.id < activeStep
                              ? "bg-white"
                              : "bg-gray-600"
                          }
                        `}
                      />
                    )}
                  </div>
                ))}
              </div>

              <div className="flex justify-center mt-3 gap-6 sm:gap-10">
                {steps.map(step => (
                  <span
                    key={step.id}
                    className="text-xs sm:text-sm text-gray-300 text-center w-16 sm:w-20"
                  >
                    {step.label}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

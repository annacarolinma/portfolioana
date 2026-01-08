import type { Persona } from "../../../data/starfocus/personas";

interface PersonaCardProps {
  persona: Persona;
}

export default function PersonaCard({ persona }: PersonaCardProps) {
  return (
    <div className="w-full bg-[#1E2230] max-w-[92vw] md:max-w-3xl text-white rounded-3xl p-6 sm:p-10 flex flex-col justify-center items-center lg:flex-row gap-10
">

      {/* LEFT COLUMN */}
      <div className="flex flex-col gap-6 md:w-full">
        {persona.image && (
          <img
            src={persona.image}
            alt={persona.name}
            className="w-28 h-28 object-contain"
          />
        )}

        <div>
          <h3 className="text-xl font-bold">
            {persona.name}, {persona.age}
          </h3>
          {persona.condition && (
            <p className="text-sm opacity-80">
              {persona.condition}
            </p>
          )}
        </div>

        <div>
          <h4 className="text-sm font-bold uppercase opacity-80 mb-1">
            Context
          </h4>
          <p className="text-sm">{persona.context}</p>
        </div>

        <div>
          <h4 className="text-sm font-bold uppercase opacity-80 mb-1">
            Background
          </h4>
          <p className="text-sm leading-relaxed">
            {persona.background}
          </p>
        </div>
      </div>

      {/* DIVIDER */}
      <div className="hidden md:block w-px bg-white/20 self-stretch" />

      {/* RIGHT COLUMN */}
      <div className="flex flex-col gap-8 md:w-full">
        {/* GOALS */}
        <div>
          <h4 className="text-sm font-bold uppercase opacity-80 mb-3">
            Goals
          </h4>
          <ul className="list-disc pl-5 space-y-1 text-sm">
            {persona.goals.map(goal => (
              <li key={goal}>{goal}</li>
            ))}
          </ul>
        </div>

        {/* PAIN POINTS */}
        <div>
          <h4 className="text-sm font-bold uppercase opacity-80 mb-3">
            Pain points
          </h4>

          <div className="flex flex-col gap-4">
            {persona.painPoints.map(point => (
              <div key={point.label} className="flex flex-col gap-1">
                <div className="flex justify-between text-sm">
                  <span>{point.label}</span>
                  <span>{point.value}%</span>
                </div>

                <div className="relative h-1 bg-white/20 rounded-full">
                  <div
                    className="absolute h-1 bg-[#D211EC] rounded-full"
                    style={{ width: `${point.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

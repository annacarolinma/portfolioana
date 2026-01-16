// import childPersona from "../../assets/images/persona-child.png";
// import parentPersona from "../../assets/images/persona-parent.png";

export type Persona = {
  id: string;
  name: string;
  age: string;
  condition?: string;
  context: string;
  background: string;
  goals: string[];
  painPoints: {
    label: string;
    value: number;
  }[];
  image?: string;
};

export const personas: Persona[] = [
  {
    id: "child",
    name: "Peter",
    age: "7 years old",
    condition: "Diagnosed with ADHD",
    context: "Elementary school student (early years)",
    background:
      "Peter is an energetic and curious child who loves games, cartoons, and fantasy stories. He has ADHD and finds it difficult to stay focused on tasks that don’t immediately capture his interest. He often starts activities enthusiastically but struggles to finish them without guidance or encouragement.",
    goals: [
      "Finish daily tasks without frustration",
      "Feel proud of his achievements",
      "Have fun while learning and organizing his routine",
    ],
    painPoints: [
      {
        label: "Difficulty maintaining attention",
        value: 85,
      },
      {
        label: "Needs constant reminders",
        value: 75,
      },
      {
        label: "Frustration with repetitive tasks",
        value: 70,
      },
      {
        label: "Difficulty understanding abstract instructions",
        value: 60,
      },
    ],
    // image: childPersona,
  },
  {
    id: "child-2",
    name: "Helena",
    age: "10 years old",
    condition: "Diagnosed with ADHD",
    context: "Elementary school student (upper years)",
    background:
      "Helena is creative, communicative, and enjoys stories, drawing, and challenges. She has ADHD and struggles with organization, time management, and finishing tasks on her own. Although she understands what needs to be done, staying focused and motivated is a constant challenge.",
    goals: [
      "Organize her daily routine more independently",
      "Stay focused on school and personal tasks",
      "Feel capable and in control of her responsibilities",
    ],
    painPoints: [
      { label: "Difficulty organizing tasks", value: 80 },
      { label: "Loses focus in long activities", value: 75 },
      { label: "Feels overwhelmed by many instructions", value: 65 },
      { label: "Low motivation for uninteresting tasks", value: 60 },
    ],
    // image: childPersona,
  },
];


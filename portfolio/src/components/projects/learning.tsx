import ScrollReveal from "../animations/scrollReveal";

type ChallengeItem = {
  title: string;
  content: string;
};

type LearningProps = {
  items: ChallengeItem[];
};

export default function Learning({ items }: LearningProps) {
  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col justify-center items-center py-8">
      <h2 className="text-xl sm:text-3xl font-bold text-white mb-6 text-center">Challenges & Learnings</h2>
      {items.map((item, index) => (
        <ScrollReveal delay={200} key={index}>
          <div className="mb-6 p-6 bg-white/10 rounded-xl shadow-md gap-4">
            <h3 className="text-md sm:text-xl font-semibold mb-2 text-white">{item.title}</h3>
            <p className="text-white/90">{item.content}</p>
          </div>
        </ScrollReveal>
      ))}
    </div>
  );
}

type GoalsCardProps = {
  title: string;
  content: React.ReactNode;
};

export default function GoalsCard({ title, content }: GoalsCardProps) {
  return (
    <div className="bg-[#1B1E23] border-white/10 border-1 rounded-2xl p-6 w-full h-98 max-w-sm shadow-lg">
        {/* Botões estilo terminal */}
        <div className="flex items-center gap-2 mb-6">
            <span className="w-3 h-3 bg-red-500 rounded-full"></span>
            <span className="w-3 h-3 bg-yellow-500 rounded-full"></span>
            <span className="w-3 h-3 bg-green-500 rounded-full"></span>
        </div>
        <header className="flex items-center gap-2 mb-4 font-mono font-bold text-lg text-white">
            <span className="text-[#57C7FF]">~</span>
            <span className="text-pink-400 font-bold font-mono">›</span>
            <h3>{title}</h3>
        </header>

        <div className="text-sm text-[#FFFFFF] gap-4 text-left font-normal leading-relaxed pt-4">
            {content}
        </div>
    </div>
  );
}

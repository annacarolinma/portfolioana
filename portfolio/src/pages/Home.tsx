import Apresentation from "../components/home/apresentation.tsx";
import CardsProject from "../components/home/cardsprojects.tsx"

export default function Home() {
  return (
     <div className="w-full min-h-screen flex flex-col items-center justify-start pt-6">
    <Apresentation />
    <CardsProject />
  </div>
  );
}

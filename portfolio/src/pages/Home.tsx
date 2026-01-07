import Apresentation from "../components/home/apresentation";
import CardsProject from "../components/home/cardsprojects";
import GetInTouch from "../components/home/getInTouch";
import { useFadeInOnScroll } from "../hooks/useFadeInOnScroll";

export default function Home() {
  const ref1 = useFadeInOnScroll<HTMLDivElement>();
  const ref2 = useFadeInOnScroll<HTMLDivElement>();
  const ref3 = useFadeInOnScroll<HTMLDivElement>();

  return (
    <div className="w-full min-h-screen flex flex-col items-center justify-start pt-12 p-8">

      <div ref={ref1} className="fade-section w-full pb-12 pt-8">
        <Apresentation />
      </div>

      <div ref={ref2} className="fade-section w-full pt-12">
        <CardsProject />
      </div>

      <div ref={ref3} className="fade-section w-full pt-8">
        <GetInTouch />
      </div>

    </div>
  );
}

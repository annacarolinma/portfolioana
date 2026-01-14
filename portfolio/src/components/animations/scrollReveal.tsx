import { useEffect, useRef } from "react";

type ScrollRevealProps = {
  children: React.ReactNode;
  delay?: number;
};

export default function ScrollReveal({
  children,
  delay = 0,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("opacity-100", "translate-y-0");
          el.classList.remove("opacity-0", "translate-y-10");
          observer.unobserve(el);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className="
        opacity-0
        translate-y-10
        transition-all
        duration-700
        ease-out
      "
    >
      {children}
    </div>
  );
}
